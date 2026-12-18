// Upcoming-events marquee: parses the Groups.io iCal feed (snapshot at /feed.ics).
// Copied from the original bellevuearc.org page.
const icalUrl = 'https://groups.io/ics/718262/6087073844835458013/feed.ics'; 
        
        // Use a CORS proxy if fetching directly from the browser is blocked
      var proxyUrl = window.BARC_ICS_URL || './feed.ics';
let scrollInterval = null;
    fetch(proxyUrl)
    .then(response => response.text())
    .then(data => {
        // Step 1: Deep JSON-jCal cleaning to fix ical.js version 2.2.1 validation bugs
        const cleanedText = data.replace(/T::/g, 'T000000');
        const jcalData = JSON.parse(
            JSON.stringify(ICAL.parse(cleanedText)), 
            (key, value) => {
                if (typeof value === 'string' && value.includes('T::')) {
                    return value.replace('T::', 'T00:00:00');
                }
                return value;
            }
        );

        const comp = new ICAL.Component(jcalData);
        const vevents = comp.getAllSubcomponents('vevent');
        
        const now = new Date();
        const maxFutureDate = new Date();
        maxFutureDate.setDate(maxFutureDate.getDate() + 30);
        const icalMaxTime = ICAL.Time.fromJSDate(maxFutureDate);

        const events = [];

        // Step 2: Extract events defensively
        vevents.forEach(vevent => {
            try {
                const dtstartProp = vevent.getFirstProperty('dtstart');
                if (!dtstartProp) return;
				
				let rawSummary = vevent.getFirstPropertyValue('summary') || "Untitled Event";
                let summaryProp = rawSummary.replace('[BellevueARC]', '').trim();
                const isRecurring = vevent.hasProperty('rrule');

                if (isRecurring) {
                    const expander = new ICAL.RecurExpansion({
                        component: vevent,
                        dtstart: dtstartProp.getFirstValue()
                    });

                    let nextTime;
                    while ((nextTime = expander.next()) && nextTime.compare(icalMaxTime) <= 0) {
                        const instanceDate = nextTime.toJSDate();
                        if (instanceDate >= now) {
                            events.push({ summary: summaryProp, startDate: instanceDate });
                        }
                    }
                } else {
                    const jsDate = dtstartProp.getFirstValue().toJSDate();
                    if (jsDate >= now) {
                        events.push({ summary: summaryProp, startDate: jsDate });
                    }
                }
            } catch (eventError) {
                console.warn("Skipping an unreadable event container:", eventError.message);
            }
        });

        // Step 3: Sort chronologically and take up to 15 items
        const upcomingEvents = events
            .sort((a, b) => a.startDate - b.startDate)
            .slice(0, 7); 

        const primaryList = document.getElementById('event-list');
        const cloneList = document.getElementById('event-list-clone');

        if (upcomingEvents.length === 0) {
            const noEventsHtml = '<li>No upcoming events scheduled.</li>';
            primaryList.innerHTML = noEventsHtml;
            cloneList.innerHTML = noEventsHtml;
        } else {
            let htmlContent = '';
            upcomingEvents.forEach(e => {
                htmlContent += `<li><strong>${e.summary}</strong> - ${e.startDate.toLocaleString()}</li>`;
            });

            // Inject the identical html string into both containers simultaneously
            primaryList.innerHTML = htmlContent;
            cloneList.innerHTML = htmlContent;
        }
    })
    .catch(err => {
        const errorHtml = '<li>&nbsp;&nbsp;Events Unavailable. Please Check Back Later</li>';
        document.getElementById('event-list').innerHTML = errorHtml;
        console.error("Fatal exception:", err);
    });

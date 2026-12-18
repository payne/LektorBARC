# BARC website (Lektor)

A Lektor clone of http://bellevuearc.org/.

    uv tool install lektor     # once
    lektor server              # preview at http://localhost:5000
    lektor build -O build      # static output

## Layout
- `content/` – pages (`/` home, `/links.html`). Prose lives in the `.lr` fields.
- `databags/*.json` – all list/table data, used by the templates via `bag('name')`:
  `officers`, `strategic-goals` (goals + objectives), `org-alignment`, `repeaters`, `nets`,
  `local-websites`, `news` (announcement cards + RSS widget), `sidebar`, `sponsors` (hidden, as on the live site),
  `resources` (links page), `site` (footer/meta/calendar settings).
- `templates/` – Jinja templates; `macros.html` entity-encodes emails/phones like the original.
- `assets/` – images, PDFs, `static/` CSS + calendar JS, and `feed.ics` (a snapshot of the Groups.io calendar
  that drives the "Upcoming Events" marquee — refresh it from the live feed when deploying).
- `_mirror/` – raw copy of the original site, for reference only.

# Project instructions

## Interaction logging (required)
Log **every** interaction in this folder to `claude-log.md` (append-only):
- For each user request, append a section headed with the date/time, the user's prompt (verbatim),
  and a concise summary of the actions taken, files changed, and the outcome/answer.
- Append at the end of each turn; never rewrite or delete earlier entries.

## Project
This is a Lektor (https://www.getlektor.com) clone of http://bellevuearc.org/ (Bellevue Amateur Radio Club).
- Whenever possible, list and table data from the site is extracted into JSON files under `databags/`
  and rendered by templates, rather than hard-coded in page content.
- Original mirrored HTML is kept in `_mirror/` (ignored by Lektor) for reference only.

# byfaisalkhan — client delivery galleries (`/deliver/:slug`)

Unlisted (not in nav, `noindex`). Served by Netlify; data from Google Drive.

## Add a couple
Add one object to `deliver/couples.json` (or one row to the Google Sheet tab pointed to by `DELIVERY_SHEET_CSV_URL`, columns
`slug,couple_name,event_date,event_type,city,drive_folder_id,hero_file_id,pin`, plus optional `highlight_file_ids` (comma-separated Drive file ids), `hero_position`, `hero_position_mobile`). Share the Drive folder as "Anyone with the link — Viewer".
Link to send: `https://byfaisalkhan.com/deliver/<slug>`. Leave `pin` empty for open access; set it to require a PIN.
Videos anywhere in the folder appear under Films automatically.

## Netlify env vars (all optional)
- `GOOGLE_DRIVE_API_KEY` — faster/official Drive listing + film durations. Without it the function reads the public folder view.
- `DELIVERY_SHEET_CSV_URL` — published CSV of a Sheet tab with the columns above (sheet rows override couples.json).
- `REVIEWS_WEBHOOK_URL` — central reviews webhook (e.g. Apps Script → Sheet). Reviews are also captured in Netlify Forms → `client-reviews`.

## Other
- `deliver/site-config.json` → `google_review_url` for the "Copy & Post on Google Reviews" button.
- `deliver/preview-data/<slug>.json` is a static snapshot used only when `/api/deliver` is unreachable (CDN previews).

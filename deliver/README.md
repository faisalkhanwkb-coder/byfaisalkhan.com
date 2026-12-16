# byfaisalkhan — client delivery galleries (`/deliver/:slug`)

Unlisted (not in nav, `noindex`). Live on GitHub Pages at https://byfaisalkhan.com/deliver/?slug=<slug> and https://byfaisalkhan.com/deliver/<slug>. Data from Google Drive.

## Add a couple
Add one object to `deliver/couples.json` (or one row to the Google Sheet tab pointed to by `DELIVERY_SHEET_CSV_URL`, columns
`slug,couple_name,event_date,event_type,city,drive_folder_id,hero_file_id,pin`, plus optional `highlight_file_ids` (comma-separated Drive file ids), `hero_position`, `hero_position_mobile`). Share the Drive folder as "Anyone with the link — Viewer".
Link to send: `https://byfaisalkhan.com/deliver/<slug>` or `https://byfaisalkhan.com/deliver/?slug=<slug>`. Leave `pin` empty for open access; set it to require a PIN.
Videos anywhere in the folder appear under Films automatically.

## Netlify env vars (all optional)
- `GOOGLE_DRIVE_API_KEY` — faster/official Drive listing + film durations. Without it the function reads the public folder view.
- `DELIVERY_SHEET_CSV_URL` — published CSV of a Sheet tab with the columns above (sheet rows override couples.json).
- `REVIEWS_WEBHOOK_URL` — central reviews webhook (e.g. Apps Script → Sheet). Reviews are also captured in Netlify Forms → `client-reviews`.

## Other
- `deliver/site-config.json` → `google_review_url` for the "Copy & Post on Google Reviews" button.
- `deliver/preview-data/<slug>.json` is a static snapshot used only when `/api/deliver` is unreachable (CDN previews).

## GitHub Pages (live since 16 Dec 2026)
GitHub Pages cannot run the Netlify functions, so each gallery is served from a static snapshot `deliver/preview-data/<slug>.json`
(generated from the couple's Drive folder with the same listing logic as `netlify/lib/drive.mjs`). The clean URL `/deliver/<slug>` is a copy of
`deliver/index.html` in `deliver/<slug>/`; asset paths are absolute (`/deliver/...`) so both URL forms work.
To add or refresh a couple: add it to `deliver/couples.json`, generate `deliver/preview-data/<slug>.json`, copy `deliver/index.html` to `deliver/<slug>/index.html`, commit and push to `main`.
Note: a PIN in couples.json is not enforced on the static snapshot, and reviews submitted on the page are not stored anywhere on GitHub Pages.

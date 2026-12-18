# Senior Dog Care

Keeps track of the older dog's medication (daily ticking), vet visits with the next check-up, daily mobility/appetite and weight — and builds a summary for the vet.

## Files
- `index.html` — the whole app
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `icon.png` — PWA scaffolding

## Data

`state.json`: `{"dog":{"name":"Luna","birth":"2013-05-01","breed":"Labrador"},"meds":[{"id":"m1","name":"Rimadyl","dose":"50 mg","when":"morgen","note":""}],"vets":[{"id":"v1","date":"2026-12-10","reason":"Årligt tjek","note":"","next":"2027-06-10"}],"logs":[{"d":"2026-12-18","stiffness":4,"appetite":7,"walk":20,"note":""}],"weights":[{"d":"2026-12-18","kg":27.4}],"given":{"2026-12-18":["m1"]}}`

Saved to `localStorage` (key `senior-dog-care:v1`) and, in Rool, also PUT to `state.json`.

## Notes
The `when` field keeps its Danish values (`morgen` / `aften` / `begge` / `efter behov`) so existing records stay readable; the UI shows them in English.

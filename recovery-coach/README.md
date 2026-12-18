# Postpartum & C-section Coach

A daily check-in (pain, bleeding, energy, mood, pelvic floor) and an exercise plan that follows weeks since birth and differs between vaginal birth and C-section.

## Files
- `index.html` — the whole app
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `icon.png` — PWA scaffolding

## Data

`state.json`: `{"profile":{"birth":"2026-11-01","type":"section"},"checkins":[{"d":"2026-12-18","pain":3,"bleed":"let","energy":6,"mood":7,"pf":true}],"done":{"d3-1":true}}`

Saved to `localStorage` (key `recovery-coach:v1`) and, in Rool, also PUT to `state.json`.

## Notes
Exercises are ticked off per day. The plan is guidance, not medical advice; red flags are always shown at the top.

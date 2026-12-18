# Perimenopause Log

A daily log of hot flashes, night sweats, sleep, mood, brain fog, joint pain and bleeding. Shows 14-day trends and builds a short summary to take to the doctor.

## Files
- `index.html` — the whole app
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `icon.png` — PWA scaffolding

## Data

`log.json`: `{"entries":[{"d":"2026-12-18","flashes":4,"sweat":true,"sleep":5,"mood":6,"fog":5,"joint":2,"migraine":false,"bleed":"let","note":""}]}`

Saved to `localStorage` (key `perimenopause-tracker:v1`) and, in Rool, also PUT to `log.json`.

## Notes
One entry per day; a new log the same day replaces the old one. Symptom load = hot flashes + night sweats + (10−sleep) + (10−mood) + brain fog + joint pain.

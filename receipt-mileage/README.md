# Receipts & Mileage

One job: keep receipts (with a photo) and trips, and export them as CSV for your books.

## Files
- `index.html` — the whole app
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `icon.png` — PWA scaffolding
- `entries.json` — the live data file (in Rool) / seed for a web install

## Data

`entries.json`:

```json
{
  "receipts": [{"id":"r1","date":"2026-12-18","merchant":"Bauhaus","amount":249.5,"vat":25,"category":"Materials","note":"","photo":"data:image/jpeg;base64,..."}],
  "trips": [{"id":"t1","date":"2026-12-18","from":"Home","to":"Site","km":14.2,"purpose":"Client meeting"}],
  "rate": 3.79
}
```

Photos are stored as compressed data URLs (max 420 px). `rate` is the deduction per km.

## Storage
Saved to `localStorage` (key `receipt-mileage:v1`) and, when running in Rool, also PUT to `entries.json`. On a plain web host the PUT fails silently and the device copy is the source of truth.

## Export
Two CSV buttons — receipts and trips — plus a combined one. Semicolon-separated, UTF-8 with BOM, comma decimals, opens directly in Danish Excel.

## Not included
Photo OCR. The photo is kept as documentation; merchant and amount are typed in.

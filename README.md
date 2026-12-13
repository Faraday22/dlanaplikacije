# Short Reel

Kort videoformat (9:16, 1080×1920) med tekstklip, farvepaletter og valgfrit eget billede.

## Filer
- `index.html` — hele appen
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — PWA-grundlag
- `project.json` — tidligere fil-gemning; bruges som startprojekt, hvis enheden ikke har gemt noget
- `reel.webm` — eksporteret video (VP9, 30 fps), downloades
- `reel-frame.png` — ét klip som billede, downloades

## Lagring
Projektet gemmes automatisk i `localStorage` 400 ms efter sidste ændring.

Nøgle: `short-reel:v1`

```json
{ "frames": [ { "id": 1, "head": "Overskrift", "sub": "Undertekst",
                "pal": 0, "img": null, "dur": 3,
                "layout": "top|mid|bund", "anim": "op|zoom" } ] }
```

- `pal` — indeks i `PALS` (Midnat, Papir, Neon, Hav, Sol)
- `img` — data-URL (JPEG, base64). Indsatte fotos komprimeres til max 1280 px / kvalitet 0,7, typisk 120–300 kB
- Kun ét foto ad gangen; skiftes baggrunden, kasseres det gamle

**Grænsen er ca. 5 MB per domæne.** Med komprimeringen kan der være mange klip; fyldes lageret, siger statuslinjen "Ikke gemt — download i stedet", og `Gem`-knappen downloader `project.json`.

Data følger enheden, ikke brugeren.

## Eksport
`Afspil` viser filmen i preview. `Video` optager alle klip til `reel.webm` og downloader den (i Rool gemmes den også i mappen).
iPhone understøtter ikke webm i Safari — brug `PNG` per klip der, eller eksportér på desktop.

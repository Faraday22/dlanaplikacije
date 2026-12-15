# Bio Atlas

SVG-tegneprogram til biologi: celler, organeller og molekyler.

`Molekyle`-tilstanden tegner **skeletal formulas** (bond-line): kulstofatomer er
hjørner uden bogstav, heteroatomer står med symbol og brint, dobbeltbindinger som
parallelle streger. Under paletten ligger en database på 61 kendte biomolekyler
(kulhydrater, lipider, metabolitter, nukleotider, alle 20 aminosyrer, signalstoffer,
vitaminer, koffein og urinsyre), som kan søges og sættes ind på lærredet.

## Structure editor

Drag from atom to atom. Atom hit targets are forgiving (a press within about 40 px of an atom continues the chain from it), and the stroke now keeps tracking with pointer capture if the pointer leaves the canvas. A plain click on a bond cycles single → double → triple; dragging from a bond instead continues the chain from its nearer end. Pressing Shift and an atom deletes it.

## Organeller
Cellen er tegnet med et **fosfolipiddobbeltlag** langs hele membranen: 150
fosfolipider langs cellens kontur, hver med hoved (grøn cirkel) og to haler mod
midten, fordelt på to blade. Organellerne er tegnet efter mikroskopiske
forlæg: mitokondrien har ydre og indre membran med cristae-fold, kernen har
dobbelt kernehylster med porer, kromatin og nucleolus, kloroplasten har grana
og lameller, Golgi har stablede cisterner med udvidede ender og vesikler, og
ER er ru ER med ribosomer. `Lipidlag` er dobbeltlaget som enkeltmotiv.

### Tegn struktur
I Molekyle-fanen starter “✎ Draw structure” et tegneværktøj direkte i fladen.
Træk fra et atom ud i det tomme felt: der opstår en ny binding med fast længde
(44 px), og retningen snapper til 120° i forhold til atomets øvrige bindinger,
så kæder bliver zigzag. Træk fra et atom til et andet for at binde dem. Et
enkelt klik på en binding skifter orden (enkelt → dobbelt → tripel), og et træk
fra en binding fortsætter kæden fra den nærmeste ende. Trykket fanges med
pointer capture, så stregen ikke knækker, når markøren forlader lærredet, og
hitfeltet er stort: et tryk inden for ca. 40 px af et atom fortsætter kæden fra
det i stedet for at starte et nyt, løsrevet fragment. Shift+klik sletter et
atom, “Undo” fjerner sidste handling, og Esc eller “Done” gemmer tegningen som
et flytbart molekyle (`type:"drawn"` med `mol:{a:[[x,y,label,el]],b:[[i,j,orden]]}`).
Alt gemmes i `scene.json` sammen med de øvrige figurer.

### Partikler
Under “Partikler” i paletten: seks kvarktyper (u, d, s, c, b, t med ladning),
elektron, proton og neutron (uud/udd tegnet som tre kvarker) samt fotoner i syv
bølgelængder fra radiobølge (1 m) til gammastråling (1 pm).

### Mitokondriet
Tegningen har fire lag: ydre membran, intermembranrum (lyserødt), indre membran
og en tredimensionel matrix: en radial gradient (`#f7fdfc` → `#d6ecea` → `#a3c8c6`)
med lys fra øverste venstre hjørne, et blødt indre skyggefald langs membranen og
et svagt hvidt skin oven på — så fladen læses som en kugleformet rumfylde.

Cristae er U-formede folder oppefra, tegnet som en bred streng i `#c4778b` med
en smal lys lumen ovenpå, en dæmpet skyggekopi forskudt nedad og til højre samt
en lys kant. Folderne går fra y -52 og klippes til det indre område
(`inner`-stien), så de møder membranen rent.

To processer er markeret i matrix:
- **Krebs-cyklus** — en ring med otte trin (prikker) og en cirkelformet pil,
  med teksten “Krebs cyklus” inde i ringen, placeret ved (-24, 3).
- **Elektrontransportkæden** — kompleks I–IV som små kasser langs den indre
  membran i højre side, forbundet med pile, og ATP-synthase (V) som knap for
  enden. Etiketten “ETC” står over kompleks III.

Matrix indeholder desuden DNA-løkke og ribosomer med lysprik.

## Filer
- `index.html` — hele appen (ingen eksterne afhængigheder)
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — PWA-grundlag, så appen kan lægges på hjemmeskærmen og åbne uden net
- `scene.json` — tidligere fil-gemning; bruges nu kun som starttegning, hvis enheden ikke har gemt noget endnu
- `bio-atlas.png` / `bio-atlas.svg` — eksporter (downloades)

## Lagring
Tegningen gemmes automatisk i browserens `localStorage` 400 ms efter sidste ændring.

Nøgle: `bio-atlas:v1`

```json
{ "mode": "cell" | "molecule",
  "scenes": {
    "cell":     [ { "id": 1, "type": "mito", "x": 700, "y": 190,
                    "s": 1.5, "label": "Mitokondrie", "labColor": "#3f6b58", "o": 1 } ],
    "molecule": [ { "id": 9, "type": "mol", "mi": 15, "x": 400, "y": 300,
                    "s": 22, "label": "ATP", "o": 1 } ] } }
```

Celle- og molekyletegningen er hver sin `scenes`-liste, så de to tilstande ikke
blander sig. Ældre data med kun `mode` + `items` læses stadig.

- `id` — unikt, stigende heltal
- `x`,`y` — koordinater i viewBox 0 0 1000 700
- `s` — skala, 1 = standard
- `type` — `mol` (molekyle fra databasen) eller en nøgle i objektet `PR` (`cell`, `nucleus`, `mito`, `chloro`, `golgi`, `er`, `ribo`, `vac`, `dna`, `protein`, `virus`, `bact`, `memb`, `hex`, `chain`, `atom`, `bond`, `helix`)

`:v1` står i nøglen med vilje: ændres formatet, skiftes til `:v2`, og gamle data kan migreres.
Data følger enheden, ikke brugeren — en ny telefon starter med eksemplet.

## Gemningens rækkefølge
1. `localStorage` (altid, automatisk)
2. `Gem`-knappen skriver `scene.json` til app-mappen, hvis appen kører i Rool; ellers downloades filen
3. `PNG`/`SVG` downloades altid som fil

## Udvid
Nye figurer tegnes ved at tilføje en nøgle i `PR` med `label` og `draw()`, der returnerer SVG i lokale koordinater omkring (0,0), ca. 100 enheder høj.

## Molekyle-databasen (verificeret mod PubChem)
Hver post i `MOLDATA` har `n` (navn), `c` (kategori), `d` (kort forklaring),
`f` (molekylformel) samt `a` (atomer) og `b` (bindinger):

- `a`: `[x, y, "label", "grundstof"]` — `label` er tom for kulstof; heteroatomer
  står som `OH`, `NH₂`, `N+`, `O−` osv. Koordinaterne er i tiendedele af en
  bindinglængde og skaleres af `molPrep()`.
- `b`: `[atomA, atomB, ordensTal]` — 1, 2 eller 3. Aromatiskeringe er tegnet
  som Kekulé-strukturer med skiftende dobbeltbindinger.

Strukturerne, koordinaterne og formlerne er genereret fra PubChems SMILES med
RDKit (2D-deponering), og hver formel er efterprøvet mod PubChems
`MolecularFormula`. Brint på kulstof tegnes ikke (skeletal konvention); brint på
heteroatomer står i `label`. Anionformer er valgt bevidst (pyruvat, citrat,
malat osv.), så ladningen i `f` følge `label`.

Nyt molekyle: slå SMILES op i PubChem, kør samme opskrift, og indsæt posten —
`f` skal stemme med `MolecularFormula` fra PubChem.

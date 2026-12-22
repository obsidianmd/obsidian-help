---
permalink: share-sheet
description: Rögzíts tartalmakat weboldalakról és más alkalmazásokból az Obsidian tárolódba a Megosztási lap segítségével.
---
Az Obsidian Megosztás lapja lehetővé teszi tartalmak rögzítését weboldalakról. Olyan alkalmazásokkal is működik, mint a YouTube és más közösségi hálózatok.

## iOS

> [!note]
> - A natív Megosztás lap iOS és iPadOS 18 vagy újabb verzión érhető el.
> - Az ebben a részben leírt Megosztás lap funkciókhoz Obsidian 1.13.0 vagy újabb szükséges.

Használd a Megosztás lapot, hogy gyorsan küldj tartalmat egy másik alkalmazásból az Obsidianbe:

1. Egy másik alkalmazásban koppints a **Megosztás** gombra.
2. Válaszd az **Obsidian** lehetőséget.
3. Válassz egy Helyet.
4. Tekintsd át vagy szerkeszd a rögzített tartalmat.
5. Koppints a **Mentés** gombra.

![[ios-share-sheet-extension.png#phone|300]]

### Helyek

A Helyek segítségével eldöntheted, hová kerüljön a megosztott tartalom mentés előtt.

A Helyek a következőkbe rögzíthetnek:

- **Új jegyzet** — Új jegyzet létrehozása egy széfben vagy mappában.
- **Napi jegyzet** — Tartalom hozzáfűzése vagy elébe illesztése a mai napi jegyzethez.
- **Könyvjelzőzött jegyzet** — Tartalom hozzáfűzése vagy elébe illesztése egy könyvjelzőzött jegyzethez.
- **Jegyzet** — Meglévő jegyzet kiválasztása a széfedből.
- **Új könyvjelző** — Megosztott URL mentése az Obsidian könyvjelzőkbe.

![[ios-share-sheet-locations.png#phone|300]]

### Helyek testreszabása

Létrehozhatsz Helyeket gyakori munkafolyamatokhoz, például cikkek mentéséhez egy beérkező mappába, idézetek hozzáfűzéséhez a napi jegyzetedhez, vagy hivatkozások hozzáadásához a könyvjelzőkhöz.

A Helyek testreszabásához:

1. Nyisd meg az Obsidiant az iOS Megosztás lapról.
2. Koppints az aktuális Helyre az eszköztárban.
3. Koppints a **+** gombra új Hely létrehozásához, vagy válassz egy meglévő Helyet a szerkesztéshez.
4. Válaszd ki a széfet, viselkedést és az opcionális beállításokat.

A `Viselkedés` típusától függően olyan beállításokat konfigurálhatsz, mint:

- Mappa
- Sablon
- Könyvjelző-csoport
- Hozzáfűzés vagy elébe illesztés pozíciója
- A megosztott hivatkozások **Teljes szöveget** vagy csak az **URL-t** rögzítik-e

![[ios-share-sheet-add-location.png#phone|300]]

### Sablon használata megosztáskor

Sablont használhatsz, amikor tartalmat osztasz meg a Megosztás lapon keresztül. A sablonok lehetővé teszik a rögzített webes tartalom formázását olyan részletekkel, mint az oldal címe, szerzője, forrás webhely és megjelenési dátum.

Hely beállítása sablonnal:

1. Nyisd meg az Obsidiant az iOS Megosztás lapról.
2. Koppints az aktuális Helyre az eszköztárban.
3. Koppints a **+** gombra új Hely létrehozásához.
4. Adj meg egy nevet a Helynek.
5. Válassz egy széfet.
6. Állítsd a **Viselkedés** értékét **Új jegyzet**-re.
7. Az **Opcionális** részben koppints a **Sablon** lehetőségre.
8. Válassz egy jegyzetet a széfedből sablonként való használathoz.
9. Koppints a **Mentés** gombra a Hely mentéséhez.

![[ios-share-sheet-set-template.png#phone|300]]

Amikor ezzel a Hellyel osztasz meg egy hivatkozást, az Obsidian először alkalmazza a sablont, majd hozzáadja a megosztott tartalmat.

Támogatott sablon-helyőrzők:

| Helyőrző | Leírás |
| --- | --- |
| `{{author}}` | A cikk szerzője |
| `{{description}}` | A cikk leírása vagy összefoglalója |
| `{{domain}}` | A webhely domain neve |
| `{{favicon}}` | A webhely faviconjának URL-je |
| `{{image}}` | A cikk fő képének URL-je |
| `{{published}}` | A cikk megjelenési dátuma az alapértelmezett dátumformátumban |
| `{{published: YYYY-MM-DD}}` | Megjelenési dátum egyéni dátumformátumban |
| `{{site}}` | A webhely neve |
| `{{title}}` | A cikk címe |
| `{{url}}` | A cikk URL-je |
| `{{wordCount}}` | A kinyert tartalom összes szavainak száma |

Használhatsz standard sablon dátum és idő helyőrzőket is:

| Helyőrző | Leírás |
| --- | --- |
| `{{date}}` | Aktuális dátum |
| `{{date: YYYY-MM-DD}}` | Aktuális dátum egyéni formátumban |
| `{{time}}` | Aktuális idő |
| `{{time: HH:mm}}` | Aktuális idő egyéni formátumban |

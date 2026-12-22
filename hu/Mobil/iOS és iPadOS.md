---
permalink: ios
aliases:
  - Obsidian iOS-re és iPadOS-re
---
Az Obsidian mobilalkalmazás iOS-re és iPadOS-re hatékony jegyzetelési képességeket kínál iPhone-ra és iPadre. Letölthető az [Apple App Store-ból](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Ez az oldal az iOS-specifikus funkciókat ismerteti, beleértve a widgeteket, a Siri integrációt és a Parancsikonokat.

## Szinkronizálás

A jegyzetek eszközök közötti szinkronizálásáról az [[Jegyzetek szinkronizálása eszközök között]] oldalon tájékozódhat.

## Widgetek

Az Obsidian iOS-re több widgetet kínál a széf gyors elérésére.

> [!note] Megjegyzés
> A widgetek iOS és iPadOS 18 vagy újabb verzión érhetők el.
> A widgetek nem érhetők el, ha a "Face ID megkövetelése" be van kapcsolva az alkalmazás feloldásához.


### Zárolási képernyő és Vezérlőközpont widgetek

A zárolási képernyő és a Vezérlőközpont widgetek a következőket teszik lehetővé:
- Gyors rögzítés megnyitása
- Új jegyzet létrehozása
- Egy adott jegyzet megnyitása
- Napi jegyzet megnyitása
- Keresés megnyitása
- Obsidian megnyitása

### Kezdőképernyő widgetek

A kezdőképernyő widgetek a következőket teszik lehetővé:
- Gyors rögzítés megnyitása
- Jegyzet létrehozása
- Jegyzet megtekintése
- Napi jegyzet megnyitása

### Widgetek testreszabása

A widgeteket testreszabhatja a munkafolyamatának megfelelően, például kiválaszthatja, melyik széfet használja, vagy megadhat egy konkrét jegyzetet a megnyitáshoz.

- **Kezdőképernyő widgetek:** Érintse meg és tartsa lenyomva a widgetet, majd válassza a **Widget szerkesztése** lehetőséget.
- **Zárolási képernyő widgetek:** Érintse meg és tartsa lenyomva a zárolási képernyőt, koppintson a **Testreszabás** lehetőségre, válassza ki a zárolási képernyőt, majd koppintson a testreszabni kívánt widgetre.
- **Vezérlőközpont widgetek:** Nyissa meg a Vezérlőközpontot, koppintson a bal felső sarokban lévő **+** gombra a szerkesztés megkezdéséhez, majd koppintson a testreszabni kívánt widgetre.

**Új jegyzet** widget konfigurációs lehetőségei:

![[ios-new-note-configuration.png|400]]

**Jegyzet megtekintése** widget konfigurációs lehetőségei:

![[ios-view-note-configuration.png|400]]

## Gyors rögzítés

A Gyors rögzítés lehetővé teszi szöveg mentését a széfbe a zárolási képernyő, a Vezérlőközpont, a kezdőképernyő widgetekről vagy Parancsikonokból anélkül, hogy meg kellene várni a széf betöltését. A kiválasztott rögzítési helytől függően a Gyors rögzítés új jegyzetet hozhat létre, vagy a szöveget egy meglévő jegyzethez adhatja hozzá.

![[ios-quick-capture-view.png|400]]

> [!note] Megjegyzés
> A Gyors rögzítéshez Obsidian 1.14 vagy újabb, valamint iOS vagy iPadOS 26 vagy újabb szükséges.

Szöveg rögzítéséhez:

1. Adja hozzá a **Gyors rögzítés** widgetet a zárolási képernyőhöz, a Vezérlőközponthoz vagy a kezdőképernyőhöz.
2. Koppintson a widgetre a Gyors rögzítés megnyitásához.
3. Írja be a szöveget.
4. A szöveg mentési helyének módosításához koppintson a képernyő tetején lévő rögzítési helyre, és válasszon egy másik helyet.
5. Koppintson a pipára a szöveg mentéséhez.

**Megjegyzés**: Ha az Élő tevékenységek engedélyezve vannak, a gyors rögzítés jegyzet a zárolási képernyőn is megjelenik, és a támogatott iPhone modelleknél a Dynamic Islandben is. Koppintson a sávra vagy az Élő tevékenységre a szerkesztés folytatásához.

![[ios-quick-capture-live-activity.png|400]]

### Hangrögzítés

A Hangrögzítés lehetővé teszi hangjegyzet rögzítését a Gyors rögzítéssel. Az Obsidian átírja a beszédet szöveggé beszéd közben, és a felvételt az átirattal együtt mentheti a széfbe.

Hangjegyzet rögzítéséhez:

1. Nyissa meg a Gyors rögzítést, majd koppintson a mikrofon gombra a bal alsó sarokban. A felvétel azonnal elindul.
2. Mondja el a jegyzetét. Az átirat megjelenik a szövegmezőben beszéd közben, és bármikor szerkesztheti.
3. Koppintson a felvétel gombra a képernyő alján a szüneteltetéshez, majd koppintson rá újra a folytatáshoz.
4. Koppintson a pipára az átirat és a felvétel mentéséhez a kiválasztott rögzítési helyre.

![[ios-voice-capture.png|400]]

A felvételt közvetlenül egy widgetről is elindíthatja. A Gyors rögzítés widget testreszabásakor válasszon egy műveletet a **Hangrögzítés** részből.

A felvétel folytatódik, ha minimalizálja a Gyors rögzítést vagy zárolja az eszközét. Felvétel közben a zárolási képernyőn és a Dynamic Islandben az élő átirat és egy időzítő jelenik meg. Koppintson az időzítőre a felvétel szüneteltetéséhez vagy folytatásához.

![[ios-voice-capture-live-activity.png|400]]

#### Hangrögzítés beállítások

A Hangrögzítés beállításainak módosításához koppintson a fogaskerék ikonra a képernyő tetején, miközben a Hangrögzítésben van.

- **Nyelv**: Az átíráshoz használt nyelv. Lásd: [[#Támogatott nyelvek]]. Válassza a **Nincs** lehetőséget az átírás kikapcsolásához, ha csak hangfelvételt szeretne készíteni.
- **Mikrofon**: A felvételhez használt mikrofon, például a beépített mikrofon vagy egy csatlakoztatott fejhallgató.
- **Hangfájl mentése**: A felvétel mentése a széfbe.
- **Más alkalmazások hangja**: Mi történjen a felvétel közben lejátszott zenével vagy egyéb hanggal: **Tovább játszik**, **Halkítás** vagy **Szüneteltetés**. A változások a következő felvételtől lépnek érvénybe.

#### Támogatott nyelvek

A Hangrögzítés a következő nyelveken képes a beszéd átírására. Egyes eszközök kevesebb nyelvet támogatnak, és az elérhető nyelvek az iOS frissítésekkel változhatnak. Ha az Ön nyelve nem érhető el, továbbra is rögzíthet hangfelvételt átirat nélkül.

- Bangla
- Gudzsaráti
- Hindi
- Japán
- Kannada
- Kasmíri
- Kínai
- Kantoni
- Koreai
- Maithili
- Malajálam
- Maráthi
- Német
- Nepáli
- Odia
- Olasz
- Angol
- Francia
- Pandzsábi
- Portugál
- Spanyol
- Tamil
- Telugu
- Urdu

### Rögzítési helyek

A rögzítési helyek határozzák meg, hová menti a Gyors rögzítés a szöveget. Egy rögzítési hely a következőket teheti:

- Új jegyzet létrehozása egy kiválasztott mappában, opcionális sablonnal és egyéni jegyzetnévvel.
- Szöveg hozzáfűzése vagy beszúrása a napi jegyzetbe.
- Szöveg hozzáfűzése vagy beszúrása egy könyvjelzőzött jegyzetbe.
- Szöveg hozzáfűzése vagy beszúrása egy másik kiválasztott jegyzetbe.

Rögzítési hely létrehozásához:
1. Nyissa meg a Gyors rögzítést.
2. Koppintson a képernyő tetején lévő rögzítési helyre.
3. Koppintson a plusz (+) gombra.
4. Válasszon egy viselkedést, és konfigurálja az opcionális beállításokat.
5. Koppintson a **Mentés** gombra.

A **Jegyzet megnyitása rögzítés után** opcióval kiválaszthatja, hogy az Obsidian megnyissa-e a célként megadott jegyzetet a rögzítés mentése után.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Gyors rögzítés sablonok

Sablont alkalmazhat a rögzített szöveg formázásához. A Gyors rögzítés sablonok a következő helyőrzőket támogatják:

| Helyőrző | Leírás |
| --- | --- |
| `{{content}}` | Rögzített szöveg |
| `{{date}}` | Aktuális dátum |
| `{{time}}` | Aktuális idő |
| `{{latitude}}` | Aktuális szélességi fok |
| `{{longitude}}` | Aktuális hosszúsági fok |
| `{{shortAddress}}` | Az aktuális cím rövid formája |
| `{{fullAddress}}` | Teljes aktuális cím |
| `{{googleMapsLink}}` | Google Maps hivatkozás az aktuális helyre |
| `{{appleMapsLink}}` | Apple Maps hivatkozás az aktuális helyre |
| `{{openStreetMapLink}}` | OpenStreetMap hivatkozás az aktuális helyre |

Ha egy Gyors rögzítés widgetet egy adott rögzítési helyhez szeretne beállítani, kövesse a [[#Widgetek testreszabása]] lépéseit. A kezdőképernyő widgetek több rögzítési helyet is megjeleníthetnek.

![[ios-quick-capture-widget.png|400]]

## Parancsikonok

Az Obsidian integrálódik az Apple Parancsikonok alkalmazásával, lehetővé téve hatékony automatizálások létrehozását. Az elérhető parancsikonok:

- **Gyors rögzítés** — Gyors rögzítés megnyitása egy beállított rögzítési hellyel
- **Könyvjelző megnyitása** - Könyvjelzőzött jegyzet megnyitása a széfből
- **Új jegyzet megnyitása** — Új jegyzet létrehozása a széfben
- **Napi jegyzet megnyitása** — Közvetlen ugrás a mai napi jegyzethez
- **Rögzítés a napi jegyzetbe** — Szöveg hozzáfűzése vagy beszúrása a napi jegyzetbe az Obsidian alkalmazás megnyitása nélkül
- **Rögzítés könyvjelzőbe** — Szöveg hozzáfűzése vagy beszúrása egy könyvjelzőzött jegyzetbe az Obsidian alkalmazás megnyitása nélkül
- **Könyvjelzőzött jegyzet lekérése** — Szöveg lekérése egy könyvjelzőzött jegyzetből
- **Napi jegyzet lekérése** — Szöveg lekérése egy napi jegyzetből
- **Keresés a széfben** — Kulcsszó keresése a széfben
- **Hivatkozás könyvjelzőzése** — Webhivatkozás hozzáadása a könyvjelzőkhöz
- **Obsidian megnyitása** — Az Obsidian megnyitása

A rögzítés parancsikonok különösen hasznosak a gyors jegyzeteléshez, mivel lehetővé teszik tartalom hozzáadását egy jegyzethez a háttérben.

## Megosztás lap

Az Obsidian Megosztás lapja lehetővé teszi tartalom rögzítését weboldalakról. Olyan alkalmazásokkal is működik, mint a YouTube és más közösségi hálózatok.

> [!note]
> - A natív Megosztás lap iOS és iPadOS 18 vagy újabb verzión érhető el.
> - Az ebben a részben ismertetett Megosztás lap funkciókhoz Obsidian 1.13.0 vagy újabb szükséges.

A Megosztás lap segítségével gyorsan küldhet tartalmat egy másik alkalmazásból az Obsidianba:
1. Egy másik alkalmazásban koppintson a **Megosztás** gombra.
2. Válassza az **Obsidian** lehetőséget.
3. Válasszon egy Helyet.
4. Tekintse át vagy szerkessze a rögzített tartalmat.
5. Koppintson a **Mentés** gombra.

![[ios-share-sheet-extension.png|400]]

### Helyek

A Helyek segítségével eldöntheti, hová kerüljön a megosztott tartalom a mentés előtt.

A Helyek a következőkbe rögzíthetnek:
- **Új jegyzet** — Új jegyzet létrehozása egy széfben vagy mappában.
- **Napi jegyzet** — Tartalom hozzáfűzése vagy beszúrása a mai napi jegyzetbe.
- **Könyvjelzőzött jegyzet** — Tartalom hozzáfűzése vagy beszúrása egy könyvjelzőzött jegyzetbe.
- **Jegyzet** — Egy meglévő jegyzet kiválasztása a széfből.
- **Új könyvjelző** — Megosztott URL mentése az Obsidian könyvjelzőkbe.

![[ios-share-sheet-locations.png|400]]

### Helyek testreszabása

Létrehozhat Helyeket gyakori munkafolyamatokhoz, például cikkek mentéséhez egy beérkezett üzenetek mappába, idézetek hozzáfűzéséhez a napi jegyzethez, vagy hivatkozások hozzáadásához a könyvjelzőkhöz.

A Helyek testreszabásához:

1. Nyissa meg az Obsidiant az iOS Megosztás lapról.
2. Koppintson a jelenlegi Helyre az eszköztárban.
3. Koppintson a **+** gombra új Hely létrehozásához, vagy válasszon egy meglévő Helyet a szerkesztéshez.
4. Válassza ki a széfet, a viselkedést és az opcionális beállításokat.

A `Viselkedés` típusától függően a következő opciókat konfigurálhatja:
- Mappa
- Sablon
- Könyvjelző-csoport
- Hozzáfűzés vagy beszúrás pozíciója
- A megosztott hivatkozások **Teljes szöveget** vagy csak az **URL-t** rögzítsék-e

![[ios-share-sheet-add-location.png|400]]

### Sablon használata megosztáskor

Sablont használhat, amikor tartalmat oszt meg a Megosztás lapon keresztül. A sablonok lehetővé teszik a rögzített webes tartalom formázását olyan részletekkel, mint az oldal címe, szerzője, forrásoldalra és megjelenési dátuma.

Hely beállítása sablonnal:

1. Nyissa meg az Obsidiant az iOS Megosztás lapról.
2. Koppintson a jelenlegi Helyre az eszköztárban.
3. Koppintson a **+** gombra új Hely létrehozásához.
4. Adjon nevet a Helynek.
5. Válasszon egy széfet.
6. Állítsa a **Viselkedés** opciót **Új jegyzet** értékre.
7. Az **Opcionális** résznél koppintson a **Sablon** lehetőségre.
8. Válasszon egy jegyzetet a széfből sablonként.
9. Koppintson a **Mentés** gombra a Hely mentéséhez.

![[ios-share-sheet-set-template.png|400]]

Amikor egy hivatkozást oszt meg ezzel a Hellyel, az Obsidian először a sablont alkalmazza, majd hozzáadja a megosztott tartalmat.

Támogatott sablon helyőrzők:

| Helyőrző | Leírás |
| --- | --- |
| `{{author}}` | A cikk szerzője |
| `{{description}}` | A cikk leírása vagy összefoglalója |
| `{{domain}}` | A weboldal domain neve |
| `{{favicon}}` | A weboldal faviconjának URL-je |
| `{{image}}` | A cikk fő képének URL-je |
| `{{published}}` | A cikk megjelenési dátuma az alapértelmezett dátumformátumban |
| `{{published: YYYY-MM-DD}}` | Megjelenési dátum egyéni dátumformátummal |
| `{{site}}` | A weboldal neve |
| `{{title}}` | A cikk címe |
| `{{url}}` | A cikk URL-je |
| `{{wordCount}}` | A kinyert tartalom összes szavainak száma |

A szabványos sablon dátum és idő helyőrzőket is használhatja:

| Helyőrző | Leírás |
| --- | --- |
| `{{date}}` | Aktuális dátum |
| `{{date: YYYY-MM-DD}}` | Aktuális dátum egyéni formátummal |
| `{{time}}` | Aktuális idő |
| `{{time: HH:mm}}` | Aktuális idő egyéni formátummal |

## Siri integráció

Siri hangutasításokkal is kommunikálhat az Obsidiannal:

- "Capture using Obsidian"
- "Capture to Obsidian"
- "Open my daily note in Obsidian"
- "Search in Obsidian"

## Spotlight integráció

Amikor az iOS Spotlightban az "Obsidian" kifejezésre keres, gyors műveleteket talál:
- Új jegyzet
- Keresés
- Napi jegyzet

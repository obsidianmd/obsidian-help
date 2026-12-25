---
permalink: keyboard
publish: true
mobile: true
description: 'A mobil szerkesztő eszköztár, formázó billentyűzet és Markdown Gamepad használata és testreszabása.'
---
[[iOS és iPadOS|iOS]]-en és [[Android]]-on az Obsidian egy eszköztárat ad a rendszerbillentyűzet fölé, valamint két billentyűzetet a Markdown szerkesztéséhez:

- A [[#Szerkesztő eszköztára|szerkesztő eszköztára]] hivatkozásokat és mellékleteket szúr be, valamint parancsokat futtat.
- A [[#Formázási billentyűzet|formázási billentyűzet]] szöveget formáz.
- A [[#Markdown Gamepad]] a kurzort mozgatja, szöveget jelöl ki, és blokkokat meg táblázatokat szerkeszt.

## Szerkesztő eszköztára

A szerkesztő eszköztára a billentyűzet feletti gombok sora. Húzza balra vagy jobbra az eszköztárat a további gombok megtekintéséhez.

![[ios-editor-toolbar.png|386]]

Alapértelmezés szerint a következő gombok találhatók rajta:

- ![[lucide-paperclip.svg#icon]] **Melléklet beszúrása** fájlt, rajzot, szkennelést vagy fotót ad hozzá. Lásd: [[Csatolmányok#Melléklet hozzáadása mobilon|Melléklet hozzáadása mobilon]].
- ![[lucide-command.svg#icon]] **Parancsok** kereshető parancslistát nyit meg.
- ![[lucide-link.svg#icon]] **Hivatkozás hozzáadása** [[Belső hivatkozások|belső hivatkozást]] ad hozzá. Nyomja meg és tartsa lenyomva beágyazás vagy külső hivatkozás hozzáadásához.
- ![[lucide-undo-2.svg#icon]] **Visszavonás** és ![[lucide-redo-2.svg#icon]] **Újra** lépéseket tesz vissza és előre a szerkesztések között.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Formázási billentyűzet** megnyitja a [[#Formázási billentyűzet|formázási billentyűzetet]].
- ![[lucide-list-plus.svg#icon]] **Blokk-billentyűzet** megnyitja a [[#Markdown Gamepad]]-et.
- **Helyzetfüggő beállítások** attól függnek, hol áll a kurzor.

### Helyzetfüggő beállítások

Az eszköztár gombokat ad hozzá, amikor a kurzor az alábbi blokkok egyikében áll:

- **Lista** — Az elem behúzása vagy behúzás csökkentése, felfelé vagy lefelé mozgatása, vagy a lista típusának módosítása.
- **Táblázat** — Sorok és oszlopok hozzáadása vagy törlése, vagy egy sor felfelé vagy lefelé mozgatása.
- **Kódblokk** — Nyelv kiválasztása.
- **Felhívás** — Típus kiválasztása.

### A szerkesztő eszköztárának testreszabása

1. Nyissa meg a **[[Beállítások]] → Felület → Szerkesztő eszköztára** menüt.
2. Húzzon egy gombot az áthelyezéséhez, vagy távolítsa el a nem használtakat.
3. Válassza a **Parancs hozzáadása...** lehetőséget egy parancshoz tartozó gomb hozzáadásához.

Egy alapértelmezett gomb visszaállításához válassza ki az **Alapértelmezések** alatt. Az összes módosítás visszavonásához válassza az **Alapértelmezettek visszaállítása** lehetőséget.

### A parancslista testreszabása

A **Parancsok** gomb először a kiválasztott parancsokat listázza, majd a többi futtatható parancsot. A sorrend meghatározásához:

1. Nyissa meg a **[[Beállítások]] → Felület → Szerkesztőparancsok** menüt.
2. A **Parancsok** alatt húzza a parancsokat az átrendezéshez, vagy távolítsa el a nem használtakat.
3. Szerkesztési parancs hozzáadásához válassza ki a **További parancsok** alatt. Bármely más parancs hozzáadásához válassza a **Parancs hozzáadása...** lehetőséget.

## Billentyűzetek közötti váltás

A formázási billentyűzet és a Markdown Gamepad a rendszerbillentyűzet helyére kerül. Jegyzet szerkesztése közben használja a szerkesztő eszköztárában lévő gombokat:

- Válassza a ![[obsidian-icon-upper-lowercase.svg#icon]] gombot a formázási billentyűzet megnyitásához.
- Válassza a ![[lucide-list-plus.svg#icon]] gombot a Markdown Gamepad megnyitásához. A beállításokban ez a gomb **Blokk-billentyűzet** néven szerepel.
- Húzza balra vagy jobbra a billentyűket a két billentyűzet közötti váltáshoz. A Gamepad-en a húzást a padokon kívül kezdje.
- Válassza ugyanazt a gombot újra a rendszerbillentyűzethez való visszatéréshez.

Ha nem látja ezeket a gombokat, [[#A szerkesztő eszköztárának testreszabása|adja vissza őket az eszköztárra]].

## Formázási billentyűzet

Jelöljön ki szöveget, majd válasszon egy billentyűt a formázáshoz. Ha semmi sincs kijelölve, a formázás a kurzornál lévő szóra vagy a következő begépelt szövegre vonatkozik.

![[ios-formatting-keyboard.png|400]]

- **Címsorok** — A sor átalakítása címsorrá, vagy visszaalakítása szöveggé.
- **Szöveg** — Félkövér, dőlt, áthúzott, kód és kiemelés. A kiemelés színét a mellette lévő billentyűvel választhatja ki.
- **Listák** — Pontozott, számozott és feladatlista. Elem behúzása vagy behúzás csökkentése.
- **Hivatkozások** — [[Belső hivatkozások|Belső hivatkozás]] vagy külső hivatkozás hozzáadása. A rendszerbillentyűzet visszatér a gépeléshez.
- **Matematika és lábjegyzetek** — Soron belüli matematika vagy [[Alapvető formázási szintaxis#Lábjegyzetek|lábjegyzet]] hozzáadása.

Válasszon egy kiemelt billentyűt újra a formázás eltávolításához.

## Markdown Gamepad

A Markdown Gamepad játékvezérlőhöz hasonlóan van elrendezve, mindkét oldalon egy paddal és közöttük billentyűkkel.

![[ios-markdown-gamepad.png|400]]

- **Jobb pad** — A kurzor mozgatása fel, le, balra vagy jobbra. Tartsa lenyomva az irányt a folyamatos mozgatáshoz.
- **Bal pad** — A sor felfelé vagy lefelé mozgatása, behúzása vagy behúzás csökkentése.
- **Középső billentyűk** — A sor átalakítása listává vagy idézetté, vagy [[Felhívások|felhívás]], kódblokk, matematikai blokk, beágyazás vagy táblázat beszúrása. A felhívás típusát vagy a kód nyelvét a mellette lévő billentyűvel választhatja ki.
- **Lomtár** — A bekezdés törlése.
- **Kijelölés** — A kijelölés be- vagy kikapcsolása. Ez a billentyű a **Lomtár** mellett található.

### Szöveg kijelölése

Amikor a kijelölés be van kapcsolva, a padok és billentyűk megváltoznak:

![[ios-markdown-gamepad-select.png|400]]

- A bal pad a kijelölés elejét mozgatja, a jobb pad a végét.
- A középső billentyűk kivágnak, másolnak és beillesztenek.
- **Blokk kijelölése** kijelöli a kurzornál lévő blokkot. A billentyű ezután **Mindent kijelöl**-re változik a teljes jegyzethez, majd **Kijelölések törlése** lesz. Táblázatcellában a cella szövegét jelöli ki helyette.
- **Lomtár** törli a kijelölt szöveget.

A kijelölés a billentyűzet bezárásakor is kikapcsol.

### Táblázatok szerkesztése

Amikor a kurzor egy [[Haladó formázási szintaxis#Táblázatok|táblázatban]] áll, a billentyűk táblázatvezérlőkre változnak:

![[ios-markdown-gamepad-table.png|400]]

- **Bal pad** — A sor felfelé vagy lefelé, vagy az oszlop balra vagy jobbra mozgatása.
- **Középső billentyűk** — Sor vagy oszlop hozzáadása, duplikálása vagy törlése, és oszlop balra, középre vagy jobbra igazítása. Válassza ki az aktív igazítást újra a visszaállításhoz.
- **Lomtár** — A táblázat törlése.

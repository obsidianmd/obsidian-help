---
permalink: publish/publish
publish: true
mobile: true
description: 'Ismerd meg, hogyan teheted közzé tartalmaidat az Obsidian Publish segítségével.'
---
Ez az oldal a publikált tartalmak kezelését ismerteti. A webhely stílusának testreszabásáról lásd: [[Webhely testreszabása]].

## Előfeltételek

- Egy Obsidian-fiók. Ha még nincs, [regisztráljon most](https://obsidian.md/auth?returnto=%2Faccount%2Fpublish#signup).
- Aktív Obsidian Publish előfizetés. Ha még nincs, fizessen elő a [fiók irányítópultján](https://obsidian.md/account/publish).
- A **Publikálás** alap bővítmény [[Az Obsidian Publish beállítása#Az Obsidian Publish engedélyezése|engedélyezve]] van.
- Egy [[Webhelyek kezelése#Új webhely létrehozása|Obsidian Publish-webhely]] létre van hozva.

## Jegyzetek publikálása

1. Nyissa meg a [[Parancspaletta|parancspalettát]], és futtassa a **Publikálás: Változtatások publikálása...** parancsot.
2. A **Változtatások publikálása** párbeszédablakban válassza az **ÚJ** lehetőséget az összes még nem publikált jegyzet megtekintéséhez.
3. Jelölje ki a publikálni kívánt jegyzeteket.
4. Válassza a **Publikálás** lehetőséget.

## Jegyzetek publikálásának visszavonása

A jegyzetek a helyi széfben maradnak a publikálás visszavonása után is.

1. Nyissa meg a [[Parancspaletta|parancspalettát]], és futtassa a **Publikálás: Változtatások publikálása...** parancsot.
2. A **Változtatások publikálása** párbeszédablakban válassza a **VÁLTOZATLAN** lehetőséget az összes publikált jegyzet megtekintéséhez.
3. Jelölje ki azokat a jegyzeteket, amelyek publikálását vissza szeretné vonni.
4. Válassza a **Publikálás** lehetőséget.

## Publikált jegyzet frissítése

1. Nyissa meg a [[Parancspaletta|parancspalettát]], és futtassa a **Publikálás: Változtatások publikálása...** parancsot.
2. A **Változtatások publikálása** párbeszédablakban válassza a **MEGVÁLTOZOTT** lehetőséget az utolsó publikálás óta módosított összes jegyzet megtekintéséhez.
3. Jelölje ki a frissíteni kívánt jegyzeteket.
4. Válassza a **Publikálás** lehetőséget.

> [!hint] Az átnevezett vagy eltávolított jegyzetek és képek törlése az Obsidian Publish szolgáltatásból ebben a lépésben történik. Az adatok törléséhez manuálisan kell bejelölnie a jelölőnégyzetet, mivel biztonsági okokból nem kerül automatikusan kiválasztásra.

## Hivatkozott adatok publikálása

Amikor más jegyzetekre mutató hivatkozásokat vagy beágyazott képeket tartalmazó jegyzeteket publikál, törött hivatkozások keletkezhetnek, ha a hivatkozott jegyzeteket nem publikálja szintén. Az **Obsidian Publish** segít ennek megelőzésében azáltal, hogy automatikusan kijelöli a már kiválasztott jegyzetekből hivatkozott médiafájlokat.

Az összes hivatkozott jegyzet felvételéhez válassza a **Hivatkozott elemek hozzáadása** lehetőséget a **Változtatások publikálása** párbeszédablakban.

Publikálás előtt tekintse át a frissített kijelölést, hogy megbizonyosodjon arról, hogy nem tartalmaz olyan adatokat, amelyeket még nem szeretne publikálni.

> [!tip] A **Hivatkozott elemek hozzáadása** funkció figyelembe veszi az [[#Adatok figyelmen kívül hagyása]] részben meghatározott kizárásokat.

## Adatok automatikus kijelölése publikáláshoz

Állítsa be a `publish: true` értéket egy jegyzet [[Tulajdonságok]] között, hogy automatikusan bekerüljön a publikálásra váró új vagy módosított jegyzetek közé.

Megadott mappákban lévő jegyzeteket és hivatkozott képeket is automatikusan kijelölhet, ha **Beleértett** mappákként adja hozzá őket:

1. Nyissa meg a [[Parancspaletta|parancspalettát]], és futtassa a **Publikálás: Változtatások publikálása...** parancsot.
2. Válassza a **Publikálási szűrők kezelése** ![[lucide-filter.svg#icon]] ikont.
3. A **Beleértett mappák** szakaszban válassza a **Kezelés** lehetőséget.
4. Válassza ki a beleérteni kívánt mappákat a javaslatlistából.
5. A mappa felkerül a beleértett listára.
6. Ha végzett, válassza a **Kész** lehetőséget.

### Adatok figyelmen kívül hagyása

Egy jegyzet figyelmen kívül hagyásához az Obsidian Publish-ben állítsa be a `publish: false` értéket a jegyzet [[Tulajdonságok]] között. A jegyzet többé nem jelenik meg a publikálható jegyzetek listájában.

Megadott mappákban lévő jegyzeteket és képeket is automatikusan figyelmen kívül hagyhat, ha **Kizárt** mappákként adja hozzá őket:

1. Nyissa meg a [[Parancspaletta|parancspalettát]], és futtassa a **Publikálás: Változtatások publikálása...** parancsot.
2. Válassza a **Publikálási szűrők kezelése** ![[lucide-filter.svg#icon]] ikont.
3. A **Kizárt mappák** szakaszban válassza a **Kezelés** lehetőséget.
4. Válassza ki a kizárni kívánt mappákat a javaslatlistából.
5. A mappa felkerül a kizárt listára.
6. Ha végzett, válassza a **Kész** lehetőséget.

> [!note] A `publish: true` felülírja a kizárt mappákat
> Ha egy fájlban a `publish: true` van beállítva, akkor is publikálásra kerül, ha kizárt mappában vagy szűrőben található. Ennek oka, hogy a `publish: true` pontosabb szabályozást biztosít.

---
permalink: import/bear
cssclasses:
  - soft-embed
---
Az Obsidian lehetővé teszi, hogy könnyedén áttelepítsd jegyzeteidet a Bearből az [[Importáló|Importáló bővítmény]] segítségével. Ez átalakítja Bear-adataidat tartós Markdown fájlokká, amelyeket az Obsidiannal és sok más alkalmazással is használhatsz.

## Adatok exportálása a Bearből

Az Obsidian a Bear `.bear2bk` és `ApplicationData.zip` biztonsági mentési formátumát is támogatja.

### iOS

1. Nyisd meg a Beart.
2. Lépj a **Beállítások** → **Speciális** → **Alkalmazásadatok megosztása** menüpontra.
3. Válaszd ki a biztonsági mentés fájl helyét.
4. Most egy `ApplicationData.zip` fájlod van, amely tartalmazza az összes jegyzetedet.

### macOS

1. Nyisd meg a Beart.
2. Lépj a **Fájl** → **Jegyzetek biztonsági mentése** menüpontra.
3. Válaszd ki a biztonsági mentés fájl helyét.
4. Kattints a **Jegyzetek exportálása** gombra.
5. Most egy `.bear2bk` fájlod van, amely tartalmazza az összes jegyzetedet.

## Bear-adatok importálása az Obsidianba

Szükséged lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthetsz](obsidian://show-plugin?id=obsidian-importer).

1. Nyisd meg a **[[Beállítások]]** menüt.
2. Lépj a **Közösségi bővítmények** részhez, és [telepítsd az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezd az Importáló bővítményt.
4. Nyisd meg az Importálót a Beállításokból vagy a [[Parancspaletta|parancspalettáról]].
5. A **Fájlformátum** alatt válaszd a **Bear (.bear2bk, .zip)** lehetőséget.
6. Válaszd ki a Bear biztonsági mentés fájl helyét.
7. Kattints az **Importálás** gombra a létrehozott sablon áttekintéséhez és a jegyzeteidből vett példák előnézetének megtekintéséhez.
8. Kattints ismét az **Importálás** gombra, és várd meg, amíg az importálás befejeződik.

## Sablonok

Az [[Importáló sablonok|Importáló sablonokkal]] teljes mértékben beállíthatod, hogyan történjen a Bear-adataid importálása.

![[Importáló sablonok#Változók]]

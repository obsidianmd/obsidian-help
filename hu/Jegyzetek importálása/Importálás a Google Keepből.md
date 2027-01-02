---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Az Obsidian lehetővé teszi, hogy könnyedén átvidd jegyzeteidet a Google Keepből az [[Importáló|Importáló bővítmény]] segítségével. Ez a Google Keep adataidat tartós Markdown fájlokká alakítja, amelyeket az Obsidiannal és sok más alkalmazással is használhatsz.

## Adatok exportálása a Google Keepből

1. Menj a [Google Takeout](https://takeout.google.com/settings/takeout) oldalra, és jelentkezz be a Google-fiókodba.
2. Kattints a **Kijelölések törlése** gombra a jobb felső sarokban.
3. Görgess lefelé, és válaszd ki a **Keep** elemet a listából.
4. Görgess le az oldal aljára, és kattints a **Következő lépés** gombra.
5. A következő képernyőn kattints az **Exportálás létrehozása** gombra.
6. Töltsd le a `.zip` fájlt, amint elérhetővé válik.

## Google Keep adatok importálása az Obsidianba

Szükséged lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthetsz](obsidian://show-plugin?id=obsidian-importer).

1. Nyisd meg a **[[Beállítások]]** menüt.
2. Menj a **Közösségi bővítmények** részhez, és [telepítsd az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezd az Importáló bővítményt.
4. Nyisd meg az Importálót a Beállításokban vagy a [[Parancspaletta]] segítségével.
5. A **Fájlformátum** alatt válaszd a **Google Keep (.zip)** lehetőséget.
6. Válaszd ki a `.zip` fájl helyét.
7. Kattints az **Importálás** gombra a létrehozott sablon áttekintéséhez és a jegyzeteidből vett példák előnézetének megtekintéséhez.
8. Kattints újra az **Importálás** gombra, és várd meg, amíg az importálás befejeződik.

## Korlátozások

- Minden ellenőrzőlista legfelső szintű elemként kerül importálásra, mert a Google Keep nem exportálja a behúzási információkat.
- A jegyzetekhez tartozó emlékeztetők és felhasználó-hozzárendelések nem kerülnek importálásra, mivel ezeket a funkciókat az Obsidian nem támogatja.


## Sablonok

Az [[Importáló sablonok|Importáló sablonok]] segítségével teljes mértékben testreszabhatod, hogyan történjen a Google Keep-adatok importálása.

![[Importáló sablonok#Változók]]

A Google Keep ezenkívül változókat biztosít az eredeti szöveghez, a listákhoz, a címkékhez, a mellékletekhez, a színekhez, a megosztási adatokhoz, a feladatokhoz, a megjegyzésekhez és a jegyzet állapotához.

| Változó           | Leírás                                                |
| ----------------- | ----------------------------------------------------- |
| `{{isArchived}}`  | Archiválva van-e a jegyzet.                            |
| `{{isPinned}}`    | Ki van-e tűzve a jegyzet.                              |
| `{{isTrashed}}`   | A Lomtárban van-e a jegyzet.                           |
| `{{color}}`       | A Google Keepben használt szín neve.                  |
| `{{labels}}`      | Címkerekordok tömbje.                                  |
| `{{sharees}}`     | Azoknak a személyeknek a tömbje, akikkel megosztották a jegyzetet. |
| `{{annotations}}` | A hivatkozásokhoz tartozó megjegyzésrekordok tömbje.    |

Az eredeti Google Keep-cím a `{{source.title}}` változóban érhető el. A közös `{{title}}` változó az importált jegyzet címét tartalmazza.

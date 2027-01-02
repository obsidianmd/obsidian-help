---
permalink: import/textbundle
cssclasses:
  - soft-embed
---
Az Obsidian lehetővé teszi [Textbundle](https://textbundle.org/) fájlok egyszerű importálását a hivatalos [[Importáló|Importáló bővítmény]] segítségével.

Ha egy adott alkalmazásból importálsz jegyzeteket, érdemes először átnézni az [[Importáló|Importáló bővítmény]] által támogatott alkalmazások listáját, hogy ellenőrizd, létezik-e olyan specifikus konverter, amely jobban megőrzi az áttelepítendő adatokat.

A Textbundle formátum Markdown szöveget és az összes hivatkozott képet egyetlen fájlba csomagolja, így egyszerűbb módot biztosít az adatok kimentésére egy zárt alkalmazásból. A Textbundle exportot [számos alkalmazás](https://textbundle.org/) támogatja, többek között az Agenda, Craft, Taio, Ulysses, Zettlr és mások.

## Textbundle fájlok importálása az Obsidianbe

Szükséged lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthetsz](obsidian://show-plugin?id=obsidian-importer).

1. Nyisd meg a **[[Beállítások]]** menüt.
2. Lépj a **Közösségi bővítmények** menüpontra, és [telepítsd az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezd az Importáló bővítményt.
4. Nyisd meg az Importálót a Beállításokból vagy a [[Parancspaletta]] segítségével.
5. A **Fájlformátum** alatt válaszd a **Textbundle (.textbundle, .textpack)** lehetőséget.
6. Válaszd ki a Textbundle vagy Textpack fájljaid helyét. A zip fájlok is támogatottak.
7. Kattints az **Importálás** gombra a létrehozott sablon és a jegyzeteidből készült előnézeti példák áttekintéséhez.
8. Kattints ismét az **Importálás** gombra, és várd meg, amíg az importálás befejeződik.

## Az importált jegyzetek testreszabása

Az importálás megkezdése előtt az Importáló előnézetet jelenít meg a kiválasztott Textbundle fájlok alapján. Szerkesztheted a létrehozott sablont, vagy választhatsz egy Markdown-sablont a széfedből. Lásd az [[Importáló sablonok]] oldalt.

## Hibaelhárítás

### Nincsenek kiválasztott fájlok az importáláshoz

A Textbundle importálás egyszerre csak egy Textbundle fájlt tud importálni, és csak Mac eszközökön. Ehelyett tömörítsd az összes importálni kívánt Textbundle fájlt egyetlen .zip fájlba, és importáld azt bármely eszközről.

## Sablonok

Az [[Importáló sablonok|Importáló sablonok]] segítségével teljes mértékben beállíthatod, hogyan történjen az adataid importálása.

![[Importáló sablonok#Változók]]

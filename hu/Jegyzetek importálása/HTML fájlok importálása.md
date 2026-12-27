---
permalink: import/html
cssclasses:
  - soft-embed
---
Az Obsidian lehetővé teszi egyedi HTML fájlok és teljes, HTML fájlokat tartalmazó mappák egyszerű importálását a hivatalos [[Importáló|Importáló bővítmény]] segítségével. Ez akkor hasznos, ha teljes weboldalakat szeretne [[Obsidian Flavored Markdown|Markdown]] formátumban menteni, vagy ha olyan eszközből szeretne adatokat importálni, amely HTML formátumba exportál.

Ha egy adott alkalmazásból importál jegyzeteket, érdemes először átnéznie az [[Importáló|Importáló bővítmény]] által támogatott alkalmazások listáját, hogy ellenőrizze, létezik-e olyan specifikus konverter, amely jobban megőrzi az áttelepítendő adatokat.

## HTML adatok importálása az Obsidianbe

Szüksége lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthet](obsidian://show-plugin?id=obsidian-importer).

1. Nyissa meg a **[[Beállítások]]** menüt.
2. Lépjen a **Közösségi bővítmények** részhez, és [telepítse az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezze az Importáló bővítményt.
4. Nyissa meg az Importálót a Beállításokban vagy a [[Parancspaletta]] segítségével.
5. A **Fájlformátum** alatt válassza a **HTML (.html)** lehetőséget.
6. Válassza ki a HTML fájlok vagy mappák helyét.
7. Kattintson az **Importálás** gombra a létrehozott sablon áttekintéséhez és a fájljaiból származó példák előnézetének megtekintéséhez.
8. Kattintson ismét az **Importálás** gombra, és várja meg, amíg az importálás befejeződik.

### Importálási beállítások

- **Melléklet méretkorlát**: A megadott méretnél nagyobb mellékletek importálásának kihagyása.
- **Minimális képméret**: A megadott méretnél bármely dimenzióban kisebb képek importálásának kihagyása. Használható ikonok és logók kihagyásához.

## Sablonok

Az [[Importáló sablonok|Importáló sablonok]] segítségével teljes mértékben testreszabhatja az adatok importálásának módját.

![[Importáló sablonok#Változók]]

A HTML-importálás emellett az [[Bevezetés az Obsidian Web Clipper használatába|Obsidian Web Clipper]] számos változóját is elérhetővé teszi:

| Változó | Leírás |
| --- | --- |
| `{{author}}` | Az oldal szerzője. |
| `{{contentHtml}}` | Az oldal kinyert tartalma HTML formátumban. |
| `{{description}}` | Az oldal leírása vagy kivonata. |
| `{{domain}}` | Az oldal domainneve. |
| `{{favicon}}` | A webhelyikon URL-je. |
| `{{fullHtml}}` | A teljes oldal feldolgozatlan HTML-kódja. |
| `{{image}}` | A közösségi megosztáshoz használt kép URL-je. |
| `{{language}}` | Az oldal nyelve. |
| `{{published}}` | A közzététel dátuma, amely a `date` szűrővel formázható. |
| `{{site}}` | A webhely neve vagy a kiadó. |
| `{{url}}` | Az importált dokumentumban szereplő forrás URL-je, ha elérhető. |
| `{{words}}` | Szavak száma. |

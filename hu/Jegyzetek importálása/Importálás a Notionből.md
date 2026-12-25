---
permalink: import/notion
cssclasses:
  - soft-embed
---
Az Obsidian lehetővé teszi, hogy könnyedén átköltöztesd adataidat a Notionből az [[Importáló|Importáló bővítmény]] segítségével. Ez a Notion-munkaterületedet tartós Markdown fájlokká alakítja, amelyeket offline is használhatsz az Obsidiannel és sok más alkalmazással.

Az Obsidian két módszert kínál a Notion adataid importálására:

1. A **Notion fiók (ajánlott)** közvetlenül csatlakozik a munkaterületedhez, és lehetővé teszi az adatbázisok és képletek megőrzését, amelyek [[Bevezetés a Bázisokba|Bázisokká]] konvertálódnak. Notion integrációs tokent és internetkapcsolatot igényel.
2. A **fájl importálás** a Notion `.zip` exportfájljait használja. Nem őrzi meg az adatbázisokat, de nem igényel API tokent vagy internetkapcsolatot.

## Importált oldalak testreszabása

Mindkét importálási módszer előnézetet mutat az importálás megkezdése előtt. Szerkesztheted a generált sablont, vagy választhatsz egy Markdown sablont a széfedből. Az olyan beállítások, mint a borító és az adatbázis-tulajdonságok nevei, frissítik az előnézetben megjelenített generált tulajdonságokat. Lásd: [[Importáló sablonok]].

## Importálás a Notion fiókodból

### Notion API hozzáférési token létrehozása

A Notion adatainak API-n keresztüli eléréséhez hozzáférési tokenre van szükséged. Ez a lépés körülbelül két percet vesz igénybe.

A token egy hosszú szám- és betűsorozat, amely jellemzően `ntn_...`-nel kezdődik, és lehetővé teszi az adataid letöltését a Notionből.

1. Jelentkezz be a [Notion Connections](https://app.notion.com/developers/connections) irányítópultra.
2. Válaszd az **Új kapcsolat** lehetőséget.
	1. Adj nevet a kapcsolatodnak, pl. "Personal". Bármilyen nevet használhatsz.
	2. Válaszd a **Hozzáférési token** lehetőséget hitelesítési módszerként.
	3. Válaszd ki az exportálni kívánt munkaterületet a **Telepíthető itt** mezőben.

![[notion-integration.png#interface]]

3. Kattints a **Kapcsolat létrehozása** gombra.
4. A **Konfigurálás** lapon az API tokened elérhető a **Hozzáférési token** mezőben.
5. Válaszd a **Megjelenítés**, majd a **Másolás** lehetőséget.
6. Mentsd el a tokent biztonságos helyre, például a jelszókezelődbe.

![[notion-token.png#interface]]

Ezután adj hozzáférést a kapcsolatodnak azokhoz a Notion oldalakhoz és adatbázisokhoz, amelyeket importálni szeretnél.

1. Lépj az imént létrehozott kapcsolat **Hozzáférés a tartalomhoz** lapjára.
2. Add hozzá az importálni kívánt oldalakat és adatbázisokat.

![[notion-content.png#interface]]

Most már konvertálhatod az adataidat az Obsidian Importáló segítségével.

### Notion adatok importálása API-n keresztül

Szükséged lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthetsz](obsidian://show-plugin?id=obsidian-importer).

1. Nyisd meg a **[[Beállítások]]** menüt.
2. Lépj a **Közösségi bővítmények** részhez, és [telepítsd az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezd az Importáló bővítményt.
4. Nyisd meg az Importálót a Beállításokban vagy a [[Parancspaletta]] segítségével.
5. A **Fájlformátum** alatt válaszd a **Notion (API)** lehetőséget.
6. Az **API token** mezőnél kattints az **Összekapcsolás...** gombra egy új titok hozzáadásához. Az **Azonosító** mezőben adj neki egy nevet, például `notion`, a **Titok** mezőbe pedig illeszd be a Notionből származó **Hozzáférési token** értékét.
7. Kattints a **Betöltés** gombra az importálni kívánt adatbázisok és oldalak kiválasztásához.
8. Tekintsd át és szerkeszd az importálási beállításokat.
9. Válaszd az **Importálás** lehetőséget a generált sablon áttekintéséhez és az oldalaidból származó példák előnézetéhez.
10. Válaszd ismét az **Importálás** lehetőséget, és várd meg, amíg az importálás befejeződik.

### Korlátozások

> [!info] Az API importálás új funkció
> A Notion API importáló új funkció. A Notion munkaterületek összetettsége miatt előfordulhat, hogy egyes szélső esetek nem lettek figyelembe véve. Ha problémákat tapasztalsz a konvertálás során, [küldj hibajelentést](https://github.com/obsidianmd/obsidian-importer/issues), hogy javíthassuk.

A Notion API sebességkorlátai miatt a nagy munkaterületek importálása jelentős időt vehet igénybe. Kérjük, légy türelmes.

A Notion API korlátai miatt egyes adatok nem érhetők el vagy nem konvertálhatók:

- A táblákon kívüli adatbázis-nézetek nem kerülnek importálásra, és a táblák nem őrzik meg a szűrőiket, rendezéseiket vagy alcsoportjaikat.
- Többértékű kiválasztás, személy vagy reláció tulajdonság szerint csoportosított táblán a több értékkel rendelkező kártya egyetlen oszlopba kerül az értékek adott kombinációjához.
- A [hivatkozott adatforrások](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) nem kerülnek importálásra: *"A Notion API jelenleg nem támogatja a hivatkozott adatforrásokat. Az adatbázis integrációddal való megosztásakor győződj meg róla, hogy az tartalmazza az eredeti adatforrást!"*
- `People` függvények: `name()` és `email()`
- `Text` függvények: `style()` és `unstyle()`

Ezenkívül az Importáló a következő módosításokat végzi:

- Az aloldalak vagy adatbázisok nélküli oldalak `[fájlnév].md` formátumban kerülnek importálásra a `[fájlnév]/[fájlnév].md` helyett.
- Az adatbázisok mindig `[adatbázis neve]` nevű mappákként jelennek meg, amelyekben egy `[adatbázis neve].base` fájl található. A bázis tartalmaz egy táblázat nézetet minden tulajdonsággal, valamint az Obsidian 1.14 és újabb verzióiban egy [[Kanban nézet|Kanban nézetet]] minden Notion táblához, ugyanazon tulajdonság szerinti csoportosítással.

## Notion fájlok importálása (.zip)

A fájl importálás egy alternatív módszer a Notion adataid importálására. Ez a módszer nem őrzi meg az adatbázisokat, de nem igényel API tokent vagy internetkapcsolatot.

### Adatok exportálása a Notionből

Az adataid importálásra való előkészítéséhez exportálnod kell a teljes munkaterületedet a Notion HTML exportálási formátumával. Javasoljuk, hogy ne használd a Notion Markdown exportálását, mivel az fontos adatokat hagy ki. A munkaterület teljes tartalmának exportálásához rendszergazdai hozzáféréssel kell rendelkezned a Notion munkaterülethez.

1. Lépj a **Beállítások** menübe a Notion oldalsáv tetején.
2. A **Munkaterület** alatt válaszd az **Általános** lehetőséget.
3. Keresd meg és válaszd a **Munkaterület teljes tartalmának exportálása** lehetőséget.
4. Az **Exportálási formátum** alatt válaszd a **HTML** formátumot.
5. Válaszd a **Minden tartalom belefoglalása** lehetőséget.
6. Engedélyezd a **Mappák létrehozása az aloldalakhoz** opciót.
7. E-mailben vagy közvetlenül a böngészőben kapsz egy `.zip` fájlt.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Notion .zip fájl importálása

Szükséged lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthetsz](obsidian://show-plugin?id=obsidian-importer).

1. Nyisd meg a **[[Beállítások]]** menüt.
2. Lépj a **Közösségi bővítmények** részhez, és [telepítsd az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezd az Importáló bővítményt.
4. Nyisd meg az Importálót a Beállításokban vagy a [[Parancspaletta]] segítségével.
5. A **Fájlformátum** alatt válaszd a **Notion (.zip)** lehetőséget.
6. Válaszd ki az importálni kívánt Notion fájlokat tartalmazó `.zip` fájlt. *Javasolt az összes Notion tartalmat egyszerre importálni, hogy a belső hivatkozások helyesen feloldhatók legyenek.*
7. _Opcionálisan_ válassz ki egy mappát az importáláshoz. A Notion oldalaid és adatbázisaid ebbe a mappába kerülnek beágyazásra.
8. Engedélyezd a **Szülőoldalak mentése almappákba** opciót a Notion struktúra megtartásához. *Megjegyzés: a Notionban lehet tartalmat írni mappákba, ez az Obsidianban nem lehetséges, ezért ezek az oldalak aloldalként kerülnek hozzáadásra a mappa alá.*
9. Válaszd az **Importálás** lehetőséget a generált sablon áttekintéséhez és az oldalaidból származó példák előnézetéhez.
10. Válaszd ismét az **Importálás** lehetőséget, és várd meg, amíg az importálás befejeződik.

### Hibaelhárítás

Ha problémákba ütközöl a Notionből történő importálás során:

- Győződj meg róla, hogy a Notionban **HTML** exportálási formátumot használsz, **nem Markdown**-t.
- Ha az Obsidian lefagyni látszik az importálás során, tiltsd le a közösségi bővítményeket, és próbáld újra.

Más problémába ütköztél? Keress [az Importáló tárházban](https://github.com/obsidianmd/obsidian-importer/issues), hogy mások tapasztalták-e már.

#### Nagy munkaterületek importálása

Ha több gigabájtnyi adatot tartalmazó munkaterületet importálsz, a Notionból exportált fájl beágyazott `.zip` fájlokat tartalmazhat. Ebben az esetben az alábbi importálási hibaüzenetet láthatod:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Ha ezt a hibát látod, csomagold ki a Notionból származó fájlt, majd importáld a beágyazott `Export-{id}-Part-1.zip` fájlokat.

## Sablonok

Az [[Importáló sablonok|Importáló sablonok]] segítségével teljes mértékben konfigurálhatod, hogyan kerüljenek importálásra a Notion adataid.

![[Importáló sablonok#Változók]]

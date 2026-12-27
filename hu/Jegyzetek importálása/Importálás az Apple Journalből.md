---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Az Obsidian lehetővé teszi, hogy könnyedén átállítsd a naplóbejegyzéseidet az Apple Journalből az [[Importáló|Importáló bővítmény]] segítségével. Ez a naplóidat tartós Markdown fájlokká alakítja, amelyeket az Obsidiannel és sok más alkalmazással is használhatsz.

## Adatok exportálása az Apple Journalből

### iPhone-on
Kövesd a [Bejegyzések nyomtatása és exportálása a Journal alkalmazásban iPhone-on](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806) utasításait:

1. Nyisd meg a Journal alkalmazást az iPhone-odon.
2. Válassz egy naplót, vagy koppints a Minden bejegyzés lehetőségre.
3. Koppints a Továbbiak gombra a képernyő tetején.
4. Koppints az Exportálás lehetőségre, majd válaszd az Exportálás opciót.
5. Válassz egy helyet, majd koppints a Kijelölve gombra.

### Mac-en (Tahoe)
Kövesd a [Bejegyzések nyomtatása és exportálása a Journal alkalmazásban Mac-en](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a) utasításait:

1. Nyisd meg a Journal alkalmazást a Mac-eden.
2. Menj a Fájl > Exportálás menüpontba, majd válaszd az Exportálás opciót.

## Apple Journal adatok importálása az Obsidianbe

Szükséged lesz a hivatalos Obsidian [[Importáló]] bővítményre, amelyet [itt telepíthetsz](obsidian://show-plugin?id=obsidian-importer).

1. Nyisd meg a **[[Beállítások]]** menüt.
2. Menj a **Közösségi bővítmények** részhez, és [telepítsd az Importálót](obsidian://show-plugin?id=obsidian-importer).
3. Engedélyezd az Importáló bővítményt.
4. Nyisd meg az Importálót a Beállításokban vagy a [[Parancspaletta|parancspaletta]] segítségével.
5. A **Fájlformátum** alatt válaszd az **Apple Journal (HTML Export)** lehetőséget.
6. Az **Importálandó fájlok** mezőben válaszd ki az exportált adatokat tartalmazó mappát, általában az _AppleJournalEntries_ mappát, vagy egyedi fájlokat az _Entries_ mappából.
7. Tekintsd át és szerkeszd a többi importálási beállítást.
8. Válaszd az **Importálás** lehetőséget a létrehozott sablon áttekintéséhez és a bejegyzéseidből vett példák előnézetének megtekintéséhez.
9. Válaszd ismét az **Importálás** lehetőséget, és várd meg, amíg az importálás befejeződik.

## Sablonok

Az [[Importáló sablonok|Importáló sablonok]] segítségével teljes mértékben testre szabhatod az Apple Journal-adatok importálását.

![[Importáló sablonok#Változók]]

Ha a **Metaadatok hozzáadása** beállítás engedélyezve van, az Apple Journal metaadatai [[Tulajdonságok|tulajdonságokká]] alakulnak. A bejegyzéstől függően ilyen lehet a `state-of-mind`, a `contact`, a `location`, a `motion-activity`, a `third-party-media` és a `workout-route`.

Ezeket a metaadatokat a `properties` változóval érheted el. Egy helyhez például használd a `{{properties.location}}` kifejezést, egy lelkiállapothoz pedig a `{{properties["state-of-mind"]}}` kifejezést.

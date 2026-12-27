---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje jednoducho migrovať záznamy z denníka Apple Journal pomocou [[Importér|pluginu Importér]]. Tým sa vaše denníkové záznamy prevedú na odolné Markdown súbory, ktoré môžete používať s Obsidian a mnohými ďalšími aplikáciami.

## Export dát z Apple Journal

### Na iPhone
Postupujte podľa pokynov pre [Tlač a export záznamov v Journal na iPhone](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Prejdite do aplikácie Journal na vašom iPhone.
2. Vyberte denník alebo klepnite na Všetky záznamy.
3. Klepnite na tlačidlo Viac v hornej časti obrazovky.
4. Klepnite na Export, potom vyberte Export.
5. Vyberte umiestnenie a potom klepnite na tlačidlo Vybrané.

### Na Macu (Tahoe)
Postupujte podľa pokynov pre [Tlač a export záznamov v Journal na Macu](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Prejdite do aplikácie Journal na vašom Macu.
2. Prejdite na Súbor > Export, potom vyberte Export.

## Import dát z Apple Journal do Obsidian

Budete potrebovať oficiálny plugin Obsidian [[Importér]], ktorý môžete [nainštalovať tu](obsidian://show-plugin?id=obsidian-importer).

1. Otvorte **[[Nastavenia]]**.
2. Prejdite na **Komunitné pluginy** a [nainštalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapnite plugin Importér.
4. Otvorte Importér v Nastaveniach alebo pomocou [[Paleta príkazov|palety príkazov]].
5. V časti **Formát súboru** vyberte **Apple Journal (HTML Export)**.
6. V časti **Súbory na import** vyberte priečinok s exportovanými dátami, zvyčajne _AppleJournalEntries_, alebo jednotlivé súbory z _Entries_.
7. Skontrolujte a upravte ostatné možnosti importu.
8. Vyberte **Importovať** a skontrolujte vygenerovanú šablónu a náhľady ukážok z vašich záznamov.
9. Znova vyberte **Importovať** a počkajte, kým sa import dokončí.

## Šablóny

Pomocou [[Šablóny importéra|šablón importéra]] môžete podrobne nastaviť, ako sa vaše dáta z Apple Journal importujú.

![[Šablóny importéra#Premenné]]

Keď je zapnutá možnosť **Pridať metadáta ako frontmatter**, metadáta z Apple Journal sa prevedú na [[Úprava a formátovanie/Vlastnosti|vlastnosti]]. Podľa záznamu môžu zahŕňať `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` a `workout-route`.

K týmto metadátam získate prístup pomocou premennej `properties`. Napríklad pre polohu použite `{{properties.location}}` a pre náladu `{{properties["state-of-mind"]}}`.

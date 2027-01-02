---
permalink: import/apple-journal
cssclasses:
  - soft-embed
---
Obsidian laat je eenvoudig je dagboeknotities migreren vanuit Apple Journal met behulp van de [[Importeren|Importer-plug-in]]. Hiermee worden je dagboeknotities omgezet naar duurzame Markdown-bestanden, die je kunt gebruiken met Obsidian en vele andere apps.

## Je gegevens exporteren vanuit Apple Journal

### Op iPhone
Volg de instructies voor [Items afdrukken en exporteren in Dagboek op de iPhone](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Ga naar de Dagboek-app op je iPhone.
2. Kies een dagboek of tik op Alle items.
3. Tik op de knop Meer bovenaan het scherm.
4. Tik op Exporteren en kies vervolgens Exporteren.
5. Kies een locatie en tik op de knop Geselecteerd.

### Op Mac (Tahoe)
Volg de instructies voor [Items afdrukken en exporteren in Dagboek op de Mac](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Ga naar de Dagboek-app op je Mac.
2. Ga naar Bestand > Exporteren en kies vervolgens Exporteren.

## Apple Journal-gegevens importeren in Obsidian

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Activeer de Importer-plug-in.
4. Open Importer in Instellingen of via het [[Opdrachtenpaneel]].
5. Kies onder **Bestandsopmaak** de optie **Apple Journal (HTML Export)**.
6. Selecteer bij **Te importeren bestanden** de map met geëxporteerde gegevens, meestal _AppleJournalEntries_, of individuele bestanden uit _Entries_.
7. Controleer en bewerk de overige importopties.
8. Selecteer **Importeren** om het gegenereerde sjabloon te bekijken en voorbeelden van je dagboeknotities te zien.
9. Selecteer opnieuw **Importeren** en wacht tot het importeren voltooid is.

## Sjablonen

Gebruik [[Importeur-sjablonen|Importeur-sjablonen]] om volledig te configureren hoe je Apple Journal-gegevens worden geïmporteerd.

![[Importeur-sjablonen#Variabelen]]

Als **Metagegevens toevoegen als frontmatter** is ingeschakeld, worden de metagegevens van Apple Journal omgezet in [[Eigenschappen|eigenschappen]]. Afhankelijk van de dagboeknotitie kunnen dit onder meer `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` en `workout-route` zijn.

Gebruik de variabele `properties` om deze metagegevens op te vragen. Gebruik bijvoorbeeld `{{properties.location}}` voor een locatie of `{{properties["state-of-mind"]}}` voor een gemoedstoestand.

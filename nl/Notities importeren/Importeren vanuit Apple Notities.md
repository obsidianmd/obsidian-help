---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian maakt het eenvoudig om je notities vanuit Apple Notities te migreren met behulp van de [[Importeren|Importer-plug-in]]. Hiermee worden je Apple Notities-gegevens geconverteerd naar duurzame Markdown-bestanden die je kunt gebruiken met Obsidian en vele andere apps.

Momenteel ondersteunt Importer alleen het migreren vanuit Apple Notities op macOS. Het is nog niet beschikbaar op iOS.

## Apple Notities-gegevens importeren in Obsidian

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Activeer de Importer-plug-in.
4. Open Importer via Instellingen of het [[Opdrachtenpaneel]].
5. Kies onder **Bestandsopmaak** de optie **Apple Notes**.
6. Selecteer **Importeren**.
7. Selecteer **Openen** in de pop-up die verschijnt met de titel `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Controleer het gegenereerde sjabloon en bekijk voorbeelden uit je notities.
9. Selecteer **Importeren** en wacht tot het importeren is voltooid.

## Geïmporteerde notities aanpassen

Voordat het importeren begint, toont Importer een voorbeeld op basis van je selectie in Apple Notities. Je kunt het gegenereerde sjabloon, de eigenschappen en de naam van de notitie bewerken of een Markdown-sjabloon uit je kluis kiezen. Zie [[Importeur-sjablonen]].

## Ondersteunde inhoud

De Obsidian Importer-plug-in ondersteunt vrijwel alle inhoudstypen van Apple Notities. Dit omvat tabellen, afbeeldingen, tekeningen, scans, PDF's en koppelingen die zijn geïntroduceerd in iOS 17.

> [!Warning]
> Met een wachtwoord beveiligde notities zijn door Apple versleuteld en moeten daarom worden ontgrendeld voordat ze geïmporteerd worden. Vergrendelde notities worden overgeslagen.

### Scans

Apple slaat scans op in verschillende formaten, afhankelijk van hoe ze zijn gemaakt. Om de originele gegevens te behouden, worden ze op verschillende manieren geëxporteerd.

* Scans die zijn gemaakt of bekeken op oudere versies van macOS of iOS worden geëxporteerd als een reeks niet-bijgesneden afbeeldingen.
* Scans die zijn gemaakt of bekeken op nieuwere versies van macOS of iOS worden meestal geëxporteerd als bijgesneden afbeeldingen.
* Scans die zijn bewerkt met de functies die in iOS 17 zijn geïntroduceerd, worden meestal geëxporteerd als PDF's.

## Sjablonen

Gebruik [[Importeur-sjablonen|Importeur-sjablonen]] om volledig te configureren hoe je Apple Notities-gegevens worden geïmporteerd.

![[Importeur-sjablonen#Variabelen]]

Apple Notities biedt daarnaast de volgende variabele.

| Variabele      | Beschrijving                      |
| -------------- | --------------------------------- |
| `{{isPinned}}` | Of de notitie is vastgemaakt.     |

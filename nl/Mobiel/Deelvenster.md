---
permalink: share-sheet
description: Leg inhoud vast van webpagina's en andere apps in je Obsidian-kluis met behulp van het Deelvenster.
---
Obsidian's [[Deelvenster]] laat je inhoud vastleggen van webpagina's. Het werkt ook met apps zoals YouTube en andere sociale netwerken.

## iOS

> [!note]
> - Het native Deelvenster is beschikbaar op iOS en iPadOS 18 en hoger.
> - De Deelvenster-functies die in dit gedeelte worden beschreven, vereisen Obsidian 1.13.0 of later.

Gebruik het Deelvenster om snel inhoud vanuit een andere app naar Obsidian te sturen:

1. Tik in een andere app op de knop **Delen**.
2. Selecteer **Obsidian**.
3. Kies een Locatie.
4. Bekijk of bewerk de vastgelegde inhoud.
5. Tik op **Opslaan**.

![[ios-share-sheet-extension.png#phone|300]]

### Locaties

Locaties laten je beslissen waar de gedeelde inhoud naartoe moet voordat je deze opslaat.

Locaties kunnen vastleggen naar:

- **Nieuwe notitie** — Maak een nieuwe notitie aan in een kluis of map.
- **Dagelijkse notitie** — Voeg inhoud toe aan het begin of einde van de dagnotitie van vandaag.
- **Bewaarde notitie** — Voeg inhoud toe aan het begin of einde van een bewaarde notitie.
- **Notitie** — Kies een bestaande notitie in je kluis.
- **Nieuwe bladwijzer** — Sla een gedeelde URL op als Obsidian-bladwijzer.

![[ios-share-sheet-locations.png#phone|300]]

### Locaties aanpassen

Je kunt Locaties aanmaken voor veelgebruikte werkstromen, zoals artikelen opslaan in een inbox, citaten toevoegen aan je dagelijkse notitie, of koppelingen toevoegen aan bladwijzers.

Om Locaties aan te passen:

1. Open Obsidian vanuit het iOS-Deelvenster.
2. Tik op de huidige Locatie in de werkbalk.
3. Tik op de **+**-knop om een nieuwe Locatie aan te maken, of selecteer een bestaande Locatie om te bewerken.
4. Kies de kluis, het gedrag en optionele instellingen.

Afhankelijk van het type `Gedrag` kun je opties configureren zoals:

- Map
- Sjabloon
- Bewaar groep
- Positie toevoegen aan begin of einde
- Of gedeelde koppelingen **Volledige tekst** of alleen de **URL** vastleggen

![[ios-share-sheet-add-location.png#phone|300]]

### Een sjabloon gebruiken bij het delen

Je kunt een sjabloon gebruiken bij het delen van inhoud vanuit het Deelvenster. Sjablonen laten je vastgelegde webinhoud opmaken met details zoals de paginatitel, auteur, bronwebsite en publicatiedatum.

Om een Locatie met een sjabloon in te stellen:

1. Open Obsidian vanuit het iOS-Deelvenster.
2. Tik op de huidige Locatie in de werkbalk.
3. Tik op de **+**-knop om een nieuwe Locatie aan te maken.
4. Voer een naam in voor de Locatie.
5. Selecteer een kluis.
6. Stel **Gedrag** in op **Nieuwe notitie**.
7. Tik in het gedeelte **Optioneel** op **Sjabloon**.
8. Selecteer een notitie uit je kluis om als sjabloon te gebruiken.
9. Tik op **Opslaan** om de Locatie op te slaan.

![[ios-share-sheet-set-template.png#phone|300]]

Wanneer je een koppeling deelt met deze Locatie, past Obsidian eerst het sjabloon toe en voegt daarna de gedeelde inhoud toe.

Ondersteunde sjabloon-plaatshouders:

| Plaatshouder | Beschrijving |
| --- | --- |
| `{{author}}` | Auteur van het artikel |
| `{{description}}` | Beschrijving of samenvatting van het artikel |
| `{{domain}}` | Domeinnaam van de website |
| `{{favicon}}` | URL van het favicon van de website |
| `{{image}}` | URL van de hoofdafbeelding van het artikel |
| `{{published}}` | Publicatiedatum van het artikel, in de standaard datumindeling |
| `{{published: YYYY-MM-DD}}` | Publicatiedatum in een aangepast datumformaat |
| `{{site}}` | Naam van de website |
| `{{title}}` | Titel van het artikel |
| `{{url}}` | URL van het artikel |
| `{{wordCount}}` | Totaal aantal woorden in de geëxtraheerde inhoud |

Je kunt ook standaard sjabloon-plaatshouders voor datum en tijd gebruiken:

| Plaatshouder | Beschrijving |
| --- | --- |
| `{{date}}` | Huidige datum |
| `{{date: YYYY-MM-DD}}` | Huidige datum in een aangepast formaat |
| `{{time}}` | Huidige tijd |
| `{{time: HH:mm}}` | Huidige tijd in een aangepast formaat |

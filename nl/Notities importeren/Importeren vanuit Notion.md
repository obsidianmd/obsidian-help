---
permalink: import/notion
cssclasses:
  - soft-embed
---
Met Obsidian kun je eenvoudig je gegevens migreren vanuit Notion met behulp van de [[Importeren|Importer-plug-in]]. Hiermee wordt je Notion-werkruimte geconverteerd naar duurzame Markdown-bestanden die je offline kunt gebruiken met Obsidian en veel andere apps.

Obsidian biedt twee manieren om je Notion-gegevens te importeren:

1. **Notion-account (aanbevolen)** maakt rechtstreeks verbinding met je werkruimte en laat je Databases en formules behouden die worden geconverteerd naar [[Introductie tot Bases|Bases]]. Vereist een Notion-integratietoken en een internetverbinding.
2. **Bestandsimport** gebruikt de `.zip`-exportbestanden van Notion. Behoudt geen Databases, maar vereist geen API-token of internetverbinding.

## Geïmporteerde pagina's aanpassen

Beide importmethoden tonen een voorbeeld voordat de import begint. Je kunt het gegenereerde sjabloon bewerken of een Markdown-sjabloon uit je kluis kiezen. Instellingen zoals de omslag en database-eigenschapnamen werken de gegenereerde eigenschappen bij die in het voorbeeld worden getoond. Zie [[Importeur-sjablonen]].

## Importeren vanuit je Notion-account

### Een Notion API-toegangstoken aanmaken

Om via de API toegang te krijgen tot je Notion-gegevens heb je een toegangstoken nodig. Deze stap duurt ongeveer twee minuten.

Het token is een lange reeks cijfers en letters die doorgaans begint met `ntn_...` waarmee je je gegevens kunt downloaden vanuit Notion.

1. Log in op je [Notion Connections](https://app.notion.com/developers/connections)-dashboard.
2. Kies **Nieuwe verbinding**.
	1. Geef je verbinding een naam, bijv. "Persoonlijk". Elke naam kan worden gebruikt.
	2. Kies **Toegangstoken** als authenticatiemethode.
	3. Kies de werkruimte die je wilt exporteren bij **Installeerbaar in**.

![[notion-integration.png#interface]]

3. Klik op **Verbinding aanmaken**.
4. In het tabblad **Configuratie** is je API-token beschikbaar in het veld **Toegangstoken**.
5. Selecteer **Tonen** en vervolgens **Kopiëren**.
6. Bewaar het token op een veilige plek zoals je wachtwoordmanager.

![[notion-token.png#interface]]

Geef vervolgens je verbinding toegang tot de Notion-pagina's en databases die je wilt importeren.

1. Ga naar het tabblad **Toegang tot inhoud** van de verbinding die je zojuist hebt aangemaakt.
2. Voeg de pagina's en databases toe die je wilt importeren.

![[notion-content.png#interface]]

Je kunt nu je gegevens converteren met Obsidian Importer.

### Je Notion-gegevens importeren via API

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Schakel de Importer-plug-in in.
4. Open Importer via Instellingen of het [[Opdrachtenpaneel]].
5. Selecteer onder **Bestandsindeling** de optie **Notion (API)**
6. Klik onder **API-token** op **Koppelen...** om een nieuw geheim toe te voegen. Geef voor het **ID** een naam op zoals `notion`, en plak voor het **Geheim** je **Toegangstoken** van Notion.
7. Klik op **Laden** om de databases en pagina's te kiezen die je wilt importeren.
8. Bekijk en bewerk de importopties.
9. Selecteer **Importeren** om het gegenereerde sjabloon te bekijken en voorbeelden van je pagina's te bekijken.
10. Selecteer nogmaals **Importeren** en wacht tot de import is voltooid.

### Beperkingen

> [!info] API-import is nieuw
> De Notion API-importer is nieuw. Vanwege de complexiteit van Notion-werkruimtes zijn sommige randgevallen mogelijk niet meegenomen. Als je problemen ondervindt met de conversie, [dien dan een bugrapport in](https://github.com/obsidianmd/obsidian-importer/issues) zodat we het kunnen verbeteren.

Door Notion API-snelheidslimieten kan het importeren van grote werkruimtes aanzienlijke tijd in beslag nemen. Heb geduld.

Door beperkingen in de Notion API zijn sommige gegevens niet beschikbaar of kunnen ze niet worden geconverteerd:

- Databaseweergaven anders dan borden worden niet geïmporteerd, en borden behouden hun filters, sorteringen of subgroepen niet.
- Op een bord gegroepeerd op een meervoudige selectie-, persoon- of relatie-eigenschap, komt een kaart met meerdere waarden in een enkele kolom voor die combinatie van waarden.
- [Gekoppelde gegevensbronnen](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) worden niet geïmporteerd: *"De API van Notion ondersteunt momenteel geen gekoppelde gegevensbronnen. Zorg er bij het delen van een database met je integratie voor dat deze de originele gegevensbron bevat!"*
- `People`-functies: `name()` en `email()`
- `Text`-functies: `style()` en `unstyle()`

Daarnaast zal Importer de volgende wijzigingen aanbrengen:

- Pagina's zonder subpagina's of databases worden geïmporteerd als `[bestandsnaam].md` in plaats van `[bestandsnaam]/[bestandsnaam].md`.
- Databases worden altijd weergegeven als mappen met de naam `[databasenaam]` met daarin een `[databasenaam].base`-bestand. De base heeft een tabelweergave met elke eigenschap en, in Obsidian 1.14 en later, een [[Kanban-weergave]] voor elk Notion-bord, gegroepeerd op dezelfde eigenschap.

## Notion-bestanden importeren (.zip)

Bestandsimport is een alternatieve manier om je Notion-gegevens te importeren. Deze methode behoudt geen Databases, maar vereist geen API-token of internetverbinding.

### Je gegevens exporteren vanuit Notion

Om je gegevens voor te bereiden op import, moet je je volledige werkruimte exporteren met het HTML-exportformaat van Notion. We raden aan om niet het Markdown-exportformaat van Notion te gebruiken, omdat dit belangrijke gegevens weglaat. Je moet beheerderstoegang hebben tot de Notion-werkruimte om alle werkruimte-inhoud te exporteren.

1. Ga naar **Instellingen** bovenaan de Notion-zijbalk.
2. Selecteer onder **Werkruimte** de optie **Algemeen**.
3. Zoek en selecteer **Alle werkruimte-inhoud exporteren**.
4. Selecteer onder **Exportformaat** de optie **HTML**.
5. Kies **Alles opnemen**.
6. Schakel **Mappen voor subpagina's aanmaken** in.
7. Je ontvangt een `.zip`-bestand via e-mail of direct in de browser.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Je Notion .zip-bestand importeren

Je hebt de officiële Obsidian [[Importeren]]-plug-in nodig, die je [hier kunt installeren](obsidian://show-plugin?id=obsidian-importer).

1. Open **[[Instellingen]]**.
2. Ga naar **Communityplug-ins** en [installeer Importer](obsidian://show-plugin?id=obsidian-importer).
3. Schakel de Importer-plug-in in.
4. Open Importer via Instellingen of het [[Opdrachtenpaneel]].
5. Selecteer onder **Bestandsindeling** de optie **Notion (.zip)**
6. Kies het `.zip`-bestand met Notion-bestanden dat je wilt importeren. *Het wordt aanbevolen om al je Notion-gegevens in één keer te importeren, zodat interne koppelingen correct kunnen worden afgestemd.*
7. Selecteer _optioneel_ een map voor de import. Je Notion-pagina's en databases worden genest in deze map.
8. Schakel **Bovenliggende pagina's in submappen opslaan** in om de Notion-structuur te behouden. *Let op: in Notion kun je inhoud schrijven in mappen, dit is niet mogelijk in Obsidian en deze pagina's worden toegevoegd als subpagina onder de map.*
9. Selecteer **Importeren** om het gegenereerde sjabloon te bekijken en voorbeelden van je pagina's te bekijken.
10. Selecteer nogmaals **Importeren** en wacht tot de import is voltooid.

### Problemen oplossen

Als je problemen ondervindt bij het importeren vanuit Notion:

- Zorg ervoor dat je **HTML** als exportformaat gebruikt in Notion, **niet Markdown**.
- Als Obsidian lijkt vast te lopen tijdens de import, schakel dan communityplug-ins uit en probeer het opnieuw.

Kom je iets anders tegen? Zoek in [de Importer-repository](https://github.com/obsidianmd/obsidian-importer/issues) om te zien of anderen hetzelfde hebben ervaren.

#### Grote werkruimtes importeren

Als je een werkruimte importeert met meerdere gigabytes aan gegevens, kan de export vanuit Notion geneste `.zip`-bestanden bevatten. In dat geval zie je mogelijk een foutmelding bij de import die er ongeveer zo uitziet:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Als je deze foutmelding ziet, kun je het bestand vanuit Notion uitpakken en vervolgens de geneste `Export-{id}-Part-1.zip`-bestanden importeren.

## Sjablonen

Gebruik [[Importeur-sjablonen|Importeur-sjablonen]] om volledig te configureren hoe je Notion-gegevens worden geïmporteerd.

![[Importeur-sjablonen#Variabelen]]

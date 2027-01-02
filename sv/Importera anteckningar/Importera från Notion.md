---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian låter dig enkelt migrera dina data från Notion med hjälp av [[Importerare|Importerare-tillägget]]. Detta konverterar din Notion-arbetsyta till hållbara Markdown-filer som du kan använda offline med Obsidian och många andra appar.

Obsidian erbjuder två sätt att importera dina Notion-data:

1. **Notion-konto (rekommenderat)** ansluter direkt till din arbetsyta och låter dig bevara databaser och formler som konverteras till [[Introduktion till baser|Bases]]. Kräver en Notion-integrationstoken och en internetanslutning.
2. **Filimport** använder Notions `.zip`-exportfiler. Bevarar inte databaser men kräver ingen API-token eller internetanslutning.

## Anpassa importerade sidor

Båda importmetoderna visar en förhandsvisning innan importen börjar. Du kan redigera den genererade mallen eller välja en Markdown-mall från ditt valv. Inställningar som omslag och databasernas egenskapsnamn uppdaterar de genererade egenskaperna som visas i förhandsvisningen. Se [[Mallar för Importer]].

## Importera från ditt Notion-konto

### Skapa en Notion API-åtkomsttoken

För att komma åt dina Notion-data via API:et behöver du en åtkomsttoken. Det här steget tar ungefär två minuter att slutföra.

Token är en lång sträng av siffror och bokstäver som vanligtvis börjar med `ntn_...`. Med den kan du ladda ner dina data från Notion.

1. Logga in på din [Notion Connections](https://app.notion.com/developers/connections)-instrumentpanel.
2. Välj **Ny anslutning**.
	1. Ge din anslutning ett namn, t.ex. "Privat". Vilket namn som helst kan användas.
	2. Välj **Åtkomsttoken** som autentiseringsmetod.
	3. Välj den arbetsyta du vill exportera under **Kan installeras i**.

![[notion-integration.png#interface]]

3. Klicka på **Skapa anslutning**.
4. Under fliken **Konfiguration** finns din API-token i fältet **Åtkomsttoken**.
5. Välj **Visa** och sedan **Kopiera**.
6. Spara token på en säker plats som din lösenordshanterare.

![[notion-token.png#interface]]

Ge sedan din anslutning åtkomst till de Notion-sidor och databaser du vill importera.

1. Gå till fliken **Åtkomst till innehåll** för anslutningen du just skapade.
2. Lägg till de sidor och databaser som du vill importera.

![[notion-content.png#interface]]

Nu kan du konvertera dina data med Obsidian Importerare.

### Importera dina Notion-data via API

Du behöver det officiella Obsidian [[Importerare]]-tillägget, som du kan [installera här](obsidian://show-plugin?id=obsidian-importer).

1. Öppna **[[Inställningar]]**.
2. Gå till **Användartillägg** och [installera Importerare](obsidian://show-plugin?id=obsidian-importer).
3. Aktivera Importerare-tillägget.
4. Öppna Importerare i Inställningar eller via [[Kommandopalett|kommandopaletten]].
5. Under **Filformat** välj **Notion (API)**
6. Under **API-token**, klicka på **Länka...** för att lägga till en ny hemlighet. Som **ID** ger du den ett namn som `notion`, och som **Hemlighet** klistrar du in din **Åtkomsttoken** från Notion.
7. Klicka på **Ladda** för att välja de databaser och sidor du vill importera.
8. Granska och redigera importalternativen.
9. Välj **Importera** för att granska den genererade mallen och förhandsgranska exempel från dina sidor.
10. Välj **Importera** igen och vänta tills importen är klar.

### Begränsningar

> [!info] API-importen är ny
> Notion API-importeraren är ny. På grund av komplexiteten i Notion-arbetsytor kan vissa specialfall inte ha beaktats. Om du stöter på problem med konverteringen, [skicka en felrapport](https://github.com/obsidianmd/obsidian-importer/issues) så att vi kan förbättra den.

På grund av Notions API-hastighetsbegränsningar kan import av stora arbetsytor ta avsevärd tid. Ha tålamod.

På grund av begränsningar i Notion API:et är vissa data inte tillgängliga eller går inte att konvertera:

- Andra databasvyer än brädor importeras inte, och brädor behåller inte sina filter, sorteringar eller undergrupper.
- På en bräda grupperad efter en flervals-, person- eller relationsegenskap hamnar ett kort med flera värden i en enda kolumn för den kombinationen av värden.
- [Länkade datakällor](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) importeras inte: *"Notions API stöder för närvarande inte länkade datakällor. När du delar en databas med din integration, se till att den innehåller den ursprungliga datakällan!"*
- `People`-funktioner: `name()` och `email()`
- `Text`-funktioner: `style()` och `unstyle()`

Dessutom kommer Importerare att göra följande ändringar:

- Sidor utan underliggande sidor eller databaser importeras som `[filnamn].md` istället för `[filnamn]/[filnamn].md`.
- Databaser representeras alltid som mappar med namnet `[databasnamn]` med en `[databasnamn].base`-fil inuti. Basen har en tabellvy med varje egenskap och, i Obsidian 1.14 och senare, en [[Kanban-vy]] för varje Notion-bräda, grupperad efter samma egenskap.

## Importera Notion-filer (.zip)

Filimport är ett alternativt sätt att importera dina Notion-data. Denna metod bevarar inte databaser men kräver ingen API-token eller internetanslutning.

### Exportera dina data från Notion

För att förbereda dina data för import behöver du exportera hela din arbetsyta med Notions HTML-exportformat. Vi rekommenderar att du inte använder Notions Markdown-export eftersom den utelämnar viktig data. Du måste ha administratörsåtkomst till Notion-arbetsytan för att exportera allt innehåll.

1. Gå till **Inställningar** högst upp i Notions sidofält.
2. Under **Arbetsyta** välj **Allmänt**.
3. Hitta och välj **Exportera allt innehåll i arbetsytan**.
4. Under **Exportformat** välj **HTML**.
5. Välj **Inkludera allt**.
6. Aktivera **Skapa mappar för undersidor**.
7. Du kommer att få en `.zip`-fil via e-post eller direkt i webbläsaren.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importera din Notion .zip-fil

Du behöver det officiella Obsidian [[Importerare]]-tillägget, som du kan [installera här](obsidian://show-plugin?id=obsidian-importer).

1. Öppna **[[Inställningar]]**.
2. Gå till **Användartillägg** och [installera Importerare](obsidian://show-plugin?id=obsidian-importer).
3. Aktivera Importerare-tillägget.
4. Öppna Importerare i Inställningar eller via [[Kommandopalett|kommandopaletten]].
5. Under **Filformat** välj **Notion (.zip)**
6. Välj `.zip`-filen med Notion-filer du vill importera. *Det rekommenderas att importera alla dina Notion-data på en gång så att interna länkar kan stämmas av korrekt.*
7. _Valfritt_, välj en mapp för importen. Dina Notion-sidor och databaser kommer att placeras inuti denna mapp.
8. Aktivera **Spara överordnade sidor i undermappar** för att behålla Notion-strukturen. *Observera att i Notion kan du skriva innehåll i mappar, detta är inte möjligt i Obsidian och dessa sidor kommer att läggas till som en undersida under mappen.*
9. Välj **Importera** för att granska den genererade mallen och förhandsgranska exempel från dina sidor.
10. Välj **Importera** igen och vänta tills importen är klar.

### Felsökning

Om du stöter på problem vid import från Notion:

- Se till att du använder **HTML** som exportformat i Notion, **inte Markdown**.
- Om Obsidian verkar frysa under importen, inaktivera användartillägg och försök igen.

Stötte du på något annat? Sök i [Importerare-repositoriet](https://github.com/obsidianmd/obsidian-importer/issues) för att se om andra har upplevt det.

#### Importera stora arbetsytor

Om du importerar en arbetsyta med flera gigabyte data kan exporten från Notion innehålla nästlade `.zip`-filer. I det fallet kan du se ett importfelmeddelande som ser ut ungefär så här:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Om du ser detta fel kan du packa upp filen från Notion och sedan importera de nästlade `Export-{id}-Part-1.zip`-filerna.

## Mallar

Använd [[Mallar för Importer|mallar för Importer]] för att helt konfigurera hur dina Notion-data importeras.

![[Mallar för Importer#Variabler]]

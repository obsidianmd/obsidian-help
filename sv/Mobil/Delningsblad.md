---
permalink: share-sheet
description: Fånga innehåll från webbsidor och andra appar till ditt Obsidian-valv med hjälp av delningsmenyn.
---
Obsidians delningsblad låter dig fånga innehåll från webbsidor. Det fungerar också med appar som YouTube och andra sociala nätverk.

## iOS

> [!note]
> - Det inbyggda delningsbladet är tillgängligt på iOS och iPadOS 18 och högre.
> - Delningsblads-funktionerna som beskrivs i detta avsnitt kräver Obsidian 1.13.0 eller senare.

Använd delningsbladet för att snabbt skicka innehåll från en annan app till Obsidian:

1. I en annan app, tryck på **Dela**-knappen.
2. Välj **Obsidian**.
3. Välj en plats.
4. Granska eller redigera det fångade innehållet.
5. Tryck på **Spara**.

![[ios-share-sheet-extension.png#phone|300]]

### Platser

Platser låter dig bestämma var det delade innehållet ska hamna innan du sparar det.

Platser kan fånga till:

- **Ny anteckning** — Skapa en ny anteckning i ett valv eller en mapp.
- **Daglig anteckning** — Lägg till innehåll i början eller slutet av dagens dagliga anteckning.
- **Bokmärkt anteckning** — Lägg till innehåll i början eller slutet av en bokmärkt anteckning.
- **Anteckning** — Välj en befintlig anteckning i ditt valv.
- **Nytt bokmärke** — Spara en delad URL till Obsidian-bokmärken.

![[ios-share-sheet-locations.png#phone|300]]

### Anpassa platser

Du kan skapa platser för vanliga arbetsflöden, som att spara artiklar till en inkorg, lägga till citat i din dagliga anteckning eller lägga till länkar till bokmärken.

För att anpassa platser:

1. Öppna Obsidian från iOS-delningsbladet.
2. Tryck på den aktuella platsen i verktygsfältet.
3. Tryck på **+**-knappen för att skapa en ny plats, eller välj en befintlig plats att redigera.
4. Välj valv, beteende och valfria inställningar.

Beroende på typ av `Beteende` kan du konfigurera alternativ som:

- Mapp
- Mall
- Bokmärkesgrupp
- Position för att lägga till i början eller slutet
- Om delade länkar fångar **Fullständig text** eller bara **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Använda en mall vid delning

Du kan använda en mall när du delar innehåll från delningsbladet. Mallar låter dig formatera fångat webbinnehåll med detaljer som sidans titel, författare, källwebbplats och publiceringsdatum.

För att konfigurera en plats med en mall:

1. Öppna Obsidian från iOS-delningsbladet.
2. Tryck på den aktuella platsen i verktygsfältet.
3. Tryck på **+**-knappen för att skapa en ny plats.
4. Ange ett namn för platsen.
5. Välj ett valv.
6. Ställ in **Beteende** till **Ny anteckning**.
7. I avsnittet **Valfritt**, tryck på **Mall**.
8. Välj en anteckning från ditt valv att använda som mall.
9. Tryck på **Spara** för att spara platsen.

![[ios-share-sheet-set-template.png#phone|300]]

När du delar en länk med denna plats tillämpar Obsidian mallen först och lägger sedan till det delade innehållet.

Mallplatshållare som stöds:

| Platshållare | Beskrivning |
| --- | --- |
| `{{author}}` | Författare till artikeln |
| `{{description}}` | Beskrivning eller sammanfattning av artikeln |
| `{{domain}}` | Domännamn för webbplatsen |
| `{{favicon}}` | URL till webbplatsens favicon |
| `{{image}}` | URL till artikelns huvudbild |
| `{{published}}` | Publiceringsdatum för artikeln, med standarddatumformat |
| `{{published: YYYY-MM-DD}}` | Publiceringsdatum med anpassat datumformat |
| `{{site}}` | Namn på webbplatsen |
| `{{title}}` | Titel på artikeln |
| `{{url}}` | Artikelns URL |
| `{{wordCount}}` | Totalt antal ord i det extraherade innehållet |

Du kan också använda standardmallens platshållare för datum och tid:

| Platshållare | Beskrivning |
| --- | --- |
| `{{date}}` | Aktuellt datum |
| `{{date: YYYY-MM-DD}}` | Aktuellt datum med anpassat format |
| `{{time}}` | Aktuell tid |
| `{{time: HH:mm}}` | Aktuell tid med anpassat format |

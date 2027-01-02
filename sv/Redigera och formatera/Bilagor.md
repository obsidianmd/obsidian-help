---
permalink: attachments
---
Du kan importera [[Accepterade filformat]], eller _bilagor_, till ditt valv, såsom bilder, ljudfiler eller PDF:er. Bilagor är vanliga filer som du kan komma åt via ditt filsystem. Bilagor kan [[Bädda in filer|bäddas in]].

## Lägg till en bilaga

Du kan lägga till bilagor i ditt valv på flera sätt. Bara [[Accepterade filformat]] kan läggas till.

> [!todo]- Kopiera och klistra in bilagor
> Du kan klistra in bilagor direkt i dina anteckningar. Obsidian skapar en fil med det inklistrade innehållet på standardplatsen för bilagor och [[Bädda in filer|bäddar in]] den i anteckningen.

> [!todo]- Dra och släpp bilagor
> Om du drar en fil från ditt filsystem till en öppen redigerare kopierar Obsidian filen till standardplatsen för bilagor och [[Bädda in filer|bäddar in]] den i anteckningen.

 > [!todo]- Ladda ner bilagor till valvmappen
 > Du kan ladda ner en bilaga direkt till ditt valv, till exempel om du [[Importera anteckningar#Fler format|importerar från din webbläsare]], eller från andra appar som sparar filer direkt till ditt filsystem.

## Lägg till en bilaga på mobil

När du redigerar en anteckning, välj **Infoga bilaga** ![[lucide-paperclip.svg#icon]] i [[Tangentbord#Redigerarens verktygsfält|redigerarens verktygsfält]], och välj sedan vad du vill lägga till:

- **Filer** — Välj filer från din enhet.
- **Teckning** — Skissa med penna, markeringspenna och suddgummi. På Android krävs version 7 eller senare.
- **Skanna** — Skanna pappersdokument med din kamera. På Android krävs Google Play-tjänster.
- **Kamera** — Ta ett foto.
- **Foton** — Välj ett eller flera foton från ditt bibliotek.

Obsidian sparar filen på din standardplats för bilagor och bäddar in den i anteckningen.

### Rita

Teckningar sparas som bilder. Obsidian lägger till `#invert` i inbäddningen, så att svart bläck förblir läsbart i mörkt läge. Se [[Bädda in filer#Invertera en bild i mörkt läge|Invertera en bild i mörkt läge]].

### Skanna ett dokument

Efter att du har skannat sidorna, välj **Spara som PDF** för att behålla dem i en fil, eller **Spara som bilder** för att spara varje sida separat.

## Ändra standardplats för bilagor

Som standard läggs bilagor till i roten av ditt valv.

Du kan ändra standardplatsen för bilagor under **[[Inställningar]] → Filer och länkar → Stället där nya bilagor hamnar.**.

- **Valvbas** lägger till bilagan i roten av ditt valv.
- **I mappen som visas nedan** lägger till bilagan i en angiven mapp.
- **Samma mapp som filen ligger i** lägger till bilagan i samma mapp som anteckningen du lade till den i.
- **I undermappen under nuvarande mappen** lägger till bilagor i en angiven mapp bredvid anteckningen du lade till bilagan i. Om den inte finns skapar Obsidian den när du lägger till en bilaga.

---
permalink: settings
publish: true
mobile: true
description: Lär dig hur du anpassar Obsidian via inställningsgränssnittet.
---
Inställningar låter dig anpassa din Obsidian-upplevelse. Konfigurera allmänna alternativ, redigeringsinställningar, utseende, tangentbordsgenvägar och hantera både kärntillägg och gemenskapstillägg.

## Öppna inställningar

### Dator

I [[Sidofält#Öppna dolda sidofält|sidofältet]], välj **[[Inställningar]]** ![[lucide-cog.svg#icon]]. Du kan också öppna inställningar med [[Kommandopalett|kommandopaletten]].

### Mobil

I sidofältet, välj **[[Inställningar]]** ![[lucide-cog.svg#icon]]. Inställningarna öppnas i en panel ovanpå appen.

## Organisation av inställningar

Inställningarna är organiserade i följande kategorier:

- **Inställningar** — Grundläggande appinställningar, inklusive [[#Allmänt]], [[#Redigerare]], [[#Filer och länkar]], [[#Utseende]], [[#Gränssnitt]] och [[#Kortkommandon]].
- **[[Kärntillägg]]** — Inbyggda tillägg som levereras med Obsidian.
- **[[Gemenskapstillägg]]** — Tredjepartstillägg installerade från gemenskapen.

## Allmänt

Sidan Allmänt innehåller versionsinformation, uppdateringsinställningar, språkinställningar och kontohantering.

### Version och uppdateringar

Visa din aktuella Obsidian-version och installationsprogrammets version högst upp på sidan. Välj **Sök efter uppdateringar** för att manuellt söka efter nya versioner, eller välj **[Läs ändringsloggen](<https://obsidian.md/changelog/>)** för att visa versionsanteckningar.

**Automatiska uppdateringar**

När inställningen är aktiverad söker Obsidian automatiskt efter nya versioner och meddelar dig när uppdateringar finns tillgängliga.

**Få förhandsversioner**

Uppdatera automatiskt till de senaste [[Tidig åtkomst-versioner|tidiga åtkomst-versionerna]]. Dessa versioner innehåller nya funktioner men kan vara mindre stabila.

> [!info]+ Catalyst-licens krävs
> Det här alternativet är bara tillgängligt för användare med en [[Catalyst-licens]].

### Språk

Välj ditt föredragna språk för Obsidians gränssnitt. Välj **[[Översättningar|Lär dig hur du lägger till ett nytt språk i Obsidian]]** för att bidra med en översättning.

### Hjälp

Välj **[[Hem|Öppna]]** för att komma åt hjälpresurser, inklusive dokumentation, gemenskapsforum och felsökningsguider.

### Konto

Hantera ditt Obsidian-konto och licenser.

**Ditt konto**

Visa din kontoinformation, inklusive användarnamn och e-post. Välj **[Hantera](https://obsidian.md/account)** för att komma åt kontoinställningar, eller välj **Logga ut** för att logga ut i appen.

**Catalyst-licens**

Visa status för din Catalyst-licens. Om du har en aktiv [[Catalyst-licens]] visas din licensnivå här.

**Kommersiell licens**

Om du stödjer [Obsidian för arbete](<https://obsidian.md/blog/free-for-work/>), välj **Aktivera** för att ange en kommersiell licensnyckel, eller välj **[Köp](https://obsidian.md/account/commercial)** för att köpa en licens. Välj **[[Kommersiell licens|Läs mer]]** för information om kommersiella licenser.

### Format

Välj hur datum och tider visas i appen, till exempel i [[Egenskaper|datumegenskaper]].

- **Datumformat** — Anger hur datum visas. Som standard följer datum systemets regionala inställningar.
- **Första veckodag** — Anger vilken dag veckan börjar på i kalendrar. Gäller bara på datorer eftersom mobila enheter använder systemets datumväljare.
- **24-timmarsformat** — Visar tider som `14:00` i stället för `2:00 PM`.
- **Siffror** — Anger vilka siffror som används i namn på dagliga anteckningar, i mallar och i andra formaterade datum. Inställningen visas när ditt språk har egna siffror, till exempel arabiska eller bengali.

### Avancerat

#### Meddela om uppstarten tar längre tid än väntat

När inställningen är aktiverad visar Obsidian ett meddelande om uppstarten är ovanligt långsam. Meddelandet innehåller diagnostisk information om vad som orsakar fördröjningen. Välj timerikonen ![[lucide-timer.svg#icon]] bredvid den här inställningen för att [[Hjälp och support#Kontrollera uppstartstid|kontrollera din uppstartstid]].

#### Hårdvaruacceleration

Sätter på hårdvaruacceleration, vilket använder grafikkortet för att göra Obsidian snabbare. Om du stänger av detta kan appens prestanda försämras avsevärt men det kan lösa vissa sällsynta problem.

## Redigerare

Sidan Redigerare innehåller inställningar för hur du visar och redigerar anteckningar.

### Fokusera alltid nya flikar

När en länk öppnas i en ny flik, byt till den automatiskt.

### Standardvy för nya flikar

Standardvyn som en ny Markdown-filflik öppnas i. Alternativen inkluderar:

- **Läsläge** — Visar anteckningen utan Markdown-syntax. Se [[Vyer och redigeringsläge#Läsvy|Läsläge]].
- **Redigeringsläge** — Formaterar Markdown medan du skriver. Se [[Vyer och redigeringsläge#Live-förhandsvisning|Live-förhandsvisning]].
- **Källkod** — Visar all Markdown-syntax. Se [[Vyer och redigeringsläge#Källkodsläge|Källkodsläge]].

### Visa redigeringsläge i statusfältet

Visa redigeringslägets växlare i [[Statusfält|statusfältet]].

### Visning

#### Inbäddad titel

Visar filnamnet som en redigerbar titel inbäddad i filinnehållet. Den inbäddade titeln fungerar som en rubrik inom Obsidian men lägger inte till en rubrik i din anteckning.

#### Läsbar radlängd

Begränsa den maximala radlängden. Mindre får plats på skärmen, men långa stycken blir mer läsbara.

#### Strikta radbyten

Markdown-specifikationen ignorerar enkla [[Grundläggande formateringssyntax#Radbrytningar|radbrytningar]] i läsvy. Stäng av detta för att göra enkla radbrytningar synliga.

#### Egenskaper i dokument

Välj hur [[Egenskaper|egenskaper]] visas högst upp i anteckningar. Välj **Källkod** för att visa egenskaper som rå YAML.

#### Vik in rubrik

[[Vikning|Vik in]] allt innehåll under en rubrik genom att välja ikonen för att vika in bredvid rubriken.

### Vik in indrag

[[Vikning|Vik in]] en indragen del, till exempel en lista, genom att välja ikonen för att vika in.

#### Radnummer

Visa radnummer i marginalen.

#### Indragslinjer

Visa vertikala linjer som visar hur listobjekt hör ihop.

#### Skriv från höger till vänster (RTL)

Ställer in höger till vänster som standardtextriktning för anteckningar.

#### Para ihop parenteser automatiskt

Para ihop parenteser och citattecken automatiskt.

#### Para ihop Markdown-syntax automatiskt

Para ihop symboler automatiskt för fetstil, kursiv stil, kod med mera.

#### Smarta listor

Ställ in indrag och placera listobjekt korrekt automatiskt.

#### Använd tabbar för att förskjuta text

Använd tabbar för indrag genom att trycka på Tab-tangenten. Stäng av detta för att använda 4 mellanslag istället.

#### Konvertera inklistrad HTML till Markdown

Konvertera HTML automatiskt till Markdown när du klistrar in eller drar och släpper innehåll från webbsidor.

Använd `Ctrl/Cmd+Shift+V` för att klistra in HTML utan konvertering.

### Beteende

#### Stavningskontroll

Sätter på stavningskontrollen. Välj kugghjulsikonen för att ta bort sparade ord från den anpassade ordlistan.

#### Stavningskontrollsspråk

**Windows och Linux:**

Välj språk för att använda med stavningskontroll. Välj plusikonen (+) för att lägga till språk. För att ta bort ett språk, välj X bredvid det.

**macOS:**

Den inbyggda stavningskontrollen upptäcker automatiskt språket som används av operativsystemet.

#### Tabbstorlek

Antal mellanslag som en tabb motsvarar.

### Avancerat

#### Vim-tangentbindningar

Använd Vim-tangentbindningar vid redigering.

## Filer och länkar

Sidan Filer och länkar innehåller inställningar för filhantering, länkar och valvets beteende.

### Plats där nya anteckningar hamnar

Var nya anteckningar hamnar. Alternativen inkluderar:

- **Valvmapp** — Anteckningar skapas i roten av ditt valv.
- **Samma mapp som den aktuella filen** — Anteckningar skapas i samma mapp som den för närvarande aktiva anteckningen.
- **I mappen som anges nedan** — Anteckningar skapas i en specifik mapp du väljer.

Den här inställningen gäller inte när en [[Interna länkar|intern länk]] inkluderar en mappsökväg. Till exempel skapar `[[Projekt/Tre rörelselagar]]` anteckningen i mappen `Projekt` relativt till valvroten.

### Standardmall för nya anteckningar

Välj en anteckning vars innehåll läggs till i varje tom anteckning du skapar, till exempel via **Ny anteckning**, filutforskaren, Canvas eller en länk till en anteckning som ännu inte finns. [[Dagliga anteckningar]] och [[Unik anteckningsskapare|unika anteckningar]] använder sina egna mallar.

### Plats där nya bilagor hamnar

Var nyligen tillagda [[Bilagor|bilagor]] placeras. Alternativen inkluderar:

- **Valvmapp** — Bilagor placeras i roten av ditt valv.
- **I mappen som anges nedan** — Bilagor placeras i en specifik mapp du väljer.
- **Samma mapp som den aktuella filen** — Bilagor placeras i samma mapp som den för närvarande aktiva anteckningen.
- **I en undermapp till den aktuella mappen** — Bilagor placeras i en undermapp inom den aktuella anteckningens mapp.

### Länkar

#### Nytt länkformat

Vilka länkar som infogas vid automatisk generering av [[Interna länkar|interna länkar]]. Alternativen inkluderar:

- **Kortaste sökväg när det är möjligt** — Använder den kortaste unika sökvägen till den länkade filen.
- **Relativ sökväg till fil** — Använder en sökväg relativ till den aktuella filen.
- **Absolut sökväg i valvet** — Använder hela sökvägen från valvroten.

#### Uppdatera interna länkar automatiskt

När inställningen är aktiverad uppdaterar Obsidian automatiskt interna länkar när du byter namn på en fil. Stäng av detta för att bli tillfrågad om att uppdatera länkar efter namnbyte.

#### Använd wikilänkar

Generera wikilänkar automatiskt för `[[länkar]]` och `![[bilder]]` istället för Markdown-länkar och bilder. Inaktivera det här alternativet för att generera Markdown-länkar istället.

#### Visa alla filtyper

Visa filer med alla filändelser även om Obsidian inte kan öppna dem. Detta gör så att du kan länka till dem i anteckningar och se dem i filutforskare och snabbväxlare.

### Papperskorg

#### Bekräfta filradering

Fråga innan en fil raderas.

#### Raderade filer

Vad händer med filer efter att de tas bort. Alternativen inkluderar:

- **Flytta till operativsystemets papperskorg** — Filer flyttas till ditt operativsystems papperskorg.
- **Flytta till Obsidians papperskorg** — Filer flyttas till mappen `.trash` i ditt valv.
- **Ta bort permanent** — Filer raderas permanent och kan inte återställas.

### Avancerat

#### Exkluderade filer

Exkluderade filer döljs i [[Sök]], [[Grafvy]] och olänkade omnämnanden ([[Bakåtlänkar]] och [[Utgående länkar]]), och är mindre synliga i [[Snabbväxlare]] och länkförslag. Välj **Hantera** för att konfigurera exkluderade filer.

#### Åsidosätt konfigurationsmappen

Använd en annan [[Konfigurationsmapp|konfigurationsmapp]] än standardmappen. Måste börja med en punkt.

#### Tillåt URI-callbacks

Aktivera användning av x-callback-url via x-success eller x-error vid hantering av [[Obsidian URI|Obsidian-URI:er]].

#### Bygg om valvets cache

Bygger om valvets [[Hur Obsidian lagrar data#Metadatacache|metadatacache]]. Att bygga om cachen kan ta några sekunder till några minuter beroende på storleken på ditt valv. Välj **Bygg om** för att starta processen.

## Utseende

Sidan Utseende innehåller inställningar för att anpassa hur Obsidian ser ut.

### Färgtema

Välj Obsidians standardfärgtema. Alternativen inkluderar:

- **Anpassa till system** — Matchar ditt operativsystems ljusa eller mörka läge.
- **Ljus** — Använder ljust läge.
- **Mörk** — Använder mörkt läge.

### Accentfärg

Välj accentfärg som används i hela appen. Välj färgväljaren eller återställningsikonen för att anpassa.

### Teman

Hantera installerade [[Teman|teman]] och bläddra bland community-teman. Välj **Hantera** för att visa och installera teman. Rullgardinsmenyn visar ditt för närvarande aktiva tema. Mappikonen ![[lucide-folder-open.svg#icon]] öppnar temamappen i din [[Konfigurationsmapp|konfigurationsmapp]].

### Installerade community-teman

Visar antalet community-teman du har installerat.

### Typsnitt

#### Gränssnittstypsnitt

Använd samma bastypsnitt för hela Obsidian. Välj **Hantera** för att välja ett anpassat typsnitt eller ange ett typsnittsnamn.

#### Texttypsnitt

Välj typsnitt för skrivläget och läsläget. Välj **Hantera** för att välja ett anpassat typsnitt eller ange ett typsnittsnamn.

#### Typsnitt där alla bokstäver är lika breda

Välj typsnitt för till exempel kodblock och frontmatter. Välj **Hantera** för att välja ett anpassat typsnitt eller ange ett typsnittsnamn.

#### Typsnittsstorlek

Typsnittsstorlek i pixlar som påverkar skrivläget och läsläget. Välj **−** eller **+** för att ändra storleken.

Typsnittsstorleken sparas separat på varje enhet och synkroniseras inte genom [[Introduktion till Obsidian Sync|Obsidian Sync]]. På mobil skalas text och gränssnittselement även med systemets föredragna textstorlek, inklusive tillgänglighetsstorlekar.

#### Snabb typsnittsstorleksändring

Justera typsnittsstorleken med `Ctrl+Scroll` (Windows/Linux) eller `Cmd+Scroll` (macOS), eller med styrplattans nypzoomgest. Du kan även använda **Öka teckenstorleken** och **Minska teckenstorleken** i [[Kommandopalett|kommandopaletten]], eller tilldela dem [[Snabbkommandon|tangentbordsgenvägar]].

### Avancerat

#### Anpassad appikon

Sätt en anpassad ikon för appen. Välj **Välj** för att välja en ikonfil (`.icns`, `.ico`, `.png` eller `.svg`). Läs mer om [[Utseende#Anpassad appikon|anpassade appikoner]].

#### Genomskinligt fönster

Slå på genomskinlighetseffekten för att förstärka känslan av djup. Fungerar bäst i mörkt läge. Stöds inte på Linux.

> [!info]+ Endast macOS
> Den här funktionen är främst utformad för macOS. Läs mer om [[Utseende#Genomskinlighet|genomskinlighet]].

### CSS-kodfragment

Hantera och visa [[CSS-instick|CSS-instick]] lagrade i ditt valv. CSS-instick lagras i `/vault/.obsidian/snippets/`. Välj uppdateringsikonen för att ladda om instick, eller mappikonen ![[lucide-folder-open.svg#icon]] för att öppna insticksmappen.

## Gränssnitt

Sidan Gränssnitt innehåller inställningar för de delar av appen som omger dina anteckningar.

### Visa flikars titelrad

Visa rubriken i toppen av varje flik.

### Visa ribbon

Visa vertikalt verktygsfält på sidan av fönstret. I nya valv är ribbon dolt. Läs mer om [[Ribbon|ribbon]].

### Konfiguration av ribbon-menyn

Konfigurera vilka kommandon som visas i ribbon-menyn. På datorer visas inställningen när **Visa ribbon** är aktiverat. På mobila enheter visas den på surfplattor och på telefoner där **Systemets gränssnitt** är avstängt.

> [!info]+ Ribbon-konfiguration på mobil
> På mobil fungerar ribbon-anpassning annorlunda. Se [[Ribbon#Mobil|Ribbon-anpassning på mobil]] för detaljer.

### Mobil

#### Systemets gränssnitt

Använd systemets egna knappar, menyer och dialogrutor. Inställningen är aktiverad som standard på telefoner med iOS 26 eller senare eller Android 12 eller senare. Läs mer om [[Mobilapp#Systemets gränssnitt|systemets gränssnitt]].

#### Fullskärm

Dölj automatiskt gränssnittselement vid läsning. Gäller bara på telefoner.

#### Flytande navigering

Navigeringsknapparna flyter ovanpå innehållet i stället för att vara förankrade. När **Systemets gränssnitt** är aktiverat flyter knapparna alltid, så inställningen är dold.

#### Navigering

Välj vilka knappar som visas längst ned på skärmen. Inställningen är tillgänglig på telefoner med **Systemets gränssnitt** aktiverat, med undantag för iPhone Duo. Läs om hur du [[Navigering#Navigeringsfält|anpassar navigeringsfältet]].

#### Redigerarens verktygsfält

Välj vilka knappar som visas ovanför tangentbordet. Läs om hur du [[Tangentbord#Anpassa redigerarens verktygsfält|anpassar redigerarens verktygsfält]].

#### Redigerarens kommandon

Välj vilka kommandon som visas först under **Kommandon** i redigerarens verktygsfält. Läs om hur du [[Tangentbord#Anpassa kommandolistan|anpassar kommandolistan]].

#### Kommando vid nedåtsvep

Välj vilket kommando som körs när du sveper nedåt från skärmens överkant. Läs mer om [[Mobilapp#Nerdragningskommando|kommandot vid nedåtsvep]].

### Avancerat

#### Inzoomningsnivå

Styr inzoomningsnivån i appen. Justera med skjutreglaget.

#### Operativsystemets menyer

Menyerna i hela appen följer operativsystemet. De påverkas inte av ditt tema.

#### Fönsterramens stil

Bestämmer stilen på titelraden i Obsidian-fönster. Ändringen kräver en fullständig omstart. Alternativen inkluderar:

- **Obsidian-ram** — Använder Obsidians anpassade fönsterram.
- **Operativsystemets ram** — Använder ditt operativsystems standardfönsterram.
- **Dold ram** — Döljer titelraden helt.

#### Öppna inställningar i nytt fönster

Öppna inställningar i ett eget fönster i stället för inbäddat i appen.

## Kortkommandon

Sidan [[Snabbkommandon|Kortkommandon]] låter dig visa, ställa in och anpassa [[Redigeringsgenvägar|tangentbordsgenvägar]] för kommandon i Obsidian.

Använd sökfältet för att filtrera kommandon och välj filterikonen för att bara visa kommandon med tilldelade tangentbordsgenvägar. För att lägga till en tangentbordsgenväg, välj plusikonen (+) bredvid ett kommando. För att ta bort en tangentbordsgenväg, välj X-ikonen bredvid tangentkombinationen.

## Grundtillägg

[[Kärntillägg]] är inbyggda tillägg som levereras med Obsidian. Varje tillägg lägger till specifik funktionalitet i appen.

För att aktivera eller inaktivera ett kärntillägg, välj reglaget bredvid tilläggets namn. Välj plusikonen ![[lucide-plus-circle.svg#icon]] för att visa [[Snabbkommandon|snabbkommandona]] för tillägget. Välj inställningsikonen ![[lucide-settings.svg#icon]] för att öppna tilläggets inställningssida.

Använd sökfältet för att filtrera tillägg efter namn.

## Användartillägg

[[Gemenskapstillägg]] är tredjepartstillägg skapade av Obsidian-gemenskapen. Bläddra och installera tillägg genom att välja **Bläddra**.

### Begränsat läge

[[Tilläggssäkerhet#Begränsat läge|Begränsat läge]] inaktiverar alla gemenskapstillägg av säkerhetsskäl. Välj **Slå på och ladda om** för att aktivera begränsat läge.

### Nuvarande tillägg

Visar antalet gemenskapstillägg du har installerat. Välj **Sök efter uppdateringar** för att kontrollera om det finns tilläggsuppdateringar.

### Installerade tillägg

Visa och hantera dina installerade gemenskapstillägg. Använd sökfältet för att filtrera tillägg efter namn. Varje tillägg har ikoner för inställningar, tangentbordsgenvägar, finansiering, avinstallation och ett reglage för att aktivera eller inaktivera det.

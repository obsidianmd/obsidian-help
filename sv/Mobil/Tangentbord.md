---
permalink: keyboard
publish: true
mobile: true
description: 'Använd och anpassa redigeringsverktygsfältet, formateringstangentbordet och Markdown-spelplattan på mobilen.'
---
På [[iOS och iPadOS|iOS]] och [[Android]] lägger Obsidian till ett verktygsfält ovanför systemtangentbordet, samt två tangentbord för att redigera Markdown:

- [[#Redigerarens verktygsfält|Redigerarens verktygsfält]] infogar länkar och bilagor, samt kör kommandon.
- [[#Formateringstangentbord|Formateringstangentbordet]] stilar text.
- [[#Markdown Gamepad]] flyttar markören, markerar text och redigerar block och tabeller.

## Redigerarens verktygsfält

Redigerarens verktygsfält är raden med knappar ovanför tangentbordet. Svep åt vänster eller höger på verktygsfältet för att se fler knappar.

![[ios-editor-toolbar.png|386]]

Som standard har det dessa knappar:

- ![[lucide-paperclip.svg#icon]] **Infoga bilaga** lägger till en fil, teckning, skanning eller bild. Se [[Bilagor#Lägg till en bilaga på mobilen|Lägg till en bilaga på mobilen]].
- ![[lucide-command.svg#icon]] **Kommandon** öppnar en sökbar lista med kommandon.
- ![[lucide-link.svg#icon]] **Lägg till länk** lägger till en [[Interna länkar|intern länk]]. Tryck och håll för att lägga till en inbäddning eller extern länk istället.
- ![[lucide-undo-2.svg#icon]] **Ångra** och ![[lucide-redo-2.svg#icon]] **Gör om** stegar bakåt och framåt genom dina redigeringar.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Formateringstangentbord** öppnar [[#Formateringstangentbord|formateringstangentbordet]].
- ![[lucide-list-plus.svg#icon]] **Blocktangentbord** öppnar [[#Markdown Gamepad]].
- **Kontextberoende alternativ** beror på var din markör befinner sig.

### Kontextberoende alternativ

Verktygsfältet lägger till knappar när din markör befinner sig i ett av dessa block:

- **Lista** — Öka eller minska indrag för objektet, flytta det uppåt eller nedåt, eller ändra listtyp.
- **Tabell** — Lägg till eller radera rader och kolumner, eller flytta en rad uppåt eller nedåt.
- **Kodblock** — Välj språk.
- **Callout** — Välj typ.

### Anpassa redigerarens verktygsfält

1. Öppna **[[Inställningar]] → Gränssnitt → Redigerarens verktygsfält**.
2. Dra en knapp för att flytta den, eller ta bort de du inte använder.
3. Välj **Lägg till ett kommando...** för att lägga till en knapp för ett kommando.

För att återställa en standardknapp, välj den under **Standardinställningar**. För att ångra alla dina ändringar, välj **Återställ standard**.

### Anpassa kommandolistan

Knappen **Kommandon** listar dina valda kommandon först, följt av övriga som du kan köra. För att välja vilka som kommer först:

1. Öppna **[[Inställningar]] → Gränssnitt → Redigerarens kommandon**.
2. Under **Kommandon**, dra kommandon för att ändra ordning, eller ta bort de du inte använder.
3. För att lägga till ett redigeringskommando, välj det under **Fler kommandon**. För att lägga till valfritt annat kommando, välj **Lägg till ett kommando...**.

## Växla tangentbord

Formateringstangentbordet och Markdown Gamepad ersätter systemtangentbordet. Medan du redigerar en anteckning, använd knapparna i redigerarens verktygsfält:

- Välj ![[obsidian-icon-upper-lowercase.svg#icon]] för att öppna formateringstangentbordet.
- Välj ![[lucide-list-plus.svg#icon]] för att öppna Markdown Gamepad. I inställningar heter denna knapp **Blocktangentbord**.
- Svep åt vänster eller höger på tangenterna för att flytta mellan de två. På Gamepad, börja svepet utanför plattorna.
- Välj samma knapp igen för att återgå till systemtangentbordet.

Om du inte ser dessa knappar, [[#Anpassa redigerarens verktygsfält|lägg tillbaka dem i verktygsfältet]].

## Formateringstangentbord

Markera text och välj sedan en tangent för att formatera den. Om inget är markerat tillämpas formateringen på ordet vid markören, eller på nästa text du skriver.

![[ios-formatting-keyboard.png|400]]

- **Rubriker** — Gör raden till en rubrik, eller tillbaka till brödtext.
- **Text** — Fet, kursiv, genomstrykning, kod och markering. Välj markeringsfärg med tangenten bredvid.
- **Listor** — Punkt-, numrerade och att göra-listor. Öka eller minska indrag för ett objekt.
- **Länkar** — Lägg till en [[Interna länkar|intern länk]] eller extern länk. Systemtangentbordet kommer tillbaka så att du kan skriva.
- **Matematik och fotnoter** — Lägg till inline-matematik eller en [[Grundläggande formateringssyntax#Fotnoter|fotnot]].

Välj en markerad tangent igen för att ta bort den formateringen.

## Markdown Gamepad

Markdown Gamepad är utformat som en spelkontroll, med en platta på varje sida och tangenter emellan.

![[ios-markdown-gamepad.png|400]]

- **Höger platta** — Flytta markören uppåt, nedåt, åt vänster eller höger. Håll en riktning för att fortsätta flytta.
- **Vänster platta** — Flytta raden uppåt eller nedåt, och öka eller minska indrag.
- **Mellantangenter** — Gör raden till en lista eller ett citat, eller infoga en [[Notiser|callout]], kodblock, matematikblock, inbäddning eller tabell. Välj callout-typ eller kodspråk med tangenten bredvid.
- **Papperskorg** — Radera stycket.
- **Markera** — Slå på eller av markering. Denna tangent finns bredvid **Papperskorg**.

### Markera text

När markering är påslagen ändras plattorna och tangenterna:

![[ios-markdown-gamepad-select.png|400]]

- Den vänstra plattan flyttar början av markeringen, och den högra plattan flyttar slutet.
- Mellantangenterna klipper ut, kopierar och klistrar in.
- **Markera block** markerar blocket vid markören. Tangenten ändras sedan till **Markera allt** för hela anteckningen, och sedan till **Avmarkera alla**. I en tabellcell markeras cellens text istället.
- **Papperskorg** raderar den markerade texten.

Markering stängs också av när du stänger tangentbordet.

### Redigera tabeller

När din markör befinner sig i en [[Avancerad formateringssyntax#Tabeller|tabell]] ändras tangenterna till tabellkontroller:

![[ios-markdown-gamepad-table.png|400]]

- **Vänster platta** — Flytta raden uppåt eller nedåt, eller kolumnen åt vänster eller höger.
- **Mellantangenter** — Lägg till, duplicera eller radera en rad eller kolumn, och justera en kolumn till vänster, centrerat eller höger. Välj den aktiva justeringen igen för att återställa den.
- **Papperskorg** — Radera tabellen.

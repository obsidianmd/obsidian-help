---
permalink: edit-and-read
---
Obsidian låter dig styra hur du läser och redigerar anteckningar skrivna i Markdown med hjälp av _vyer_ och _lägen_.

- **Vyer** växlar mellan att läsa och redigera dina anteckningar.
- **Lägen** styr hur Markdown visas medan du redigerar.

> [!note] Observera
> Som standard öppnar Obsidian nya flikar i redigeringsläge. Du kan ändra detta under **[[Inställningar]] → Redigerare → Standardvy för nya tabbar**.

Menyer och inställningar använder kortare namn: **Läsläge** för Läsvy, **Redigeringsläge** för Live-förhandsvisning och **Källkod** för Källkodsläge. Vissa menyer visar bara **Läsläge** och **Källkod**.

## Läsvy

*Läsvy* visar din anteckning utan Markdown-syntax och erbjuder ett rent, lättläst format för fokuserad granskning.

För att växla till *Läsvy*:

- Klicka på vyväxlaren ![[lucide-book-icon.svg#icon]] i det övre högra hörnet av redigeraren.
- Eller klicka på den interaktiva statusikonen ![[lucide-edit-3.svg#icon]] eller ![[lucide-code-xml.svg#icon]] i statusfältet och välj **Läsläge**.
- Eller välj **Fler alternativ** ![[lucide-more-horizontal.svg#icon]] och sedan **Läsläge**.
- Eller tryck `Ctrl+E` (`Cmd+E` på macOS).

> [!note] Observera
> Aktivera **[[Inställningar]] → Gränssnitt → Visa tabbars titel-bar** för att se vyväxlarikonen.
> 
> Om det är inaktiverat, aktivera **[[Inställningar]] → Redigerare → Redigerarstatus** för att växla vyer från statusfältet.

> [!tip] Visa sida vid sida
> För att öppna en anteckning i både *Redigerare* och *Läsvy* samtidigt, håll `Ctrl` (eller `Cmd` på macOS) och klicka på vyväxlaren.

## Redigerare

*Redigerare* låter dig göra ändringar i din anteckning.

I *Redigerare* bestämmer *Redigeringsläget* hur Markdown visas. Du kan välja ett av två *Redigeringslägen*: *Live-förhandsvisning* eller *Källkodsläge*.

### Live-förhandsvisning

*Live-förhandsvisning* visar formaterad text inline medan den döljer de flesta Markdown-syntaxer. När din markör hamnar i formaterat innehåll blir den underliggande syntaxen synlig för redigering.

För att växla till *Live-förhandsvisning*:

- Klicka på vyväxlaren ![[lucide-edit-3.svg#icon]] i det övre högra hörnet av redigeraren.
- Eller klicka på den interaktiva statusikonen ![[lucide-book-icon.svg#icon]] eller ![[lucide-code-xml.svg#icon]] i statusfältet och välj **Redigeringsläge**.
- Eller tryck `Ctrl+E` (`Cmd+E` på macOS).
- Eller använd [[Kommandopalett|kommandot]] **Växla läsläge**.

> [!tip] I många fall kan Live-förhandsvisning eliminera behovet av att växla till [[#Läsvy]].

### Källkodsläge

*Källkodsläge* visar all Markdown-syntax exakt som den är skriven. Använd det om du föredrar oformaterad text eller behöver exakt formateringskontroll.

För att växla till *Källkodsläge*:

- Klicka på den interaktiva statusikonen ![[lucide-book-icon.svg#icon]] eller ![[lucide-edit-3.svg#icon]] i statusfältet och välj **Källkod**.
- Eller välj **Fler alternativ** ![[lucide-more-horizontal.svg#icon]] och sedan **Källkod**.
- Eller använd [[Kommandopalett|kommandot]] **Växla källkodsläge**.

> [!note] Observera
> För att öppna nya flikar i *Källkodsläge*, ställ in **[[Inställningar]] → Redigerare → Standardvy för nya tabbar** till **Källkod**.

> [!tip] Växla *Redigeringsläge*
> För att snabbt växla mellan *Live-förhandsvisning* och *Källkodsläge* kan du ställa in ett [[Snabbkommandon|kortkommando]] för [[Kommandopalett|kommandot]] **Växla källkodsläge**.

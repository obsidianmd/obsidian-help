---
permalink: android
aliases:
  - Obsidian för Android
---
Obsidian-mobilappen för Android ger kraftfulla anteckningsfunktioner till din Android-enhet. Du kan ladda ner den från [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) eller som en [APK-fil](https://obsidian.md/download).
Den stöder Android version 6.0 och högre.

Den här sidan täcker Android-specifika funktioner inklusive widgetar, paneler för snabbinställningar och genvägar.

## Synkronisering

För att synkronisera dina anteckningar med Obsidian på Android, se [[Synkronisera dina anteckningar mellan enheter]].

## Valvplats

När du startar Obsidian på Android ombeds du välja var dina valvdata ska lagras. Du kan välja **enhetslagring** (rekommenderat) eller **applagring**.

### Enhetslagring

Med alternativet **enhetslagring** lagras dina data på en delad plats på din enhet. Detta gör att ditt Obsidian-valv kan nås av andra appar och tjänster, såsom [[Synkronisera dina anteckningar mellan enheter|synkverktyg]] från tredje part.

Detta är det rekommenderade alternativet eftersom det erbjuder bättre kompatibilitet med synkverktyg och säkerställer att dina data bevaras även om du avinstallerar appen. Dock kräver detta alternativ ytterligare behörigheter för att komma åt enhetens filer.

På grund av begränsningar i Android kommer Obsidian att begära åtkomst till "Alla filer" för att fungera tillförlitligt. Google rekommenderar detta för appar som Obsidian som anses vara "dokumenthanteringsappar". [Läs mer](https://developer.android.com/training/data-storage/manage-all-files).

Appen använder bara denna behörighet för att hjälpa dig komma åt dina data på din enhet. Dina data är aldrig tillgängliga för oss. För att läsa mer om hur vi skyddar dina data och säkerställer din integritet, besök vår [säkerhetssida](https://obsidian.md/security).

### Applagring

Med alternativet **applagring** lagras dina data i Obsidians privata applagringsyta. Detta håller dina data isolerade från andra appar för ökad integritet.

Detta är ett bra alternativ om du inte använder några externa synkverktyg och föredrar striktare sandboxning på appnivå för dina anteckningar.

Med detta alternativ kan du använda [[Introduktion till Obsidian Sync|Obsidian Sync]] och synktillägg från tredje part tillgängliga via [[Gemenskapstillägg]], men du kan inte använda verktyg som Syncthing som förlitar sig på delad lagring.

> [!warning] Avinstallation av Obsidian raderar dina lokala anteckningar om du använder applagring
> Om du använder alternativet **Applagring** kommer dina lokala valvdata att raderas om du avinstallerar appen. Dina Obsidian-valvdata på andra enheter kommer inte att raderas.

## Widgetar

Obsidian för Android erbjuder flera widgetalternativ för att snabbt komma åt dina valv och anteckningar från startskärmen. Tillgängliga widgetar inkluderar:

- **Visa anteckning** — Visa en anteckning och dess innehåll på din startskärm. Widgeten renderar vanlig Markdown-formatering, döljer frontmatter och begränsar till 500 rader. Tryck på widgeten för att öppna den valda anteckningen.
- **Ny anteckning** — Skapa en ny anteckning i ett valv.
- **Daglig anteckning** — Öppna dagens dagliga anteckning.
- **Sök** — Öppna sökning i ett valv.
- **Öppna Obsidian** — Starta Obsidian-appen.

### Lägga till en widget

1. Tryck och håll på ett tomt område på din startskärm.
2. Välj **Widgetar**.
3. Hitta Obsidian och välj sedan den widget du vill lägga till.

> [!note] Observera
> Obsidian-widgetar kan ändra storlek och har standardstorleken 2x1. För att ändra storlek på en widget, tryck och håll den, och dra sedan i storlekshandtagen.

Du kan lägga till flera widgetar av samma typ för att öppna olika anteckningar eller köra olika sökningar.

### Anpassa widgetar

För att konfigurera en widget, tryck och håll den på din startskärm och välj sedan **Redigera** eller **Konfigurera**.

> [!note] Observera
> När du väljer ett valv, välj ett från listan eller välj **För närvarande öppet valv** för att använda det valv som är öppet när du använder widgeten.
>
> **För närvarande öppet valv** är tillgängligt för widgetarna Ny anteckning, Daglig anteckning och Sök.
>
> ![[android-currently-open-vault-selection.png|400]]

Konfigurationsalternativ för widgeten **Visa anteckning**:

![[android-view-note-configuration.png|400]]

Konfigurationsalternativ för widgeten **Ny anteckning**:

![[android-new-note-configuration.png|400]]

Konfigurationsalternativ för widgeten **Daglig anteckning**:

![[android-daily-note-configuration.png|400]]

Konfigurationsalternativ för widgeten **Sök**:

![[android-search-configuration.png|400]]

> [!note] Uppgradering från en tidigare version
> Widgetar skapade i en tidigare version kan visa **Tryck för att öppna Obsidian en gång för att uppdatera**. Öppna Obsidian för att slutföra uppdateringen av dem.

## Paneler för snabbinställningar

Kräver Android 7.0 eller högre.

Lägg till en Obsidian-panel för snabbinställningar för snabb åtkomst till appen från din aviseringspanel.

- **Öppna anteckning** — Öppna en specifik anteckning.
- **Ny anteckning** — Skapa en ny anteckning.
- **Daglig anteckning** — Öppna dagens dagliga anteckning.
- **Sök** — Öppna sökning.
- **Öppna Obsidian** — Starta Obsidian-appen.

> [!note] Observera
> Du kan bara lägga till en panel för snabbinställningar av varje typ.

Panelerna använder samma alternativ som motsvarande widgetar. Panelen **Öppna anteckning** inkluderar **Valv**, **Anteckning** och **Öppna i**, men inte visningsalternativen för Visa anteckning.

### Lägga till en panel

1. Öppna din aviseringspanel, vanligtvis genom att svepa nedåt från statusfältet. Du kan behöva svepa igen för att se fler alternativ.
2. Välj **Redigera** bland panelerna för snabbinställningar.
3. Hitta en Obsidian-panel och dra den dit du vill ha den.
4. För att konfigurera en panel, tryck och håll den.

Panelerna Ny anteckning, Daglig anteckning och Sök fungerar så fort du lägger till dem. Att trycka på en kör dess åtgärd istället för att öppna konfigurationen, och använder det för närvarande öppna valvet om du inte valt ett specifikt valv. Att ta bort en panel rensar dess inställningar.

![[android-tiles.png|400]]

## Appgenvägar

Kräver Android 7.1 eller högre.

Obsidian tillhandahåller appgenvägar som du kan nå på flera sätt:

- Tryck och håll Obsidian-appikonen.
- Dra en genväg till din startskärm.
- Sök efter Obsidian i din startprogram.

Tillgängliga genvägar:

- **Ny anteckning** — Skapa en ny anteckning i ditt valv.
- **Hantera valv** — Öppna valvväljaren för att byta valv.
- **Idag** — Öppna dagens dagliga anteckning. (Kräver kärntillägget Dagliga anteckningar)
- **Ny unik anteckning** — Skapa en ny unik anteckning. (Kräver kärntillägget Unik anteckning)

![[android-app-shortcuts.png|400]]

> [!note] Observera
> Genvägar i Obsidian 1.11 är inte konfigurerbara och kommer att omarbetas i senare versioner för att erbjuda mer dynamiska alternativ anpassade till dina specifika anteckningar.

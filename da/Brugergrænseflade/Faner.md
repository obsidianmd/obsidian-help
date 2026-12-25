---
permalink: tabs
aliases:
  - faner
  - Brugergrænseflade/Faner
publish: true
mobile: true
---
I Obsidian fungerer faner stort set som i andre apps, for eksempel webbrowsere.

Du kan åbne lige så mange faner, som du vil, i Obsidian. Du kan også lave dine egne layouts ved at arrangere fanerne, og dine layouts vil blive husket næste gang du åbner Obsidian.

> [!note] Faner på mobil
> På telefoner kan du åbne faneskifteren med faneknappen i [[Navigation#Navigationslinje|navigationslinjen]] eller [[Navigation#Skift faner|stryge hen over navigationslinjen]] for at skifte fane. På tablets vises fanerne øverst på skærmen, ligesom på computeren.

## Åbn en ny fane

Vælg **Ny fane** ![[lucide-plus.svg#icon]] i toppen af applikationsvinduet til højre for den sidste fane. Eller du kan benytte en genvejstast:

- **Windows og Linux:** `Ctrl+t`
- **macOS:** `Cmd+t`

## Åbn et link

Vælg et link i Obsidian for at åbne det i den aktive fane.

Tryk `Ctrl` (eller `Cmd` på macOS) og vælg linket for at åbne det i en ny fane.

Her er alle de modifikatortaster, du kan benytte for at åbne links på forskellige måder:

|Aktion|MacOS|Windows/Linux|
|---|---|---|
|**Naviger**|_Ingen_|_Ingen_|
|**Ny fane**|`⌘` (+ `Shift` i kildetilstand)|`Ctrl` (+ `Shift` i kildetilstand)|
|**Ny fanegruppe**|`⌘` `⌥`| `Ctrl` `Alt`|
|**Nyt vindue**|`⌘` `⌥` `Shift`|`Ctrl` `Alt` `Shift`|

## Organiser dine faner og vinduer

Alle faner tilhører en _fanegruppe_. Du kan trække og slippe faner for at omarrangere dem i en fanegruppe, flytte dem til en anden fanegruppe eller oprette en ny fanegruppe. På computeren kan du trække faner ud af deres vindue for at åbne dem i et separat [[Pop ud-vinduer|pop ud-vindue]].

Faner i sidepanelerne bliver kun vist med et ikon. Hold markøren over ikonet for at vise et værktøjstip, der viser fanetitlen.

### Arranger faner

Træk en fane langs de åbne faner i fanegruppen for at ændre rækkefølgen af dine faner.

Mens du trækker en fane, bliver _slipområder_, hvor du kan flytte fanen hen, fremhævet. Slipområdet afgør, hvor fanen indsættes. Nogle faner kan kun være i et af sidepanelerne.

### Opdel en fanegruppe

Højreklik på en fane og vælg **Opdel til højre** eller **Opdel nedad** for at oprette en ny fanegruppe med den valgte fane.

Du kan også opdele en fanegruppe ved at trække fanen til bunden af en anden fane.

### Skaler en fanegruppe

For at skalere en fanegruppe skal du holde markøren over en af fanegruppens kanter. Kanten af fanegruppen bliver fremhævet, når man kan trække i den for at skalere.

Du kan skalere sidepanelerne på samme måde for at få mere plads til fanegrupperne i midten.

### Flyt en fane til et nyt vindue

**Med træk og slip:**

- Vælg og træk fanen ud af applikationsvinduet for at åbne den i et nyt vindue.

**Via kommandopaletten:**

- Åbn kommandopaletten og vælg **Flyt nuværende fane til nyt vindue**.

### Flyt en fane til et andet vindue

Du kan flytte en fane til et andet eksisterende vindue ved at trække fanen over på det vindue, du vil flytte den til.

### Fastgør en fane

Højreklik på en fane og vælg **Fastgør** for at fastgøre fanen i hovededitoren. Links i en fastgjort fane åbner altid i en separat fane.

Højreklik på en fastgjort fane i hovededitoren og vælg **Frigør** for at frigøre den.

Se [[Sidebjælke#Fastgør faner|fastgørelse af faner i sidepanelet]] for at fastgøre eller frigøre en fane i sidepanelet.

## Skift til en anden fane

Vælg en fane for at skifte til den. Eller benyt en af følgende genvejstaster:

| Skift til                 | MacOS            | Windows/Linux        |
|---------------------------|------------------|----------------------|
| **Næste fane**              | `⌃`+`⇥`         | `Ctrl`+`Tab`         |
| **Forrige fane**          | `⌃`+`⇧`+`⇥`    | `Ctrl`+`Shift`+`Tab` |
| **Første fane til venstre** | `⌘`+`1`          | `Ctrl`+`1`           |
| **2. til 8. fane**        | `⌘`+`2`..`8`     | `Ctrl`+`2`..`8`      |
| **Sidste fane til højre** | `⌘`+`9`          | `Ctrl`+`9`           |
| **Senest lukkede fane**   | `⌘`+`⇧`+`t`     | `Ctrl`+`Shift`+`t`   |

## Stabl fanegrupper

Du kan stable faner for at lade dem glide hen over andre faner i den samme fanegruppe.

Du kan stable noter ved at vælge nedpilen i øverste højre hjørne af fanegruppen og derefter vælge **Stabl noter**.

![tab-stacks](https://user-images.githubusercontent.com/693981/188205363-0f24b2a5-3706-4a8c-b38b-7a66baa68ce6.gif)

Fanestabling er inspireret af [Andy Matuschaks glidende noter](https://notes.andymatuschak.org/).

## Linkede visninger

_Linkede visninger_ er faner, der refererer til en anden fane. Når indholdet af den refererede fane ændres, vil den linkede visning også ændre sig.

For noter i en fane kan du benytte følgende plugins som linkede visninger:

- [[Grafvisning]] (lokalt)
- [[Tilbagelinks]]
- [[Disposition]]

Sådan åbner du en linket visning for en notefane:

1. Vælg **Flere muligheder** ![[lucide-more-horizontal.svg#icon]] i øverste højre hjørne af noten.
2. Under **Åbn linket visning** skal du vælge den linkede visning, du ønsker at åbne.

## Gem layouts

Du kan benytte pluginnet [[Arbejdsområder]] til at gemme og gendanne vindueslayouts.

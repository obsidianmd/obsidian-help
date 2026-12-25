---
permalink: bases
cssclasses:
  - list-cards
  - list-cards-mobile-full
description: 'Opret databaselignende views af dine noter, formatteret som tabeller eller kort. Redigér sorter og filtrér filer ved hjælp af deres egenskaber.'
aliases:
  - baser
  - Introduktion til Baser
  - Baser/Introduktion til Baser
---
Baser er et [[Kerneplugins|kerneplugin]], som lader dig oprette databaselignende views af dine noter. Ved at benytte en base kan du se, redigere, sortere og filtrere filer og deres [[Redigering og formatering/Egenskaber|egenskaber]]. Baser kan hjælpe dig med at organisere alt fra projekter til rejseplaner, læselister osv.

Hver base kan have flere [[Visninger|views]] med forskellige layouts såsom tabeller og kort. Nedenunder ses et eksempel på et tabel view, hvor hver række er en fil, og hver kolonne er en egenskab i den fil.

![Sksempel på en base, der viset et tanel view med en liste af bøger](bases-noshadow.png#interface)

Obsidian baser gemmer alt data i dine lokale [[Grundlæggende formaterings syntaks|Markdown]] filer og deres egenskaber. Views er beskrevet i [[Basesyntaks|basesyntaks]], som kan gemmes som en `.base` fil eller indlejres i kodeblokke i dine Markdown filer.

## Sådan anvendes baser

- [[Opret en base]]
  - Lør hvordan du opretter og indlejrer en base
- [[Visninger]]
  - Udforsk layouts, filtre, sorteringer og gruppeegenskaber
- [[Formler]]
  - Lav beregninger ved brug af data fra andre egenskaber
- [[Funktioner]]
  - Funktioner du kan bruge i formler og filtre
- [[Basesyntaks]]
  - Sådan er baser formatteret

## Layouttyper

Views kan vises med forskellige layouts. Yderligere layouts kan tilføjes af [[Fællesskabsplugins]].

- [[Tabel view|Tabel]]
  - Viser filer som rækker med kolonner, der viser filers egenskaber
- [[Liste view|Liste]]
  - Viser filer som en liste med punkttegn eller nummereret
- [[Galleri]]
  - Viser filer som et gitter. Lader dig oprette gallerilignende views med billeder
- [[Kanban-visning|Kanban]]
  - Viser filer som kort organiseret i kolonner baseret på en grupperet egenskab
- [[Landkort]]
  - Viser filer som markører på et interaktivt kort

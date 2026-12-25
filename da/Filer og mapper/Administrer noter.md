---
description: Sådan håndterer du noter i Obsidian.
mobile: false
permalink: manage-notes
publish: true
aliases:
  - håndter-noter
  - Håndter noter
  - Filer og mapper/Håndter noter
---
Du kan håndtere filer og mapper på forskellige måder ved at benytte [[Genvejstaster|genvejstaster]], [[Fastgjorte kommandoer|kommandoer]] eller [[Filstifinder|stifinderen]].

## Opret en ny note

Sådan opretter du en ny fil:

1. Tryk `Ctrl+N` (eller `Cmd+N` på macOS).
2. Angiv navnet på noten og tryk `Retur` for at redigere noten.

Du kan også oprette noter ved hjælp af [[Filstifinder#Opret en ny note|stifinderen]], eller ved at vælge **Opret ny note** fra [[Fastgjorte kommandoer|kommandopaletten]].

> [!hint] Systemets tegnbegrænsninger
> Obsidian respekterer begrænsningerne for filnavne i det operativsystem, du opretter noten på. Hvis du har planer om at [[Synkroniser dine noter på tværs af enheder|synkronisere dine noter på tværs af enheder]], så skal du sikre dig, at filnavnene er [sikre på andre operativsystemer](https://stackoverflow.com/q/1976007).
^blockquote-system-limitation

## Åbn filer uden for din boks

På desktop kan du åbne og redigere individuelle Markdown-filer uden for din boks. Filer åbnes i dit nuværende vindue og forbliver på deres oprindelige placering.

> [!note] Kræver Obsidian 1.14 og det nyeste installationsprogram
> [[Opdatér Obsidian#Opdatering af installationsfunktionen|Opdater dit installationsprogram]] ved at downloade Obsidian fra [obsidian.md/download](https://obsidian.md/download) og geninstallere applikationen.

Sådan åbner du en Markdown-fil:

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]].
2. Vælg **Åbn fil uden for boksen...**.
3. Vælg en Markdown-fil på din computer.

Du kan også bruge dit operativsystems **Åbn med**-menu og vælge **Obsidian**. For at åbne Markdown-filer i Obsidian som standard skal du indstille det som standardapplikationen for `.md`-filer.

Billedindlejringer og links til andre lokale filer fortolkes i forhold til Markdown-filens mappe. Brug [[Disposition|dispositionen]] til at navigere mellem overskrifter og [[Udgående Links|udgående links]] til at gennemse linkede filer.

### Forhåndsvis filer med Quick Look

På macOS kan du vælge en Markdown-fil i Finder og trykke `Mellemrum` for at forhåndsvise den med **Quick Look**. Quick Look-forhåndsvisninger fungerer, selv når Obsidian er lukket.

## Omdøb en note

Sådan omdøber du en aktiv note:

1. Markér notens navn øverst i editoren (eller tryk `F2`).
2. Angiv det nye navn og tryk `Retur`.

Når du omdøber en fil, vil Obsidian automatisk opdatere alle links til den fil.

Du kan omdøbe en note eller en mappe uden at åbne den, ved at benytte [[Filstifinder#Omdøb en fil eller en mappe|stifinderen]]

## Slet en note

Du kan slette en aktiv note ved at vælge **Flere muligheder → Slet fil** i notens øverste højre hjørne.

Eller vælg **Slet nuværende fil** fra [[Fastgjorte kommandoer|kommandopaletten]].

Du kan også slette en note eller en mappe ved at anvende [[Filstifinder#Slet en fil eller en mappe|stifinderen]].

> [!note] Hvad sker der med filer, når jeg har slettet dem?
> For at ændre, hvad der skal ske med slettede filer, kan du vælge en af følgende muligheder under **[[Indstillinger]] → Filer og links**:
>
> - **Systemets papirkurv**: Slettede filer flyttes til operativsystemets papirkurv som standard. For at gendanne en fil skal du bruge din foretrukne filhåndtering.
> - **Obsidians papirkurv**: Du kan sende slettede filer til en `.trash`-mappe i din boks.
> - **Slet permanent**: Filer slettes med det samme og kan ikke gendannes.

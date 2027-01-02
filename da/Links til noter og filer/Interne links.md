---
aliases:
  - Internt link
  - Link til blokke
  - Interne links
  - Link noter og filer/Interne links
cssclasses:
  - soft-embed
description: 'Lær hvordan du linker til noter, vedhæftninger og andre filer.'
permalink: links
publish: true
mobile: true
---
Her kan du lære, hvordan du kan linke til noter, vedhæftninger, og andre filer i dine noter ved at benytte _interne links_. Ved at linke noter kan du danne et netværk af viden. ^b15695

Obsidian kan automatisk opdatere interne links i din boks, når du omdøber en fil. Hvis du vil spørges hver gang, kan du deaktivere den automatiske opdatering under:

**[[Indstillinger]]** → **[[Indstillinger#Filer og links|Filer og links]]** → **[[Indstillinger#Opdater automatisk interne links|Opdater automatisk interne links]]**.

## Understøttede formater for interne links

Obsidian understøtter følgende linkformater:

- Wikilink: `[[De tre bevægelseslove]]` eller `[[De tre bevægelseslove.md]]`
- Markdown: `[De tre bevægelseslove](Three%20laws%20of%20motion)` eller `[De tre bevægelseslove](Three%20laws%20of%20motion.md)`

Eksemplerne ovenfor er ækvivalente. De ser ens ud i editoren og linker til den samme note.

For at linke til en note i en mappe skal du inkludere mappestien før notens navn. Mappestier starter ved boksens rod og bruger skråstreger (`/`), selv på Windows: `[[Projekter/De tre bevægelseslove]]` eller `[De tre bevægelseslove](Projects/Three%20laws%20of%20motion.md)`.

Hvis linket peger på en note, der endnu ikke eksisterer, opretter Obsidian noten på den angivne mappesti i stedet for at bruge din [[Indstillinger#Standardplacering for nye noter|standardplacering for nye noter]].

> [!note] Note
> Når du benytter Markdown-formatet, skal du sørge for at [URL-kode](https://en.wikipedia.org/wiki/Percent-encoding) linkets destination. Mellemrum bliver for eksempel til `%20`.

Obsidian genererer links i Wikilink-formatet som standard, da det er et mere kompakt format. Hvis interoperabilitet er vigtigt for dig, kan du deaktivere Wikilinks og benytte Markdown-links i stedet.

Sådan benytter du Markdown-formatet:

1. Åbn **[[Indstillinger]]**.
2. Deaktiver **Benyt \[\[Wikilinks\]\]** under **Filer og links**.

Selvom du deaktiverer Wikilink-formatet, kan du stadig benytte autofuldførelse af links ved at skrive to firkantede parenteser `[[`. Når du vælger en af de foreslåede filer, vil Obsidian i stedet generere et Markdown-link.

> [!note] Ugyldige tegn
> En tekststreng, der indeholder følgende tegn, virker muligvis ikke som et link: `# | ^ : %% [[ ]]`.
>
> Vi anbefaler, at du undgår disse tegn og bruger [sikre filnavne](https://stackoverflow.com/questions/1976007/what-characters-are-forbidden-in-windows-and-linux-directory-names).

## Link til en fil

Du kan oprette et link i redigeringstilstand på en af følgende måder:

- Skriv `[[` i editoren, og vælg den fil, du vil lave et link til.
- Markér tekst i editoren, og skriv derefter `[[`.
- Åbn [[Kommandopaletten|kommandopaletten]], og vælg derefter Tilføj internt link.

For at genbruge et link skal du højreklikke på det og vælge **Kopiér link**. Det kopierede link bruger din boks' linkformat.

Du kan linke til alle [[Accepterede filformater|accepterede filformater]], men links til andre filformater end Markdown skal indeholde filtypenavnet, fx `[[Figur 1.png]]`.

> [!tip] Hvis du præfikser et internt link med et udråbstegn (!), så indlejrer du det linkede indhold. Se [[Indlejr filer]] for flere detaljer.

> [!info] Ekskluderede filer
> Filer, der matcher dine [[Indstillinger#Ekskluderede filer|Ekskluderede filer]]-mønstre, nedprioriteres i linkforslag, når du opretter interne links.

## Link til en overskrift i en note

Du kan linke til en specifik overskrift i en note, hvilket kaldes et _ankerlink_.

**Opret link til en overskrift i samme note**

For at oprette et link til en overskrift i den samme note, så skriv `[[#` for at se en liste af overskrifter i noten.

Fx. `[[#Forhåndsvis en linket fil]]` vil oprette et link til [[#Forhåndsvis en linket fil]].

**Opret link til en overskrift i en anden note**

For at linke til en overskrift i en anden note skal du tilføje et nummertegn (`#`) i slutningen af linkdestinationen efterfulgt af overskriftens tekst.

Fx. `[[Om Obsidian#Links er førsteklasses borgere]]` vil oprette et link til [[Om Obsidian#Links er førsteklasses borgere]].

**Link til underoverskrifter**

Du kan tilføje et nummertegn for hver underoverskrift.

Fx. `[[Hjælp og support#Fejlrapportering og funktionsanmodninger]]` vil oprette et link til [[Hjælp og support#Fejlrapportering og funktionsanmodninger]].

**Søg efter overskrifter i hele din boks**

For at søge efter overskrifter i hele din boks skal du benytte syntaksen `[[## overskrift]]`.

Fx. vil `[[##` lave en generisk søgning i hele din boks, mens `[[## team]]` vil søge efter alle overskrifter, der indeholder ordet _team_.

> [!info]- Skærmbillede af en søgning efter et link til en overskrift
>
> ![[internal-links-header.png#interface]]

## Link til en blok i en note

En blok er en tekstenhed i din note, fx et afsnit, et blokcitat eller et punkt på en liste.

Du linker til en blok ved at tilføje `#^` i slutningen af linkdestinationen efterfulgt af en unik blokidentifikator, fx `[[2023-01-01#^37066d]]`. Heldigvis behøver du ikke selv at finde blokidentifikatoren. Når du skriver tegnet (`^`), vises en liste med forslag, hvor du kan vælge den ønskede blok.

For *simple afsnit* skal du i slutningen af linjen indsætte et mellemrum efterfulgt af tegnet `^` og blokidentifikatoren:

```md
The quick purple gem dashes through the paragraph with blazing speed. Pen in hand and a paperclip in the other, Gemmy works toward her goal of making the world of note-taking a happier place. ^37066d
```

For *strukturerede blokke* (lister, citater, callouts, tabeller) bør blokidentifikatoren stå på en separat linje med en blank linje før og efter:

```md
> The quick purple gem dashes through the paragraph with blazing speed. Pen in hand and a paperclip in the other, Gemmy works toward her goal of making the world of note-taking a happier place.

^37066f

This is the tale of Gemmy, the Unhelpful assistant.  
```

For *specifikke linjer i en liste* kan blokidentifikatoren placeres direkte på et punkt i listen:

```mathjax
- Gemmy
    $$Paperclip / Pen$$ 
    ^37006f
- Unhelpful assistant
```

> [!warning] Obsidian understøtter ikke links til specifikke dele af citater, callouts eller tabeller.

**Søgning efter blokke på tværs af boksen**

Du kan også søge i hele din boks efter blokke, du vil linke til, ved at anvende syntaksen `[[^^blok]]`. Da flere elementer kan kvalificeres som blokke i forhold til [[#Link til en overskrift i en note|links til overskrifter]], vil denne liste blive meget længere.

> [!info]- Skærmbillede af en søgning efter et link til en blok
> ![[link-block-heading.png#interface]]

Du kan også oprette læsbare blokidentifikatorer ved at tilføje et mellemrum efterfulgt af tegnet (`^`) og identifikatoren. Blokidentifikatorer må kun indeholde bogstaverne A-Z og a-z, cifrene 0-9 og bindestreger.

Fx. kan du tilføje `^quote-of-the-day` i slutningen af en blok:

```md
"You do not rise to the level of your goals. You fall to the level of your systems." by James Clear ^quote-of-the-day
```

Nu kan du linke til blokken ved at skrive `[[2023-01-01#^quote-of-the-day]]`.

> [!warning] Interoperabilitet
> Blokreferencer er specifikke for Obsidian og er ikke en del af standardformatet for Markdown. Links, der indeholder blokreferencer, virker ikke uden for Obsidian.

## Skift visningstekst for et link

Som standard viser Obsidian linkteksten, som den står skrevet. For eksempel:  
- `[[Eksempel]]` vises som [[Eksempel]]  
- `[[Eksempel#Detaljer]]` vises som [[Eksempel#Detaljer]]

Du kan ændre, hvordan et link vises, ved at tilpasse linkteksten:

**Wikilink-format**:  
Skriv en lodret streg (`|`) for at ændre teksten, der anvendes til at vise et link.

- `[[Eksempel|Brugerdefineret navn]]` vises som [[Eksempel|Brugerdefineret navn]]  
- `[[Eksempel#Detaljer|Afsnitsnavn]]` vises som [[Eksempel#Detaljer|Afsnitsnavn]]

**Markdown-format**:  
Benyt `[Visningstekst](Link URL)` for at skifte visningstekst.

- `[Brugerdefineret navn](Example.md)` vises som [Brugerdefineret navn](Example.md)  
- `[Afsnitsnavn](Example.md#Details)` vises som [Afsnitsnavn](Example.md#Details)

Denne metode er brugbar, når du i et enkelt tilfælde ønsker at ændre, hvordan et link ser ud i en bestemt kontekst. Hvis du ønsker at oprette et alternativt navn på et link, som du kan genbruge i hele din boks, kan du anvende et [[Aliasser|alias]] i stedet.

Hvis du fx. ofte refererer til `[[De tre bevægelseslove]]` som `[[De 3 love]]`, kan du tilføje »3 love« som alias. Så kan du nøjes med at skrive aliaset uden at tilføje en brugerdefineret visningstekst hver gang.

> [!tip] Tip
> Benyt [[#Skift visningstekst for et link|visningstekst for et link]], når du vil ændre, hvordan et link ser ud *et bestemt sted*.
>
> Benyt [[Aliasser|aliasser]], når du vil referere til den samme note med *forskellige navne* i hele din boks.
^callout-internal-links-link-text

## Forhåndsvis en linket fil

> [!note] Note
> For at kunne forhåndsvise linkede filer skal du først aktivere [[Sideforhåndsvisning]].

For at forhåndsvise en linket fil skal du holde musen over et internt link. I redigeringstilstand skal du trykke `Ctrl` (eller `Cmd` på macOS), mens du holder musemarkøren over linket. En forhåndsvisning af filens indhold vises ved siden af musemarkøren.

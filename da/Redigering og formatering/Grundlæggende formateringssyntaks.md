---
description: Her kan du lære om grundlæggende Markdown formattering af dine noter i Obsidian
mobile: true
permalink: syntax
publish: true
aliases:
  - grundlæggende-syntaks
  - Grundlæggende formaterings syntaks
  - Redigering og formatering/Grundlæggende formaterings syntaks
---
Lær hvordan du kan anvende grundlæggende formatering i dine noter med [Markdown](https://daringfireball.net/projects/markdown/). Har du brug for mere avanceret syntaks, så læs [[Avanceret formateringssyntaks]].

## Afsnit

Du opretter afsnit i Markdown ved at indsætte en **tom linje** mellem blokke af tekst. Hver tekstblok, der er adskilt af en tom linje, vil blive betragtet som sit eget afsnit.

```md
Dette er et afsnit.

Dette er et andet afsnit.
```

Dette er et afsnit.

Dette er et andet afsnit.

En tom linje i en tekst opretter separate afsnit. Dette er standardadfærden i Markdown.

> [!tip]- Flere mellemrum efter hinanden
> Flere mellemrum efter hinanden i og mellem afsnit bliver omdannet til ét mellemrum, når teksten vises i [[Visninger og redigeringstilstand#Læsning|læsevisning]] eller på websteder med [[Introduktion til Obsidian Publish|Obsidian Publish]].
> 
> ```md
> Mange          tomme          mellemrum efter hinanden
> 
> 
> 
> og mange tomme linjer mellem afsnit.
> ```
> 
> > Mange          tomme          mellemrum efter hinanden
> > 
> > 
> > 
> > og mange tomme linjer mellem afsnit.
> 
> Hvis du vil undgå, at mellemrum slås sammen, eller indsætte flere mellemrum, kan du anvende HTML-koderne `&nbsp;` (hårdt mellemrum) eller `<br>` (linjeskift).

### Linjeskift

Når du trykker `Retur` én gang, vil Obsidian som standard lave en ny linje i din note. Når noten gengives, bliver linjen behandlet som en *fortsættelse* af samme afsnit, som det er sædvanligt i Markdown. For at indsætte et linjeskift *i* afsnittet uden at starte et nyt afsnit kan du enten:

- Tilføje **to mellemrum** i slutningen af en linje før du trykker `Retur`, eller
- Anvende genvejstasten `Skift+Retur`, som indsætter et linjeskift direkte.

> [!question]- Hvorfor giver flere tryk på `Retur` ikke flere linjeskift i læsevisning?
> Et enkelt tryk på `Retur` ignoreres i Markdown, og flere tryk på `Retur` efter hinanden resulterer i ét nyt afsnit. Denne adfærd følger Markdowns regel for bløde linjeskift, hvor ekstra tomme linjer slås sammen til et enkelt afsnitsskift. Sådan håndterer Markdown tekst som standard, så afsnittene kan læses uden uventede linjeskift.

Obsidian har indstillingen **[[Indstillinger#Følg Markdown-linjeskift|Følg Markdown-linjeskift]]**, som gør, at Obsidian følger Markdown-specifikationen for linjeskift.

Sådan aktiverer du funktionen:

1. Åbn **[[Indstillinger]]**.
2. Gå til fanen **Editor**.
3. Aktivér **Følg Markdown-linjeskift**.

Når **Følg Markdown-linjeskift** er aktiveret i Obsidian, gengives linjeskift på tre forskellige måder, afhængigt af hvordan linjerne er adskilt:

**Ét tryk på `Retur` uden mellemrum**: Et enkelt tryk på `Retur` uden mellemrum sidst på linjen samler de to linjer til én, når teksten gengives.

```md
linje et
linje to
```

Vises som:

linje et linje to

**Ét tryk på `Retur` med to eller flere mellemrum sidst på linjen**: Hvis du tilføjer to eller flere mellemrum i slutningen af første linje før du trykker `Retur`, vil de to linjer være en del af det samme afsnit, men være adskilt af et linjeskift (et HTML-element af typen `<br>`). Vi benytter to understregningstegn i stedet for mellemrum i dette eksempel.

```md
linje tre__  
linje fire
```

Vises som:

linje tre<br>
linje fire

**To tryk på `Retur` (med eller uden mellemrum sidst på linjen)**: Trykker du `Retur` to (eller flere) gange, deles linjerne i to separate afsnit (HTML-elementer af typen `<p>`), uanset om du tilføjer mellemrum i slutningen af den første linje.

```md
linje fem

linje seks
```

Vises som:

<p>line five</p>
<p>line six</p>

## Overskrifter

Du opretter overskrifter ved at tilføje op til seks `#`-tegn før overskriftsteksten. Antallet af `#`-tegn bestemmer overskriftens niveau, som du kan se i [[Disposition|dispositionen]].

```md
# Dette er overskrift 1
## Dette er overskrift 2
### Dette er overskrift 3
#### Dette er overskrift 4
##### Dette er overskrift 5
###### Dette er overskrift 6
```

%% Disse overskrifter bruger HTML, så de ikke fylder i dispositionen eller indholdsfortegnelsen %%
<h1>This is a heading 1</h1>
<h2>This is a heading 2</h2>
<h3>This is a heading 3</h3>
<h4>This is a heading 4</h4>
<h5>This is a heading 5</h5>
<h6>This is a heading 6</h6>

## Fed, kursiv og fremhævet tekst

Tekstformatering kan også foretages med [[Redigeringsgenveje|redigeringsgenveje]].

| Stil | Syntaks | Eksempel | Vises som |
|-|-|-|-|
| Fed | `** **` eller `__ __` | `**Fed tekst**` | **Fed tekst** |
| Kursiv | `* *` eller `_ _`  | `*Kursiv tekst*` | *Kursiv tekst* |
| Gennemstreget | `~~ ~~` |  `~~Gennemstreget tekst~~` | ~~Gennemstreget tekst~~ |
| Fremhæv | `== ==` |  `==Fremhævet tekst==` | ==Fremhævet tekst== |
| Fed og indlejret kursiv | `** **` og `_ _`  | `**Fed tekst og _indlejret kursiv_ tekst**` | **Fed tekst og _indlejret kursiv_ tekst** |
| Fed og kursiv | `*** ***` eller `___ ___` |  `***Fed og kursiv tekst***` | ***Fed og kursiv tekst*** |

Formatering kan tvinges til at blive vist som almindelig tekst ved at tilføje en omvendt skråstreg `\` foran tegnet.

\*\*Denne linje bliver ikke fed\*\*

```markdown
\*\*Denne linje bliver ikke fed\*\*
```

\**Denne linje vises i kursiv og viser stjernerne*\*

```markdown
\**Denne linje vises i kursiv og viser stjernerne*\*
```

### Fremhævningsfarver

Fremhævning understøtter seks farver. Tilføj en farveemoji umiddelbart efter den indledende `==`:

| Farve  | Eksempel              |
| ------ | --------------------- |
| Rød    | `==🔴Vigtigt==`       |
| Orange | `==🟠Følg op==`       |
| Gul    | `==🟡Husk dette==`    |
| Grøn   | `==🟢Fuldført==`      |
| Blå    | `==🔵Reference==`     |
| Lilla  | `==🟣Idé==`           |

Uden en farveemoji bruger fremhævningen dit temas standardfremhævningsfarve.

Du kan også vælge en farve fra formateringsmenuen. Når du skriver `==` i editoren, foreslås fremhævningsfarver. I [[Visninger og redigeringstilstand#Live forhåndsvisning|Live forhåndsvisning]] vises en farveprøve, når markøren placeres inde i en fremhævning. Markér farveprøven for at ændre farven.

## Interne links

Obsidian understøtter to formater til at oprette [[Interne links|interne links]] mellem noter:

- Wikilink: `[[De tre bevægelseslove]]`
- Markdown: `[De tre bevægelseslove](Three%20laws%20of%20motion.md)`

## Eksterne links

Hvis du vil linke til en ekstern URL, kan du oprette et link direkte i teksten ved at sætte linkteksten i firkantede parenteser (`[ ]`) og derefter URL'en i parenteser (`( )`).

```md
[Obsidian Help](https://help.obsidian.md)
```

[Obsidian Hjælp](https://help.obsidian.md)

Du kan også oprette eksterne links til filer i andre bokse ved at linke til en [[Obsidian URI|Obsidian URI]].

```md
[Note](obsidian://open?vault=MainVault&file=Note.md)
```

### Undgå mellemrum i links

Hvis din URL indeholder mellemrum, skal du erstatte mellemrummene med `%20`.

```md
[Min note](obsidian://open?vault=MainVault&file=My%20Note.md)
```

Du kan omgå at erstatte mellemrum med `%20`, hvis du omgiver URL'en med vinkelparenteser (`< >`).

```md
[Min note](<obsidian://open?vault=MainVault&file=My Note.md>)
```

## Eksterne billeder

Du kan tilføje billeder med eksterne URL'er ved at tilføje et udråbstegn `!` før et [[#Eksterne links|eksternt link]].

```md
![Engelbart](https://history-computer.com/ModernComputer/Basis/images/Engelbart.jpg)
```

![Engelbart](https://history-computer.com/ModernComputer/Basis/images/Engelbart.jpg)

Du kan ændre billedets dimensioner ved at tilføje `|640x480` til linkdestinationen, hvor 640 er bredden og 480 er højden.

```md
![Engelbart|100x145](https://history-computer.com/ModernComputer/Basis/images/Engelbart.jpg)
```

Hvis du kun angiver bredden, skaleres billedet med det oprindelige forhold mellem bredde og højde. For eksempel:

```md
![Engelbart|100](https://history-computer.com/ModernComputer/Basis/images/Engelbart.jpg)
```

> [!tip]- Tip
> Hvis du vil tilføje et billede fra din boks, kan du også [[Indlejr filer#Indlejr et billede i en note|indlejre et billede i en note]].

## Citater

Du kan oprette citater ved at tilføje et `>` tegn før teksten.

```md
> Human beings face ever more complex and urgent problems, and their effectiveness in dealing with these problems is a matter that is critical to the stability and continued progress of society.

\- Doug Engelbart, 1961
```

> Mennesker står over for stadig mere komplekse og presserende problemer, og hvor effektivt de håndterer disse problemer, er afgørende for samfundets stabilitet og fortsatte fremskridt.

\- Doug Engelbart, 1961

> [!tip]- Tip
> Du kan omdanne dit citat til en [[Bobler|callout]] ved at tilføje `[!info]` som den første linje i citatet.

## Lister

Du kan oprette uordnede lister ved at tilføje en bindestreg `-`, en stjerne `*` eller et plus `+` før teksten.

```md
- Første listeelement
- Andet listeelement
- Tredje listeelement
```

- Første listeelement
- Andet listeelement
- Tredje listeelement

Du kan oprette en ordnet liste ved at begynde hver linje med et tal efterfulgt af et punktum `.` eller en slutparentes `)`.

```md
1. Første listeelement
2. Andet listeelement
3. Tredje listeelement
```

1. Første listeelement
2. Andet listeelement
3. Tredje listeelement

```md
1) Første listeelement
2) Andet listeelement
3) Tredje listeelement
```

1) Første listeelement
2) Andet listeelement
3) Tredje listeelement

Du kan anvende `Skift+Retur` for at indsætte et [[#Linjeskift|linjeskift]] i en ordnet liste uden at ændre nummereringen.

```md
1. Første listeelement
   
2. Andet listeelement
3. Tredje listeelement
   
4. Fjerde listeelement
5. Femte listeelement
6. Sjette listeelement
```

### Opgavelister

Du kan oprette en opgaveliste ved at starte hvert listeelement med en bindestreg efterfulgt af et mellemrum og derefter `[ ]`.

```md
- [x] Dette er en opgave, som er udført.
- [ ] Denne opgave er ikke færdig.
```

- [x] Dette er en opgave, som er udført.
- [ ] Denne opgave er ikke færdig.

Du kan skifte status på en opgave ved at markere afkrydsningsfeltet i læsevisning.

> [!tip]- Tip
> Du kan anvende et hvilket som helst tegn i de firkantede parenteser for at markere, at opgaven er færdig.
>
> ```md
> - [x] Mælk
> - [?] Æg
> - [-] Æg
> ```
>
> - [x] Mælk
> - [?] Æg
> - [-] Æg

### Underlister

Du kan indlejre en hvilken som helst listetype (ordnet liste, uordnet liste eller opgaveliste) i hvilken som helst anden listetype.

For at oprette underlister skal du indrykke et eller flere listeelementer. Du kan blande listetyper i en underliste:

```md
1. Første listeelement
   1. Ordnet underlisteelement
2. Andet listeelement
   - Uordnet underlisteelement
```

1. Første listeelement
   1. Ordnet underlisteelement
2. Andet listeelement
   - Uordnet underlisteelement

På samme måde kan du oprette en indlejret opgaveliste ved at indrykke et eller flere listeelementer:

```md
- [ ] Opgaveelement 1
	- [ ] Underopgave 1
- [ ] Opgaveelement 2
	- [ ] Underopgave 1
```

- [ ] Opgaveelement 1
	- [ ] Underopgave 1
- [ ] Opgaveelement 2
	- [ ] Underopgave 1

Benyt `Tab` eller `Skift+Tab` til at indrykke eller fjerne indrykning fra markerede listeelementer, så du nemt kan organisere dem.

## Vandret streg

For at lave en vandret streg kan du anvende tre eller flere stjerner `***`, bindestreger `---` eller understregningstegn `___` på en linje for sig. Du kan også adskille tegnene med mellemrum.

```md
***
****
* * *
---
----
- - -
___
____
_ _ _
```

***

## Kode

Du kan formatere kode i en sætning eller i sin egen blok.

### Indlejret kode

Du kan formatere kode i en sætning ved at anvende enkelte backticks.

```md
Tekst i `backticks` på en linje vil blive formateret som kode.
```

Tekst i `backticks` på en linje vil blive formateret som kode.

Hvis du vil vise en backtick i indlejret kode, skal du sætte dobbelte backticks rundt om koden som her: indlejret ``kode med et backtick ` indeni``.

### Kodeblokke

For at formatere en blok som kode skal du omslutte den med tre eller flere backticks eller tre eller flere tilder.

~~~
`````
cd ~/Desktop
`````
~~~
`````
~~~
cd ~/Desktop
~~~
`````
`````md
cd ~/Desktop
`````

Du kan også oprette en kodeblok ved at indrykke teksten med `Tab` eller fire mellemrum.
`````md
    cd ~/Desktop
`````

Du kan tilføje syntaksfremhævning til en kodeblok ved at tilføje en sprogkode efter det første sæt backticks.

~~~md
`````js
function fancyAlert(arg) {
  if(arg) {
    $.facebox({div:'#foo'})
  }
}
`````
~~~
`````js
function fancyAlert(arg) {
  if(arg) {
    $.facebox({div:'#foo'})
  }
}
`````

Obsidian anvender Prism til syntaksfremhævning. Se listen over [understøttede sprog](https://prismjs.com/#supported-languages) for at få mere at vide.

> [!info]+ PrismJS og redigeringsvisninger
> [[Visninger og redigeringstilstand#Kildetilstand|Kildetilstand]] og [[Visninger og redigeringstilstand#Live forhåndsvisning|Live forhåndsvisning]] understøtter ikke PrismJS og kan vise syntaksfremhævning anderledes.

#### Indlejring af kodeblokke

Når du har brug for at inkludere en kodeblok inden i en anden kodeblok (f.eks. når du dokumenterer hvordan man bruger kodeblokke), kan du bruge mere end tre backticks eller tilder til den ydre kodeblok.

For at indlejre kodeblokke skal du bruge fire eller flere backticks (eller tilder) til den ydre blok, mens den indre blok bruger tre:
`````md
````md
Sådan opretter du en kodeblok:
```js
console.log("Hello world")
```
````
`````

Du kan også blande backticks og tilder. Dette er særligt nyttigt, når du arbejder med kode, der genererer andre kodeblokke:
`````md
````md
```dataviewjs
dv.paragraph(`
~~~mermaid
graph TD
    A --> B
~~~
`)
```
````
`````

Den ydre kodeblok skal bruge **flere** afgrænsningstegn (backticks eller tilder) end hver af de indre kodeblokke eller bruge en anden type afgrænsningstegn.

## Fodnoter

Du kan tilføje fodnoter[^fodnote] til dine noter ved at anvende følgende syntaks:

[^fodnote]: Dette er en fodnote.

```md
Dette er en simpel fodnote[^1].

[^1]: Dette er den refererede tekst.
[^2]: Tilføj to mellemrum i begyndelsen af hver ny linje.
  Så kan du skrive fodnoter, der strækker sig over flere linjer.
[^note]: Navngivne fodnoter vises stadig som numre, men kan gøre det nemmere at identificere og linke til referencer.
```

Du kan også anvende fodnoter inde i en sætning. Bemærk, at cirkumfleksen (`^`) står uden for de firkantede parenteser.

```md
Du kan også anvende fodnoter i sætninger. ^[Dette er en indlejret fodnote.]
```

> [!note] Bemærk
> Fodnoter i sætninger virker kun i læsevisning og ikke i Live forhåndsvisning.

Brug [[Fodnotevisning|Fodnotevisningen]] til at se alle fodnoter i en note.

## Kommentarer

Du kan tilføje kommentarer ved at sætte `%%` rundt om teksten. Kommentarer er kun synlige i redigeringstilstand.

`%%`-syntaksen er specifik for Obsidian. For at skjule tekst i andre apps kan du bruge en HTML-kommentar, `<!-- -->`. Se [[Obsidian Flavored Markdown]] for at få mere at vide om, hvordan syntaksen i Obsidian adskiller sig fra standard Markdown.

```md
Dette er en %%indlejret%% kommentar.

%%
Dette er en kommentarblok.

Kommentarblokke kan spænde over flere linjer.
%%
```

En indlejret kommentar kan forekomme hvor som helst på en linje, herunder i en overskrift, et listeelement eller fed tekst.

En blokkommentar starter, når en linje begynder med `%%`, og slutter ved den næste `%%`. En blokkommentar kan indeholde tomme linjer og Markdown, såsom overskrifter og lister. Obsidian skjuler det hele i læsevisning.

Tekst efter den afsluttende `%%` forbliver synlig, og Obsidian gengiver dens Markdown. For eksempel vil `%%kommentar%% _kursiv_` kun vise ordet _kursiv_, i kursiv.

> [!warning]+ Luk altid blokkommentarer
> Hvis du starter en blokkommentar og aldrig lukker den, skjules resten af noten i læsevisning.

> [!info]+ Hold kommentarmarkører simple
> Hold begge markører i en indlejret kommentar på én linje, og start en blokkommentar i begyndelsen af en linje.

For at vise `%%` som tekst kan du sætte det i indlejret kode eller tilføje en omvendt skråstreg før hver markør.

## Anvendelse af specialtegn i Markdown

I nogle tilfælde har du måske brug for at vise specialtegn i Markdown, såsom `*`, `_` eller `#`, uden at de udløser formatering. For at vise tegnene, som de er, skal du sætte en omvendt skråstreg (`\`) foran dem.

> [!example] Almindelige tegn, der kan vises med en omvendt skråstreg
> 
> - Stjerne: `\*`
> - Understregningstegn: `\_`
> - Hashtag: `\#`
> - Backtick: `` \` ``
> - Lodret streg (brugt i tabeller): `\|`
> - Tilde: `\~`

```md
\*Denne tekst kommer ikke til at stå i kursiv\*.
```

\*Denne tekst kommer ikke til at stå i kursiv\*.

Hvis du har brug for at vise et punktum efter et tal i en nummereret liste uden at udløse automatisk listeformatering, skal du sætte en omvendt skråstreg (`\`) umiddelbart foran punktummet. Den skal **ikke** stå foran tallet.

```md
1\. Dette bliver ikke et listeelement.
```

1\. Dette bliver ikke et listeelement.

## Få mere at vide

Du kan lære om avanceret formateringssyntaks såsom tabeller, diagrammer og matematiske udtryk i [[Avanceret formateringssyntaks]].

Hvis du vil vide mere om, hvordan Obsidian fortolker Markdown, så læs [[Obsidian Flavored Markdown]].

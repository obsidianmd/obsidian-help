---
description: Lær hvordan du kan ændre dele af Obsidians udseende uden at skulle udvikle et helt tema.
mobile: true
permalink: snippets
publish: true
aliases:
  - css-kodestykker
  - CSS kodestykker
  - Udvid Obsidian/CSS kodestykker
---
Lær hvordan du kan ændre dele af Obsidians udseende uden at skulle [udvikle et tema](https://docs.obsidian.md/Themes/App+themes/Build+a+theme).

> [!tip] Hvis du leder efter en guide til at håndtere CSS til [[Introduktion til Obsidian Publish|Obsidian Publish]], så læs guiden: [[Tilpas dit websted]].

CSS er et sprog, der kontrollerer, hvordan HTML ser ud. Ved at tilføje CSS-kodestykker kan du ændre dele af Obsidians brugergrænseflade, fx størrelse og farve af overskrifter. Obsidian har [CSS-variabler](https://docs.obsidian.md/Reference/CSS+variables/CSS+variables), som gør det nemt at tilpasse brugerfladen.

Obsidian leder efter CSS-kodestykker i boksens [[Konfigurationsmappe|konfigurationsmappe]].

## Sådan tilføjer du et CSS-kodestykke

På **computer** ![[lucide-monitor-check.svg#icon]] skal du følge disse trin for at tilføje et CSS-kodestykke:

1. Åbn **[[Indstillinger]]** ![[lucide-settings.svg#icon]].
2. Under **Udseende → CSS-kodestykker** skal du markere **Åbn mappe med kodestykker** ![[lucide-folder-open.svg#icon]].
3. Opret en CSS-fil i mappen med kodestykker, der indeholder dit kodestykke.
4. I Obsidian skal du under **Udseende → CSS-kodestykker** markere **Genindlæs kodestykker** ![[lucide-refresh-cw.svg#icon]] for at se kodestykket på listen.
5. Aktivér kodestykket ved at klikke på skifteknappen.

På **mobil/tablet** ![[obsidian-icon-smartphone.svg#icon]] kan du følge disse trin for at tilføje et CSS-kodestykke:

1. Åbn en stifinder og find din boks. Du kan tjekke boksens placering i _Håndtér bokse…_ ved at trykke på din boks og se på stien.
2. Åbn [[Konfigurationsmappe|konfigurationsmappen]] og opret en mappe med navnet `snippets`, hvis den ikke findes.
3. Tilføj dit CSS-kodestykke til mappen.
4. Åbn **[[Indstillinger]]** ![[lucide-settings.svg#icon]] i Obsidian.
5. Markér **Udseende** til venstre.
6. Rul ned til sektionen **CSS-kodestykker**.
7. Tryk på **Genindlæs kodestykker** ![[lucide-refresh-cw.svg#icon]] for at opfriske listen.
8. Tryk på skifteknappen for at aktivere kodestykket.

Du kan alternativt:
- [[Synkroniser dine noter på tværs af enheder|Synkronisere]] eventuelle ændringer med din synkroniseringstjeneste.
- Benytte et fællesskabsplugin til at oprette et kodestykke i Obsidian.

Når et CSS-kodestykke er aktiveret, vil Obsidian automatisk registrere ændringer i det og anvende dem, når du gemmer filen.

> [!tip] Du behøver ikke at genstarte Obsidian for at ændringer får effekt. Men du skal måske benytte kommandoen **Genindlæs Obsidian uden at gemme** i [[Fastgjorte kommandoer|kommandopaletten]] for at se ændringer i det aktive tema eller den aktive note.

## Sådan skriver du CSS til Obsidian

Obsidian tilbyder flere metoder, som gør det nemmere at skrive CSS og giver dig flere muligheder.

Obsidian har en række [CSS-variabler](https://docs.obsidian.md/Reference/CSS+variables/CSS+variables), som gør det nemt at modificere dele af Obsidian, og en indbygget [[Redigering og formatering/Egenskaber#Typer af egenskaber|egenskabstype]] til at ændre udseendet af en eller flere noter.

> [!example] Variabler
> Opret en fil med navnet `headers.css` med følgende indhold for at give de seks [[Grundlæggende formateringssyntaks#Overskrifter|overskriftsniveauer]] regnbuens farver:
>
> ```css
> body {
>   --h1-color: red;
>   --h2-color: orange;
>   --h3-color: yellow;
>   --h4-color: green;
>   --h5-color: blue;
>   --h6-color: pink;
> }
> ```

> [!example] CSS-klasser
> Tildel navnet på en brugerdefineret CSS-klasse (eller en liste over CSS-klasser) til den foruddefinerede [[Redigering og formatering/Egenskaber|egenskab]] `cssclasses` for at få en eller flere noter til at se anderledes ud end andre.
>
> **CSS**:
> ```css
> .red-border img {
>    border-color: #ff0000;
>    border-style: solid;
> }
> ```
>
> **YAML/Egenskaber**:
> ```yaml
> cssclasses:
>  - red-border
> ```
>
> I alle noter, der indeholder værdien `red-border` i egenskaben `cssclasses`, vises billeder med en rød kant.

For at sikre at CSS-filen er gyldig og formateret korrekt, anbefaler vi at validere den med et værktøj som [CSS Validation Service](https://jigsaw.w3.org/css-validator/), da ugyldig CSS ikke vil virke.

## Få mere at vide

- Hvis CSS er nyt for dig, så læs Mozillas guide [Lær at style HTML med CSS](https://developer.mozilla.org/en-US/docs/Learn/CSS).
- Du kan få mere information om styling af Obsidian her:
  - [Om styling](https://docs.obsidian.md/Reference/CSS+variables/About+styling)
  - [Udvikl et tema](https://docs.obsidian.md/Themes/App+themes/Build+a+theme)
  - [Udvikl et tema til Obsidian Publish](https://docs.obsidian.md/Themes/Obsidian+Publish+themes/Build+a+Publish+theme)
  - [Arbejdsgang med Obsidian CSS Inspector](https://forum.obsidian.md/t/obsidian-css-inspector-workflow/58178)

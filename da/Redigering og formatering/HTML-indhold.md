---
permalink: html
aliases:
  - html-indhold
  - HTML indhold
  - Redigering og formatering/HTML indhold
publish: true
mobile: true
---
Obsidian understøtter HTML, som tillader dig at vise dine noter, lige på den måde du ønsker, eller endda [[Indlejr websider|indlejre websider]]. At kunne benytte HTML i dine noter kommer med en risiko. For at forhindre skadelig kode i at gøre skade _renser_ Obsidian al HTML i dine noter.

> [!example] 
> `<script>`-elementet lader dig normalt køre JavaScript, hver gang det indlæses. Hvis Obsidian ikke rensede HTML, kunne en angriber overtale dig til at indsætte en tekst med JavaScript, som udtrækker følsomme oplysninger fra din computer og sender dem tilbage til angriberen.

Når det er sagt, så understøtter Markdown-syntaks ikke alle former for styling, så renset HTML kan være endnu en måde at forbedre kvaliteten af dine noter på. Du kan læse om nogle af de mest almindelige anvendelser af HTML herunder.

## Begrænsninger for HTML

Obsidian har særlige begrænsninger for brugen af HTML i dine noter:

### Ingen Markdown i HTML

Obsidian gengiver ikke Markdown-syntaks inde i HTML-elementer. Det er et bevidst valg for at optimere ydeevnen og holde parserens kompleksitet nede ved behandling af store dokumenter.

Dette virker for eksempel ikke som forventet:

```md
<div>
This **will not** be bold and this `will not` be code.
</div>
```

### HTML-blokke skal være selvstændige

HTML-blokke skal være komplette og må ikke indeholde tomme linjer. Tomme linjer afbryder HTML-blokken.

Dette virker:

```md
<table>
<tr>
<td>Content here</td>
</tr>
</table>
```

Dette virker ikke korrekt:

```md
<table>

<tr>

<td>Content here</td>

</tr>

</table>
```

### Når Markdown ser ud til at virke i HTML

Nogle indlejrede HTML-tags som `<span>` eller `<a>` har begrænset funktionalitet og kan se ud til at gengive Markdown, men i virkeligheden behandles Markdown uden for HTML-konteksten.

Du kan læse mere om, hvordan Obsidian håndterer Markdown, i [[Obsidian Flavored Markdown]].

## Almindelig brug af HTML

> [!info] Du kan læse mere om brugen af `<iframe>` i guiden: [[Indlejr websider]].

### Kommentarer

Den foretrukne måde at tilføje skjulte kommentarer i dine noter på er at benytte [[Grundlæggende formateringssyntaks#Kommentarer|Markdown-kommentarer]]. Nogle metoder til at konvertere Markdown-noter, såsom [Pandoc](https://pandoc.org), har dog begrænset understøttelse af Markdown-kommentarer. I de tilfælde kan du anvende en `<!-- HTML Comment -->` i stedet!

### Understregning

Hvis du hurtigt har brug for at understrege noget i dine noter, kan du anvende `<u>Example</u>` for at oprette <u>din understregede tekst</u>.

### Span/Div

Span- og div-tags kan anvendes til at tilføje brugerdefinerede klasser fra et [[CSS-kodestykker|CSS-kodestykke]] eller brugerdefineret styling til et valgt tekstområde. Du kan for eksempel bruge `<span style="font-family: cursive">your text</span>` til hurtigt at <span style="font-family: cursive">skifte skrifttype</span>.

## Gennemstregning

Har du brug for at gennemstrege <s>noget tekst</s>? Så benyt `<s>this</s>` til at gennemstrege teksten.

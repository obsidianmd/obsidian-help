---
permalink: plugins/backlinks
aliases:
  - plugins/tilbagelinks
  - Plugins/Tilbagelinks
publish: true
mobile: false
---
Med tilbagelinks pluginnet kan du se alle _tilbagelinks_ i det aktive dokument.

Et tilbagelink for en note er et link fra en anden note, som linker til noten. I det følgende eksempel indholder noten "De tre bevægelseslove" et link til noten "Isaac Newton". Det korresponderende tilbagelink linker fra noten "Isaac Newton" tilbage til noten "De tre bevægelseslove":

```mermaid
flowchart LR
  love((De tre bevægelseslove))
  newton((Isaac Newton))

  love --link--> newton
  newton --tilbagelink--> love
```

Tilbagelinks er brugbare til at finde noter, som refererer til den note du arbejder på. Forestil dig, hvis du kunne vise alle tilbagelinks for enhver webside på internettet!

## Vis tilbagelinks

Tilbagelinks pluginnet viser tilbagelinks for den aktive fane. Der er to sektioner, som kan sammenfoldes: **Linkede omtaler** og **Ikke-linkede omtaler**.

- **Linkede omtaler** er tilbagelinks til noter, som indeholder et link i indholdet til den aktive note.
- **Ikke-linkede omtaler** er tilbagelinks til alle de steder i andre noter, hvor den aktive notes navn nævnes.

Det giver følgende muligheder:

- **Sammenfold resultater** skifter mellem at vise omtalerne i hver note eller ej.
- **Vis mere indhold** skifter mellem en forkortet visning af omtalen eller et helt afsnit indeholdende omtalen.
- **Skift sorteringsrækkefølge** giver mulighed for at sortere omtalerne på forskellige måder.
- **Vis søgefilter** åbner et tekstfelt, hvor du har mulighed for at filtrere omtaler. Få mere information om at skrive søgetermer under [[Søg]].

## Vis tilbagelinks for en note

Du kan vise en aktiv notes tilbagelinks med at klikke på **Tilbagelinks** ![[obsidian-icon-links-coming-in.svg#icon]] fanen i det højre sidepanel.

> [!note]
> Hvis du ikke kan se tilbagelinks fanen, kan du gøre den synlig ved at åbne [[Kommandopaletten|kommandopaletten]] og køre kommandoen: **Tilbagelinks: Vis tilbagelinks**

> [!info] Ekskluderede filer
> Filer, der matcher dine [[Indstillinger#Ekskluderede filer|Ekskluderede filer]]-mønstre, vises ikke i Ikke-linkede omtaler.

## Se tilbagelinks for en bestemt note

Tilbagelinks fanen viser tilbagelinks for den aktive note og opdateres, når du skifter til en anden note. Hvis du vil se tilbagelinks for en bestemt note, uanset om den er aktiv eller ej, kan du åbne en _linket_ tilbagelinks fane.

For at åbne en linket tilbagelinks fane:

1. Åbn [[Kommandopaletten|kommandopaletten]].
2. Vælg **Tilbagelinks: Åbn tilbagelinks for nuværende note**.

En separat fane åbnes ved siden af din aktive note. Fanen viser et linkikon for at vise, at den er linket til en note.

## Vis tilbagelinks i en note

I stedet for at vise tilbagelinks i en separat fane kan du vise tilbagelinks nederst i din note.

For at vise tilbagelinks i en note:

1. Åbn [[Kommandopaletten|kommandopaletten]].
2. Vælg **Tilbagelinks: Vis/skjul tilbagelinks i dokument**.

På desktop kan du også højreklikke i notens margen og vælge **Tilbagelinks**.

For at vise tilbagelinks i alle noter skal du slå **Vis tilbagelinks nederst i noter** til i tilbagelinks pluginnets indstillinger.

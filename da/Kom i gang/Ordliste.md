---
permalink: glossary
aliases:
  - ordliste
  - Kom i gang/Ordliste
---
Denne ordbog indeholder almen Obsidian terminologi.

## Alias

Et **alias** er en type [[#Egenskab|egenskab]], der definerer alternative navne for en [[#Note]].

## Vedhæftning

En **vedhæftning** er et [[Accepterede filformater|accepteret filformat]], som er oprettet uden for boksen og tilføjet senere.

## Kommando

En **kommando** er en handling, som kan udføres enten ved at vælge den fra [[Fastgjorte kommandoer|kommandopaletten]] eller ved at tildele den til en [[#Genvejstast|genvejstast]].

## Indlejre

At **indlejre** betyder at en reference til noget eksternt indhold bliver erstattet med selve indholdet, for eksempel for at inkludere et billede i din note. Se også [[Indlejr filer]].

## Frontmatter

Frontmatter er en måde til at definere [[#Egenskab|egenskaber]] ved at tilføje [YAML](https://yaml.org/) eller [JSON](https://www.json.org/) i toppen af en note. Se også [[Redigering og formatering/Egenskaber#Formatet for egenskaber|formatet for egenskaber]].

## Graf

En **graf** er en visualisering, der fremhæver forbindelser mellem [[#Note|noter]]. Se også [[Grafvisning]].

## Genvejstast

En **genvejstast** er en tastaturgenvej til en [[#Kommando|kommando]]. Se også [[Genvejstaster]] og [[Genvejstaster|Sådan gør du/Brug genvejstaster]].

## Link

Et **link** refererer til en anden note eller fil. Et [[Interne links|internt link]] peger til en fil, som findes i den nuværende boks. Et [[Grundlæggende formateringssyntaks#Eksterne links|eksternt link]] peger på en placering uden for boksen, typisk en webside.

## Hovedvinduet

**Hovedvinduet** er det centrale område i Obsidian applikationen, hvor du primært redigerer [[#Note|noter]].

## Markdown

Markdown er et markeringssprog til formatering af tekst og er det primære filformat brugt i noter i Obsidian. Filerne har endelsen `.md`. Se også [[Grundlæggende formateringssyntaks]].

## Note

En **note** er en Markdown-fil, der ligger i en [[#Boks|boks]].

## Plugin

Et **plugin** udvider Obsidian med yderligere funktioner.

- [[Kerneplugins]] er udviklet af Obsidian teamet og er som standard inkluderet i applikationen.
- [[Fællesskabsplugins]] er skrevet af tredjepartsudviklere og skal [[Fællesskabsplugins#Sådan installerer du et fællesskabsplugin|installeres]], før du kan bruge dem.

Du kan [udvikle dit eget plugin](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin).

## Pop ud-vindue

Alle noter i en boks åbner som standard i det samme applikationsvindue. Et **pop ud-vindue** lader dig åbne noter fra den samme boks i separate vinduer, fx. så du kan vise en note på en sekundær skærm.

Se også [[Pop ud-vinduer]].

## Egenskab

[[Redigering og formatering/Egenskaber|Egenskaber]] definerer yderligere information om en note, såsom en forfaldsdato eller en forfatter.

## Båndmenu

**Båndmenuen** fungerer som en container med ikoner til ofte brugte funktioner.

I desktop versionen er den den lodrette kolonne af ikonknapper i kanten af applikationen. Den kan slås til eller fra under Indstillinger → Brugerflade eller via [[Fastgjorte kommandoer|kommandopaletten]].

I mobilversionen er den repræsenteret af en menuknap ![[lucide-menu.svg#icon]] på [[#Statusbar|statusbaren]].

## Sidepanel

Et område som indeholder supplerende [[#Visning|visninger]] organiseret som [[#Fane|faner]]. Et sidepanel kan opdeles i flere [[#Fanegruppe|fanegrupper]].

Desktopudgaven af Obsidian har to sidepaneler, ét på hver side af [[#Hovedvinduet|hovedvinduet]]. Begge sidepaneler kan åbnes via ikonerne i øverste venstre og højre hjørne i Obsidian applikationen eller ved at stryge til venstre eller højre. Det øverste ikon til højre skal holdes nede for at åbne vinduet.

## Kodestykke

Et **kodestykke**, eller [[CSS-kodestykker|CSS-kodestykke]], ændrer udseendet af Obsidian, ligesom et [[#Tema|tema]]. Til forskel fra temaer kan du anvende flere kodestykker på samme tid.

## Statusbar

**Statusbaren** i Obsidian applikationen viser dig essentiel statistik og statusser. Du kan finde den i nederste højre hjørne i desktopversionen, mens den på mobile enheder ligger i bunden af appen.


## Fane

En **fane** indeholder en [[#Visning|visning]]. Faner kan flyttes rundt i [[#Hovedvinduet|hovedvinduet]] og i [[#Sidepanel|sidepanelerne]]. Se også [[Faner]].

## Fanegruppe

En **fanegruppe** er en samling af [[#Fane|faner]] i [[#Hovedvinduet|hovedvinduet]]. Faner i en fanegruppe kan stakkes.

## Tag

Et **tag** er et ord, som starter med tegnet (`#`), fx. `#book`. Tags bruges primært til at finde relaterede [[#Note|noter]].

## Tema

Et **tema** ændrer udseendet af Obsidian applikationen ved brug af [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS). Du kan overstyre dele af temaet ved at benytte [[#Kodestykke|kodestykker]].

## Boks

`Aliasser: lokal boks, lokale data`

En **boks** er en mappe i dit filsystem som indeholder [[#Note|noter]] og en `.obsidian`-mappe med Obsidian-specifikke konfigurationsdata. Se også [[Hvordan Obsidian gemmer data]].

### Ekstern boks

`Aliasser: Eksterne data`

En [[Lokale og fjernbokse|ekstern boks]] er en kopi af din lokale boks, som vedligeholdes med [[Introduktion til Obsidian Sync|Obsidian Sync]]. Dataene i den eksterne boks opdateres ud fra ændringer i de lokale data.

## Visning

En **visning** viser information, fx. [[Søg|søgevisningen]].

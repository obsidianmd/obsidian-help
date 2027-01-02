---
description: Om hvordan båndmenuen fungerer i Obsidian.
publish: true
permalink: ribbon
aliases:
  - båndmenu
  - Brugergrænseflade/Båndmenu
mobile: true
---
Båndmenuen er et område til almindelige kommandoer i Obsidian.

I desktopversionen af Obsidian er båndmenuen en del af det [[Sidebjælke#Åbn skjulte sidepaneler|venstre sidepanel]] og forbliver synlig, selv når venstre sidepanel er lukket. Nye bokse skjuler båndmenuen på desktop. For at slå den til, se [[#Vis båndmenuen]].

På tablets er den til venstre, ligesom på desktop, når **Vis båndmenu** er slået til. Telefoner bruger i stedet [[Navigation#Navigationslinje|navigationslinjen]], hvor du kan tilføje knapper til de kommandoer, du bruger mest.

## Handlinger

Hver handling er vist som et ikon i båndmenuen. Når du fører musemarkøren hen over et ikon, vises et værktøjstip. Når du vælger ikonet, aktiveres den tilhørende handling. På tablets kan du trykke på disse ikoner for at aktivere dem.

Når båndmenuen er skjult, kan du køre de fleste af dens handlinger fra [[Fastgjorte kommandoer|kommandopaletten]]. Boksskifteren, hjælp og [[Indstillinger]] findes i [[Administrer bokse|Boksprofilen]] nederst i det venstre sidepanel.

## Tilpasning af båndmenuen

Dit tilpassede layout for båndmenuen huskes på tværs af sessioner. Det synkroniseres med andre enheder og mobilappen, når appens indstillinger (i filerne `workspace.json` og `workspace-mobile.json`) bliver synkroniseret.

### På desktop

I desktopversionen kan du tilpasse båndmenuen sådan:

- Skift rækkefølgen af handlingerne i båndmenuen ved at trække og slippe ikonerne.
- For at skjule specifikke handlinger kan du højreklikke på et ledigt område i båndmenuen og fjerne markeringen af de handlinger, du vil skjule.

#### Skjul båndmenuen

Du kan skjule båndmenuen på en af disse måder:

- Højreklik på båndmenuen og vælg **Skjul båndmenu**.
- Vælg **Visning** → **Båndmenu** i appmenuen.
- Åbn **[[Indstillinger]]** → **Brugerflade**, og slå **Vis båndmenu** fra.

#### Vis båndmenuen

For at vise båndmenuen i venstre side af vinduet kan du bruge en af disse:

- Vælg **Visning** → **Båndmenu** i appmenuen.
- Højreklik på knappen til venstre sidepanel ![[obsidian-icon-side-bar-left.svg#icon]] og vælg **Båndmenu**.
- Åbn **[[Indstillinger]]** → **Brugerflade**, og slå **Vis båndmenu** til.

> [!tip] Brugerdefineret CSS
> Hvis du bruger et fællesskabstema eller brugerdefineret CSS, skal du sikre dig, at det ikke skjuler båndmenuen via brugerdefinerede stilregler.

### På tablets

1. Åbn **[[Indstillinger]] → Grænseflade → Konfiguration af båndmenu**.
2. Træk i ![[lucide-menu.svg#icon]] for at flytte en handling, eller tryk på ![[lucide-x.svg#icon]] for at skjule den.
3. For at vise en skjult handling skal du vælge den under **Andre båndelementer**.

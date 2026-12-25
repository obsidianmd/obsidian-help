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

På tablets er den til venstre, ligesom på desktop, når **Vis båndmenu** er slået til. Telefoner har ikke en båndmenu som standard. Kør dens handlinger fra [[Fastgjorte kommandoer|kommandopaletten]], eller tilføj dem til [[Navigation#Navigationslinje|navigationslinjen]].

## Handlinger

Hver handling er vist som et ikon i båndmenuen. Når du fører musemarkøren hen over et ikon, vises et værktøjstip. Når du vælger ikonet, aktiveres den tilhørende handling. På mobil kan du trykke på disse ikoner for at aktivere dem.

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

### På mobil

> [!note] Systemets brugerflade
> På telefoner vises disse indstillinger kun, når [[Mobilapp#Systemets brugerflade|systemets brugerflade]] er slået fra. For at åbne båndmenuen skal du vælge **Åbn menu** ![[lucide-menu.svg#icon]] i enden af navigationslinjen.

I mobilversionen af Obsidian kan du udføre handlinger via hurtig adgang, ændre rækkefølgen af elementer og tilpasse båndmenuen. Sådan får du adgang til disse tilpasninger:

1. Åbn Obsidians **[[Indstillinger]]** ![[lucide-cog.svg#icon]].
2. Vælg **Brugerflade**.
3. Vælg **Konfiguration af båndmenu**.

#### Hurtig adgang

Hurtig adgang er som standard sat til "Åbn båndmenu" med et *kort tryk*. Hvis du vælger en anden mulighed til hurtig adgang:

- Den valgte mulighed udløses med et *kort tryk*.
- Båndmenuen åbnes med et *langt tryk*.

> [!info] Mulighederne for hurtig adgang afhænger af indstillingerne i Obsidian og de kerneplugins, du har aktiveret.

#### Ændringer i rækkefølgen og synlighed

For at ændre rækkefølgen af elementer i båndmenuen skal du trykke på knappen **Træk og slip** ![[lucide-menu.svg#icon]], holde den nede og flytte det valgte element op eller ned.

Du kan vise eller skjule elementer i båndmenuen ved hjælp af de røde knapper **Fjern** ![[lucide-minus-circle.svg#icon]] eller de grønne knapper **Tilføj** ![[lucide-plus-circle.svg#icon]].
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]

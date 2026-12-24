---
description: Om hvordan båndmenuen fungerer i Obsidian.
publish: true
permalink: ribbon
aliases:
  - båndmenu
  - Brugergrænseflade/Båndmenu
mobile: true
---
Båndmenuen er det lodrette område helt til venstre i Obsdian og anvendes til almindelige kommandoer.

I desktopversionen af Obsidian er båndmenuen en del af det [[Sidepanel#Åbn skjulte sidepaneler|venstre sidepanel]] og er altid synlig selv hvis venstre sidepanel er skjult. Nye bokse skjuler båndmenuen på desktop. For at slå den til, se [[#Vis båndmenuen]].

På tablets er den til venstre, ligesom på desktop, når **Vis båndmenu** er slået til. Telefoner har ikke en båndmenu som standard. Kør dens handlinger fra [[Kommandopalet|kommandopaletten]], eller tilføj dem til [[Navigation#Navigationslinje|navigationslinjen]].

## Handlinger

Hver handling er vist som et ikon i båndmenuen. Føres musemarkøren hen over et ikon vil et værktøjstip blive vist; Et klik eller tryk vil aktivere handlingen. På mobil kan du tappe på disse ikoner for at aktivere dem.

Når båndmenuen er skjult, kan du køre de fleste af dens handlinger fra [[Kommandopalet|kommandopaletten]]. Boksskifteren, hjælp og [[Indstillinger]] findes i [[Administrer bokse|Boksprofilen]] nederst i det venstre sidepanel.

## Tilpasning af båndmenuen

Dine tilpasninger af båndmenuen huskes over sessioner og synkroniseres med andre enheder og på mobil appen, når app indstillinger (i filerne `workspace.json` og `workspace-mobile.json`) bliver synkroniseret.

### På desktop

I desktop versionen kan du tilpasse båndmenuen sådan:

- Flyt rundt på rækkefølgen af båndmenu handlingerne ved at trække og slippe ikonerne i den rækkefølge du ønsker dem.
- For at skjule specifikke handlinger kan du højreklikke på et ledigt område i båndmenuen og fjerne markeringen på den handling, som du vil skjule.

#### Skjul båndmenuen

Du kan skjule båndmenuen på en af disse måder:

- Højreklik på båndmenuen og vælg **Skjul båndmenu**.
- I appmenuen vælg **Vis** → **Båndmenu**.
- Åbn **[[Indstillinger]]** → **Grænseflade**, og slå **Vis båndmenu** fra.

#### Vis båndmenuen

For at vise båndmenuen i venstre side af vinduet kan du bruge en af disse:

- I appmenuen vælg **Vis** → **Båndmenu**.
- Højreklik på knappen til venstre sidepanel ![[obsidian-icon-side-bar-left.svg#icon]] og vælg **Båndmenu**.
- Åbn **[[Indstillinger]]** → **Grænseflade**, og slå **Vis båndmenu** til.

> [!tip] Brugerdefineret CSS
> Hvis du bruger et fællesskabstema eller brugerdefineret CSS, skal du sikre dig, at det ikke skjuler båndmenuen via brugerdefinerede stilregler.

### På mobil

> [!note] Systemets brugerflade
> På telefoner vises disse indstillinger kun, når [[Mobilapp#Systemets brugerflade|systemets brugerflade]] er slået fra. For at åbne båndmenuen skal du vælge **Åbn menu** ![[lucide-menu.svg#icon]] i enden af navigationslinjen.

I mobilversionen kan du udføre hurtige handlinger, omarrangere handlinger, og tilpasse en handlings synlighed på båndmenuen. For at tilgå disse tilpasninger, skal du:

1. Åbn Obsidians **[[Indstillinger]]** ![[lucide-cog.svg#icon]].
2. Vælg **Grænseflade**.
3. Vælg **Konfiguration af båndmenu**.

#### Hurtig tilgang

Hurtig tilgang funktionen er som standard sat til "Åbn båndmenu" med et *kort tryk*.
Hvis du vælger en anden måde som hurtig tilgang:

- Vil den valgte mulighed blive udløst af et *kort tryk*.
- Tilgangen til båndmenuen vil ændre sig til et *langt tryk*.

> [!info] Mulighederne for hurtig tilgang afhænger af indstillingerne i Obsidian og de kerneplugins du har aktiveret.

#### Ændringer i rækkefølgen og synlighed

For at ændre rækkefølgen af handlinger i båndmenuen skal du trykke og holde **Træk og slip** ![[lucide-menu.svg#icon]] knappen og flytte den valgte handling op eller ned.

Du kan vise eller skjule handlinger i båndmenuen ved at anvende de røde **Fjern** ![[lucide-minus-circle.svg#icon]] knapper eller de grønne **Tilføj** ![[lucide-plus-circle.svg#icon]] knapper for at skifte mellem deres synlighed.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]

---
permalink: ribbon
publish: true
mobile: true
description: 'Lær hvordan du bruker båndet, et område for vanlige kommandoer i Obsidian, og tilpass det på datamaskin og mobil.'
---
Båndet fungerer som et sted for vanlige kommandoer i Obsidian.

På skrivebord er det plassert i [[Sidefelt#Åpne skjulte sidefelt|venstre sidepanel]] og forblir synlig selv når det venstre sidepanelet er lukket. Nye hvelv skjuler båndet på skrivebordet. For å slå det på, se [[#Vis båndet]].

På nettbrett er det til venstre, som på skrivebordet, når **Vis båndet** er på. Telefoner har ikke et bånd som standard. Kjør handlingene fra [[Kommandovelger|kommandovelgeren]], eller legg dem til i [[Navigasjon#Navigasjonslinje|navigasjonslinjen]].

## Handlinger

Hver handling er representert av et ikon i båndet. Hold musepekeren over et ikon for å vise et verktøytips, eller velg ikonet for å aktivere den tilknyttede handlingen. På mobil kan du trykke på disse ikonene for å aktivere dem.

Når båndet er skjult, kan du kjøre de fleste handlingene fra [[Kommandovelger|kommandovelgeren]]. Hvelvbytteren, hjelp og [[Innstillinger]] finnes i [[Administrer hvelv|Hvelvprofilen]] nederst i det venstre sidepanelet.

## Tilpass båndet

Det tilpassede oppsettet for båndet huskes mellom økter. Det synkroniseres med andre enheter og mobilappen når appinnstillinger (i filene `workspace.json` og `workspace-mobile.json`) synkroniseres.

### Skrivebord

På skrivebordsversjonen kan du tilpasse båndet som følger:

- Endre rekkefølgen på handlingene i båndet ved å dra og slippe ikonene.
- For å skjule spesifikke handlinger, høyreklikk på et tomt område i båndet og fjern avmerkingen for handlingene du vil skjule.

#### Skjul båndet

Du kan skjule båndet på følgende måter:

- Høyreklikk på båndet og velg **Skjul båndet**.
- I appmenyen, velg **Visning** → **Bånd**.
- Åpne **[[Innstillinger]]** → **Grensesnitt**, og deaktiver **Vis båndet**.

#### Vis båndet

For å vise båndet på venstre side av vinduet, bruk en av disse:

- I appmenyen, velg **Visning** → **Bånd**.
- Høyreklikk på bryteren for venstre sidepanel ![[obsidian-icon-side-bar-left.svg#icon]] og velg **Bånd**.
- Åpne **[[Innstillinger]]** → **Grensesnitt**, og aktiver **Vis båndet**.

> [!tip] Tilpasset CSS
> Hvis du bruker et fellesskapstema eller tilpasset CSS, sørg for at det ikke skjuler båndet gjennom egendefinerte stilregler.

### Mobil

> [!note] Systemets brukergrensesnitt
> På telefoner vises disse innstillingene bare når [[Mobilapp#Systemets brukergrensesnitt|systemets brukergrensesnitt]] er av. For å åpne båndmenyen, velg **Åpne meny** ![[lucide-menu.svg#icon]] på enden av navigasjonslinjen.

I mobilversjonen av Obsidian kan du utføre hurtigtilgangshandlinger, omorganisere elementer og tilpasse båndmenyen. For å få tilgang til disse tilpasningene, følg disse trinnene:

1. Åpne Obsidians **[[Innstillinger]]** ![[lucide-cog.svg#icon]].
2. Velg **Grensesnitt**.
3. Velg **Konfigurasjon av båndmeny**.

#### Hurtigtilgang

Som standard er hurtigtilgangsalternativet satt til «Åpne båndmeny» ved et *kort trykk*. Hvis du velger et annet alternativ som hurtigtilgang:

- Det valgte alternativet utløses med et *kort trykk*.
- Tilgangen til båndmenyen endres til et *langt trykk*.

> [!info] Hurtigtilgangsalternativer avhenger av Obsidian-innstillingene og grunntilleggene du har aktivert.

#### Omorganisering og synlighet

For å endre rekkefølgen på elementer i båndmenyen, trykk og hold **dra-og-slipp**-knappen ![[lucide-menu.svg#icon]] og flytt det valgte elementet opp eller ned.

Du kan vise eller skjule elementer i båndmenyen ved å bruke den røde **fjern**-knappen ![[lucide-minus-circle.svg#icon]] eller den grønne **legg til**-knappen ![[lucide-plus-circle.svg#icon]] for å veksle synligheten.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]

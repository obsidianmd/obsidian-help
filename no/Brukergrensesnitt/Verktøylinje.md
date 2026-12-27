---
permalink: ribbon
publish: true
mobile: true
description: 'Lær hvordan du bruker båndet, et område for vanlige kommandoer i Obsidian, og tilpass det på datamaskin og mobil.'
---
Båndet fungerer som et sted for vanlige kommandoer i Obsidian.

På skrivebord er det plassert i [[Sidefelt#Åpne skjulte sidefelt|venstre sidepanel]] og forblir synlig selv når det venstre sidepanelet er lukket. Nye hvelv skjuler båndet på skrivebordet. For å slå det på, se [[#Vis båndet]].

På nettbrett er det til venstre, som på skrivebordet, når **Vis båndet** er på. Telefoner bruker i stedet [[Navigasjon#Navigasjonslinje|navigasjonslinjen]], der du kan legge til knapper for kommandoene du bruker mest.

## Handlinger

Hver handling er representert av et ikon i båndet. Hold musepekeren over et ikon for å vise et verktøytips, eller velg ikonet for å aktivere den tilknyttede handlingen. På nettbrett kan du trykke på disse ikonene for å aktivere dem.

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

### Nettbrett

1. Åpne **[[Innstillinger]] → Grensesnitt → Konfigurasjon av båndmeny**.
2. Dra ![[lucide-menu.svg#icon]] for å flytte en handling, eller trykk på ![[lucide-x.svg#icon]] for å skjule den.
3. For å vise en skjult handling, velg den under **Andre elementer i båndet**.

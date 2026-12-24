---
permalink: ribbon
publish: true
mobile: true
description: 'Lær hvordan du bruker båndet, et område for vanlige kommandoer i Obsidian, og tilpass det på datamaskin og mobil.'
---
Verktøylinjen fungerer som et sted for vanlige kommandoer i Obsidian.

På skrivebord er den plassert i [[Sidefelt#Åpne skjulte sidefelt|venstre sidefelt]] og forblir synlig selv når det venstre sidefeltet er lukket. Nye hvelv skjuler båndet på skrivebordet. For å slå det på, se [[#Vis verktøylinjen]].

På nettbrett er den til venstre, som på skrivebordet, når **Vis båndet** er på. Telefoner har ikke et bånd som standard. Kjør handlingene fra [[kommandovelger|kommandovelgeren]], eller legg dem til i [[Navigasjon#Navigasjonslinje|navigasjonslinjen]].

## Handlinger

Hver handling er representert av et ikon i verktøylinjen. Hold musepekeren over disse ikonene for å vise et verktøytips, mens du velger dem vil aktivere den tilknyttede handlingen. På mobil kan du trykke på disse ikonene for å aktivere dem.

Når båndet er skjult, kan du kjøre de fleste handlingene fra [[kommandovelger|kommandovelgeren]]. Hvelvbytteren, hjelp og [[Innstillinger]] finnes i [[Administrer hvelv|Hvelvprofilen]] nederst i det venstre sidepanelet.

## Tilpass verktøylinjen

Ditt tilpassede verktøylinjeoppsett huskes mellom økter. Det synkroniseres med andre enheter og mobilappen når appinnstillinger (i filene `workspace.json` og `workspace-mobile.json`) synkroniseres.

### Skrivebord

På skrivebordsversjonen kan du tilpasse verktøylinjen som følger:

- Endre rekkefølgen på verktøylinjehandlinger ved å dra og slippe ikonene.
- For å skjule spesifikke handlinger, høyreklikk på et tomt område i verktøylinjen og fjern avmerkingen for handlingene du vil skjule.

#### Skjul verktøylinjen

Du kan skjule verktøylinjen på følgende måter:

- Høyreklikk på verktøylinjen og velg **Skjul båndet**.
- I appmenyen, velg **Vis** → **Bånd**.
- Åpne **[[Innstillinger]]** → **Grensesnitt**, og deaktiver **Vis båndet**.

#### Vis verktøylinjen

For å vise båndet på venstre side av vinduet, bruk en av disse:

- I appmenyen, velg **Vis** → **Bånd**.
- Høyreklikk på bryteren for venstre sidepanel ![[obsidian-icon-side-bar-left.svg#icon]] og velg **Bånd**.
- Åpne **[[Innstillinger]]** → **Grensesnitt**, og aktiver **Vis båndet**.

> [!tip] Tilpasset CSS
> Hvis du bruker et community-tema eller tilpasset CSS, sørg for at det ikke skjuler verktøylinjen gjennom egendefinerte stilregler.

### Mobil

> [!note] Systemets brukergrensesnitt
> På telefoner vises disse innstillingene bare når [[Mobilapp#Systemets brukergrensesnitt|systemets brukergrensesnitt]] er av. For å åpne båndmenyen, velg **Åpne meny** ![[lucide-menu.svg#icon]] på enden av navigasjonslinjen.

I mobilversjonen av Obsidian kan du utføre hurtigtilgangshandlinger, omorganisere elementer og tilpasse verktøylinjemenyen. For å få tilgang til disse tilpasningene, følg disse trinnene:

1. Åpne Obsidians **[[Innstillinger]]** ![[lucide-cog.svg#icon]].
2. Velg **Grensesnitt**.
3. Velg **Konfigurasjon av båndmeny**.

#### Hurtigtilgang

Som standard er hurtigtilgangsalternativet satt til «Åpne verktøylinje-meny» ved et *kort trykk*. Hvis du velger et annet alternativ som hurtigtilgang:

- Det valgte alternativet utløses med et *kort trykk*.
- Tilgangen til verktøylinjemenyen endres til et *langt trykk*.

> [!info] Hurtigtilgangsalternativer avhenger av Obsidian-innstillingene og kjerneutvidelsene du har aktivert.

#### Omorganisering og synlighet

For å endre rekkefølgen på elementer i verktøylinjemenyen, trykk og hold **dra-og-slipp**-knappen ![[lucide-menu.svg#icon]] og flytt det valgte elementet opp eller ned.

Du kan vise eller skjule elementer i verktøylinjemenyen ved å bruke den røde **fjern**-knappen ![[lucide-minus-circle.svg#icon]] eller den grønne **legg til**-knappen ![[lucide-plus-circle.svg#icon]] for å veksle synligheten.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]

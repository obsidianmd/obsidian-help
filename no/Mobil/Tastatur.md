---
permalink: keyboard
publish: true
mobile: true
description: 'Bruk og tilpass redigeringsverktøylinjen, formateringstastaturet og Markdown-gamepad på mobil.'
---
På [[iOS og iPadOS|iOS]] og [[Android]] legger Obsidian til en verktøylinje over systemtastaturet, samt to tastaturer for redigering av Markdown:

- [[#Verktøylinje for redigering|Verktøylinjen for redigering]] setter inn lenker og vedlegg, og kjører kommandoer.
- [[#Formateringstastatur|Formateringstastaturet]] stilsetter tekst.
- [[#Markdown Gamepad]] flytter markøren, markerer tekst, og redigerer blokker og tabeller.

## Verktøylinje for redigering

Verktøylinjen for redigering er raden med knapper over tastaturet. Sveip til venstre eller høyre på verktøylinjen for å se flere knapper.

![[ios-editor-toolbar.png|386]]

Som standard har den disse knappene:

- ![[lucide-paperclip.svg#icon]] **Sett inn vedlegg** legger til en fil, tegning, skanning eller foto. Se [[Vedlegg#Legg til et vedlegg på mobil|Legg til vedlegg på mobil]].
- ![[lucide-command.svg#icon]] **Kommandoer** åpner en søkbar liste over kommandoer.
- ![[lucide-link.svg#icon]] **Legg til lenke** legger til en [[Interne lenker|intern lenke]]. Trykk og hold for å legge til en innebygging eller en ekstern lenke i stedet.
- ![[lucide-undo-2.svg#icon]] **Angre** og ![[lucide-redo-2.svg#icon]] **Gjør om** går bakover og fremover gjennom redigeringene dine.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Formateringstastatur** åpner [[#Formateringstastatur|formateringstastaturet]].
- ![[lucide-list-plus.svg#icon]] **Blokktastatur** åpner [[#Markdown Gamepad]].
- **Kontekstavhengige valg** avhenger av hvor markøren er plassert.

### Kontekstavhengige valg

Verktøylinjen legger til knapper når markøren er i en av disse blokkene:

- **Liste** — Rykk inn eller reduser innrykk på elementet, flytt det opp eller ned, eller endre typen liste.
- **Tabell** — Legg til eller slett rader og kolonner, eller flytt en rad opp eller ned.
- **Kodeblokk** — Velg språk.
- **Infoboks** — Velg type.

### Tilpass verktøylinjen for redigering

1. Åpne **[[Innstillinger]] → Grensesnitt → Verktøylinje for redigering**.
2. Dra en knapp for å flytte den, eller fjern de du ikke bruker.
3. Velg **Legg til en kommando …** for å legge til en knapp for en kommando.

For å bringe tilbake en standardknapp, velg den under **Standardvalg**. For å angre alle endringene dine, velg **Tilbake til standard**.

### Tilpass kommandolisten

**Kommandoer**-knappen viser dine valgte kommandoer først, etterfulgt av de andre du kan kjøre. For å velge hvilke som kommer først:

1. Åpne **[[Innstillinger]] → Grensesnitt → Redigeringskommandoer**.
2. Under **Kommandoer**, dra kommandoer for å endre rekkefølgen, eller fjern de du ikke bruker.
3. For å legge til en redigeringskommando, velg den under **Flere kommandoer**. For å legge til en annen kommando, velg **Legg til en kommando …**.

## Bytt tastatur

Formateringstastaturet og Markdown Gamepad tar plassen til systemtastaturet. Mens du redigerer et notat, bruk knappene i verktøylinjen for redigering:

- Velg ![[obsidian-icon-upper-lowercase.svg#icon]] for å åpne formateringstastaturet.
- Velg ![[lucide-list-plus.svg#icon]] for å åpne Markdown Gamepad. I innstillinger heter denne knappen **Blokktastatur**.
- Sveip til venstre eller høyre på tastene for å flytte mellom de to. På Gamepad, start sveipet utenfor putene.
- Velg den samme knappen igjen for å gå tilbake til systemtastaturet.

Hvis du ikke ser disse knappene, [[#Tilpass verktøylinjen for redigering|legg dem tilbake i verktøylinjen]].

## Formateringstastatur

Marker tekst, og velg deretter en tast for å formatere den. Hvis ingenting er markert, gjelder formateringen for ordet ved markøren, eller for den neste teksten du skriver.

![[ios-formatting-keyboard.png|400]]

- **Overskrifter** — Gjør linjen om til en overskrift, eller tilbake til brødtekst.
- **Tekst** — Fet, kursiv, gjennomstreking, kode og utheving. Velg uthevingsfargen med tasten ved siden av.
- **Lister** — Punktmerking, nummererte og oppgavelister. Rykk inn eller reduser innrykk på et element.
- **Lenker** — Legg til en [[Interne lenker|intern lenke]] eller ekstern lenke. Systemtastaturet kommer tilbake slik at du kan skrive.
- **Matte og fotnoter** — Legg til innebygd matte eller en [[Grunnleggende formateringssyntaks#Fotnoter|fotnote]].

Velg en uthevet tast igjen for å fjerne den formateringen.

## Markdown Gamepad

Markdown Gamepad er lagt ut som en spillkontroller, med en pute på hver side og taster i mellom.

![[ios-markdown-gamepad.png|400]]

- **Høyre pute** — Flytt markøren opp, ned, til venstre eller høyre. Hold en retning for å fortsette å flytte.
- **Venstre pute** — Flytt linjen opp eller ned, og rykk inn eller reduser innrykk.
- **Midtre taster** — Gjør linjen om til en liste eller sitat, eller sett inn en [[Uthevede blokker|infoboks]], kodeblokk, matteblokk, innebygging eller tabell. Velg type infoboks eller kodespråk med tasten ved siden av.
- **Papirkurv** — Slett avsnittet.
- **Marker** — Slå markering på eller av. Denne tasten er ved siden av **Papirkurv**.

### Marker tekst

Når markering er på, endres putene og tastene:

![[ios-markdown-gamepad-select.png|400]]

- Venstre pute flytter starten av markeringen, og høyre pute flytter slutten.
- De midtre tastene klipper ut, kopierer og limer inn.
- **Marker blokk** markerer blokken ved markøren. Tasten endres deretter til **Velg alt** for hele notatet, og så til **Opphev valg av alle**. I en tabellcelle markerer den cellens tekst i stedet.
- **Papirkurv** sletter den markerte teksten.

Markering slås også av når du lukker tastaturet.

### Rediger tabeller

Når markøren er i en [[Avansert formateringssyntaks#Tabeller|tabell]], endres tastene til tabellkontroller:

![[ios-markdown-gamepad-table.png|400]]

- **Venstre pute** — Flytt raden opp eller ned, eller kolonnen til venstre eller høyre.
- **Midtre taster** — Legg til, dupliser eller slett en rad eller kolonne, og juster en kolonne til venstre, midtstilt eller høyre. Velg den aktive justeringen igjen for å tilbakestille den.
- **Papirkurv** — Slett tabellen.

---
permalink: share-sheet
description: Fang innhold fra nettsider og andre apper inn i Obsidian-hvelvet ditt ved hjelp av delingsmenyen.
---
Obsidians Del-ark lar deg fange innhold fra nettsider. Det fungerer også med apper som YouTube og andre sosiale nettverk.

## iOS

> [!note]
> - Det native Del-arket er tilgjengelig på iOS og iPadOS 18 og høyere.
> - Del-ark-funksjonene beskrevet i denne seksjonen krever Obsidian 1.13.0 eller nyere.

Bruk Del-arket for å raskt sende innhold fra en annen app til Obsidian:

1. I en annen app, trykk på **Del**-knappen.
2. Velg **Obsidian**.
3. Velg en Plassering.
4. Gjennomgå eller rediger det fangede innholdet.
5. Trykk **Lagre**.

![[ios-share-sheet-extension.png#phone|300]]

### Plasseringer

Plasseringer lar deg bestemme hvor det delte innholdet skal lagres før du lagrer det.

Plasseringer kan fange til:

- **Nytt notat** — Opprett et nytt notat i et hvelv eller en mappe.
- **Daglig notat** — Legg til innhold i begynnelsen eller slutten av dagens daglige notat.
- **Bokmerket notat** — Legg til innhold i begynnelsen eller slutten av et bokmerket notat.
- **Notat** — Velg et eksisterende notat i hvelvet ditt.
- **Nytt bokmerke** — Lagre en delt URL til Obsidian-bokmerker.

![[ios-share-sheet-locations.png#phone|300]]

### Tilpasse plasseringer

Du kan opprette Plasseringer for vanlige arbeidsflyter, som å lagre artikler i en innboks, legge til sitater i det daglige notatet, eller legge til lenker i bokmerker.

For å tilpasse Plasseringer:

1. Åpne Obsidian fra iOS Del-arket.
2. Trykk på gjeldende Plassering i verktøylinjen.
3. Trykk på **+**-knappen for å opprette en ny Plassering, eller velg en eksisterende Plassering for å redigere.
4. Velg hvelv, atferd og valgfrie innstillinger.

Avhengig av `Atferd`-typen kan du konfigurere alternativer som:

- Mappe
- Mal
- Bokmerkegruppe
- Legg til i begynnelsen eller slutten
- Om delte lenker fanger **Full tekst** eller bare **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Bruke en mal ved deling

Du kan bruke en mal når du deler innhold fra Del-arket. Maler lar deg formatere fanget nettinnhold med detaljer som sidetittel, forfatter, kildnettsted og publiseringsdato.

For å sette opp en Plassering med en mal:

1. Åpne Obsidian fra iOS Del-arket.
2. Trykk på gjeldende Plassering i verktøylinjen.
3. Trykk på **+**-knappen for å opprette en ny Plassering.
4. Skriv inn et navn for Plasseringen.
5. Velg et hvelv.
6. Sett **Atferd** til **Nytt notat**.
7. I **Valgfritt**-seksjonen, trykk **Mal**.
8. Velg et notat fra hvelvet ditt som skal brukes som mal.
9. Trykk **Lagre** for å lagre Plasseringen.

![[ios-share-sheet-set-template.png#phone|300]]

Når du deler en lenke med denne Plasseringen, bruker Obsidian malen først, og legger deretter til det delte innholdet.

Støttede mal-plassholdere:

| Plassholder | Beskrivelse |
| --- | --- |
| `{{author}}` | Forfatter av artikkelen |
| `{{description}}` | Beskrivelse eller sammendrag av artikkelen |
| `{{domain}}` | Domenenavn for nettstedet |
| `{{favicon}}` | URL til nettstedets favicon |
| `{{image}}` | URL til artikkelens hovedbilde |
| `{{published}}` | Publiseringsdato for artikkelen, med standard dato-format |
| `{{published: YYYY-MM-DD}}` | Publiseringsdato med egendefinert dato-format |
| `{{site}}` | Navn på nettstedet |
| `{{title}}` | Tittel på artikkelen |
| `{{url}}` | Artikkelens URL |
| `{{wordCount}}` | Totalt antall ord i det ekstraherte innholdet |

Du kan også bruke standard mal-plassholdere for dato og tid:

| Plassholder | Beskrivelse |
| --- | --- |
| `{{date}}` | Gjeldende dato |
| `{{date: YYYY-MM-DD}}` | Gjeldende dato med egendefinert format |
| `{{time}}` | Gjeldende tid |
| `{{time: HH:mm}}` | Gjeldende tid med egendefinert format |

---
permalink: share-sheet
description: Indfang indhold fra websider og andre apps i din Obsidian-vault ved hjælp af delingsarket.
---
Obsidians deleark lader dig indfange indhold fra websider. Det fungerer også med apps som YouTube og andre sociale netværk.

## iOS

> [!note]
> - Det native deleark er tilgængeligt på iOS og iPadOS 18 og nyere.
> - Delearkfunktionerne beskrevet i dette afsnit kræver Obsidian 1.13.0 eller nyere.

Brug delearket til hurtigt at sende indhold fra en anden applikation til Obsidian:

1. Tryk på knappen **Del** i en anden applikation.
2. Vælg **Obsidian**.
3. Vælg en placering.
4. Gennemgå eller rediger det indfangede indhold.
5. Tryk på **Gem**.

![[ios-share-sheet-extension.png#phone|300]]

### Placeringer

Placeringer lader dig bestemme, hvor det delte indhold skal placeres, før du gemmer det.

Placeringer kan indfange til:

- **Ny note** — Opret en ny note i en boks eller mappe.
- **Daglig note** — Tilføj indhold i begyndelsen eller slutningen af dagens daglige note.
- **Bogmærket note** — Tilføj indhold i begyndelsen eller slutningen af en bogmærket note.
- **Note** — Vælg en eksisterende note i din boks.
- **Nyt bogmærke** — Gem en delt URL til Obsidian-bogmærker.

![[ios-share-sheet-locations.png#phone|300]]

### Tilpasning af placeringer

Du kan oprette placeringer til almindelige arbejdsgange, f.eks. gemme artikler i en indbakke, tilføje citater til din daglige note eller tilføje links til bogmærker.

Sådan tilpasser du placeringer:

1. Åbn Obsidian fra iOS-delearket.
2. Tryk på den aktuelle placering i værktøjslinjen.
3. Tryk på knappen **+** for at oprette en ny placering, eller vælg en eksisterende placering for at redigere den.
4. Vælg boks, adfærd og valgfrie indstillinger.

Afhængigt af typen af `Adfærd` kan du konfigurere indstillinger som:

- Mappe
- Skabelon
- Bogmærkegruppe
- Tilføj i begyndelsen eller slutningen
- Om delte links indfanger **Fuld tekst** eller kun **URL'en**

![[ios-share-sheet-add-location.png#phone|300]]

### Brug af en skabelon ved deling

Du kan bruge en skabelon, når du deler indhold fra delearket. Skabeloner lader dig formatere indfanget webindhold med detaljer som sidetitel, forfatter, kildewebsted og udgivelsesdato.

Sådan opsætter du en placering med en skabelon:

1. Åbn Obsidian fra iOS-delearket.
2. Tryk på den aktuelle placering i værktøjslinjen.
3. Tryk på knappen **+** for at oprette en ny placering.
4. Indtast et navn til placeringen.
5. Vælg en boks.
6. Sæt **Adfærd** til **Ny note**.
7. I afsnittet **Valgfrit** skal du trykke på **Skabelon**.
8. Vælg en note fra din boks, der skal bruges som skabelon.
9. Tryk på **Gem** for at gemme placeringen.

![[ios-share-sheet-set-template.png#phone|300]]

Når du deler et link med denne placering, anvender Obsidian først skabelonen og tilføjer derefter det delte indhold.

Understøttede skabelonpladsholdere:

| Pladsholder | Beskrivelse |
| --- | --- |
| `{{author}}` | Artiklens forfatter |
| `{{description}}` | Beskrivelse eller resumé af artiklen |
| `{{domain}}` | Webstedets domænenavn |
| `{{favicon}}` | URL til webstedets favicon |
| `{{image}}` | URL til artiklens hovedbillede |
| `{{published}}` | Artiklens udgivelsesdato med standarddatoformat |
| `{{published: YYYY-MM-DD}}` | Udgivelsesdato med brugerdefineret datoformat |
| `{{site}}` | Webstedets navn |
| `{{title}}` | Artiklens titel |
| `{{url}}` | Artiklens URL |
| `{{wordCount}}` | Samlet antal ord i det udtrukne indhold |

Du kan også bruge standard skabelonpladsholdere for dato og tid:

| Pladsholder | Beskrivelse |
| --- | --- |
| `{{date}}` | Aktuel dato |
| `{{date: YYYY-MM-DD}}` | Aktuel dato med brugerdefineret format |
| `{{time}}` | Aktuel tid |
| `{{time: HH:mm}}` | Aktuel tid med brugerdefineret format |

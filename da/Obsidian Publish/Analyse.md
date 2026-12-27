---
permalink: publish/analytics
aliases:
  - Opsætning af Google Analytics
  - Obsidian Publish/Opsætning af Google Analytics
---
## Forudsætninger

For at benytte analysetjenester på dit [[Introduktion til Obsidian Publish|Obsidian Publish]]-websted skal du have et [[Brugerdefinerede domæner|brugerdefineret domæne]].

> [!important] Vigtigt
> Før du aktiverer en analysetjeneste, skal du sikre dig, at dine lokale love og regler tillader dig at spore dine besøgende. Afhængigt af de værktøjer, du bruger, kan det være nødvendigt at tilføje et samtykkebanner til dit websted.

## Google Analytics

Sådan aktiverer du Google Analytics på dit Obsidian Publish-websted:

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]] i dialogboksen **Udgiv ændringer**.
3. Indtast din sporingskode i **Google Analytics-sporingskode**.

Hvis du vil bruge Google Tag Manager i stedet for Google Analytics, kan du tilføje dine egne scripts med brugerdefineret JavaScript.

## Plausible, Fathom og andre analysetjenester

Du kan tilføje de fleste analysetjenester til dit websted via filen [[Tilpas dit websted|publish.js]]. Sørg for at erstatte `yourdomain.com` med dit eget domæne og værdien af scriptets `src` med adressen til scriptet fra din analyseudbyder.

Her er et eksempel med [Plausible Analytics](https://plausible.io/)

```js
var analyticsScript = document.createElement('script');
analyticsScript.defer = true;
analyticsScript.setAttribute('data-domain', 'yourdomain.com');
analyticsScript.src = 'https://plausible.io/js/plausible.js';
document.head.appendChild(analyticsScript);
```

 Du kan bruge samme fremgangsmåde til [Fathom Analytics](https://usefathom.com/). Bemærk, at `data-domain` er ændret til `data-site`. Formatet for indsættelse af scriptet kan variere fra udbyder til udbyder.

```javascript
var fathom = analyticsScript.createElement('script');
analyticsScript.defer = true;
analyticsScript.setAttribute('data-site', 'yourdomain.com');
analyticsScript.src = 'https://cdn.usefathom.com/script.js';
document.head.appendChild(analyticsScript);
```

## Fejlsøgning

For at verificere, at dit websted benytter din analysetjeneste, skal du deaktivere eventuelle browserudvidelser til annonceblokering, f.eks. uBlock Origin, som kan forhindre sporingsscriptet i at køre.

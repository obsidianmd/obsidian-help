---
permalink: plugins/templates
aliases:
  - plugins/skabeloner
  - Plugins/Skabeloner
cssclasses:
  - soft-embed
publish: true
mobile: true
---
Skabeloner er et [[Kerneplugins|kerneplugin]], der lader dig indsætte foruddefinerede tekststykker i din aktive note.

## Indstil din skabelonmappe

1. Vælg **[[Indstillinger]]** ![[lucide-cog.svg#icon]] i nederste venstre hjørne.
2. Under **Kerneplugins → Skabeloner → Placering af skabelonmappe** angiver du den mappe, der indeholder dine skabeloner.

## Skabelonvariabler

Du kan tilføje dynamisk information til dine skabeloner ved at benytte _skabelonvariabler_. Når du indsætter en skabelon, der indeholder en skabelonvariabel, erstatter Skabeloner den med den tilsvarende værdi.

| Variabel    | Beskrivelse                                     |
|-------------|-------------------------------------------------|
| `{{title}}` | Titlen på den aktive note.                      |
| `{{date}}`  | Datoen i dag. **Standardformat:** `YYYY-MM-DD`.   |
| `{{time}}`  | Det nuværende tidspunkt. **Standardformat:** `HH:mm`. |

For både `{{date}}` og `{{time}}` kan du ændre standardformatet ved at angive en _formatstreng_.

For at angive en formatstreng skal du tilføje et kolon (`:`) efterfulgt af en streng med [Moment.js-formatsymboler](https://momentjs.com/docs/#/displaying/format/), f.eks. `{{date:YYYY-MM-DD}}`.

Du kan anvende `{{date}}` og `{{time}}` med formatstrenge på samme måde, f.eks. `{{time:YYYY-MM-DD}}`.

Du kan ændre standardformaterne for dato og tid under **[[Indstillinger]] → Kerneplugins → Skabeloner → Datoformat** og **[[Indstillinger]] → Kerneplugins → Skabeloner → Tidsformat**. ^template-settings-date-time-formatting

> [!tip]- Brug dato- og tidsvariabler i andre plugins
> Du kan også benytte skabelonvariablerne `{{date}}` og `{{time}}` i de to plugins [[Daglige noter]] og [[Unik noteopretter]].

## Opret en skabelon

I [[#Indstil din skabelonmappe|skabelonmappen]] skal du [[Administrer noter#Opret en ny note|oprette en note]], der indeholder den tekst, du ønsker skal vises, når du bruger skabelonen. Du kan bruge [[#Skabelonvariabler|skabelonvariabler]] til dynamisk tekst som den aktuelle dato.

Her er et eksempel på en skabelon til studienoter:

```markdown
---
topic: 
date: "{{date}}"
course: 
tags:
  - studies
---

# {{title}}

## Key Concepts


## Important Details


## Examples


## Questions
- 

## Summary


## Related Topics
- [[]]
```

> [!warning]+ Rediger skabeloner i kildetilstand
> I [[Visninger og redigeringstilstand#Live forhåndsvisning|Live-forhåndsvisning]] kan panelet **Egenskaber i dokument** overskrive skabelonvariabler, der ikke har anførselstegn.
>
> For at undgå dette skal du redigere skabeloner i [[Visninger og redigeringstilstand#Kildetilstand|kildetilstand]], eller indstille **[[Indstillinger]] → Editor → [[Indstillinger#Egenskaber i dokument|Egenskaber i dokument]]** til **Kilde**.

## Indsæt en skabelon i den aktive note

> [!todo] [[#Indstil din skabelonmappe]] før du indsætter en skabelon. Kommandoen **Indsæt skabelon** vises kun, når du har angivet skabelonmappen og er ved at redigere en note.

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Skabeloner: Indsæt skabelon**.
2. Vælg den skabelon, som du vil indsætte på markørpositionen i den aktive note.

For at indsætte skabeloner med en tastaturgenvej skal du [[Genvejstaster#Indstil en genvejstast|angive en genvejstast]] for `Skabeloner: Indsæt skabelon`.

Skabelonens indhold indsættes ved din nuværende markørposition. Hvis din markør ikke er i noteteksten, indsættes indholdet ved din seneste markørposition.

Hvis du vil bruge den samme skabelon, hver gang du opretter en note, skal du angive en [[Indstillinger#Standardskabelon til nye noter|standardskabelon til nye noter]].

### Skabelonegenskaber

![[Egenskaber#^templates-properties]]

## Indsæt aktuel dato og tid i den aktive note

Brug kommandoerne `Skabeloner: Indsæt dags dato` og `Skabeloner: Indsæt aktuelt klokkeslæt` for at indsætte den aktuelle dato og tid ved din nuværende markørposition. Ligesom kommandoen `Indsæt skabelon` kan du også udføre disse med kommandopaletten eller en brugerdefineret tastaturgenvej.

Den indsatte dato og tid bruger den [[#^template-settings-date-time-formatting|formatering, der er angivet i plugin-indstillingerne]].

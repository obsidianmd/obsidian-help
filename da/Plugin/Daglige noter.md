---
permalink: plugins/daily-notes
aliases:
  - plugins/daglige-noter
  - Plugins/Daglige noter
---
Daglige noter er et [[Kerneplugins|kerneplugin]], der åbner en note baseret på dagens dato, eller opretter den, hvis den ikke findes. Brug daglige noter til at oprette journaler, opgavelister eller daglige logbøger over ting, du har opdaget i løbet af dagen.

Du kan åbne dagens daglige note enten ved at:

- Køre **Åbn dagens note** fra [[Fastgjorte kommandoer|kommandopaletten]].
- [[Genvejstaster#Indstil en genvejstast|Benytte en genvejstast]] til kommandoen **Åbn dagens note**.

Som standard opretter Obsidian en ny tom note med dagens dato som navn i formatet YYYY-MM-DD.

> [!tip] Hvis du foretrækker at have dine daglige noter i en separat mappe, kan du angive <u>Placering af nye filer</u> under pluginindstillingerne for at ændre, hvor Obsidian opretter nye daglige noter.

> [!example]- Automatiske undermapper
> Du kan automatisk organisere dine daglige noter i mapper med funktionen **Datoformat**.
> 
> Hvis du for eksempel angiver datoformatet som `YYYY/MMMM/YYYY-MMM-DD`, oprettes dine noter som `2023/January/2023-Jan-01`.
> 
> Du kan finde flere formateringsmuligheder i dokumentationen til [momentJS](https://momentjs.com/docs/#/displaying/format/).

## Opret en daglig note fra en skabelon

Hvis dine daglige noter har den samme struktur, kan du anvende en [[Skabeloner|skabelon]] til at tilføje foruddefineret indhold til dine daglige noter, når du opretter dem.

1. Opret en ny note med navnet "Daglig skabelon" med den følgende tekst (eller hvad der giver mening for dig!):

   ```md
   # {{date:YYYY-MM-DD}}

   ## Opgaver

   - [ ]
   ```

2. Åbn **[[Indstillinger]]**.
3. Klik på **Daglige noter** i sidepanelet under **Pluginindstillinger**.
4. Markér noten "Daglig skabelon" i tekstfeltet ved siden af **Skabelonens filplacering**.

Obsidian vil derefter benytte denne skabelon næste gang du opretter en ny daglig note.

## Daglige noter og egenskaber

Når pluginet Daglige noter er aktiveret, og en note indeholder en datoegenskab, forsøger Obsidian automatisk at oprette et link til den daglige note for den pågældende dato. Hvis en note med navnet `example.md` for eksempel har en datoegenskab med værdien `2023-01-01`, bliver datoen til et klikbart link i [[Visninger og redigeringstilstand#Live forhåndsvisning|live-forhåndsvisning]].

![[daily-notes-and-date-properties.png#interface|300]]
^daily-notes-date

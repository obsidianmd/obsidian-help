---
permalink: plugins/note-composer
aliases:
  - plugins/note-værktøj
  - Note værktøj
  - Plugins/Note værktøj
---
Flet og opdel noter er et [[Kerneplugins|kerneplugin]], der lader dig flette to noter eller udtrække dele af en note til en ny note.

## Flet noter

Når du fletter to noter, tilføjes den første note til den anden, og den første note slettes. Flet og opdel noter opdaterer alle links, så de peger på den sammenflettede note.

Når du vælger en note, som du vil flette ind i, kan du vælge mellem følgende metoder:

- `Retur`: Tilføjer kildenoten til _slutningen_ af destinationsnoten.
- `Shift+Retur`: Tilføjer kildenoten til _starten_ af destinationsnoten.

Sådan fletter du den aktive note med en anden note i din boks:

**Stifinder**

1. Højreklik på den note i stifinderen, som du vil flette.
2. Klik på **Flet filen med...**.
3. Vælg den note, du vil flette filen ind i.
4. Klik på **Flet** for at bekræfte.

**Kommandopalet**

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]].
2. Vælg **Flet og opdel noter: Flet nuværende fil med en anden fil...**.
3. Vælg den note, du vil flette filen ind i.
4. Klik på **Flet** for at bekræfte.

Inden fletningen beder Flet og opdel noter dig om at bekræfte og fortæller dig, hvad der sker med kildenoten. Hvis du vil beholde begge noter og samle deres indhold i en separat note, skal du vælge **Til en ny note** i stedet for **Flet**.

> [!tip] Tip
> Hvis du fletter en note ved en fejl, kan du genoprette den med pluginnet [[Filgenoprettelse]].

### Flet flere noter

1. Markér to eller flere noter i stifinderen. Hold `Alt` (eller `Option` på macOS) nede for at markere dem én ad gangen, eller hold `Shift` nede for at markere et sammenhængende område.
2. Højreklik på markeringen, og vælg **Flet N noter**, hvor N er antallet af noter.
3. Vælg **Flet** for at samle indholdet i den første note, du markerede, eller **Til en ny note** for at samle indholdet i en ny note og beholde de oprindelige noter.

## Udtræk til note

Når du vælger den note, som du vil udtrække en markeret tekst til, kan du vælge mellem følgende metoder:

- `Retur`: Tilføjer den markerede tekst til _slutningen_ af destinationsnoten.
- `Shift+Retur`: Tilføjer den markerede tekst til _starten_ af destinationsnoten.
- `Ctrl+Retur` (eller `Cmd+Retur` på macOS): Opretter en ny note med den markerede tekst.

Sådan udtrækker du tekst til en ny note:

**Editor**

1. I **redigeringsvisning** skal du markere den tekst, som du vil udtrække.
2. Højreklik på den markerede tekst.
3. Klik på **Udtræk nuværende markering...**.
4. Vælg den note, som du vil udtrække teksten til.

**Kommandopalet**

1. I **redigeringsvisning** skal du markere den tekst, som du vil udtrække.
2. Åbn [[Fastgjorte kommandoer|kommandopaletten]].
3. Vælg **Flet og opdel noter: Udtræk nuværende markering...**.
4. Vælg den note, som du vil udtrække teksten til.

> [!tip] Tip
> Som standard erstatter Flet og opdel noter den udtrukne tekst med et link til destinationsnoten. Under indstillinger kan du også vælge at [[Indlejr filer|indlejre]] destinationsnoten i stedet eller slet ikke efterlade noget.

## Skabelonfil

Ved at konfigurere en skabelon kan du tilpasse indholdet, før du tilføjer det til den nye note. For at bruge en skabelon skal du angive **Skabelonens filplacering** i pluginnets indstillinger.

Skabelonen kan indeholde følgende variabler:

| Variabel          | Beskrivelse |
|-------------------|-------------|
| `{{content}}`     | Det indhold, som skal flettes ind, eller den udtrukne tekstmarkering. Hvis du ikke inkluderer denne variabel, tilføjer Flet og opdel noter indholdet til slutningen af skabelonen. |
| `{{fromTitle}}`   | Navnet på kildenoten. |
| `{{newTitle}}`    | Navnet på destinationsnoten. Du kan f.eks. tilføje filnavnet som en overskrift øverst i filen. |
| `{{date:FORMAT}}` | Den nye notes oprettelsesdato. For eksempel `{{date:YYYY-MM-DD}}`. |

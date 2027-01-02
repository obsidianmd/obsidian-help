---
description: Denne side forklarer hvordan Obsidian gemmer data på din enhed.
mobile: true
permalink: data-storage
publish: true
aliases:
  - dataformat
  - Filer og mapper/Hvordan Obsidian gemmer data
---
Obsidian gemmer dine noter som [[Grundlæggende formateringssyntaks|Markdown-formaterede]] almindelige tekstfiler i en _boks_. En boks er en mappe, inklusiv undermapper, i dit lokale filsystem.

Fordi noterne er almindelige tekstfiler, kan du anvende andre tekstredigeringsprogrammer og filhåndteringsværktøjer til at redigere og håndtere dine noter. Obsidian opdaterer automatisk din boks, når der sker eksterne ændringer.

Du kan oprette en boks hvor som helst, så længe dit operativsystem tillader det. Obsidian synkroniserer med [[Introduktion til Obsidian Sync|Obsidian Sync]], Dropbox, iCloud, OneDrive, Git og mange andre tredjepartstjenester.

Du kan åbne flere mapper som individuelle bokse, fx. for at adskille noter til arbejde og noter til skole.

> [!warning] Bokse i bokse
> Da [[Interne links|interne links]] er lokale i forhold til boksen, anbefaler vi, at du ikke opretter bokse i bokse. Links bliver muligvis ikke opdateret korrekt.

## Boksindstillinger

Obsidian opretter en `.obsidian` [[Konfigurationsmappe|konfigurationsmappe]] i boksens rodmappe. Den indeholder indstillinger som er specifikke for denne boks, såsom [[Genvejstaster|genvejstaster]], [[Temaer|temaer]] og [[Fællesskabsplugins|fællesskabsplugins]].

De fleste operativsystemer skjuler mapper, der begynder med et punktum (`.`) som standard, så du skal muligvis opdatere indstillingerne i din stifinder for at se den.

- **macOS**: I Finder, tryk `Cmd+Shift+.` (punktum) for at vise skjulte filer.
- **Windows**: [Vis skjulte filer](https://support.microsoft.com/en-us/windows/show-hidden-files-0320fe58-0117-fd59-6851-9b7f9840fdb2)
+ **GNU/Linux:** Tryk `Ctrl + h` i de fleste stifindere for at vise skjulte filer.

> [!tip] Tilføj `.obsidian` til Git
> Filerne `.obsidian/workspace.json` og `.obsidian/workspaces.json` gemmer det nuværende layout for arbejdsområdet og opdateres, hver gang du åbner en ny fil. Hvis du anvender [Git](https://git-scm.com) til at administrere din boks, vil du måske gerne tilføje disse filer til `.gitignore`.

## Globale indstillinger

Obsidian gemmer globale indstillinger i en systemmappe. Systemmappens placering afhænger af det operativsystem du anvender.

- **macOS**: `/Users/yourusername/Library/Application Support/obsidian`
- **Windows**: `%APPDATA%\Obsidian\`
- **Linux**: `$XDG_CONFIG_HOME/obsidian/` eller `~/.config/obsidian/`

> [!warning] Opret ikke en boks i systemmappen. Det kan føre til ødelagte data eller datatab.

## IndexedDB

IndexedDB er en database på lavt niveau, der kører på klientsiden, og som Obsidian bruger til intern datalagring. Den hjælper med at bevare tilstanden for forbindelserne til [[Introduktion til Obsidian Sync|Obsidian Sync]] og bevarer [[#Metadata cache|metadatacachen]], når appen lukkes.

> [!warning] Hvis Apples [Lockdown Mode](<https://support.apple.com/en-us/105120>) er aktiveret og Obsidian ikke er ekskluderet, vil disse databasefiler ikke blive gemt, så dataene skal indekseres på ny, hver gang appen starter.

### Metadata cache

For at appen kan reagere hurtigt, gemmer Obsidian metadata om filerne i din boks i en lokal cache kaldet **metadatacachen**. Mange funktioner i appen bruger disse metadata, fra Grafvisning til Disposition.

Obsidian sørger for at holde denne cache synkroniseret med filerne i din boks, men det er muligt, at data kommer ud af synkronisering med de underliggende filer. Hvis det sker i din boks, kan du genopbygge metadatacachen via afsnittet *Filer og links* i appens indstillinger.

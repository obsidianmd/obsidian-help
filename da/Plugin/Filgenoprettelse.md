---
permalink: plugins/file-recovery
aliases:
  - plugins/filgenoprettelse
  - Plugins/Filgenoprettelse
publish: true
mobile: true
---
Filgenoprettelse er et [[Kerneplugins|kerneplugin]], der beskytter dit arbejde mod utilsigtede sletninger, filbeskadigelse og uønskede ændringer ved automatisk at gemme komplette snapshots af dine noter med jævne mellemrum. Filgenoprettelse er ikke en komplet løsning til sikkerhedskopiering, og vi anbefaler også at [[Sikkerhedskopiér dine Obsidian-filer|sikkerhedskopiere]] dine Obsidian-filer separat.

For at undgå at optage [[#Lagerplads og ydeevne|for meget lagerplads]] gemmer Obsidian snapshots i et bestemt antal dage, før de slettes. Snapshots indeholder hele indholdet af dine filer, ikke kun ændringerne, så du kan gendanne enhver tidligere version.

> [!info]+ Info
> Som standard gemmes snapshots med mindst 5 minutters mellemrum, og de bliver gemt i 7 dage. Du kan konfigurere begge intervaller under **[[Indstillinger]] → Kerneplugins → Filgenoprettelse**.

Snapshots gemmes i [[Hvordan Obsidian gemmer data#Globale indstillinger|Globale indstillinger]] uden for boksen for at beskytte mod datatab i boksen. Det betyder, at snapshots gemmes med den absolutte sti til noten. Hvis du for nylig har flyttet din boks, kan det være nødvendigt at flytte den tilbage til den placering, hvor den lå, da snapshottet blev taget.

> [!tip] Hvis du bruger [[Introduktion til Obsidian Sync|Obsidian Sync]] eller [[Synkroniser dine noter på tværs af enheder|andre synkroniseringstjenester]], synkroniseres snapshots fra Filgenoprettelse ikke mellem enheder. Snapshots er knyttet til den enkelte enhed og forbliver gemt lokalt på den.

## Gendan et snapshot

1. Åbn **[[Indstillinger]]**.
2. Markér **Filgenoprettelse** under **Kerneplugins** i sidepanelet.
3. Markér **Visning** under **Snapshots**.
4. Begynd at skrive navnet på den fil, du vil gendanne, i filnavnsfeltet. Så vises en liste med forslag.
5. Markér filen, og tryk på Enter. Så vises en liste over tilgængelige snapshots.
6. Markér det snapshot, du vil gendanne.
    1. Hvis du vil kopiere indholdet og indsætte det i en ny note, skal du markere knappen **Kopiér**.
    2. Hvis du vil gendanne hele filen, skal du markere knappen **Gendan**.
7. Du kan vælge at vise forskellene mellem snapshots ved at slå **Vis ændringer** til. Det viser, hvilket indhold der er blevet tilføjet, fjernet eller ændret mellem versionerne.

## Ryd historikken for snapshots

> [!danger] Når du rydder historikken for snapshots, slettes alle snapshots i din boks permanent.

1. Åbn **[[Indstillinger]]**.
2. Markér **Filgenoprettelse** under **Kerneplugins** i sidepanelet.
3. Markér **Ryd** under **Ryd historik**.
4. Klik på **Ryd** for at bekræfte, at du vil slette alle snapshots.

## Lagerplads og ydeevne

Snapshots fra Filgenoprettelse optager typisk meget lidt diskplads, fordi de kun gemmer ændrede filer. I bokse med mange store filer eller hyppige ændringer kan snapshots dog hobe sig op over tid. Hold øje med, hvor meget lagerplads du bruger, og juster om nødvendigt, hvor længe snapshots gemmes.

## Begrænsninger

- **Apples Nedlukningstilstand**: Funktionen er ikke tilgængelig på Apple-enheder, hvor [Nedlukningstilstand](https://support.apple.com/en-us/105120) er aktiveret, medmindre Obsidian er undtaget.
- **Filtyper**: Kun `.md`- og `.canvas`-filer kan gendannes med Filgenoprettelse.
- **Placering af boks**: Hvis du flytter din boks til en anden placering uden at bruge [[Administrer bokse#Flyt en boks til en anden mappe|boksskifteren]], kan det være, at du ikke længere har adgang til eksisterende snapshots.

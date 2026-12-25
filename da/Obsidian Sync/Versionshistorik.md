---
permalink: sync/version-history
cssclasses:
  - soft-embed
publish: true
mobile: true
aliases:
  - Obsidian Sync/Versionshistorik
---
[[Introduktion til Obsidian Sync|Obsidian Sync]] tjekker regelmæssigt, om der er sket ændringer i dine [[Sync indstillinger og selektiv synkronisering|synkroniserede filer]], og registrerer alle ændringer. De gemmes som nye poster i [[#Versionshistorik]]. Du kan få adgang til disse oplysninger på flere måder:

- [[#Sync-historik]]
- [[#Versionshistorik]]

Uden for Obsidian Sync er der også en lokal versionshistorik på hver enhed, hvis pluginet [[Filgenoprettelse]] er aktiveret.

## Sync-historik

Funktionen Sync-historik (også kaldet Sync-sidepanelet) blev introduceret i Obsidian version 1.7. Den giver dig et hurtigt overblik over synkroniserede noter og vedhæftninger, som for nylig er blevet oprettet eller ændret. Du kan også tænke på den som en _redigeringshistorik_.

I sidepanelet kan du markere et element for at åbne filen i dit aktive vindue. Elementerne har også genvejsmenuer, hvor du f.eks. kan flytte filen eller se dens [[#Noter og vedhæftninger|versionshistorik]].

> [!compatibility] Kun på computer
> Når du holder markøren over en synkroniseret fil i sidepanelet, kan du se, hvem der sidst redigerede filen. Det er især nyttigt, hvis I [[Samarbejd i en delt boks|samarbejder]] i en delt boks.

> [!tip]
> Indstillinger og slettede elementer vises ikke i sidepanelet med Sync-historik. Du kan i stedet finde dem i [[#Noter og vedhæftninger|versionshistorikken]].

### Vis Sync-historik

Når du aktiverer kernepluginet [[Introduktion til Obsidian Sync|Sync]], aktiveres Sync-historik automatisk, men vises som standard ikke i sidepanelet. Du skal selv tilføje den med en kommando eller en genvejstast.

#### Aktivér via kommandopaletten

> [!info] Denne mulighed kræver, at kernepluginet [[Fastgjorte kommandoer|Kommandopalet]] er aktiveret.

**Computer/tablet** ![[lucide-monitor-check.svg#icon]]

1. Åbn **Kommandopalet**. ![[lucide-terminal.svg#icon]]
2. Skriv "Sync".
3. Markér "Sync: Vis Sync-historik".

Sync-historik vises derefter i [[Sidebjælke|højre sidepanel]].

**Mobil** ![[obsidian-icon-smartphone.svg#icon]]

1. Åbn [[Båndmenu|båndmenuen]] ![[lucide-menu.svg#icon]].
2. Åbn **Kommandopalet**. ![[lucide-terminal.svg#icon]]
3. Skriv "Sync".
4. Markér "Sync: Vis Sync-historik".

Sync-historik vises derefter som et valg i en rullemenu i [[Sidebjælke|højre sidepanel]].

#### Aktivér via en genvejstast

1. Åbn **[[Indstillinger]]**.
2. I kategorien **Indstillinger** skal du markere **Genvejstaster**.
3. Skriv "Sync" i søgefeltet for genvejstaster.
4. Tildel den ønskede genvejstast ud for "Sync: Vis Sync-historik".

## Versionshistorik

Ud over [[#Sync-historik]] fører Obsidian også en versionshistorik, som du kan bruge til at gendanne noter og vedhæftninger. Hvis du ved en fejl sletter en note, eller du har brug for at komme tilbage til en tidligere version af din note, så kan du gendanne noten fra versionshistorikken.

Hvor længe din versionshistorik gemmes, afhænger af dit [[Abonnementer og lagergrænser|Obsidian Sync-abonnement]]. Med Standard-abonnementet gemmes noter i 1 måned, og med Plus-abonnementet gemmes de i 12 måneder. Efter denne periode slettes ældre versioner af dine noter.

Ældre versioner af [[Vedhæftninger|vedhæftninger]] gemmes i <u>to uger</u>.

![[Samarbejd i en delt boks#^version-history-image]]

### Noter og vedhæftninger

Fremgangsmåden er den samme, uanset om du gendanner noter eller vedhæftninger.

#### Vis en fils versionshistorik

**Computer/tablet** ![[lucide-monitor-check.svg#icon]]
1. Markér den note, du vil gendanne, i **Stifinder**.
2. Markér **Åbn versionshistorik**.
3. Markér den version af noten, du vil se, til venstre. Indholdet vises til højre.

**Mobil** ![[obsidian-icon-smartphone.svg#icon]]
1. Markér den note, du vil gendanne, i **Stifinder**.
2. Tryk og hold for at åbne genvejsmenuen.
3. Markér **Åbn versionshistorik**.
4. Markér den version af noten, du vil se, i pop op-menuen.
5. Når du har markeret versionen, kan du se notens indhold.

#### Vis versionshistorikken for en slettet eller omdøbt fil

1. Åbn **[[Indstillinger]]**.
2. Markér **Sync** i sidepanelet under **Kerneplugins**\*.
3. Markér **Visning** ved siden af **Slettede filer**.
4. Markér den note, som du vil se versionshistorikken for.
5. I pop op-vinduet med versionshistorikken skal du markere den version af noten, du vil se, til venstre.

#### Gendan en tidligere version af en fil

**Computer/tablet** ![[lucide-monitor-check.svg#icon]]
1. Markér den note, du vil gendanne, i **Stifinder**.
2. Markér **Åbn versionshistorik**.
3. Markér den version af noten, du vil gendanne, til venstre. Indholdet vises til højre.
4. Markér knappen **Gendan**.
5. Notens indhold erstattes med den gendannede version.

**Mobil** ![[obsidian-icon-smartphone.svg#icon]]
1. Markér den note, du vil gendanne, i **Stifinder**.
2. Tryk og hold for at åbne genvejsmenuen.
3. Markér **Åbn versionshistorik**.
4. Markér den version af noten, du vil gendanne, i pop op-menuen.
5. Når du har markeret versionen, kan du se notens indhold.
6. Markér knappen **Gendan**.
7. Notens indhold erstattes med den gendannede version.

#### Gendan en slettet fil

1. Åbn **[[Indstillinger]]**.
2. Markér **Sync** i sidepanelet under **Kerneplugins**\*.
3. Markér **Visning** ved siden af **Slettede filer**.
4. Vælg den note, som du vil gendanne.
5. Markér den version, som du ønsker at gendanne, i listen af versioner til venstre.
6. Markér knappen **Gendan** til højre.
7. Noten gendannes på sin oprindelige placering i filsystemet.

> [!tip] Med **massegendannelse** kan du markere flere noter ved at bruge afkrydsningsfelterne eller `shift+click`. Du kan ikke gennemse disse filer i denne menu.

### Indstillingshistorik

Obsidian Sync registrerer også ændringer i indstillingerne for din boks.

#### Vis versionshistorikken for en indstilling

1. Åbn **[[Indstillinger]]**.
2. Markér **Sync** i sidepanelet under **Kerneplugins**\*.
3. Rul ned til **Synkronisering af bokskonfiguration**.
4. Markér knappen **Visning** ved siden af **Versionshistorik for [[Indstillinger|indstillinger]]**.
5. Vælg den indstillingsfil, du vil se, i pop op-vinduet **[[Indstillinger|Indstillingsfil]]**.

#### Gendan en tidligere version af en indstilling

1. Åbn **[[Indstillinger]]**.
2. Markér **Sync** i sidepanelet under **Kerneplugins**.
3. Rul ned til **Synkronisering af bokskonfiguration**.
4. Markér knappen **Visning** ved siden af **Versionshistorik for [[Indstillinger|indstillinger]]**.
5. Vælg den indstillingsfil, du vil se, i pop op-vinduet **[[Indstillinger|Indstillingsfil]]**.
6. Markér knappen **Gendan** i vinduet med ændringer.
7. Genindlæs eller genstart Obsidian, så indstillingen træder i kraft. Du kan finde flere oplysninger i vejledningen [[Opsæt Obsidian Sync#Tilpas indstillingerne for Obsidian Sync|Tilpas indstillingerne for Obsidian Sync]].

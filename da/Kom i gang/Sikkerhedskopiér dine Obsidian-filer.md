---
permalink: backup
aliases:
  - Lav backup af dine Obsidian filer
  - Kom i gang/Lav backup af dine Obsidian filer
---
Hvis ikke du har taget backup af din computer, så begynd på det nu! Obsidians plugin [[Filgenoprettelse]] er brugbart, men begrænset. Det kan kun genoprette en vis mængde data, og det gemmer genoprettelsesinformation per enhed. Vi anbefaler, at du implementerer et rigtigt backupsystem for mere robust beskyttelse.

**Hvorfor tage backup af dine data?**

Obsidian gemmer dine noter **lokalt** på din enhed som standard og ikke i skyen. Det betyder at dine [data er helt dine egne](https://obsidian.md/about), så du har fuld kontrol over dem. Men data gemt lokalt kan være påvirket af problemer som ødelagte filer eller datatab. Det er ikke et spørgsmål om hvis, men om hvornår. Ved at tage backup af dine data er du beskyttet mod disse uundgåeligheder og sikrer at du har kontrol over dine noter.

## Synkronisering er ikke en backup

Tjenester som [[Introduktion til Obsidian Sync|Obsidian Sync]], iCloud, OneDrive og Dropbox hjælper dig til at synkronisere dine noter på tværs af enheder. Selvom de måske tilbyder funktioner som [[Versionshistorik|gendannelse af noter]], **er de ikke designet til backup**. Synkronisering holder dine noter opdateret, men beskytter ikke mod datatab.

- **Synkronisering:** Synkronisering sikrer at dine filer er ens på alle enheder. Når du ændrer en fil på en enhed, opdateres den på alle synkroniserede enheder. Synkroniseringstjenester har ikke en "primær" enhed.
- **Backup:** En backup gemmer en kopi af dine data et andet sted, så du kan gendanne dem i tilfælde af datatab eller ødelagte data. Backup er ikke beregnet til opdateringer i realtid eller samarbejde.

Benyt et dedikeret backupværktøj, som laver en kopi af dine data i én retning, til at lave backup af din boks. Dette værktøj vil gemme dine data på et sikkert backupsted uden at ændre data på din enhed.

Hvis du anvender flere enheder med synkronisering, så vælg **én enhed** til at være din backupenhed. Dette er normalt din hovedenhed eller "primære" enhed, som du oftest anvender. Bemærk, at de fleste synkroniseringstjenester ikke anser nogen enhed for at være "primær". Det er blot et begreb, der hjælper dig med at administrere dine backups.

> [!Example] Du anvender Obsidian Sync på din bærbare computer, tablet, mobil og stationære arbejdscomputer. Du anvender mest din boks på din stationære arbejdscomputer, nogle gange på din bærbare computer og sjældent på din tablet eller din mobil. I det tilfælde vil din stationære arbejdscomputer være din "primære enhed" til backup.

## Benyt fællesskabsplugins

Selvom Obsidian-teamet ikke officielt kan anbefale et specifikt plugin, så anerkender vi to [fællesskabsplugins](https://community.obsidian.md/search?type=plugin&categories=backup) som er blevet populære blandt brugerne til at tage backup af deres filer:

- **[Obsidian Git](https://community.obsidian.md/plugins/obsidian-git):** Du kan anvende dette plugin til at tage backup af din boks ved at committe dens indhold til et [Git-repository](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository). Det er en effektiv måde at versionsstyre dine noter på og opbevare dem sikkert på en fjernserver. Bemærk dog, at dine data kan blive gemt på en [[#Benyt cloudbaserede tjenester|ekstern hostingplatform]], når denne metode anvendes.
- **[Local Backup](https://community.obsidian.md/plugins/local-backup):** Med dette plugin kan du lave lokale kopier af din boks i en mappe efter dit valg, med mulighed for arkivering. Du kan endda bruge en synkroniseret mappe som en Dropbox-mappe til at kombinere lokal backup og backup i skyen. Denne metode går **godt i spænd** med backupmulighederne beskrevet nedenfor.

Se kategorien [Backup](https://community.obsidian.md/search?type=plugin&categories=backup) for flere muligheder blandt fællesskabsplugins.

## Benyt cloudbaserede tjenester

> [!info] Det kan ikke anbefales, at du har din boks placeret hos din valgte backuptjeneste.

Backup i skyen er et alternativ og et supplement til fysisk datalagring på en ekstern harddisk eller et USB-drev. En ekstern harddisk eller et USB-drev kan blive væk eller blive beskadiget. Den største fordel ved at gemme filer i skyen er, at de altid er tilgængelige overalt. Ulempen er, at de fleste backuptjenester ejes af private virksomheder.

Ved backup i skyen bør du altid være særligt opmærksom på adgang og sikkerhed. [Worldbackupday](https://www.worldbackupday.com/en) holder en opdateret liste over online backuptjenester, du kan overveje at bruge.

## Benyt eksterne drev

**Harddiske og SSD-drev**
Backup på eksterne harddiske er stadig værdifuldt i en verden med flere cloudbaserede løsninger og bruges hovedsagelig til at gemme data og til backup af computere. Den største ulempe med eksterne harddiske er at de kan gå i stykker eller blive væk. Den største fordel er, at opbevaringspladsen kun skal købes én gang. Eksterne harddiske bliver ofte kombineret med en [[#Benyt backup af computeren|backup af computeren]].

**USB-drev**
USB-drev (også kaldet USB-nøgler, memorysticks eller flashdrev) er en simpel og effektiv måde at tage hurtig backup på.

1. Indsæt USB-drevet i din stationære eller bærbare computer.
2. Sørg for, at drevet bliver genkendt og monteret i dit filsystem. Formatér om nødvendigt USB-drevet, så det er kompatibelt med dit filsystem.
3. Kopiér din boksmappe fra dens nuværende placering til USB-drevet.
4. Afmontér USB-drevet sikkert.
5. Fjern USB-drevet fra din enhed.

**NAS-backup**
En god og sikker metode for erfarne brugere er at lave backup på en NAS-server (Network Attached Storage), da den har flere harddiske og yderligere genopretningsmekanismer.

> [!tip] Hvis dit eksterne drev indeholder følsomme oplysninger, anbefales det at opbevare drevet sikkert, for eksempel i et sikret rum.

## Benyt backup af computeren

Dit operativsystem giver dig også mulighed for at tage backup, enten online i skyen eller på et eksternt drev.

- **[Windows](https://www.microsoft.com/en-us/windows/learning-center/back-up-files)**: Backup med OneDrive eller et eksternt drev.
- **[Mac](https://support.apple.com/en-us/104984)**: Backup til en ekstern enhed ved hjælp af Time Machine.
- **[Linux](https://linuxize.com/post/how-to-use-rsync-for-local-and-remote-data-transfer-and-synchronization/)**: `rsync` til en valgt mappe eller et valgt drev.

## Næste skridt

Denne hjælpeside giver et kort overblik over backupmulighederne, men den er ikke udtømmende. Besøg [Worldbackupday.com](https://www.worldbackupday.com/en) for mere dybdegående information, eller spørg andre Obsidian-brugere i [vores fællesskab](https://obsidian.md/community) om deres backupstrategier!

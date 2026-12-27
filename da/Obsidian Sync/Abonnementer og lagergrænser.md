---
permalink: sync/plans
publish: true
mobile: true
aliases:
  - Begrænsninger
  - Obsidian Sync/Begrænsninger
---
## Abonnementer

For at synkronisere dine noter med [[Introduktion til Obsidian Sync|Obsidian Sync]] skal du have et abonnement. Du kan købe et Sync-abonnement ved at logge ind på [din konto](https://obsidian.md/account/sync). Se priserne på [Sync-siden](https://obsidian.md/sync).

Her er en sammenligning af Standard- og Plus-abonnementerne:

|                                               | Sync Standard | Sync Plus      |
| --------------------------------------------- | ------------- | -------------- |
| Synkroniserede bokse                          | 1             | 10             |
| Maksimal filstørrelse                         | 5 MB          | 200 MB         |
| Samlet lagerplads                             | 1 GB          | 10 GB til 100 GB |
| [[Versionshistorik]]                          | 1 måned       | 12 måneder     |
| Enheder                                       | Ubegrænset    | Ubegrænset     |
| [[Samarbejd i en delt boks\|Delte bokse]]      | Ja            | Ja             |

## Lagergrænser

Mængden af data, du kan gemme med [[Introduktion til Obsidian Sync|Obsidian Sync]], afhænger af dit abonnement. Med Sync Plus kan du købe ekstra lagerplads op til 100 GB via [din kontooversigt](https://obsidian.md/account/sync). Se [[Ofte stillede spørgsmål]] for flere oplysninger.

Der er én fælles lagergrænse for alle noter på tværs af boksene på din konto. [[Versionshistorik]] og [[Vedhæftninger]] tæller også med i din kontos lagerforbrug.

Når du når din kontos lagergrænse, holder Sync-pluginet op med at synkronisere filer, og du bliver bedt om at rydde op i dine eksterne bokse.

### Find og slet store filer

Sådan finder og sletter du store filer i boksen:

1. Åbn **[[Indstillinger]] → Sync**.
2. Markér **Vis de største filer** ud for **Boksstørrelse overstiger grænsen**.
	1. Hvis du ikke kan se **Boksstørrelse overstiger grænsen**, betyder det, at ==du endnu ikke har nået størrelsesgrænsen==.
3. Luk dialogboksen **Vis de største filer**.
4. Slet nogle af de store filer, du ikke længere har brug for.
5. Vent på, at Obsidian Sync bliver færdig med opgaven. Det kan tage et stykke tid.
6. Åbn **[[Indstillinger]] → Sync**.
7. Markér **Ryd op** ud for **Boksstørrelse overstiger grænsen**. Det fjerner de slettede filer fra den eksterne boks for at frigøre plads.

Når oprydningen er synkroniseret med serveren, bør Obsidian Sync fungere igen.

### Opret en ny ekstern boks

Du kan **oprette en ny ekstern boks** for at ekskludere store filer inden synkronisering. Dine filers versionshistorik bliver nulstillet, hvis du opretter en ny ekstern boks. Sørg for, at du ikke har brug for versionshistorikken for ældre filer, før du fortsætter.

Følg disse trin for at synkronisere med en ny ekstern boks:

1. Åbn **[[Indstillinger]] → Sync**.
2. Markér **Administrer** ud for **Ekstern boks**.
3. Vælg **Opret ny boks**, og følg trinnene for at oprette den. Hvis du har nået grænsen for antal bokse, skal du muligvis først [[Opsæt Obsidian Sync#Afbryd forbindelsen til en ekstern boks|afbryde forbindelsen]] til den nuværende eksterne boks og [[Opsæt Obsidian Sync#Slet en ekstern boks|slette]] den.
4. Konfigurer ekskluderede filer, før du begynder at synkronisere med den nye eksterne boks.
5. Genstart Obsidian for at anvende dine ændringer.
6. Åbn **[[Indstillinger]] → Sync**.
7. Markér **Fortsæt** for at begynde at synkronisere med den nye eksterne boks.

Den nye eksterne boks bør fylde mindre end den forrige, fordi den hverken indeholder versionshistorik eller ekskluderede filer.

## Opgrader dit abonnement

Du kan opgradere dit abonnement ved at logge ind på [din kontooversigt](https://obsidian.md/account/sync). Derfra kan du opgradere dit abonnement fra Sync Standard til Sync Plus og øge lagerpladsen op til 100 GB.

## Nedgrader dit abonnement

Hvis du vil nedgradere dit Sync-abonnement, men dit lagerforbrug overstiger det nye abonnements grænse, skal du frigøre plads i din eksterne boks. I øjeblikket er der ingen direkte måde hurtigt at fjerne bestemte filer fra en eksisterende ekstern boks. Det skyldes, at vedhæftninger gemmes i versionshistorikken i op til to uger, og at versionshistorikken tæller med i dit lagerforbrug.

Den hurtigste måde at reducere dit lagerforbrug i Sync på er at oprette en ny ekstern boks med vedhæftninger deaktiveret og derefter slette den gamle eksterne boks, der overstiger lagergrænserne. Vær opmærksom på, at du mister versionshistorikken, hvis du gør det.

Hvis du nedgraderer fra Sync Plus til Sync Standard, skal du også reducere antallet af bokse til én, før du kan nedgradere.

### Bevar versionshistorikken

Vedhæftninger gemmes i din [[Versionshistorik|versionshistorik]] i op til to uger. Hvis du planlægger at nedgradere snart, kan du begynde med at fjerne vedhæftninger fra din lokale boks.

Efter to uger bliver de fjernet fra den eksterne boks og tæller ikke længere med i dit lagerforbrug. Du kan derefter nedgradere dit abonnement og samtidig bevare versionshistorikken for andre filtyper, såsom Markdown-filer.

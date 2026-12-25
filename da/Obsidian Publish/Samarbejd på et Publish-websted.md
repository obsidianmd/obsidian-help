---
permalink: publish/collaborate
publish: true
mobile: true
aliases:
  - Deling af bokse
  - Obsidian Publish/Deling af bokse
---
Lær hvordan du kan samarbejde om dit [[Introduktion til Obsidian Publish|Obsidian Publish]]-websted med andre Obsidian-brugere. Ved at tilføje dine venner og kollegaer som samarbejdspartnere kan de udgive ændringer på dit websted.

Kun ejeren af webstedet har brug for et aktivt abonnement på Obsidian Publish. Samarbejdspartnere har kun brug for en [Obsidian-konto](https://obsidian.md/account).

> [!warning] Før du udgiver ændringer på et delt websted, skal du sørge for at [[#Synkroniser ændringer mellem samarbejdspartnere|synkronisere ændringer mellem samarbejdspartnere]]. Ellers risikerer du at overskrive ændringer fra andre samarbejdspartnere.

## Tilføj en samarbejdspartner til et websted

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]] i dialogboksen **Udgiv ændringer**.
3. Markér **Administrer** ved siden af **Webstedssamarbejde**.
4. Indtast samarbejdspartnerens e-mail i **Inviter bruger**.
5. Markér **Tilføj**.

## Fjern en samarbejdspartner fra et websted

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Klik på **Ændr webstedsindstillinger** ![[lucide-cog.svg#icon]] i dialogboksen **Udgiv ændringer**.
3. Markér **Administrer** ved siden af **Webstedssamarbejde**.
4. Markér **Fjern bruger** ![[lucide-x.svg#icon]] ved siden af den samarbejdspartner, du vil fjerne.

## Synkroniser ændringer mellem samarbejdspartnere

Obsidian Publish synkroniserer ikke automatisk udgivne ændringer mellem lokale bokse. Samarbejdspartnere bliver nødt til at synkronisere ændringer fra andre samarbejdspartnere manuelt.

Sådan opdaterer du en lokal note med ændringer fra det udgivne websted:

1. Åbn [[Fastgjorte kommandoer|kommandopaletten]], og kør **Udgiv: Udgiv ændringer...**.
2. Højreklik eller tryk længe på den ændring, du vil synkronisere, og markér derefter **Brug live-version**. **Dette vil overskrive noten i din lokale boks.**

> [!tip] Vi anbefaler, at du anvender et andet værktøj til at synkronisere ændringer mellem bokse, fx [[Introduktion til Obsidian Sync|Obsidian Sync]] eller [git](https://git-scm.com/).

## Tilladelser

Nedenstående tabel viser de tilgængelige webstedstilladelser for ejere og samarbejdspartnere:

| Handling                          | Samarbejdspartner | Ejer |
|-----------------------------------|:-----------------:|:----:|
| Udgiv nye sider                   | ✓                 | ✓    |
| Udgiv ændringer for udgivne sider | ✓                 | ✓    |
| Træk sider tilbage                | ✓                 | ✓    |
| Konfigurer webstedsindstillinger  |                   | ✓    |
| Administrer tilladelser           |                   | ✓    |

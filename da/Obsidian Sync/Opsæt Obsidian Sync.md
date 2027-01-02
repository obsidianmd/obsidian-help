---
permalink: sync/setup
cssclasses:
  - soft-embed
publish: true
mobile: true
aliases:
  - Opsætning af Obsidian Sync
  - Obsidian Sync/Opsætning af Obsidian Sync
---
Du har købt Obsidian Sync og er klar til at komme i gang. Denne guide hjælper dig med at konfigurere Obsidian Sync og tilpasse indstillingerne til daglig brug.

- **Er du ny bruger af Obsidian Sync?** Se [[#Konfigurer Obsidian Sync for første gang]]
- **Vil du forbinde en anden enhed?** Se [[#Synkroniser en ekstern boks på en anden enhed]]
- **Har du brug for at foretage ændringer?** Se [[#Administrer dine eksterne bokse]]

## Konfigurer Obsidian Sync for første gang

I dette afsnit opretter du en ny [[Lokale og fjernbokse|ekstern boks]] og forbinder den med en eksisterende lokal boks. Du behøver ikke at oprette en ny, tom lokal boks for at bruge Obsidian Sync til dette.

> [!info] Ligger din nuværende boks i en mappe, der synkroniseres af iCloud, OneDrive, Dropbox eller en anden tjeneste? Hvis **ja**, eller hvis du er **i tvivl**, så læs [[Ofte stillede spørgsmål#Kan jeg bruge tredjepartssynkronisering sammen med Obsidian Sync?|dette svar]] og [[Skift til Obsidian Sync]], før du fortsætter.

**Forudsætninger**

- En Obsidian-konto. Hvis du ikke har en, kan du [tilmelde dig nu](https://obsidian.md/auth?returnto=%2Faccount%2Fsync#signup).
- Et aktivt [[Abonnementer og lagergrænser|abonnement]] på Obsidian Sync. Hvis du ikke har et, kan du oprette et på din [kontoside](https://obsidian.md/account/sync).
- **Anbefalet**: Et [[Sikkerhedskopiér dine Obsidian-filer|system til sikkerhedskopiering]] af dine Obsidian-filer. En synkroniseringstjeneste er ikke en sikkerhedskopi.

### Log ind med din Obsidian-konto

1. Åbn **[[Indstillinger]]**.
2. Vælg **Generelt** i sidepanelet.
3. Klik på **Log ind** under **Konto → Din konto**.
4. Indtast din e-mail i **E-mail**.
5. Indtast din adgangskode i **Adgangskode**.
6. Klik på **Log ind**.

### Aktivér Obsidian Sync

1. Åbn **[[Indstillinger]]**.
2. Vælg **Kerneplugins** under **Indstillinger** i sidepanelet.
3. Aktivér **Sync**.

### Opret en ny ekstern boks

1. Åbn **[[Indstillinger]]**.
2. Klik på **Sync** i sidepanelet.
3. Klik på **Vælg** ved siden af **Ekstern boks**.
4. Klik på **Opret ny boks**.
5. Indtast navnet på den eksterne boks i **Boksnavn**.
6. Vælg en [[Opsæt Obsidian Sync#Regionale synkroniseringsservere|serverregion]] til den eksterne boks under **Region**.
7. Vælg en adgangskode til boksen i **Krypteringsadgangskode**. Dette opretter en boks med end-to-end-kryptering. Boksens adgangskode er adskilt fra din Obsidian-konto og kan være forskellig for hver boks. Læs mere i [[Sikkerhed og privatliv]].
8. Klik på **Opret**.

### Forbind til en ekstern boks

1. Ved siden af din nyligt oprettede boks skal du klikke på **Forbind**.
2. Hvis du valgte [[Sikkerhed og privatliv#Hvad betyder end-to-end-kryptering?|end-to-end-kryptering]], skal du indtaste den adgangskode, du valgte til boksen, i feltet **Krypteringsadgangskode**.
3. Klik på **Lås boks op**.
4. **Start ikke synkroniseringen endnu.** Gennemgå dine Sync-indstillinger i [[#Tilpas indstillingerne for Obsidian Sync|Tilpas indstillingerne for Obsidian Sync]].
    - Hvis du vil starte synkroniseringen med det samme, skal du gå videre til [[#Start synkronisering med Obsidian Sync|Start synkronisering med Obsidian Sync]].
5. Hvis du ikke allerede har gjort det, skal du lukke eller afvise pop op-vinduet, der beder dig om at vælge **Udelad mapper** og **Start synkronisering**. Fortsæt til næste trin.

#### Tilpas indstillingerne for Obsidian Sync

1. Gå om nødvendigt til **[[Indstillinger]]** → **Sync**.
2. Hvis der endnu ikke er tilføjet et enhedsnavn, kan du tilføje et for at gøre synkroniseringsloggen lettere at læse.
3. Slå indstillingerne under **Selektiv synkronisering** og **Synkronisering af bokskonfiguration** til eller fra for at vælge, hvad der skal synkroniseres til og fra den eksterne boks.
    - **Note**: Hvis du for nylig har afbrudt forbindelsen til en ekstern boks og forbinder igen uden at genstarte programmet, kan nogle indstillinger allerede være slået til.
4. Hvis du ændrer nogen af indstillingerne, skal du genstarte Obsidian helt.
5. Når Obsidian er genstartet, skal du gå tilbage til **[[Indstillinger]]** → **Sync**.

#### Start synkronisering med Obsidian Sync

Når du lige har oprettet forbindelse til en ekstern boks, vises knappen **Start synkronisering**. Klik på den for at starte synkroniseringen.

Hvis du har tilpasset indstillingerne for Obsidian Sync og genstartet programmet, vises knappen **Fortsæt** i Sync-indstillingerne. Klik på den for at starte synkroniseringen.

> [!done] Synkroniseringsstatus
> Når Obsidian Sync er færdig med at synkronisere, vises en grøn cirkel med et flueben ![[obsidian-icon-sync-synced.svg#icon]] i nederste højre hjørne på computeren eller i højre sidepanel på mobilen. Synkroniseringsloggen viser også ”Fuldt synkroniseret” som en af de seneste meddelelser.
>
> Læs mere om synkroniseringsstatusser i [[Statusikon og meddelelser]].
^obsidian-sync-status

Hvis du vil forbinde andre enheder til den eksterne boks, du netop har oprettet og synkroniseret, skal du gå videre til [[Opsæt Obsidian Sync#Synkroniser en ekstern boks på en anden enhed|Synkroniser en ekstern boks på en anden enhed]].

Læs mere om indstillinger og filer i [[Sync indstillinger og selektiv synkronisering]].

## Synkroniser en ekstern boks på en anden enhed

Du har allerede oprettet en ekstern boks og uploadet data til den. Nu vil du forbinde dine andre enheder til den.

**Forudsætninger**
- En Obsidian-konto. Hvis du ikke har en, kan du [tilmelde dig nu](https://obsidian.md/account#mode=signup).
- Et aktivt abonnement på Obsidian Sync. Hvis du ikke har et, kan du oprette et på din [kontoside](https://obsidian.md/account).
- Sync er aktiveret i indstillingerne for [[Kerneplugins]].
- En aktiv ekstern boks. Hvis du ikke har oprettet en endnu, skal du først oprette en [[Opsæt Obsidian Sync#Opret en ny ekstern boks|ekstern boks]].
- **Anbefalet**: Et [[Sikkerhedskopiér dine Obsidian-filer|system til sikkerhedskopiering]] af dine Obsidian-filer på den enhed, du bruger mest. En synkroniseringstjeneste er ikke en sikkerhedskopi.

### Synkroniser din boks fra boksskifteren

Hvis du lige har installeret Obsidian, vises [[Administrer bokse|boksskifteren]], når du åbner programmet. Følg disse trin for at oprette en ny lokal boks med indholdet fra en ekstern boks.

1. Åbn Obsidian (hvis det er første gang, du åbner programmet).
2. Vælg en af mulighederne afhængigt af din installation:
	1. **Computer**: Vælg **Konfigurer** i afsnittet **Åbn boks fra Obsidian Sync**.
	2. **Mobil/tablet**: Vælg **Konfigurer Obsidian Sync**.
3. Log ind med din Obsidian-konto.
	1. Hvis [[2-faktor-godkendelse]] er konfigureret, skal du indtaste din kode til 2-faktor-godkendelse.
4. Du bliver bedt om at vælge, hvilken ekstern boks du vil synkronisere med denne enhed. Vælg **Forbind**.
5. Du bliver bedt om at vælge et navn til den lokale boks, der oprettes på enheden til at gemme disse data. Indtast det ønskede navn.
	1. Hvis du bruger [[Obsidian URI|Obsidian URI'er]], bør du bruge det samme navn som den lokale boks på din anden enhed.
6. Klik på **Opret**.
7. Vinduet med eksterne bokse vises kortvarigt, mens Obsidian Sync opretter forbindelse til din server og kontrollerer abonnementet. Derefter vises vinduet *Konfigurer forbindelse*.
	1. Det anbefales kraftigt, at du lukker vinduet eller stryger ned for at afvise det og først [[#Tilpas indstillingerne for Obsidian Sync|tilpasser indstillingerne for Obsidian Sync]].
	2. Hvis du ændrer nogen af Sync-indstillingerne, skal du genindlæse eller genstarte Obsidian.

### Synkroniser din boks fra Obsidian-indstillingerne

Hvis du allerede har oprettet en lokal boks på denne enhed og vil forbinde den med en ekstern boks, er fremgangsmåden næsten den samme som under [[#Konfigurer Obsidian Sync for første gang]].

![[Opsæt Obsidian Sync#Log ind med din Obsidian-konto]]

![[Opsæt Obsidian Sync#Aktivér Obsidian Sync]]

#### Forbind til en ekstern boks

1. Åbn **[[Indstillinger]]**.
2. Klik på **Sync** i sidepanelet.
3. Klik på **Vælg** ved siden af **Vælg ekstern boks**.
4. Klik på **Forbind** ved siden af den eksterne boks, du vil oprette forbindelse til.
5. Indtast adgangskoden til boksen i **Krypteringsadgangskode**, hvis du har en.
6. Du bliver bedt om at starte synkroniseringen. Det anbefales at vente og først tilpasse dine Sync-indstillinger. Hvis du vil synkronisere hele boksen til enheden, som den er, kan du vælge **Start synkronisering**.

> [!warning] Hvis boksen på din enhed allerede indeholder noter (frarådes), får du en advarsel om, at noterne bliver flettet, før du fortsætter. Konflikter bliver løst med [[Fejlfinding af Obsidian Sync#Konfliktløsning|konfliktløsning i Sync]].

![[Opsæt Obsidian Sync#Tilpas indstillingerne for Obsidian Sync]]

![[Opsæt Obsidian Sync#Start synkronisering med Obsidian Sync]]

## Administrer dine eksterne bokse

Du har oprettet en ekstern boks og oprettet forbindelse til den. Du har muligvis også synkroniseret den eksterne boks med flere enheder. Dette afsnit gennemgår nogle af de andre almindelige handlinger, du kan få brug for, når du administrerer den eksterne boks.

### Afbryd forbindelsen til en ekstern boks

1. Åbn **[[Indstillinger]]** i Obsidian.
2. Vælg **Sync** i sidepanelet.
3. Klik på knappen **Afbryd forbindelse** ved siden af eksterne bokse.

Forbindelsen til den eksterne boks er nu afbrudt, og synkroniseringen på denne enhed er stoppet.

### Slet en ekstern boks

> [!tip] Når du sletter en ekstern boks, slettes de lokale data på din enhed ikke.

1. Åbn **[[Indstillinger]]**.
2. Klik på **Sync** i sidepanelet.
3. Vælg **Administrer** ved siden af eksterne bokse. Der åbnes et vindue med en liste over dine eksterne bokse.
4. Vælg papirkurvsikonet ![[lucide-trash-2.svg#icon]] ved siden af den eksterne boks, du vil slette.
5. Bekræft sletningen ved at vælge den røde knap **Slet**.
6. Din eksterne boks er nu slettet.

> [!info] Hvis papirkurvsikonet ikke er synligt, skal du muligvis først afbryde forbindelsen til den eksterne boks. Når forbindelsen er afbrudt, skal du klikke på knappen **Vælg** for at åbne listen over eksterne bokse.

### Regionale synkroniseringsservere

Med Obsidian Sync kan du vælge, hvor din eksterne boks skal hostes. Hvis du bruger version `1.4.16` eller en ældre version af Obsidian, vælges placeringen automatisk for dig.

Hvis du er i tvivl om, hvilken region din nuværende boks ligger i, kan du få hjælp i [[Sikkerhed og privatliv#Hvor kan jeg finde min nuværende Sync-server, og hvor er den hostet?|Hvor kan jeg finde min nuværende Sync-server, og hvor er den hostet?]].

![[sync-regional-sync-servers.png#interface|300]]

Når du har valgt en placering, kan dit datacenter **ikke** flyttes til en anden server, uden at dine data uploades igen. Hvis du vil skifte region, skal du følge [[Sync regioner|guiden til at skifte Sync-region for en boks]].

![[Sikkerhed og privatliv#^sync-geo-regions]]

## Næste trin

Her er nogle forslag til, hvad du kan læse som det næste.

- Læs mere om [[Sync indstillinger og selektiv synkronisering|at vælge filer og indstillinger, der skal synkroniseres]].
- Læs, hvad der sker, hvis din eksterne boks [[Versionshistorik|bliver fyldt op]].
- [[Samarbejd i en delt boks]] med en anden Obsidian Sync-bruger.
- Find svar på almindelige spørgsmål i [[Ofte stillede spørgsmål|ofte stillede spørgsmål om Sync]].

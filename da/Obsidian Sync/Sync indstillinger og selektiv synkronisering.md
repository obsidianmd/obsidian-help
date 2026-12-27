---
permalink: sync/settings
publish: true
mobile: true
aliases:
  - Vælge filer og indstillinger til Sync
  - Obsidian Sync/Vælge filer og indstillinger til Sync
---
Når du [[Abonnementer og lagergrænser#Opret en ny ekstern boks|opretter en ekstern boks]] og [[Opsæt Obsidian Sync#Forbind til en ekstern boks|forbinder dig til den]], kan du administrere din eksterne boks i kernepluginet Sync.

## Sync-indstillinger

**Ekstern boks**  
Her vises den eksterne boks, du er forbundet til. Med knappen **Afbryd forbindelse** kan du afbryde forbindelsen til den eksterne boks. Med knappen **Administrer** kan du se alle eksterne bokse, som din konto har adgang til, herunder bokse, der er delt via [[Samarbejd i en delt boks|samarbejde]].

> [!warning]+ Ekstern boks i en tredjeparts synkroniseringstjeneste
> Hvis din eksterne boks ligger i en tredjeparts synkroniseringstjeneste, vises der en rød fejlmeddelelse. Følg trinnene i [[Skift til Obsidian Sync]] for at løse problemet.

**Synkroniseringsstatus**  
Viser den aktuelle synkroniseringsstatus for den eksterne boks. Afhængigt af status vises enten knappen **Sæt på pause** eller **Fortsæt**.

**Enhedsnavn**  
Giv den enhed, der synkroniserer, et unikt navn. Det gør det nemmere at følge aktiviteten i [[Statusikon og meddelelser#Synkroniseringsaktivitetslog|synkroniseringsloggen]]. Denne indstilling gælder for den enkelte enhed, ligesom [[#Selektiv synkronisering]].

**[[#Konfliktløsning]]**
Vælg, hvordan konflikter skal løses, når du ændrer en fil på flere enheder. Denne indstilling gælder for den enkelte enhed, ligesom [[#Selektiv synkronisering]].

**Slettede filer**  
Her finder du en knap til at vælge **Visning** eller **Gendan** for slettede filer. Se [[Versionshistorik]] for flere oplysninger.

**Brugt lagerplads**  
En statuslinje viser, hvor meget af lagerpladsen til synkronisering du bruger.

> [!tip]- Behandlingstid på serveren
> Serverens behandling kan betyde, at der går op til 30 minutter, før den viste lagerplads opdateres.

**Kontakt support**  
Her finder du en vejledning til at [[Hjælp og support#Kontakt Obsidian support|kontakte Obsidian support]] og mulighederne **Kopiér fejlfindingsinfo** og **Send e-mail til support**.

### Konfliktløsning

Vælg, hvordan konflikter skal løses, når du ændrer en fil på flere enheder inden synkronisering. Du kan flette ændringerne automatisk eller oprette separate konfliktfiler til manuel gennemgang. Se [[Fejlfinding af Obsidian Sync#Konfliktløsning|Konfliktløsning]] for at læse om, hvordan konflikter håndteres, og hvordan du konfigurerer indstillingen.

> [!warning]+ Konfigurer på hver enhed
> Du skal konfigurere denne indstilling separat på hver enhed.

---

Du kan også vælge, hvad der skal synkroniseres, i indstillingerne for kernepluginet Sync. Her gennemgås **selektiv synkronisering** og **synkronisering af bokskonfiguration** samt de forhold, du skal være opmærksom på.

## Selektiv synkronisering

Filer, som er synkroniseret til din [[Lokale og fjernbokse|eksterne boks]], tæller med i din [[Ofte stillede spørgsmål#How large can each remote vault be|lagergrænse]]. Som standard aktiverer Obsidian Sync **selektiv synkronisering** for følgende filtyper:
- Billeder
- Lyd
- Videoer
- PDF-filer

Slå indstillingen `Synkroniser alle andre typer` til for at synkronisere flere filtyper.

Standardindstillingerne for **synkronisering af bokskonfiguration** omfatter:
- Andre filtyper
- Hovedindstillinger
- Udseende
- Temaer og CSS-kodestykker
- Genvejstaster
- Liste over aktive kerneplugins
- Kernepluginindstillinger

For at synkronisere fællesskabsplugins skal du manuelt aktivere **Liste over aktive fællesskabsplugins** og **Liste over installerede fællesskabsplugins**.

### Vælg de filtyper, du vil synkronisere

1. Åbn **[[Indstillinger]] → Sync**.
2. Aktivér de filtyper, du vil synkronisere, under **Selektiv synkronisering**.
3. Genstart appen for at anvende de nye indstillinger. På mobil eller tablet kan det være nødvendigt at tvangslukke appen.

Dit [[Abonnementer og lagergrænser|Sync-abonnement]] bestemmer den maksimale filstørrelse, du kan synkronisere. Standard-abonnementet understøtter filer på op til 5 MB, mens Plus-abonnementet understøtter filer på op til 200 MB.

> [!info]+ Ekskluderede filer forbliver i den eksterne boks
> Hvis du føjer en fil til listen **Ekskluderede filer**, forbliver den i den eksterne boks, hvis den allerede er synkroniseret. Konfigurer dine Sync-indstillinger inden synkronisering for at undgå at bruge unødig lagerplads.

### Ekskluder en mappe fra synkronisering

Obsidian synkroniserer som standard alle filer og mapper i din boks. Sådan ekskluderer du en bestemt mappe fra synkronisering:
1. Åbn **[[Indstillinger]] → Sync**.
2. Vælg **Administrer** ud for **Ekskluderede mapper**.
3. Vælg den mappe på listen, som du vil ekskludere.
4. Vælg **Færdig**.

Hvis du vil fjerne en mappe fra listen over ekskluderede mapper, skal du vælge knappen ![[lucide-x.svg#icon]] ud for mappens navn.

#### Altid ekskluderet fra synkronisering

##### Snapshots til filgenoprettelse

Snapshots i pluginet [[Filgenoprettelse]] synkroniseres ikke via Obsidian Sync, fordi de gemmes i de [[Hvordan Obsidian gemmer data#Globale indstillinger|globale indstillinger]].

##### Skjulte filer og mapper

Filer og mapper, hvis navn begynder med `.`, behandles som skjulte og ekskluderes fra synkronisering. Den eneste undtagelse er boksens [[Konfigurationsmappe|konfigurationsmappe]] (`.obsidian`), som synkroniseres.

Almindelige eksempler på skjulte filer og mapper, der ikke synkroniseres:
- `.vscode`
- `.git`
- `.idea`
- `.gitignore`

##### Sync-indstillinger

Obsidian Sync synkroniserer ikke Sync-indstillinger på tværs af enheder. Du skal konfigurere dem separat på hver enhed efter behov.

## Opdatering af indstillinger for din synkroniserede boks

Følg disse trin for at ændre synkroniseringsindstillingerne på flere enheder:

> [!tip]- Primære og sekundære enheder
> Betegnelserne »primær« og »sekundær« bruges kun for overskuelighedens skyld. Sync skelner ikke mellem dem.

### Primær enhed

Den primære enhed fungerer som kilde til indstillingerne. Ændringer på denne enhed synkroniseres til alle andre enheder.

1. Gå til **[[Indstillinger]] → Sync**.
2. Aktivér de indstillinger, du ønsker, under **Synkronisering af bokskonfiguration**.
3. Genindlæs eller genstart Obsidian. På mobil eller tablet kan det være nødvendigt at tvangslukke appen.
4. Vent, til indstillingerne er synkroniseret med din eksterne boks.

### Sekundære enheder

Sekundære enheder, f.eks. din telefon, modtager opdateringer fra den primære enhed.

1. Gå til **[[Indstillinger]] → Sync**.
2. Aktivér de nødvendige indstillinger under **Synkronisering af bokskonfiguration**.
3. Vent, til ændringerne er hentet fra den eksterne boks.
4. Genindlæs eller genstart appen for at anvende de synkroniserede indstillinger. På mobil eller tablet kan det være nødvendigt at tvangslukke appen.

### Genindlæsning af indstillinger

Nogle indstillinger kan genindlæses, mens Obsidian kører, mens andre kræver en genstart:

- **Kan genindlæses under kørsel**: De fleste indstillinger i Obsidian, herunder genvejstaster og egenskaber, indstillinger for udseende og indstillinger for kerneplugins, der allerede er aktiveret.
- **Kræver genindlæsning**: CSS-ændringer (f.eks. [[CSS-kodestykker]] og [[Temaer]]), indstillinger for grafvisning og ændringer i, hvilke kerneplugins der er aktiveret (f.eks. aktivering eller deaktivering af Daglige noter).

Fællesskabsplugins understøtter typisk ikke genindlæsning under kørsel og kræver en genstart, når nye indstillinger anvendes.

> [!info]+ Til pluginudviklere
> Læs, hvordan du [integrerer genindlæsning under kørsel med Obsidian Sync](https://docs.obsidian.md/Reference/TypeScript+API/Plugin/onExternalSettingsChange).

## Indstillingsprofiler

Obsidian Sync kan synkronisere flere [[Konfigurationsmappe|konfigurationsmapper]] til den samme eksterne boks. Du kan anvende dette til at oprette forskellige profiler, f.eks. en til mobilen og en anden til din bærbare computer.

### Opret en indstillingsprofil

Sådan opretter du en ny indstillingsprofil:

1. Åbn **[[Indstillinger]] → Filer og links**.
2. Under **Tilsidesæt konfigurationsmappe** skal du indtaste et navn til din profil, der begynder med et punktum (`.`), f.eks. `.obsidian-mobile`.
3. Genstart Obsidian for at anvende ændringerne.

> [!info]+ Undgå at hente plugins og temaer igen
> Når du skifter indstillingsprofil, skal du konfigurere dine Sync-indstillinger igen. Hvis du vil undgå at hente plugins og temaer igen, skal du kopiere din eksisterende `.obsidian`-mappe og omdøbe kopien, så navnet matcher din nye profil (f.eks. `.obsidian-mobile`), før du foretager ændringerne.

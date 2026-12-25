---
permalink: settings
publish: true
mobile: true
description: Lær hvordan du tilpasser Obsidian gennem indstillingsgrænsefladen.
---
Indstillinger giver dig mulighed for at tilpasse din Obsidian-oplevelse. Konfigurer generelle indstillinger, editorpræferencer, udseende, tastaturgenveje, og administrer både kerne- og fællesskabsplugins.

## Åbn Indstillinger

### Desktop

I [[Sidebjælke#Åbn skjulte sidepaneler|sidebjælken]] vælger du **[[Indstillinger]]** ![[lucide-cog.svg#icon]]. Du kan også åbne Indstillinger med [[Fastgjorte kommandoer|kommandopaletten]].

### Mobil

I sidebjælken vælger du **[[Indstillinger]]** ![[lucide-cog.svg#icon]]. Indstillinger åbnes i et ark oven på applikationen.

## Organisering af indstillinger

Indstillinger er organiseret i følgende kategorier:

- **Indstillinger** — Grundlæggende applikationsindstillinger inklusiv [[#Generelt]], [[#Editor]], [[#Filer og links]], [[#Udseende]], [[#Brugerflade]] og [[#Genvejstaster]].
- **[[Kerneplugins]]** — Indbyggede plugins, der følger med Obsidian.
- **[[Fællesskabsplugins]]** — Tredjepartsplugins installeret fra fællesskabet.

## Generelt

Siden Generelt indeholder versionsinformation, opdateringsindstillinger, sprogpræferencer og kontoadministration.

### Version og opdateringer

Se din aktuelle Obsidian-version og installationsprogramversion øverst på siden. Vælg **Søg efter opdateringer** for manuelt at søge efter nye versioner, eller vælg **[Læs ændringsloggen](<https://obsidian.md/changelog/>)** for at se udgivelsesnoter.

**Automatiske opdateringer**

Når aktiveret, tjekker Obsidian automatisk for nye versioner og giver dig besked, når opdateringer er tilgængelige.

**Modtag tidlig adgang-versioner**

Auto-opdater til de nyeste [[Tidlig adgang-versioner]]. Disse versioner indeholder nye funktioner, men kan være mindre stabile.

> [!info]+ Catalyst-licens påkrævet
> Denne mulighed er kun tilgængelig for brugere med en [[Catalyst-licens]].

### Sprog

Vælg dit foretrukne sprog til Obsidians grænseflade. Vælg **[[Oversættelser|Lær hvordan du tilføjer et nyt sprog til Obsidian]]** for at bidrage med en oversættelse.

### Hjælp

Vælg **[[Hjem|Åbn]]** for at få adgang til hjælperessourcer, herunder dokumentation, fællesskabsfora og fejlfindingsguider.

### Konto

Administrer din Obsidian-konto og licenser.

**Din konto**

Se dine kontooplysninger, herunder brugernavn og e-mail. Vælg **[Administrer](https://obsidian.md/account)** for at få adgang til kontoindstillinger, eller vælg **Log ud** for at logge ud af applikationen.

**Catalyst-licens**

Se status for din Catalyst-licens. Hvis du har en aktiv [[Catalyst-licens]], vises dit licensniveau her.

**Kommerciel licens**

Hvis du støtter [Obsidian til arbejde](<https://obsidian.md/blog/free-for-work/>), vælg **Aktivér** for at indtaste en kommerciel licensnøgle, eller vælg **[Køb](https://obsidian.md/account/commercial)** for at købe en licens. Vælg **[[Kommerciel licens|Få mere at vide]]** for information om kommercielle licenser.

### Formater

Vælg, hvordan datoer og klokkeslæt vises i hele appen, f.eks. i [[Redigering og formatering/Egenskaber|datoegenskaber]].

- **Datoformat** — Bestemmer, hvordan datoer vises. Som standard følger datoformatet systemets regionsindstilling.
- **Første ugedag** — Den dag, ugen starter på i kalendere. Kun på desktop, da mobil bruger systemets datovælger.
- **24-timers tidsformat** — Vis klokkeslæt som `14:00` i stedet for `2:00 PM`.
- **Cifre** — De cifre, der bruges i navne på daglige noter, skabeloner og andre formaterede datoer. Indstillingen vises, når dit sprog har egne cifre, f.eks. arabisk eller bengali.

### Avanceret

#### Giv besked, hvis opstart tager længere tid end forventet

Når aktiveret, viser Obsidian en notifikation, hvis opstarten er usædvanligt langsom. Notifikationen indeholder diagnostisk information om, hvad der forårsager forsinkelsen. Vælg ur-ikonet ![[lucide-timer.svg#icon]] ud for denne indstilling for at [[Hjælp og support#Tjek opstartstid|tjekke din opstartstid]].

#### Hardwareacceleration

Slår hardwareacceleration til, som bruger din GPU til at forbedre Obsidians ydeevne. Hvis du slår dette fra, kan appens ydeevne blive betydeligt forringet, men det kan løse sjældne problemer.

## Editor

Editorsiden indeholder indstillinger for, hvordan du ser og redigerer noter.

### Fokusér altid på nye faner

Når du åbner et link i en ny fane, skift straks til den.

### Standardvisning for nye faner

Standardvisningen, som en ny Markdown-filfane åbnes i. Mulighederne inkluderer:

- **Læsevisning** — Viser noten uden Markdown-syntaks. Se [[Visninger og redigeringstilstand#Læsning|Læsevisning]].
- **Rediger** — Formaterer Markdown, mens du skriver. Se [[Visninger og redigeringstilstand#Live forhåndsvisning|Live-forhåndsvisning]].
- **Kilde** — Viser al Markdown-syntaks. Se [[Visninger og redigeringstilstand#Kildetilstand|Kildetilstand]].

### Vis redigeringstilstand i statuslinje

Vis knappen til at skifte redigeringstilstand i [[Statuslinje|statuslinjen]].

### Visning

#### Titel i indholdet

Viser filnavnet som en redigerbar titel sammen med filens indhold. Titlen fungerer som en overskrift i Obsidian, men tilføjer ikke en overskrift til din note.

#### Læsbar linjelængde

Begræns maksimal linjelængde. Rummer mindre indhold på skærmen, men gør lange afsnit mere læsbare.

#### Følg Markdown-linjeskift

Markdown-specifikationer ignorerer enkelte [[Grundlæggende formateringssyntaks#Linjeskift|Linjeskift]] i læsevisning. Slå dette fra for at gøre enkelte linjeskift synlige.

#### Egenskaber i dokument

Vælg hvordan [[Redigering og formatering/Egenskaber|egenskaber]] vises øverst i noter. Vælg **kilde** for at vise egenskaber som rå YAML.

#### Fold overskrift

[[Foldning|Fold]] alt indhold under en overskrift ved at vælge fold-ikonet ved siden af den.

### Fold indrykninger

[[Foldning|Fold]] dele af en indrykning, såsom lister, ved at vælge fold-ikonet.

#### Vis linjenumre

Vis linjenumre i margenen.

#### Vis indrykningslinjer

Vis lodrette hjælpelinjer mellem listeelementer.

#### Højre mod venstre (RTL)

Indstiller standardtekstretningen for noter til at vises fra højre mod venstre.

#### Automatisk parring af parenteser

Par automatisk parenteser og anførselstegn.

#### Automatisk parring af Markdown-syntaks

Par automatisk symboler for fed, kursiv, fremhævning, kode m.m.

#### Smarte lister

Indryk automatisk, og placer listeelementer korrekt.

#### Indryk med tabulatorer

Brug tabulatorer til indrykning ved at trykke på Tab-tasten. Slå dette fra for at indrykke med 4 mellemrum.

#### Konverter indsat HTML til Markdown

Konverter automatisk HTML til Markdown ved indsætning og træk-og-slip fra websider.

Brug `Ctrl/Cmd+Shift+V` til at indsætte HTML uden konvertering.

### Adfærd

#### Stavekontrol

Kontrollér stavning, mens du skriver. Vælg tandhjulsikonet for at fjerne gemte elementer fra den brugerdefinerede ordbog.

#### Sprog til stavekontrol

**Windows og Linux:**

Vælg, hvilke sprog stavekontrollen skal bruge. Vælg plus (+)-ikonet for at tilføje sprog. For at fjerne et sprog, vælg X ud for det.

**macOS:**

Den indbyggede stavekontrol registrerer automatisk sproget, der bruges af styresystemet.

#### Visuel indrykningsbredde

Antal mellemrum, et tabulatortegn vises som.

### Avanceret

#### Vim-tastaturgenveje

Brug Vim-tastaturgenveje under redigering.

## Filer og links

Siden Filer og links indeholder indstillinger for filhåndtering, links og boksadfærd.

### Standardplacering for nye noter

Hvor nyoprettede noter placeres. Mulighederne inkluderer:

- **Boksmappe** — Noter oprettes i roden af din boks.
- **Samme mappe som den aktuelle fil** — Noter oprettes i samme mappe som den aktuelt aktive note.
- **I mappen angivet nedenfor** — Noter oprettes i en specifik mappe, du vælger.

Denne indstilling gælder ikke, når et [[Interne links|internt link]] indeholder en mappesti. For eksempel opretter `[[Projekter/Tre bevægelseslove]]` noten i mappen `Projekter` relativt til boksens rod.

### Standardskabelon til nye noter

Vælg en note, hvis indhold føjes til hver tom note, du opretter, f.eks. via **Ny note**, stifinderen, Canvas eller et link til en note, der endnu ikke findes. [[Daglige noter]] og [[Unik noteopretter|unikke noter]] bruger deres egne skabeloner.

### Standardplacering for nye vedhæftninger

Hvor nyligt tilføjede [[Vedhæftninger|vedhæftninger]] placeres. Mulighederne inkluderer:

- **Boksmappe** — Vedhæftninger placeres i roden af din boks.
- **I mappen angivet nedenfor** — Vedhæftninger placeres i en specifik mappe, du vælger.
- **Samme mappe som den aktuelle fil** — Vedhæftninger placeres i samme mappe som den aktuelt aktive note.
- **I en undermappe under den aktuelle mappe** — Vedhæftninger placeres i en undermappe inden for den aktuelle notes mappe.

### Links

#### Format for nye links

Hvilket linkformat der indsættes ved automatisk generering af [[Interne links|interne links]]. Mulighederne inkluderer:

- **Korteste sti, når muligt** — Bruger den korteste unikke sti til den linkede fil.
- **Relativ sti til fil** — Bruger en sti relativ til den aktuelle fil.
- **Absolut sti i boks** — Bruger den fulde sti fra boksens rod.

#### Opdater automatisk interne links

Når aktiveret, opdaterer Obsidian automatisk interne links, når du omdøber en fil. Slå dette fra for at blive bedt om at opdatere links efter omdøbning.

#### Brug Wikilinks

Auto-generer Wikilinks for `[[links]]` og `![[billeder]]` i stedet for Markdown-links og billeder. Deaktiver denne mulighed for at generere Markdown-links i stedet.

#### Vis alle filtyper

Vis filer med alle filendelser, selvom Obsidian ikke kan åbne dem direkte, så du kan linke til dem og se dem i stifinder og hurtigskifter.

### Papirkurv

#### Bekræft filsletning

Spørg før sletning af en fil.

#### Slettede filer

Hvad der sker med en fil ved sletning. Mulighederne inkluderer:

- **Flyt til systemets papirkurv** — Filer flyttes til dit styresystems papirkurv.
- **Flyt til Obsidians papirkurv** — Filer flyttes til `.trash`-mappen i din boks.
- **Slet permanent** — Filer slettes permanent og kan ikke gendannes.

### Avanceret

#### Ekskluderede filer

Ekskluderede filer vil være skjult i [[Søg]], [[Grafvisning]] og ikke-linkede omtaler ([[Tilbagelinks]] og [[Udgående Links]]), og mindre synlige i [[Hurtig Skifter]] og linkforslag. Vælg **Administrer** for at konfigurere ekskluderede filer.

#### Tilsidesæt konfigurationsmappe

Brug en anden [[Konfigurationsmappe|konfigurationsmappe]] end standardmappen. Skal starte med et punktum.

#### Tillad URI-callbacks

Aktiver brug af x-callback-url gennem x-success eller x-error ved håndtering af [[Obsidian URI|Obsidian URI'er]].

#### Genopbyg boksens cache

Genopbygger boksens [[Hvordan Obsidian gemmer data#Metadata cache|metadatacache]]. Genopbygning af cachen kan tage fra et par sekunder til et par minutter afhængig af størrelsen på din boks. Vælg **Genopbyg** for at starte processen.

## Udseende

Udseendesiden indeholder indstillinger til at tilpasse, hvordan Obsidian ser ud.

### Grundlæggende farvetema

Vælg Obsidians standard farvetema. Mulighederne inkluderer:

- **Tilpas til system** — Matcher dit styresystems lyse eller mørke tilstand.
- **Lys** — Bruger lys tilstand.
- **Mørk** — Bruger mørk tilstand.

### Accentfarve

Vælg accentfarven, der bruges i hele appen. Vælg farvevælgeren eller nulstillingsikonet for at tilpasse.

### Temaer

Administrer installerede [[Temaer|temaer]] og gennemse fællesskabstemaer. Vælg **Administrer** for at se og installere temaer. Rullemenuen viser dit aktuelt aktive tema. Mappeikonet ![[lucide-folder-open.svg#icon]] åbner temamappen i din [[Konfigurationsmappe|konfigurationsmappe]].

### Nuværende fællesskabstemaer

Viser antallet af fællesskabstemaer, du har installeret.

### Skrifttype

#### Grænsefladeskrifttype

Indstil basisskrifttype for hele Obsidian. Vælg **Administrer** for at vælge en brugerdefineret skrifttype eller indtaste et skrifttypenavn.

#### Tekstskrifttype

Indstil skrifttype for redigerings- og læsevisninger. Vælg **Administrer** for at vælge en brugerdefineret skrifttype eller indtaste et skrifttypenavn.

#### Monospace-skrifttype

Indstil skrifttype til steder som kodeblokke og frontmatter. Vælg **Administrer** for at vælge en brugerdefineret skrifttype eller indtaste et skrifttypenavn.

#### Skriftstørrelse

Skriftstørrelse i pixels, der påvirker redigerings- og læsevisninger. Vælg **−** eller **+** for at ændre skriftstørrelsen.

Skriftstørrelsen gemmes separat på hver enhed og synkroniseres ikke via [[Introduktion til Obsidian Sync|Obsidian Sync]]. På mobil skaleres tekst- og grænsefladeelementer også med dit systems foretrukne tekststørrelse, herunder tilgængelighedsstørrelser.

#### Hurtigjustering af skriftstørrelse

Juster skriftstørrelsen med `Ctrl+Scroll` (Windows/Linux) eller `Cmd+Scroll` (macOS), eller ved at bruge pinch-zoom-bevægelsen på pegefeltet. Du kan også bruge **Øg skriftstørrelsen** og **Mindsk skriftstørrelsen** i [[Fastgjorte kommandoer|kommandopaletten]], eller tildele dem [[Genvejstaster|tastaturgenveje]].

### Avanceret

#### Brugerdefineret appikon

Indstil et brugerdefineret ikon til appen. Vælg **Vælg** for at vælge en ikonfil (`.icns`, `.ico`, `.png` eller `.svg`). Få mere at vide om [[Udseende#Brugerdefineret Obsidian ikon|brugerdefinerede appikoner]].

#### Gennemsigtigt vindue

Slå gennemsigtighedseffekten til for at forstærke dybdefornemmelsen. Bruges bedst med mørk tilstand. Understøttes ikke på Linux.

> [!info]+ Kun macOS
> Denne funktion er primært designet til macOS. Få mere at vide om [[Udseende#Gennemsigtighed|gennemsigtighed]].

### CSS-kodestykker

Administrer og se [[CSS-kodestykker|CSS-kodestykker]] gemt i din boks. CSS-kodestykker gemmes i `/vault/.obsidian/snippets/`. Vælg opdateringsikonet for at genindlæse kodestykker, eller mappeikonet ![[lucide-folder-open.svg#icon]] for at åbne mappen med kodestykker.

## Brugerflade

Siden Brugerflade indeholder indstillinger for de dele af appen, der omgiver dine noter.

### Vis fanens titellinje

Vis titellinjen øverst på hver fane.

### Vis båndmenu

Vis lodret værktøjslinje på siden af vinduet. Båndmenuen er skjult i nye bokse. Få mere at vide om [[Båndmenu|båndmenuen]].

### Konfiguration af båndmenu

Konfigurer, hvilke kommandoer der vises i båndmenuen. På desktop vises denne indstilling, når **Vis båndmenu** er slået til. På mobil vises den på tablets og på telefoner, hvor **Systemets brugerflade** er slået fra.

> [!info]+ Mobilkonfiguration af båndmenu
> På mobil fungerer tilpasning af båndmenuen anderledes. Se [[Båndmenu#På mobil|Tilpasning af båndmenu på mobil]] for detaljer.

### Mobil

#### Systemets brugerflade

Brug systemets egne knapper, menuer og dialogbokse. Indstillingen er som standard slået til på telefoner med iOS 26 eller nyere eller Android 12 eller nyere. Få mere at vide om [[Mobilapp#Systemets brugerflade|systemets brugerflade]].

#### Fuld skærm

Skjul automatisk brugerfladeelementer under læsning. Kun på telefoner.

#### Flydende navigation

Navigationsknapperne flyder over indholdet i stedet for at være fastgjort. Når **Systemets brugerflade** er slået til, flyder knapperne altid, så denne indstilling er skjult.

#### Navigation

Vælg knapperne nederst på skærmen. Tilgængelig på telefoner, hvor **Systemets brugerflade** er slået til, med undtagelse af iPhone Duo. Se, hvordan du [[Navigation#Navigationslinje|tilpasser navigationslinjen]].

#### Editorens værktøjslinje

Vælg knapperne over tastaturet. Se, hvordan du [[Tastatur#Tilpas editorens værktøjslinje|tilpasser editorens værktøjslinje]].

#### Editorkommandoer

Vælg, hvilke kommandoer der vises først under **Kommandoer** på editorens værktøjslinje. Se, hvordan du [[Tastatur#Tilpas kommandolisten|tilpasser kommandolisten]].

#### Træk ned-kommando

Vælg den kommando, der køres, når du trækker ned fra toppen af skærmen. Få mere at vide om [[Mobilapp#Træk ned-kommando|kommandoen ved træk ned]].

### Avanceret

#### Zoomniveau

Styrer appens overordnede zoomniveau. Juster med skyderen.

#### Systemets menuer

Menuer i hele applikationen vil matche styresystemets menuer. De påvirkes ikke af dit tema.

#### Vinduesrammestil

Bestemmer stilen for titellinjen i Obsidian-vinduer. Kræver en fuld genstart for at træde i kraft. Mulighederne inkluderer:

- **Obsidian-stil** — Bruger Obsidians brugerdefinerede vinduesramme.
- **Systemets stil** — Bruger dit styresystems standard vinduesramme.
- **Skjult ramme** — Skjuler titellinjen helt.

#### Åbn indstillinger i et nyt vindue

Åbn indstillinger i et separat vindue i stedet for indlejret i appen.

## Genvejstaster

Siden [[Genvejstaster]] giver dig mulighed for at se, indstille og tilpasse [[Redigeringsgenveje|tastaturgenveje]] for kommandoer i Obsidian.

Brug søgefeltet til at filtrere kommandoer, og vælg filterikonet for kun at vise kommandoer med tildelte genvejstaster. For at tilføje en genvejstast, vælg plus (+)-ikonet ud for en kommando. For at fjerne en genvejstast, vælg X-ikonet ud for tastekombinationen.

## Kerneplugins

[[Kerneplugins]] er indbyggede plugins, der følger med Obsidian. Hvert plugin tilføjer specifik funktionalitet til applikationen.

For at aktivere eller deaktivere et kerneplugin, vælg kontakten ud for navnet på pluginet. Vælg plus-ikonet ![[lucide-plus-circle.svg#icon]] for at se [[Genvejstaster|genvejstasterne]] for pluginet. Vælg indstillingsikonet ![[lucide-settings.svg#icon]] for at åbne pluginets indstillingsside.

Brug søgefeltet til at filtrere plugins efter navn.

## Fællesskabsplugins

[[Fællesskabsplugins]] er tredjepartsplugins oprettet af Obsidian-fællesskabet. Gennemse og installer plugins ved at vælge **Gennemse**.

### Begrænset tilstand

[[Pluginsikkerhed#Begrænset tilstand|Begrænset tilstand]] deaktiverer alle fællesskabsplugins af sikkerhedshensyn. Vælg **Slå til** for at aktivere begrænset tilstand.

### Nuværende plugins

Viser antallet af fællesskabsplugins, du har installeret. Vælg **Søg efter opdateringer** for at søge efter pluginopdateringer.

### Installerede plugins

Se og administrer dine installerede fællesskabsplugins. Brug søgefeltet til at filtrere plugins efter navn. Hvert plugin har ikoner for indstillinger, genvejstaster, finansiering, afinstallering og en kontakt til at aktivere eller deaktivere det.

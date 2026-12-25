---
permalink: settings
publish: true
mobile: true
description: Lær hvordan du tilpasser Obsidian gjennom innstillingsgrensesnittet.
---
Innstillinger lar deg tilpasse Obsidian-opplevelsen din. Konfigurer generelle alternativer, redigeringspreferanser, utseende, hurtigtaster, og administrer både grunntillegg og brukertillegg.

## Åpne Innstillinger

### Skrivebord

I [[Sidefelt#Åpne skjulte sidefelt|sidepanelet]], velg **[[Innstillinger]]** ![[lucide-cog.svg#icon]]. Du kan også åpne Innstillinger med [[Kommandovelger|kommandovelgeren]].

### Mobil

I sidepanelet, velg **[[Innstillinger]]** ![[lucide-cog.svg#icon]]. Innstillinger åpnes i et ark over appen.

## Organisering av innstillinger

Innstillinger er organisert i følgende kategorier:

- **Alternativer** — Grunnleggende applikasjonsinnstillinger inkludert [[#Generelt]], [[#Redigering]], [[#Filer og lenker]], [[#Utseende]], [[#Grensesnitt]] og [[#Hurtigtaster]].
- **[[Kjerneutvidelser|Grunntillegg]]** — Innebygde tillegg som følger med Obsidian.
- **[[Community-utvidelser|Brukertillegg]]** — Tredjepartstillegg installert fra fellesskapet.

## Generelt

Generelt-siden inneholder versjonsinformasjon, oppdateringsinnstillinger, språkpreferanser og kontoadministrasjon.

### Versjon og oppdateringer

Se din nåværende Obsidian-versjon og installasjonsprogramversjon øverst på siden. Velg **Se etter oppdateringer** for å manuelt se etter nye versjoner, eller velg **[Les endringsloggen](<https://obsidian.md/changelog/>)** for å se versjonsnotater.

**Automatiske oppdateringer**

Når aktivert, sjekker Obsidian automatisk etter nye versjoner og varsler deg når oppdateringer er tilgjengelige.

**Få versjoner med tidlig tilgang**

Oppdater automatisk til de nyeste [[Tidlig tilgang-versjoner|versjonene med tidlig tilgang]]. Disse versjonene inkluderer nye funksjoner, men kan være mindre stabile.

> [!info]+ Catalyst-lisens påkrevd
> Dette alternativet er kun tilgjengelig for brukere med en [[Catalyst-lisens]].

### Språk

Velg ditt foretrukne språk for Obsidian-grensesnittet. Velg **[[Oversettelser|Lær hvordan du legger til et nytt språk i Obsidian]]** for å bidra med en oversettelse.

### Hjelp

Velg **[[Hjem|Åpne]]** for å få tilgang til hjelperessurser, inkludert dokumentasjon, fellesskapsforum og feilsøkingsguider.

### Konto

Administrer Obsidian-kontoen din og lisenser.

**Kontoen din**

Se kontoinformasjonen din, inkludert brukernavn og e-post. Velg **[Administrer](https://obsidian.md/account)** for å få tilgang til kontoinnstillinger, eller velg **Logg ut** for å logge ut i appen.

**Catalyst-lisens**

Se statusen på din Catalyst-lisens. Hvis du har en aktiv [[Catalyst-lisens]], vises lisensnivået ditt her.

**Kommersiell lisens**

Hvis du støtter [Obsidian for arbeid](<https://obsidian.md/blog/free-for-work/>), velg **Aktiver** for å skrive inn en kommersiell lisensnøkkel, eller velg **[Kjøp](https://obsidian.md/account/commercial)** for å kjøpe en lisens. Velg **[[Kommersiell lisens|Les mer]]** for informasjon om kommersielle lisenser.

### Formater

Velg hvordan datoer og klokkeslett vises i appen, for eksempel i [[Egenskaper|egenskaper]] av typen Dato.

- **Datoformat** — Angir hvordan datoer vises. Som standard følger formatet systemets regioninnstilling.
- **Første dag i uken** — Angir hvilken dag uken starter på i kalendere. Gjelder bare på skrivebord, siden mobil bruker systemets datovelger.
- **24-timersformat** — Vis klokkeslett som `14:00` i stedet for `2:00 PM`.
- **Sifre** — Angir hvilke sifre som brukes i navn på daglige notater, i maler og i andre formaterte datoer. Innstillingen vises når språket ditt har egne sifre, for eksempel arabisk eller bengali.

### Avansert

#### Varsle ved treg oppstart

Når aktivert, viser Obsidian et varsel hvis oppstarten er uvanlig treg. Varselet inkluderer diagnostisk informasjon om hva som forårsaker forsinkelsen. Velg tidtaker-ikonet ![[lucide-timer.svg#icon]] ved siden av denne innstillingen for å [[Hjelp og støtte#Sjekk oppstartstid|sjekke oppstartstiden din]].

#### Maskinvareakselerasjon

Slår på maskinvareakselerasjon, som bruker GPU-en din for å gjøre Obsidian jevnere. Hvis du slår dette av, kan appytelsen bli kraftig redusert, men det kan løse noen sjeldne problemer.

## Redigering

Redigering-siden inneholder innstillinger for hvordan du ser og redigerer notater.

### Fokuser alltid på nye faner

Når du åpner en lenke i en ny fane, byttes det til den med en gang.

### Standardvisning for nye faner

Standardvisningen som en ny Markdown-filfane åpnes i. Alternativene inkluderer:

- **Lesevisning** — Viser notatet uten Markdown-syntaks. Se [[Visninger og redigeringsmodus#Lesevisning|Lesevisning]].
- **Rediger** — Formaterer Markdown mens du skriver. Se [[Visninger og redigeringsmodus#Live-forhåndsvisning|Live-forhåndsvisning]].
- **Kilde** — Viser all Markdown-syntaks. Se [[Visninger og redigeringsmodus#Kildemodus|Kildemodus]].

### Vis redigeringsmodus i statuslinjen

Vis redigeringsmodus-bryteren i [[Statuslinje|statuslinjen]].

### Visning

#### Innebygd tittel

Viser filnavnet som en redigerbar tittel innebygd med filinnholdet. Den innebygde tittelen fungerer som en overskrift i Obsidian, men legger ikke til en overskrift i notatet ditt.

#### Lesbar linjelengde

Begrenser lengden på hver linje. Mindre innhold får plass på skjermen, men lange avsnitt blir enklere å lese.

#### Strenge linjeskift

Markdown-spesifikasjoner ignorerer enkle [[Grunnleggende formateringssyntaks#Linjeskift|linjeskift]] i lesevisning. Slå dette av for å gjøre enkle linjeskift synlige.

#### Egenskaper i dokument

Velg hvordan [[Egenskaper|egenskaper]] vises øverst i notater. Velg **Kilde** for å vise egenskaper som rå YAML.

#### Skjul under overskrift

[[skjul|Skjul]] alt innhold under en overskrift ved å velge skjul-ikonet ved siden av den.

### Skjul under innrykk

[[skjul|Skjul]] deler av et innrykk, som lister, ved å velge skjul-ikonet.

#### Linjenummer

Viser linjenummer ved siden av innholdet.

#### Innrykksguider

Vis vertikale linjer som viser sammenhengen mellom listeelementer.

#### Høyre-til-venstre (RTL)

Angir høyre-til-venstre som standard tekstretning for notater.

#### Automatiske parenteser

Lukker parenteser og anførselstegn automatisk.

#### Automatisk Markdown-syntaks

Setter automatisk inn symboler for fet skrift, kursiv, kode og mer.

#### Smarte lister

Tar hånd om innrykk og listetegn for deg.

#### Bruk tabulatorer til innrykk

Bruk tabulatorer for innrykk ved å trykke Tab-tasten. Slå dette av for å bruke 4 mellomrom for innrykk.

#### Konverter innlimt HTML til Markdown

Konverter automatisk HTML til Markdown ved innliming og dra-og-slipp fra nettsider.

Bruk `Ctrl/Cmd+Shift+V` for å lime inn HTML uten konvertering.

### Atferd

#### Stavekontroll

Skrur på stavekontroll. Velg tannhjul-ikonet for å fjerne lagrede elementer fra den egendefinerte ordboken.

#### Språk for stavekontroll

**Windows og Linux:**

Velg språkene stavekontrollen skal bruke. Velg pluss (+)-ikonet for å legge til språk. For å fjerne et språk, velg X ved siden av det.

**macOS:**

Den innebygde stavekontrollen oppdager automatisk språket som brukes av operativsystemet.

#### Visuell innrykksbredde

Antall mellomrom et tabulatortegn vises som.

### Avansert

#### Vim-hurtigtaster

Lar deg bruke hurtigtaster som i Vim.

## Filer og lenker

Filer og lenker-siden inneholder innstillinger for filhåndtering, lenker og hvelvatferd.

### Standard plassering av nytt notat

Hvor nye notater skal plasseres. Alternativene inkluderer:

- **Hvelvets rotmappe** — Notater opprettes i roten av hvelvet ditt.
- **Samme mappe som filen er i** — Notater opprettes i samme mappe som det aktive notatet.
- **Egendefinert mappe (spesifisert nedenfor)** — Notater opprettes i en bestemt mappe du velger.

Denne innstillingen gjelder ikke når en [[Interne lenker|intern lenke]] inkluderer en mappesti. For eksempel oppretter `[[Prosjekter/Tre lover om bevegelse]]` notatet i `Prosjekter`-mappen relativt til hvelvroten.

### Standardmal for nye notater

Velg et notat hvis innhold legges til i hvert tomme notat du oppretter, for eksempel med **Nytt notat**, fra filutforskeren eller Canvas, eller via en lenke til et notat som ennå ikke finnes. [[Daglige notater]] og [[Unik notatoppretter|unike notater]] bruker egne maler.

### Standard plassering for nye vedlegg

Hvor nye [[Vedlegg|vedlegg]] plasseres. Alternativene inkluderer:

- **Hvelvets rotmappe** — Vedlegg plasseres i roten av hvelvet ditt.
- **Egendefinert mappe (spesifisert nedenfor)** — Vedlegg plasseres i en bestemt mappe du velger.
- **Samme mappe som filen er i** — Vedlegg plasseres i samme mappe som det aktive notatet.
- **I undermappe under gjeldende mappe** — Vedlegg plasseres i en undermappe i det gjeldende notatets mappe.

### Lenker

#### Format på nye lenker

Hvilke lenker som settes inn ved automatisk generering av [[Interne lenker|interne lenker]]. Alternativene inkluderer:

- **Kortest mulig søkesti** — Bruker den korteste unike stien til den lenkede filen.
- **Relativ sti til fil** — Bruker en sti relativ til gjeldende fil.
- **Absolutt sti i hvelvet** — Bruker den fulle stien fra hvelvroten.

#### Alltid oppdater lenker

Når aktivert, oppdaterer Obsidian automatisk interne lenker når du gir en fil nytt navn. Slå dette av for å bli spurt om å oppdatere lenker etter omdøping.

#### Bruk wiki-lenker

Auto-generer wiki-lenker for `[[lenker]]` og `![[bilder]]` i stedet for Markdown-lenker og bilder. Deaktiver dette alternativet for å generere Markdown-lenker i stedet.

#### Vis alle filtyper

Vis filer med alle filtyper selv om Obsidian ikke kan åpne dem direkte, slik at du kan lenke til dem og se dem i filutforskeren og hurtigåpneren.

### Papirkurv

#### Bekreft filsletting

Spør før sletting av en fil.

#### Slettede filer

Hva du ønsker å gjøre med slettede filer. Alternativene inkluderer:

- **Flytt til systemets papirkurv** — Filer flyttes til operativsystemets papirkurv.
- **Flytt til Obsidians papirkurv** — Filer flyttes til `.trash`-mappen i hvelvet ditt.
- **Slett permanent** — Filer slettes permanent og kan ikke gjenopprettes.

### Avansert

#### Ekskluderte filer

Ekskluderte filer vil bli skjult i [[Søk]], [[Grafvisnining|grafvisning]] og potensielle lenker ([[Lenker tilbake|Tilbakelenker]] og [[Outgoing Links|Utgående lenker]]), og mindre synlige i [[Hurtigåpner|hurtigåpneren]] og lenkeforslag. Velg **Administrer** for å konfigurere ekskluderte filer.

#### Overstyr konfigurasjonsmappe

Bruk en annen [[Konfigurasjonsmappe|konfigurasjonsmappe]] enn standardmappen. Må starte med et punktum.

#### Tillat URI-callbacker

Aktiver bruk av x-callback-url gjennom x-success eller x-error ved håndtering av [[Obsidian URI|Obsidian URI-er]].

#### Bygg hvelvbuffer på nytt

Gjenoppbygger hvelvets [[Hvordan Obsidian lagrer data#Metadatabuffer|metadatabuffer]]. Gjenoppbygging av buffer kan ta fra noen sekunder til flere minutter avhengig av størrelsen på hvelvet ditt. Velg **Bygg på nytt** for å starte prosessen.

## Utseende

Utseende-siden inneholder innstillinger for å tilpasse hvordan Obsidian ser ut.

### Grunnleggende fargeoppsett

Velg standard fargeoppsett for Obsidian. Alternativene inkluderer:

- **Tilpass til systemet** — Samsvarer med operativsystemets lys- eller mørkmodus.
- **Lys** — Bruker lys modus.
- **Mørk** — Bruker mørk modus.

### Aksentfarge

Velg aksentfargen som brukes i hele appen. Velg fargevelgeren eller tilbakestill-ikonet for å tilpasse.

### Temaer

Administrer installerte [[Temaer|temaer]] og bla gjennom brukertemaer. Velg **Administrer** for å se og installere temaer. Nedtrekkslisten viser ditt aktive tema. Mappeikonet ![[lucide-folder-open.svg#icon]] åpner temaer-mappen i din [[Konfigurasjonsmappe|konfigurasjonsmappe]].

### Nåværende brukertemaer

Viser antall brukertemaer du har installert.

### Skrifttype

#### Skrifttype for grensesnitt

Angi grunnskrift for hele Obsidian. Velg **Administrer** for å velge en egendefinert skrifttype eller skriv inn et skrifttypenavn.

#### Tekstskrift

Skrifttype for redigering og lesing. Velg **Administrer** for å velge en egendefinert skrifttype eller skriv inn et skrifttypenavn.

#### Fastbredde-skrift

Skrifttype for steder som kodeblokker og frontmatter. Velg **Administrer** for å velge en egendefinert skrifttype eller skriv inn et skrifttypenavn.

#### Skriftstørrelse

Skriftstørrelse i piksler for redigerings- og lesevisning. Velg **−** eller **+** for å endre skriftstørrelsen.

Skriftstørrelse lagres separat på hver enhet og synkroniseres ikke gjennom [[Introduksjon til Obsidian Sync|Obsidian Sync]]. På mobil skalerer tekst og grensesnittelementer også med systemets foretrukne tekststørrelse, inkludert tilgjengelighetsstørrelser.

#### Rask justering av skriftstørrelse

Juster skriftstørrelsen med `Ctrl+Rull` (Windows/Linux) eller `Cmd+Rull` (macOS), eller bruk styreflatens klype-zoom-bevegelse. Du kan også bruke **Øk skriftstørrelsen** og **Reduser skriftstørrelsen** i [[Kommandovelger|kommandovelgeren]], eller tildele dem [[Hurtigtaster|tastatursnarveier]].

### Avansert

#### Tilpasset app-ikon

Angi et tilpasset ikon for appen. Velg **Velg** for å velge en ikonfil (`.icns`, `.ico`, `.png`, eller `.svg`). Les mer om [[Utseende#Tilpasset app-ikon|tilpassede app-ikoner]].

#### Gjennomsiktig vindu

Skru på gjennomsiktighet for å gi en følelse av dybde. Funker best i mørkt modus. Støttes ikke av Linux.

> [!info]+ Kun macOS
> Denne funksjonen er primært designet for macOS. Les mer om [[Utseende#Gjennomsiktighet|gjennomsiktighet]].

### CSS-utdrag

Administrer og vis [[CSS-utdrag]] lagret i hvelvet ditt. CSS-utdrag lagres i `/hvelv/.obsidian/snippets/`. Velg oppdater-ikonet for å laste utdrag på nytt, eller mappeikonet ![[lucide-folder-open.svg#icon]] for å åpne utdragsmappen.

## Grensesnitt

Grensesnitt-siden inneholder innstillinger for delene av appen rundt notatene dine.

### Vis tittellinje for fane

Vis toppteksten øverst i hver fane.

### Vis båndet

Vis vertikal verktøylinje på siden av vinduet. Båndet er skjult i nye hvelv. Les mer om [[Verktøylinje|båndet]].

### Konfigurasjon av båndmeny

Konfigurer hvilke kommandoer som vises i båndmenyen. På skrivebord vises denne innstillingen når **Vis båndet** er aktivert. På mobil vises den på nettbrett og på telefoner der **Systemets brukergrensesnitt** er deaktivert.

> [!info]+ Konfigurasjon av båndet på mobil
> På mobil fungerer tilpasning av båndet annerledes. Se [[Verktøylinje#Mobil|Tilpasning av båndet på mobil]] for detaljer.

### Mobil

#### Systemets brukergrensesnitt

Bruk systemets egne knapper, menyer og dialogbokser. Aktivert som standard på telefoner med iOS 26 eller nyere eller Android 12 eller nyere. Les mer om [[Mobilapp#Systemets brukergrensesnitt|systemets brukergrensesnitt]].

#### Fullskjerm

Skjul grensesnittelementer automatisk under lesing. Gjelder bare telefoner.

#### Flytende navigasjon

Navigasjonsknappene flyter over innholdet i stedet for å være forankret. Med **Systemets brukergrensesnitt** flyter de alltid, så innstillingen er skjult.

#### Navigasjon

Velg hvilke knapper som skal vises nederst på skjermen. Tilgjengelig på telefoner med **Systemets brukergrensesnitt** aktivert, med unntak av iPhone Duo. Se hvordan du [[Navigasjon#Navigasjonslinje|tilpasser navigasjonslinjen]].

#### Verktøylinje for redigering

Velg hvilke knapper som skal vises over tastaturet. Se hvordan du [[Tastatur#Tilpass verktøylinjen for redigering|tilpasser verktøylinjen for redigering]].

#### Redigeringskommandoer

Velg hvilke kommandoer som vises først under **Kommandoer** i verktøylinjen for redigering. Se hvordan du [[Tastatur#Tilpass kommandolisten|tilpasser kommandolisten]].

#### Kommando ved nedtrekk

Velg kommandoen som kjøres når du drar ned fra toppen av skjermen. Les mer om [[Mobilapp#Nedtrekkskommando|kommandoen ved nedtrekk]].

### Avansert

#### Zoomnivå

Styrer appens totale zoomnivå. Juster med glidebryteren.

#### Native menyer

Menyer i hele appen vil samsvare med operativsystemet. De vil ikke bli påvirket av temaet ditt.

#### Vindusrammestil

Bestemmer stilen på tittellinjen i Obsidian-vinduer. Krever full omstart for å tre i kraft. Alternativene inkluderer:

- **Obsidian-ramme** — Bruker Obsidians egendefinerte vindusramme.
- **Systemets ramme** — Bruker operativsystemets standard vindusramme.
- **Skjult ramme** — Skjuler tittellinjen fullstendig.

#### Åpne innstillinger i nytt vindu

Åpne innstillinger i eget vindu i stedet for innebygd i appen.

## Hurtigtaster

[[Hurtigtaster]]-siden lar deg se, angi og tilpasse [[Redigeringssnarveier|tastatursnarveier]] for kommandoer i Obsidian.

Bruk søkefeltet for å filtrere kommandoer, og velg filterikonet for å kun vise kommandoer med tildelte hurtigtaster. For å legge til en hurtigtast, velg pluss (+)-ikonet ved siden av en kommando. For å fjerne en hurtigtast, velg X-ikonet ved siden av tastekombinasjonen.

## Grunntillegg

[[Kjerneutvidelser|Grunntillegg]] er innebygde tillegg som følger med Obsidian. Hvert tillegg legger til spesifikk funksjonalitet i appen.

For å aktivere eller deaktivere et grunntillegg, velg bryteren ved siden av tilleggsnavnet. Velg pluss-ikonet ![[lucide-plus-circle.svg#icon]] for å se [[Hurtigtaster|hurtigtastene]] for tillegget. Velg innstillinger-ikonet ![[lucide-settings.svg#icon]] for å åpne tilleggets innstillingsside.

Bruk søkefeltet for å filtrere tillegg etter navn.

## Brukertillegg

[[Community-utvidelser|Brukertillegg]] er tredjepartstillegg laget av Obsidian-fellesskapet. Bla gjennom og installer tillegg ved å velge **Bla gjennom**.

### Begrenset modus

[[Utvidelsessikkerhet#Begrenset modus|Begrenset modus]] deaktiverer alle brukertillegg av sikkerhetshensyn. Velg **Aktiver og last inn på nytt** for å aktivere begrenset modus.

### Gjeldende tillegg

Viser antall brukertillegg du har installert. Velg **Se etter oppdateringer** for å sjekke etter oppdateringer til tilleggene.

### Installerte tillegg

Se og administrer dine installerte brukertillegg. Bruk søkefeltet for å filtrere tillegg etter navn. Hvert tillegg har ikoner for innstillinger, hurtigtaster, finansiering og avinstallering, og en bryter for å aktivere eller deaktivere det.

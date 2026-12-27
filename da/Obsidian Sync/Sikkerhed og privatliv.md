---
permalink: sync/security
publish: true
mobile: false
aliases:
  - Obsidian Sync/Sikkerhed og privatliv
---
## Kryptering

Af sikkerhedshensyn krypterer [[Introduktion til Obsidian Sync|Obsidian Sync]] din [[Lokale og fjernbokse|eksterne boks]] og al kommunikation med Obsidians servere.

Når du opretter en ny ekstern boks, har du to muligheder:

- **End-to-end-kryptering (standard)** tilbyder den stærkeste sikkerhed, men kræver, at du opbevarer din krypteringsadgangskode sikkert. Dette garanterer, at ingen — ikke engang Obsidian-teamet — kan tilgå dine noter.
- **Standardkryptering** bruger en krypteringsnøgle, som administreres af Obsidian, til at beskytte dine data under overførsel og på vores server.

Vi anbefaler end-to-end-kryptering for alle brugere, da det er den mest private og sikre mulighed. Vær dog opmærksom på, at hvis du glemmer eller mister din krypteringsadgangskode, vil dine data forblive krypterede og ubrugelige for evigt. Vi kan hverken gendanne din adgangskode eller dine krypterede data for dig.

Dit valg påvirker kun din eksterne boks. Obsidian krypterer ikke din lokale boks.

### Hvad betyder end-to-end-kryptering?

End-to-end-kryptering betyder, at dine data er krypterede fra det øjeblik, de forlader din enhed. De kan først dekrypteres med din krypteringsnøgle, når de er tilbage på en af dine enheder.

Vi kan ikke læse dine data. Det kan andre, der måtte aflytte forbindelsen, såsom din internetudbyder, heller ikke.

Hvis en server i sjældne tilfælde kompromitteres fuldstændigt, forbliver dine data krypterede. Ingen kan dekryptere dine filer uden at kende din adgangskode.

### Hvad er risiciene ved at bruge standardkryptering?

Standardkryptering er fundamentalt mindre sikker end end-to-end-kryptering, men det kan være en praktisk mulighed, hvis du ikke forventer, at de data, du synkroniserer, skal være fuldstændig private. Hvis din synkroniserede boks for eksempel er [[Introduktion til Obsidian Publish|udgivet]] på et offentligt websted som dette hjælpewebsted, er end-to-end-kryptering ikke nødvendig.

Standardkryptering er den samme krypteringsmetode, som bruges af virksomheder, der tilbyder lagring i skyen, og platforme, der tilbyder software som en tjeneste, såsom Google Docs, Dropbox og iCloud (uden Avanceret databeskyttelse). Din krypteringsnøgle genereres af appen og bruges til at beskytte dine data under overførsel og på serveren. Fordi krypteringsnøglen er gemt på virksomhedens servere, kan den bruges til at dekryptere dine data, f.eks. hvis virksomheden er underlagt en ransagningskendelse, eller hvis du vil tilgå dine data via en webbrowser.

End-to-end-kryptering garanterer, at Obsidian aldrig kan tilgå dine data, og bør altid bruges til at synkronisere data, som du ønsker skal forblive fuldstændig private og sikre.

### Hvilken krypteringsmetode benytter Obsidian?

For at beskytte dine data benytter vi krypteringsprotokoller, der er standard i branchen. Specifikt bruger vi [AES-256](https://www.nist.gov/publications/advanced-encryption-standard-aes-0), den stærkeste krypteringsstandard, som er bredt anvendt i sammenhænge som f.eks. netbank. Krypteringsprocessen involverer følgende tekniske detaljer:

- **Nøgleafledningsfunktion:** [scrypt](https://en.wikipedia.org/wiki/Scrypt) med salt
- **Krypteringsalgoritme:** AES-256 med brug af [Galois/Counter Mode (GCM)](https://en.wikipedia.org/wiki/Galois/Counter_Mode)

### Kan jeg verificere, at mine data er beskyttet med end-to-end-kryptering?

Ja. Se vores guide til, [hvordan du verificerer Obsidian Syncs end-to-end-kryptering](https://obsidian.md/blog/verify-obsidian-sync-encryption/). Guiden viser trin for trin, hvordan du selv kan verificere, at dine data er beskyttet med end-to-end-kryptering, når de sendes og modtages via Sync-servere.

### Har Obsidian gennemgået en sikkerhedsrevision udført af en tredjepart?

Ja. Obsidian har gennemgået en uafhængig sikkerhedsrevision. Besøg vores [sikkerhedsside](https://obsidian.md/security) for at se revisionsrapporterne. Regelmæssige revisioner udført af eksterne sikkerhedsfirmaer sikrer, at Obsidians kode og procedurer opfylder de højeste sikkerhedsstandarder.

### Hvad sker der, hvis jeg glemmer min krypteringsadgangskode?

Hvis du mister eller glemmer krypteringsadgangskoden, vil du ikke være i stand til at forbinde yderligere bokse til din eksterne boks. Da krypteringsadgangskoden ikke gemmes nogen steder, er den tabt for evigt.

Dine data er dog som regel sikkert gemt lokalt på hver af dine enheder.

For fortsat at anvende Obsidian Sync foreslår vi, at du konfigurerer det helt forfra, så du igen kan tilføje nye enheder til dit synkroniserede system:

1. Foretag en fuld backup af din boks på din primære enhed i tilfælde af, at et eller andet går galt. Du kan blot kopiere boksmappen eller oprette en zipfil af boksen.
2. Afbryd forbindelsen til den eksterne boks på hver af dine enheder. Dette kan gøres ved at gå til **[[Indstillinger]] → Sync → Vælg ekstern boks → Afbryd forbindelse**.
3. [[Opsæt Obsidian Sync#Opret en ny ekstern boks|Opret en ny ekstern boks]] på din primære enhed fra samme sted i indstillingerne. Du kan også slette den forrige eksterne boks, da du jo alligevel ikke har adgangskoden. (Du kan blive nødt til at slette den forrige eksterne boks, hvis du har nået [[Ofte stillede spørgsmål#Hvor mange fjernbokse kan jeg have?|boksgrænsen]])
4. Vent på at din primære enhed er synkroniseret færdig. Hold øje med synkroniseringsindikatoren nederst til højre på skærmen, indtil den viser et grønt flueben.
5. Forbind hver enhed til den samme nyoprettede eksterne boks. Når du opretter forbindelse, vil du se en advarsel om fletning af bokse. Det er normalt, og du kan fortsætte. Vent på at hver enhed er fuldt synkroniseret, før du går videre til den næste. Det reducerer chancen for problemer.
6. Nu burde alle dine enheder være forbundet til den nye eksterne boks.

## Hosting

### Hvor hoster I serverne til Obsidian Sync?

Obsidian Sync-servere hostes af [DigitalOcean](https://www.digitalocean.com) på følgende regionale placeringer:

> [!abstract] Sync-regioner
> **Automatisk**: Dit datacenter vælges ud fra din IP-placering, første gang du konfigurerer Obsidian Sync.
> 
> **Asien**: Singapore
> **Europa**: Frankfurt, Tyskland
> **Nordamerika**: San Francisco, USA 
> **Oceanien**: Sydney, Australien
^sync-geo-regions

### Hvor kan jeg finde min nuværende Sync-server, og hvor er den hostet?

For at finde din Obsidian Sync-server, følg disse trin:
1. Gå til **[[Indstillinger]]** → **Sync** → **Kopiér fejlfindingsinfo**.
2. Indsæt den kopierede information i en note eller fil.
3. Find en linje lignende denne: `Host server: wss://sync-xx.obsidian.md`

Denne linje angiver serveren, hvor din eksterne boks er hostet. Du kan finde flere oplysninger om serverplaceringer og oppetid på vores [statusside](https://status.obsidian.md/).

## Netværk og adgang

### Administrér adgang til Obsidian Sync på dit netværk

For at regulere adgangen til Obsidian Sync på dit netværk, skal du administrere følgende domæner:

`sync-xx.obsidian.md`

`xx` repræsenterer i dette tilfælde et tal fra `1 - 100`.

> [!tip] Hvis din firewall understøtter det, anbefaler vi at føje `sync-*.obsidian.md` til listen over tilladte domæner for at tage højde for, at antallet af underdomæner løbende stiger.

## Begrænsninger

Obsidian Sync er designet til at holde dine noter private og sikre. For at levere hurtig, pålidelig synkronisering og effektiv lagring på tværs af enheder, foretager vi nogle bevidste afvejninger i, hvordan kryptering anvendes.

### Deterministisk kryptering af filhashværdier

Vi krypterer filhashværdier deterministisk: det samme filindhold med den samme krypteringsnøgle og det samme salt giver altid den samme krypterede hashværdi på serveren. Dette hjælper Sync med at opdage dubletter og undgå at uploade eller gemme identiske data igen, hvilket sparer båndbredde og lagerplads på serveren, især i versionshistorikken eller når store filer gentages.

Hvis en angriber dog kompromitterer en Sync-server, og de har en separat måde at tvinge en bruger til at uploade filer efter eget valg, kan angriberen tvinge brugeren til at uploade specifikke filer og afgøre, om filen matcher en fil, som brugeren tidligere har uploadet.

### Ingen kryptografisk binding mellem sti og indhold

Visse metadata er ikke beskyttet med end-to-end-kryptering: hvilken enhed der uploadede eller slettede en fil, hvornår den blev uploadet, og *koblingen* mellem krypterede filstier og krypteret indhold. Disse data er læsbare for serveren, så den kan dirigere ændringer, bestemme versionshistorikken for en fil og holde enheder synkroniserede.

Hvis en Sync-server blev kompromitteret, kunne en angriber manipulere med denne kobling, så indholdet af én krypteret fil leveres under en anden filsti. Dette afslører ikke dine data i klartekst, de forbliver krypterede.

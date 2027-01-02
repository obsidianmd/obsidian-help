---
permalink: sync/vault-types
cssclasses:
  - soft-embed
publish: true
mobile: true
description: Deze pagina beschrijft de verschillen tussen lokale en externe kluizen in de praktijk.
---
Als je je notities op verschillende apparaten wilt gebruiken, is een van de mogelijkheden om je [[Notities synchroniseren tussen apparaten|notities tussen apparaten te synchroniseren]]. Obsidian biedt een dergelijke dienst aan, [[Introductie tot Obsidian Sync|Obsidian Sync]], die anders werkt dan andere synchronisatiediensten, zoals [[Notities synchroniseren tussen apparaten#iCloud|iCloud]] en [[Notities synchroniseren tussen apparaten#OneDrive|OneDrive]].

Hier zijn enkele belangrijke termen:

- Een **kluis** is een map in je bestandssysteem die notities bevat en een `.obsidian`-map met Obsidian-specifieke configuratie.
- Een **lokale kluis** is de kopie van je kluis die op elk van je apparaten bestaat. Bij het gebruik van synchronisatiediensten verbind je deze lokale kluizen om synchronisatie mogelijk te maken.
- Een **kluis-op-afstand** is gecentraliseerde opslag waarmee lokale kluizen rechtstreeks verbinding maken via Obsidian Sync.

Er zijn twee veelvoorkomende benaderingen voor synchronisatie:

- **[[#Bestandsgebaseerde synchronisatiediensten]]**: Lokale kluizen moeten zich in gemonitorde mappen bevinden, synchronisatie vindt plaats via het bestandssysteem
- **[[#Obsidian Sync|Kluizen-op-afstand]]**: Gecentraliseerde opslag waarmee lokale kluizen rechtstreeks verbinding maken via Obsidian

## Bestandsgebaseerde synchronisatiediensten

Diensten zoals Dropbox, Google Drive, iCloud en OneDrive zijn mapgebaseerd. Deze diensten monitoren specifieke mappen en synchroniseren automatisch alle bestanden die erin worden geplaatst. Bestanden moeten zich in de aangewezen clouddienst-mappen bevinden om te synchroniseren. Bij bestandsgebaseerde synchronisatiediensten fungeert je lokale kluis als gewoon een andere gemonitorde map. Er is geen speciale kluis-op-afstand - in plaats daarvan dient de cloudopslag als doorgeefluik, waarbij bestanden tussen lokale kluizen op verschillende apparaten worden gekopieerd.

Het onderstaande diagram toont een vereenvoudigde versie van hoe deze diensten werken:

```mermaid
graph TD
    A[Je actieve apparaat - bestandswijziging]
    B[Sync-client detecteert wijziging]
    C[Uploaden naar cloudopslag]
    D[Cloudopslag]
    E[Andere apparaten controleren op updates]
    F[Wijzigingen downloaden]
    G[Ander apparaat bijgewerkt]
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G

```

Als de clouddienst achtergrondsynchronisatie heeft, kunnen sommige van deze processen plaatsvinden zelfs wanneer je de applicaties niet actief gebruikt om de bestanden te bekijken. Deze diensten monitoren specifieke mappen en synchroniseren automatisch alle bestanden die erin worden geplaatst. Bestanden moeten zich in de aangewezen clouddienst-mappen bevinden om te synchroniseren.

## Obsidian Sync

Obsidian Sync stelt je in staat een kluis-op-afstand aan te maken die als gecentraliseerde opslag dient via de [[Introductie tot Obsidian Sync|Obsidian Sync]]-dienst. Hierdoor kun je bijna elke map op elk van je apparaten kiezen om je bestanden op te slaan - of het nu op een externe harde schijf is, in `C:\`, of in Appopslag op Android.

We hebben echter een lijst met aanbevolen locaties voor je lokale kluis als je ook [[#Bestandsgebaseerde synchronisatiediensten]] op hetzelfde apparaat gebruikt - voornamelijk overal dat niet in een [[Overstappen naar Obsidian Sync#Je kluis verplaatsen uit je synchronisatiedienst van derden of cloudopslag|synchronisatiedienst van derden]] zit.

Het onderstaande diagram toont een vereenvoudigde versie van hoe Obsidian Sync werkt:

```mermaid
graph TD
   D[Lokale kluis A]
   L[Lokale kluis B]
   S[Kluis-op-afstand]
   P[Lokale kluis C]
   T[Lokale kluis D]
   
   D -->|Uploaden| S
   S -->|Downloaden| D
   L -->|Uploaden| S
   S -->|Downloaden| L
   P -->|Uploaden| S
   S -->|Downloaden| P
   T -->|Uploaden| S
   S -->|Downloaden| T
```

De kracht van dit systeem wordt duidelijker naarmate je meer apparaattypen gebruikt. [[#Bestandsgebaseerde synchronisatiediensten]] kunnen inconsistent geïmplementeerd zijn over verschillende besturingssystemen, en mobiele apparaten hebben hun eigen regels voor hoe applicaties kunnen worden gesandboxed en in stroomverbruik beperkt, wat het veel moeilijker maakt voor traditionele bestandsgebaseerde diensten om naadloos te werken.

Met Obsidian Sync handelt de dienst synchronisatie rechtstreeks via de applicatie af, wat consistent gedrag biedt ongeacht apparaattype of beperkingen van het besturingssysteem, terwijl het prioriteit geeft aan het bewaren van een lokale kopie van je gegevens als [[Back-up maken van je Obsidian-bestanden|zachte back-up]].

### Synchronisatiegedrag

Wanneer je wijzigingen aanbrengt in bestanden in je lokale kluis, detecteert Obsidian Sync deze wijzigingen en uploadt ze naar de kluis-op-afstand. Andere apparaten die verbonden zijn met dezelfde kluis-op-afstand downloaden vervolgens deze wijzigingen en passen ze toe op hun lokale kluizen. Obsidian Sync houdt wijzigingen bij op bestandsniveau en draagt alleen de bestanden over die zijn gewijzigd, in plaats van hele mappen te synchroniseren. Dit vermindert bandbreedtegebruik en synchronisatietijd.

Wanneer er conflicten optreden of wanneer je wilt bepalen welke bestanden worden gesynchroniseerd, biedt Obsidian Sync specifieke mechanismen om deze situaties af te handelen:

![[Problemen oplossen met Obsidian Sync#Conflictoplossing|Conflictoplossing]]

![[Sync-instellingen en selectieve synchronisatie#Een map uitsluiten van synchronisatie]]

### Offlinegedrag

Wijzigingen die offline worden gemaakt, worden in een wachtrij geplaatst en automatisch gesynchroniseerd wanneer je apparaat opnieuw verbinding maakt met internet en Obsidian geopend is. Je lokale kluis blijft volledig functioneel tijdens offlineperioden.

## Volgende stappen

- [[Obsidian Sync instellen]] om aan de slag te gaan met kluizen-op-afstand.
- [[Overstappen naar Obsidian Sync]] als je momenteel bestandsgebaseerde synchronisatie gebruikt en Obsidian Sync wilt gebruiken.
- [[Notities synchroniseren tussen apparaten|Andere synchronisatieopties verkennen]] als je nog aan het beslissen bent.

---
permalink: sync/switch
alias: Tilføj en anden enhed
cssclasses:
  - soft-embed
publish: true
mobile: true
aliases:
  - Opsætning af Obsidian Sync på en anden enhed
  - Obsidian Sync/Opsætning af Obsidian Sync på en anden enhed
---

Læs, hvordan du skifter fra din nuværende synkroniseringsløsning til Obsidian Sync.

> [!warning] Undgå at bruge flere løsninger til at synkronisere de samme filer
> Vi [[Ofte stillede spørgsmål#Kan jeg bruge tredjepartssynkronisering sammen med Obsidian Sync?|anbefaler ikke]] at bruge Obsidian Sync sammen med cloudlagertjenester (f.eks. iCloud, Dropbox, OneDrive og Google Drive), da det kan give konflikter. Cloudlagertjenester kan dog indgå i din strategi for [[Sikkerhedskopiér dine Obsidian-filer|sikkerhedskopiering]].

## Flyt din boks ud af din tredjeparts synkroniseringstjeneste eller dit cloudlager

Hvis din boks ligger på en af følgende placeringer, bliver den sandsynligvis synkroniseret af en tredjepartstjeneste:

- **Windows**: `C:\Users\Username\Desktop` eller `C:\Users\Username\Documents`
- **macOS**: `/users/username/Desktop` eller `/users/username/Documents`
- **iOS**: Mappen **iCloud** i appen Filer
- **Andet**: Enhver mappe, der administreres af en synkroniseringstjeneste, f.eks. `Drive/my-vault`, `Dropbox/my-vault`, `pSync/my-vault` osv.

Selvom der typisk er færre problemer med dette på Android og Linux, er det stadig værd at tjekke, hvor din boks ligger på disse enheder.

> [!tip] Hvis din nuværende lokale boks er forbundet med en ekstern boks, forsøger Obsidian at registrere, om boksen ligger i en mappe, der synkroniseres af en synkroniseringstjeneste. Hvis den gør det, vises en meddelelse øverst i indstillingerne for Obsidian Sync.

For at undgå konflikter med synkroniseringstjenester anbefaler vi, at du gemmer dine Obsidian-bokse på følgende placeringer:

- **Windows**: Anbefalede placeringer i rækkefølge:
    1. `D:\` eller et andet drev på din enhed, som hverken er C:-drevet eller et netværksdrev
    2. `C:\Vaults` (hvis du har tilladelse til at bruge C:\-drevet)
    3. `C:\Users\Username\Vaults` (hvis du skal beholde din boks under C:\Users\Username, skal du sørge for, at OneDrive er indstillet til ikke at fjerne filer. OneDrive er generelt mindre tilbøjelig til at fjerne filer uden for mapperne `Desktop` og `Documents`.)
- **macOS**: `/users/username/vaults`
- **Linux**: Der er ingen specifik anbefaling på grund af de mange forskellige filsystemer. Sørg blot for, at Obsidian har fuld læse- og skriveadgang, og at ingen synkroniseringstjeneste administrerer mappen.
- **iOS/iPadOS**: Gem boksen **På min iPhone** eller **På enheden**.
- **Android**: Brug mappen `Documents/` på din enhed.

## Flyt din boks med Obsidian på en computer

![[Administrer bokse#Flyt en boks til en anden mappe]]

## Flyt din boks på en mobil enhed

På mobile enheder kører Obsidian i et isoleret miljø. Det betyder, at du ikke kan flytte bokse i appen, som du kan på en computer.

### Android

Filsystemerne på Android varierer meget fra enhed til enhed, men som regel kan du følge de samme trin, som når du flytter din boks manuelt. Sørg for, at boksen fjernes fra alle synkroniseringstjenester på din enhed.

### iOS og iPadOS

Følg disse trin for at flytte en eksisterende iCloud-boks til din enhed:

> [!note] Hvis du allerede har dataene på en anden enhed og har konfigureret Obsidian Sync, anbefaler vi i stedet at [[Opsæt Obsidian Sync#Synkroniser en ekstern boks på en anden enhed|konfigurere en ny lokal boks fra Sync]].

- [[Sikkerhedskopiér dine Obsidian-filer|Sikkerhedskopiér]] din boks.
- Opret en ny boks på din enhed, og sørg for, at **Gem i iCloud Drive** er deaktiveret.
- Tving Obsidian-appen til at lukke på alle enheder for at sætte Sync på pause.
- Åbn appen **Filer** på din iOS/iPadOS-enhed.
- Tryk og hold på boksmappen under **iCloud Drive → Obsidian**, og vælg **Flyt**.
- Flyt boksen til **På min iPhone/På enheden → Obsidian**, og bekræft, at den nu er synlig.
- Tryk på **Kopiér**.
- Gå tilbage til **iCloud Drive → Obsidian**, og slet den gamle boksmappe.

Når du åbner Obsidian igen, bør boksen have et boksikon i stedet for et skyikon. Det bekræfter, at den ikke længere ligger i iCloud Drive. Obsidian Sync viser heller ikke længere advarslen i indstillingerne.

## Næste trin

- Vil du i gang med Obsidian Sync? [[Opsæt Obsidian Sync]]
- Har du stadig brug for hjælp? Se [[Fejlfinding af Obsidian Sync]]

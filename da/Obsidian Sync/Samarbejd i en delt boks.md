---
permalink: sync/collaborate
publish: true
mobile: true
aliases:
  - Deling af fjernbokse
  - Obsidian Sync/Deling af fjernbokse
---
Med [[Introduktion til Obsidian Sync|Obsidian Sync]] kan du samarbejde med dit team i en delt boks.

Alle deltagere skal have et aktivt Sync-abonnement for at få adgang til en delt boks. Når du tilslutter dig en delt boks, tæller den ikke med i din [[Ofte stillede spørgsmål#Hvor mange fjernbokse kan jeg have?|grænse for antal bokse]].

Hvis den eksterne boks er [[Sikkerhed og privatliv|krypteret fra ende til ende]], skal deltagerne indtaste krypteringsadgangskoden, når de konfigurerer boksen.

## Administrer brugere

### Tilføj brugere

Sådan inviterer du en bruger til at dele en ekstern boks:

1. Åbn **[[Indstillinger]]**.
2. I sidemenuen vælger du **Sync**.
3. Ved siden af **Ekstern boks** vælger du **Administrer**.
4. Ved siden af den eksterne boks, du vil dele, vælger du **Administrer deling** ![[lucide-users.svg#icon]].
5. I **Inviter bruger** indtaster du e-mailadressen på den bruger, du vil invitere.
6. Vælg **Tilføj**.

### Fjern brugere

1. Åbn **[[Indstillinger]]**.
2. I sidemenuen vælger du **Sync**.
3. Ved siden af **Ekstern boks** vælger du **Administrer**.
4. Ved siden af den bruger, du vil fjerne adgangen for, vælger du **Fjern bruger** ![[lucide-x.svg#icon]].

## Samarbejd med dit team

### Tilladelser

Finkornede tilladelser understøttes endnu ikke. Alle deltagere har de samme rettigheder som ejeren af boksen med én undtagelse: Kun ejeren af boksen kan invitere deltagere.

### Redigering i realtid

Delte bokse giver teams mulighed for at samarbejde om et sæt filer, men Obsidian understøtter endnu ikke, at flere brugere redigerer den samme fil sammen i realtid. Du kan ikke se den anden brugers markør, og brugerens ændringer vises først, når de er synkroniseret.

Hvis flere brugere redigerer den samme fil på samme tid, bliver [[Fejlfinding af Obsidian Sync#Konfliktløsning|ændringerne flettet]] under synkroniseringen. Du kan se og gendanne ændringer ved hjælp af [[Versionshistorik]].

![[version-history-collaboration.png]]^version-history-image

## Begrænsninger

Vær opmærksom på, at Obsidian Sync har [[Ofte stillede spørgsmål|begrænsninger]], der kan påvirke dit team:

- Der kan højst være 20 brugere i en delt boks.
- Den maksimale filstørrelse for vedhæftninger afhænger af [[Abonnementer og lagergrænser|abonnementet]] hos den bruger, der er vært for den eksterne boks: 5 MB for Standard-abonnementet og 200 MB for Plus-abonnementet.

Få mere at vide om [[Sync for teams]].

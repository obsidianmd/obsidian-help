---
permalink: android
aliases:
  - Obsidian pre Android
---
Mobilná aplikácia Obsidian pre Android prináša výkonné možnosti zapisovania poznámok na vaše zariadenie s Androidom. Môžete si ju stiahnuť z [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) alebo ako [APK súbor](https://obsidian.md/download).
Podporuje Android verzie 6.0 a vyššie.

Táto stránka pokrýva funkcie špecifické pre Android, vrátane widgetov, dlaždíc Rýchlych nastavení a skratiek.

## Synchronizácia

Na synchronizáciu poznámok s Obsidian na Androide si pozrite [[Synchronizácia poznámok medzi zariadeniami]].

## Umiestnenie trezora

Po spustení Obsidian na Androide budete vyzvaní, aby ste si vybrali, kde sa majú ukladať dáta vášho trezora. Môžete si vybrať **úložisko zariadenia** (odporúčané) alebo **úložisko aplikácie**.

### Úložisko zariadenia

Pri možnosti **úložisko zariadenia** sa vaše dáta ukladajú na zdieľanom mieste vo vašom zariadení. To umožňuje prístup k vášmu trezoru Obsidian aj iným aplikáciám a službám, napríklad nástrojom na [[Synchronizácia poznámok medzi zariadeniami|synchronizáciu]] tretích strán.

Toto je odporúčaná možnosť, pretože ponúka lepšiu kompatibilitu s nástrojmi na synchronizáciu a zabezpečuje, že vaše dáta zostanú zachované aj po odinštalovaní aplikácie. Táto možnosť však vyžaduje dodatočné povolenia na prístup k súborom vášho zariadenia.

Kvôli obmedzeniam Androidu bude Obsidian požadovať prístup „Všetky súbory", aby mohol spoľahlivo fungovať. Google to odporúča pre aplikácie ako Obsidian, ktoré sa považujú za „aplikácie na správu dokumentov". [Viac informácií](https://developer.android.com/training/data-storage/manage-all-files).

Aplikácia toto povolenie používa iba na to, aby vám pomohla pristupovať k vašim dátam na zariadení. Vaše dáta nám nikdy nie sú prístupné. Ak sa chcete dozvedieť viac o tom, ako chránime vaše dáta a zabezpečujeme vaše súkromie, navštívte našu [stránku o bezpečnosti](https://obsidian.md/security).

### Úložisko aplikácie

Pri možnosti **úložisko aplikácie** sa vaše dáta ukladajú v súkromnom úložisku aplikácie Obsidian. To udržiava vaše dáta izolované od iných aplikácií pre väčšie súkromie.

Toto je dobrá možnosť, ak nepoužívate žiadne externé nástroje na synchronizáciu a uprednostňujete prísnejšie sandboxovanie na úrovni aplikácie pre vaše poznámky.

S touto možnosťou môžete používať [[Úvod do Obsidian Sync|Obsidian Sync]] a pluginy na synchronizáciu tretích strán dostupné cez [[Komunitné pluginy]], ale nemôžete používať nástroje ako Syncthing, ktoré sa spoliehajú na zdieľané úložisko.

> [!warning] Odinštalovanie Obsidian odstráni vaše lokálne poznámky, ak používate úložisko aplikácie
> Ak používate možnosť **Úložisko aplikácie**, vaše lokálne dáta trezora sa odstránia pri odinštalovaní aplikácie. Vaše dáta trezora Obsidian na iných zariadeniach sa neodstránia.

## Widgety

Obsidian pre Android ponúka niekoľko možností widgetov na rýchly prístup k vašim trezorom a poznámkam z domovskej obrazovky. Dostupné widgety zahŕňajú:

- **Zobraziť poznámku** — Zobrazí poznámku a jej obsah na domovskej obrazovke. Widget vykresľuje bežné formátovanie Markdown, skrýva úvodné metadáta a obmedzuje sa na 500 riadkov. Ťuknutím na widget otvoríte vybranú poznámku.
- **Nová poznámka** — Vytvorí novú poznámku v trezore.
- **Denná poznámka** — Otvorí dnešnú dennú poznámku.
- **Hľadať** — Otvorí vyhľadávanie v trezore.
- **Otvoriť Obsidian** — Spustí aplikáciu Obsidian.

### Pridanie widgetu

1. Dotknite sa a podržte prázdne miesto na domovskej obrazovke.
2. Vyberte **Widgety**.
3. Nájdite Obsidian a vyberte widget, ktorý chcete pridať.

> [!note] Poznámka
> Widgety Obsidian je možné meniť veľkosť a predvolene majú veľkosť 2x1. Na zmenu veľkosti widgetu sa ho dotknite a podržte, potom potiahnite úchyty na zmenu veľkosti.

Môžete pridať viacero widgetov rovnakého typu na otváranie rôznych poznámok alebo spúšťanie rôznych vyhľadávaní.

### Prispôsobenie widgetov

Na konfiguráciu widgetu sa ho dotknite a podržte na domovskej obrazovke, potom vyberte **Upraviť** alebo **Konfigurovať**.

> [!note] Poznámka
> Pri výbere trezora vyberte jeden zo zoznamu alebo vyberte **Aktuálne otvorený trezor**, aby sa použil trezor, ktorý je otvorený pri použití widgetu.
>
> **Aktuálne otvorený trezor** je dostupný pre widgety Nová poznámka, Denná poznámka a Hľadať.
>
> ![[android-currently-open-vault-selection.png|400]]

Konfiguračné možnosti widgetu **Zobraziť poznámku**:

![[android-view-note-configuration.png|400]]

Konfiguračné možnosti widgetu **Nová poznámka**:

![[android-new-note-configuration.png|400]]

Konfiguračné možnosti widgetu **Denná poznámka**:

![[android-daily-note-configuration.png|400]]

Konfiguračné možnosti widgetu **Hľadať**:

![[android-search-configuration.png|400]]

> [!note] Aktualizácia z predchádzajúcej verzie
> Widgety vytvorené v predchádzajúcej verzii môžu zobrazovať **Ťuknite pre otvorenie Obsidian na aktualizáciu**. Otvorte Obsidian na dokončenie ich aktualizácie.

## Dlaždice Rýchlych nastavení

Vyžaduje Android 7.0 alebo vyšší.

Pridajte dlaždicu Rýchlych nastavení Obsidian pre rýchly prístup k aplikácii z panela upozornení.

- **Otvoriť poznámku** — Otvorí konkrétnu poznámku.
- **Nová poznámka** — Vytvorí novú poznámku.
- **Denná poznámka** — Otvorí dnešnú dennú poznámku.
- **Hľadať** — Otvorí vyhľadávanie.
- **Otvoriť Obsidian** — Spustí aplikáciu Obsidian.

> [!note] Poznámka
> Môžete pridať iba jednu dlaždicu Rýchlych nastavení každého typu.

Dlaždice používajú rovnaké možnosti ako zodpovedajúce widgety. Dlaždica **Otvoriť poznámku** obsahuje **Trezor**, **Poznámku** a **Otvoriť v**, ale nie možnosti zobrazenia widgetu Zobraziť poznámku.

### Pridanie dlaždice

1. Otvorte panel upozornení, zvyčajne potiahnutím nadol zo stavového riadku. Možno budete musieť potiahnuť ešte raz, aby ste videli viac možností.
2. V dlaždiciach Rýchlych nastavení vyberte **Upraviť**.
3. Nájdite dlaždicu Obsidian a presuňte ju na požadované miesto.
4. Na konfiguráciu dlaždice sa jej dotknite a podržte ju.

Dlaždice Nová poznámka, Denná poznámka a Hľadať fungujú hneď po pridaní. Ťuknutím sa vykoná ich akcia namiesto otvorenia konfigurácie, pričom sa použije aktuálne otvorený trezor, pokiaľ ste nezvolili konkrétny trezor. Odstránením dlaždice sa vymažú jej nastavenia.

![[android-tiles.png|400]]

## Skratky aplikácie

Vyžaduje Android 7.1 alebo vyšší.

Obsidian poskytuje skratky aplikácie, ku ktorým môžete pristupovať niekoľkými spôsobmi:

- Dotknite sa a podržte ikonu aplikácie Obsidian.
- Presuňte skratku na domovskú obrazovku.
- Vyhľadajte Obsidian vo vašom launcheri.

Dostupné skratky:

- **Nová poznámka** — Vytvorí novú poznámku vo vašom trezore.
- **Spravovať trezory** — Otvorí výber trezora na prepnutie trezoru.
- **Dnes** — Otvorí dnešnú dennú poznámku. (Vyžaduje základný plugin Denné poznámky)
- **Nová unikátna poznámka** — Vytvorí novú unikátnu poznámku. (Vyžaduje základný plugin Unikátny tvorca poznámok)

![[android-app-shortcuts.png|400]]

> [!note] Poznámka
> Skratky v Obsidian 1.11 nie sú konfigurovateľné a budú prepracované v neskorších verziách, aby ponúkali viac dynamických možností prispôsobených vašim konkrétnym poznámkam.

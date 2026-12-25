---
permalink: android
aliases:
  - Obsidian pre Android
---
Mobilná aplikácia Obsidian pre Android prináša výkonné možnosti zapisovania poznámok na vaše zariadenie s Androidom. Môžete si ju stiahnuť z [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) alebo ako [APK súbor](https://obsidian.md/download).
Podporuje Android verzie 6.0 a vyššie.

Táto stránka pokrýva funkcie špecifické pre Android, vrátane možností úložiska trezora, dlaždíc Rýchlych nastavení a skratiek aplikácie. Pozrite si tiež [[Widgety]] a [[Rýchle zachytenie]].

## Synchronizácia

Na synchronizáciu poznámok s Obsidian na Androide si pozrite [[Synchronizácia poznámok medzi zariadeniami]].

## Umiestnenie trezora

Po spustení Obsidian na Androide budete vyzvaní, aby ste si vybrali, kde sa majú ukladať dáta vášho trezora. Môžete si vybrať **úložisko zariadenia** (odporúčané) alebo **úložisko aplikácie**.

### Úložisko zariadenia

Pri možnosti **úložisko zariadenia** sa vaše dáta ukladajú na zdieľanom mieste vo vašom zariadení. To umožňuje prístup k vášmu trezoru Obsidian aj iným aplikáciám a službám, napríklad nástrojom na [[Synchronizácia poznámok medzi zariadeniami|synchronizáciu]] tretích strán.

Toto je odporúčaná možnosť, pretože ponúka lepšiu kompatibilitu s nástrojmi na synchronizáciu a zabezpečuje, že vaše dáta zostanú zachované aj po odinštalovaní aplikácie. Táto možnosť však vyžaduje dodatočné povolenia na prístup k súborom vášho zariadenia.

Kvôli obmedzeniam Androidu bude Obsidian požadovať prístup „Všetky súbory“, aby mohol spoľahlivo fungovať. Google to odporúča pre aplikácie ako Obsidian, ktoré sa považujú za „aplikácie na správu dokumentov“. [Viac informácií](https://developer.android.com/training/data-storage/manage-all-files).

Aplikácia toto povolenie používa iba na to, aby vám pomohla pristupovať k vašim dátam na zariadení. Vaše dáta nám nikdy nie sú prístupné. Ak sa chcete dozvedieť viac o tom, ako chránime vaše dáta a zabezpečujeme vaše súkromie, navštívte našu [stránku o bezpečnosti](https://obsidian.md/security).

### Úložisko aplikácie

Pri možnosti **úložisko aplikácie** sa vaše dáta ukladajú v súkromnom úložisku aplikácie Obsidian. To udržiava vaše dáta izolované od iných aplikácií pre väčšie súkromie.

Toto je dobrá možnosť, ak nepoužívate žiadne externé nástroje na synchronizáciu a uprednostňujete prísnejšie sandboxovanie na úrovni aplikácie pre vaše poznámky.

S touto možnosťou môžete používať [[Úvod do Obsidian Sync|Obsidian Sync]] a pluginy na synchronizáciu tretích strán dostupné cez [[Komunitné pluginy]], ale nemôžete používať nástroje ako Syncthing, ktoré sa spoliehajú na zdieľané úložisko.

> [!warning] Odinštalovanie Obsidian odstráni vaše lokálne poznámky, ak používate úložisko aplikácie
> Ak používate možnosť **Úložisko aplikácie**, vaše lokálne dáta trezora sa odstránia pri odinštalovaní aplikácie. Vaše dáta trezora Obsidian na iných zariadeniach sa neodstránia.

## Dlaždice Rýchlych nastavení

Vyžaduje Android 7.0 alebo vyšší.

Pridajte dlaždicu Rýchlych nastavení Obsidian pre rýchly prístup k aplikácii z panela upozornení.

- **Rýchle zachytenie 1–4** — Otvorí [[Rýchle zachytenie]] s nakonfigurovaným umiestnením alebo typom zachytenia.
- **Otvoriť poznámku** — Otvorí konkrétnu poznámku.
- **Nová poznámka** — Vytvorí novú poznámku.
- **Denná poznámka** — Otvorí dnešnú dennú poznámku.
- **Hľadať** — Otvorí vyhľadávanie.
- **Otvoriť Obsidian** — Spustí aplikáciu Obsidian.

> [!note] Poznámka
> Môžete pridať iba jednu dlaždicu Rýchlych nastavení každého typu.

Dlaždice používajú rovnaké možnosti ako zodpovedajúce widgety. Dlaždica **Otvoriť poznámku** obsahuje položky **Trezor**, **Poznámka** a **Otvoriť v**, ale nie možnosti zobrazenia widgetu Zobraziť poznámku.

### Pridanie dlaždice

1. Otvorte panel upozornení, zvyčajne potiahnutím nadol zo stavového riadku. Možno budete musieť potiahnuť ešte raz, aby ste videli viac možností.
2. V dlaždiciach Rýchlych nastavení vyberte **Úpravy**.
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
- **Dnes** — Otvorí dnešnú dennú poznámku. (Vyžaduje vstavaný plugin Denné poznámky)
- **Nová unikátna poznámka** — Vytvorí novú unikátnu poznámku. (Vyžaduje vstavaný plugin Tvorca unikátnych poznámok)

![[android-app-shortcuts.png|400]]

> [!note] Poznámka
> Skratky v Obsidian 1.11 nie sú konfigurovateľné a budú prepracované v neskorších verziách, aby ponúkali viac dynamických možností prispôsobených vašim konkrétnym poznámkam.

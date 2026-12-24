---
permalink: ribbon
publish: true
mobile: true
description: 'Naučte sa, ako používať pás s nástrojmi – priestor pre bežné príkazy v Obsidiane – a ako ho prispôsobiť na počítači a mobile.'
---
Panel nástrojov slúži ako priestor pre bežné príkazy v Obsidian.

Na počítači sa nachádza v [[Bočný panel#Otvorenie skrytých bočných panelov|ľavom bočnom paneli]] a zostáva viditeľný aj keď je ľavý bočný panel zatvorený. Nové trezory majú na počítači pás s nástrojmi skrytý. Ak ho chcete zapnúť, pozrite [[#Zobrazenie panelu nástrojov]].

Na tabletoch sa nachádza vľavo, rovnako ako na počítači, keď je zapnuté **Zobraziť pás s nástrojmi**. Telefóny predvolene nemajú pás s nástrojmi. Spúšťajte jeho akcie z [[Paleta príkazov|palety príkazov]], alebo ich pridajte do [[Navigácia#Navigačný panel|navigačného panelu]].

## Akcie

Každá akcia je v paneli nástrojov reprezentovaná ikonou. Naídením na tieto ikony sa zobrazí popisok, zatiaľ čo ich výberom sa aktivuje priradená akcia. Na mobile môžete tieto ikony aktivovať ťuknutím.

Keď je pás s nástrojmi skrytý, väčšinu jeho akcií môžete spustiť z [[Paleta príkazov|palety príkazov]]. Prepínač trezorov, nápoveda a [[Nastavenia]] sa nachádzajú v [[Spravovať trezory|profile trezoru]] v dolnej časti ľavého bočného panela.

## Prispôsobenie panelu nástrojov

Vaše prispôsobené rozloženie panelu nástrojov sa zapamätá medzi reláciami. Synchronizuje sa s inými zariadeniami a mobilnou aplikáciou, keď sú nastavenia aplikácie (v súboroch `workspace.json` a `workspace-mobile.json`) synchronizované.

### Počítač

Na desktopovej verzii môžete panel nástrojov prispôsobiť nasledovne:

- Zmeňte poradie akcií panelu nástrojov presúvaním ikon.
- Na skrytie konkrétnych akcií kliknite pravým tlačidlom na prázdne miesto v paneli nástrojov a odznačte akcie, ktoré chcete skryť.

#### Skrytie panelu nástrojov

Panel nástrojov môžete skryť ktorýmkoľvek z týchto spôsobov:

- Kliknite pravým tlačidlom na panel nástrojov a vyberte **Skryť panel nástrojov**.
- V ponuke aplikácie vyberte **Zobraziť** → **Pás s nástrojmi**.
- Otvorte **[[Nastavenia]]** → **Rozhranie** a vypnite **Zobraziť pás s nástrojmi**.

#### Zobrazenie panelu nástrojov

Ak chcete zobraziť pás s nástrojmi na ľavej strane okna, použite niektorý z týchto spôsobov:

- V ponuke aplikácie vyberte **Zobraziť** → **Pás s nástrojmi**.
- Kliknite pravým tlačidlom na prepínač ľavého bočného panela ![[obsidian-icon-side-bar-left.svg#icon]] a vyberte **Pás s nástrojmi**.
- Otvorte **[[Nastavenia]]** → **Rozhranie** a zapnite **Zobraziť pás s nástrojmi**.

> [!tip] Vlastné CSS
> Ak používate komunitnú tému alebo vlastné CSS, uistite sa, že neskrýva panel nástrojov prostredníctvom vlastných pravidiel štýlu.

### Mobil

> [!note] Natívne rozhranie
> Na telefónoch sa tieto nastavenia zobrazujú iba vtedy, keď je [[Mobilná aplikácia#Natívne rozhranie|natívne rozhranie]] vypnuté. Ak chcete otvoriť ponuku pásu s nástrojmi, vyberte **Otvoriť ponuku** ![[lucide-menu.svg#icon]] na konci navigačného panelu.

V mobilnej verzii Obsidian môžete vykonávať akcie rýchleho prístupu, meniť poradie položiek a prispôsobiť ponuku panelu nástrojov. Pre prístup k týmto prispôsobeniam postupujte nasledovne:

1. Otvorte **[[Nastavenia]]** Obsidian ![[lucide-cog.svg#icon]].
2. Vyberte **Rozhranie**.
3. Vyberte **Konfigurácia pásu s nástrojmi**.

#### Rýchly prístup

Predvolene je možnosť rýchleho prístupu nastavená na „Otvoriť panel nástrojov" pri *krátkom stlačení*. Ak si vyberiete inú možnosť ako rýchly prístup:

- Vybraná možnosť sa aktivuje *krátkym stlačením*.
- Prístup k ponuke panelu nástrojov sa zmení na *dlhé stlačenie*.

> [!info] Možnosti rýchleho prístupu závisia od nastavení Obsidian a základných pluginov, ktoré máte zapnuté.

#### Zmena poradia a viditeľnosť

Pre zmenu poradia položiek v ponuke panelu nástrojov stlačte a podržte tlačidlo **presunúť a pustiť** ![[lucide-menu.svg#icon]] a presuňte vybranú položku hore alebo dole.

Položky v ponuke panelu nástrojov môžete zobraziť alebo skryť pomocou červeného tlačidla **odstrániť** ![[lucide-minus-circle.svg#icon]] alebo zeleného tlačidla **pridať** ![[lucide-plus-circle.svg#icon]] na prepínanie ich viditeľnosti.

 ![[ribbon-rearrange-visibility.jpeg#interface]]

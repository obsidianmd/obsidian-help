---
permalink: keyboard
publish: true
mobile: true
description: 'Používajte a prispôsobte si panel nástrojov editora, formátovaciu klávesnicu a Markdown Gamepad na mobilnom zariadení.'
---
Na [[iOS a iPadOS|iOS]] a [[Android]] Obsidian pridáva panel nástrojov nad systémovou klávesnicou a dve klávesnice na úpravu Markdown:

- [[#Panel nástrojov editora|Panel nástrojov editora]] vkladá odkazy a prílohy a spúšťa príkazy.
- [[#Klávesnica na formátovanie|Klávesnica na formátovanie]] štylizuje text.
- [[#Markdown Gamepad]] presúva kurzor, vyberá text a upravuje bloky a tabuľky.

## Panel nástrojov editora

Panel nástrojov editora je riadok tlačidiel nad klávesnicou. Potiahnutím doľava alebo doprava na paneli nástrojov zobrazíte ďalšie tlačidlá.

![[ios-editor-toolbar.png|386]]

Predvolene obsahuje tieto tlačidlá:

- ![[lucide-paperclip.svg#icon]] **Vložiť prílohu** pridá súbor, kresbu, sken alebo fotografiu. Pozrite [[Prílohy#Pridanie prílohy na mobile|Pridanie prílohy na mobile]].
- ![[lucide-command.svg#icon]] **Príkazy** otvorí prehľadávateľný zoznam príkazov.
- ![[lucide-link.svg#icon]] **Pridať odkaz** pridá [[Interné odkazy|interný odkaz]]. Podržte ho na pridanie vloženia alebo externého odkazu.
- ![[lucide-undo-2.svg#icon]] **Späť** a ![[lucide-redo-2.svg#icon]] **Zopakovať** prechádzajú dozadu a dopredu cez vaše úpravy.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Klávesnica na formátovanie** otvorí [[#Klávesnica na formátovanie|klávesnicu na formátovanie]].
- ![[lucide-list-plus.svg#icon]] **Klávesnica na prácu s blokmi** otvorí [[#Markdown Gamepad]].
- **Kontextové možnosti** závisia od toho, kde sa nachádza váš kurzor.

### Kontextové možnosti

Panel nástrojov pridáva tlačidlá, keď sa váš kurzor nachádza v jednom z týchto blokov:

- **Zoznam** — Odsadí alebo zruší odsadenie položky, presunie ju nahor alebo nadol, alebo zmení typ zoznamu.
- **Tabuľka** — Pridá alebo odstráni riadky a stĺpce, alebo presunie riadok nahor alebo nadol.
- **Blok kódu** — Vyberie jazyk.
- **Upozornenie** — Vyberie typ.

### Prispôsobenie panela nástrojov editora

1. Otvorte **[[Nastavenia]] → Rozhranie → Panel nástrojov editora**.
2. Potiahnutím presuňte tlačidlo alebo odstráňte tie, ktoré nepoužívate.
3. Vyberte **Pridať príkaz...** na pridanie tlačidla pre príkaz.

Na vrátenie predvoleného tlačidla ho vyberte v časti **Predvolené nastavenia**. Na zrušenie všetkých zmien vyberte **Obnoviť predvolené**.

### Prispôsobenie zoznamu príkazov

Tlačidlo **Príkazy** zobrazí najprv vami zvolené príkazy, potom ostatné, ktoré môžete spustiť. Na výber tých, ktoré sa zobrazia prvé:

1. Otvorte **[[Nastavenia]] → Rozhranie → Príkazy editora**.
2. V časti **Príkazy** potiahnutím zmeňte poradie príkazov alebo odstráňte tie, ktoré nepoužívate.
3. Na pridanie príkazu úprav ho vyberte v časti **Ďalšie príkazy**. Na pridanie akéhokoľvek iného príkazu vyberte **Pridať príkaz...**.

## Prepínanie klávesníc

Klávesnica na formátovanie a Markdown Gamepad nahrádzajú systémovú klávesnicu. Počas úpravy poznámky použite tlačidlá na paneli nástrojov editora:

- Vyberte ![[obsidian-icon-upper-lowercase.svg#icon]] na otvorenie klávesnice na formátovanie.
- Vyberte ![[lucide-list-plus.svg#icon]] na otvorenie Markdown Gamepadu. V nastaveniach sa toto tlačidlo nazýva **Klávesnica na prácu s blokmi**.
- Potiahnutím doľava alebo doprava na klávesách prepínate medzi nimi. Na Gamepade začnite potiahnutie mimo plôch.
- Opätovným výberom rovnakého tlačidla sa vrátite na systémovú klávesnicu.

Ak tieto tlačidlá nevidíte, [[#Prispôsobenie panela nástrojov editora|pridajte ich späť na panel nástrojov]].

## Klávesnica na formátovanie

Vyberte text a potom vyberte kláves na jeho formátovanie. Ak nie je nič vybrané, formát sa aplikuje na slovo pri kurzore alebo na nasledujúci text, ktorý napíšete.

![[ios-formatting-keyboard.png|400]]

- **Nadpisy** — Zmení riadok na nadpis alebo späť na bežný text.
- **Text** — Tučné, kurzíva, prečiarknutie, kód a zvýraznenie. Farbu zvýraznenia vyberte klávesom vedľa.
- **Zoznamy** — Zoznam odrážok, číslovaný zoznam a zoznam úloh. Odsadenie alebo zrušenie odsadenia položky.
- **Odkazy** — Pridá [[Interné odkazy|interný odkaz]] alebo externý odkaz. Systémová klávesnica sa vráti, aby ste mohli písať.
- **Matematika a poznámky pod čiarou** — Pridá inline matematiku alebo [[Základná syntax formátovania#Poznámky pod čiarou|poznámku pod čiarou]].

Opätovným výberom zvýrazneného klávesu odstránite daný formát.

## Markdown Gamepad

Markdown Gamepad je rozložený ako herný ovládač s plôškou na každej strane a klávesmi medzi nimi.

![[ios-markdown-gamepad.png|400]]

- **Pravá plôška** — Presunie kurzor nahor, nadol, doľava alebo doprava. Podržte smer pre nepretržitý pohyb.
- **Ľavá plôška** — Presunie riadok nahor alebo nadol a odsadí alebo zruší odsadenie.
- **Stredné klávesy** — Zmení riadok na zoznam alebo citáciu, alebo vloží [[Popisy|upozornenie]], blok kódu, blok matematiky, vloženie alebo tabuľku. Typ upozornenia alebo jazyk kódu vyberte klávesom vedľa.
- **Kôš** — Odstráni odsek.
- **Vybrať** — Zapne alebo vypne výber. Tento kláves je vedľa **Kôš**.

### Výber textu

Keď je výber zapnutý, plôšky a klávesy sa zmenia:

![[ios-markdown-gamepad-select.png|400]]

- Ľavá plôška presúva začiatok výberu a pravá plôška presúva koniec.
- Stredné klávesy vystrihnú, kopírujú a prilepia.
- **Vybrať blok** vyberie blok pri kurzore. Kláves sa potom zmení na **Vybrať všetko** pre celú poznámku a potom na **Zrušiť výber všetkého**. V bunke tabuľky namiesto toho vyberie text bunky.
- **Kôš** odstráni vybraný text.

Výber sa tiež vypne, keď zatvoríte klávesnicu.

### Úprava tabuliek

Keď sa váš kurzor nachádza v [[Rozšírená syntax formátovania#Tabuľky|tabuľke]], klávesy sa zmenia na ovládacie prvky tabuľky:

![[ios-markdown-gamepad-table.png|400]]

- **Ľavá plôška** — Presunie riadok nahor alebo nadol, alebo stĺpec doľava alebo doprava.
- **Stredné klávesy** — Pridá, duplikuje alebo odstráni riadok alebo stĺpec a zarovná stĺpec doľava, na stred alebo doprava. Opätovným výberom aktívneho zarovnania ho resetujete.
- **Kôš** — Odstráni tabuľku.

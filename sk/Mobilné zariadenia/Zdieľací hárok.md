---
permalink: share-sheet
description: Zachytávajte obsah z webových stránok a iných aplikácií do svojho trezoru Obsidian pomocou zdieľacieho panela.
---
Zdieľací hárok Obsidian umožňuje zachytávať obsah z webových stránok. Funguje aj s aplikáciami ako YouTube a ďalšími sociálnymi sieťami.

## iOS

> [!note]
> - Natívny zdieľací hárok je dostupný na iOS a iPadOS 18 a vyšších.
> - Funkcie zdieľacieho hárku popísané v tejto časti vyžadujú Obsidian 1.13.0 alebo novší.

Použite zdieľací hárok na rýchle odoslanie obsahu z inej aplikácie do Obsidian:

1. V inej aplikácii klepnite na tlačidlo **Zdieľať**.
2. Vyberte **Obsidian**.
3. Vyberte Umiestnenie.
4. Skontrolujte alebo upravte zachytený obsah.
5. Klepnite na **Uložiť**.

![[ios-share-sheet-extension.png#phone|300]]

### Umiestnenia

Umiestnenia vám umožňujú rozhodnúť, kam by mal zdieľaný obsah smerovať pred uložením.

Umiestnenia môžu zachytávať do:

- **Nová poznámka** — Vytvorí novú poznámku v trezore alebo priečinku.
- **Denná poznámka** — Pripojí alebo vloží obsah na začiatok dnešnej dennej poznámky.
- **Poznámka v záložkách** — Pripojí alebo vloží obsah na začiatok poznámky uloženej v záložkách.
- **Poznámka** — Vyberie existujúcu poznámku vo vašom trezore.
- **Nová záložka** — Uloží zdieľanú URL do záložiek Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Prispôsobenie umiestnení

Môžete vytvoriť Umiestnenia pre bežné pracovné postupy, ako napríklad ukladanie článkov do priečinka doručených, pripájanie citátov k dennej poznámke alebo pridávanie odkazov do záložiek.

Prispôsobenie Umiestnení:

1. Otvorte Obsidian zo zdieľacieho hárku iOS.
2. Klepnite na aktuálne Umiestnenie v paneli nástrojov.
3. Klepnite na tlačidlo **+** pre vytvorenie nového Umiestnenia, alebo vyberte existujúce Umiestnenie na úpravu.
4. Vyberte trezor, správanie a voliteľné nastavenia.

V závislosti od typu `Správanie` môžete konfigurovať možnosti ako:

- Priečinok
- Šablóna
- Skupina záložiek
- Pozícia pripojenia na koniec alebo na začiatok
- Či zdieľané odkazy zachytia **Celý text** alebo iba **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Použitie šablóny pri zdieľaní

Pri zdieľaní obsahu zo zdieľacieho hárku môžete použiť šablónu. Šablóny vám umožňujú formátovať zachytený webový obsah s detailmi ako nadpis stránky, autor, zdrojová webová stránka a dátum publikácie.

Nastavenie Umiestnenia so šablónou:

1. Otvorte Obsidian zo zdieľacieho hárku iOS.
2. Klepnite na aktuálne Umiestnenie v paneli nástrojov.
3. Klepnite na tlačidlo **+** pre vytvorenie nového Umiestnenia.
4. Zadajte názov Umiestnenia.
5. Vyberte trezor.
6. Nastavte **Správanie** na **Nová poznámka**.
7. V časti **Voliteľné** klepnite na **Šablóna**.
8. Vyberte poznámku z vášho trezoru, ktorá sa použije ako šablóna.
9. Klepnite na **Uložiť** pre uloženie Umiestnenia.

![[ios-share-sheet-set-template.png#phone|300]]

Keď zdieľate odkaz pomocou tohto Umiestnenia, Obsidian najprv aplikuje šablónu a potom pridá zdieľaný obsah.

Podporované zástupné znaky šablóny:

| Zástupný znak | Popis |
| --- | --- |
| `{{author}}` | Autor článku |
| `{{description}}` | Popis alebo súhrn článku |
| `{{domain}}` | Názov domény webovej stránky |
| `{{favicon}}` | URL faviconu webovej stránky |
| `{{image}}` | URL hlavného obrázku článku |
| `{{published}}` | Dátum publikácie článku v predvolenom formáte dátumu |
| `{{published: YYYY-MM-DD}}` | Dátum publikácie vo vlastnom formáte dátumu |
| `{{site}}` | Názov webovej stránky |
| `{{title}}` | Nadpis článku |
| `{{url}}` | URL článku |
| `{{wordCount}}` | Celkový počet slov v extrahovanom obsahu |

Môžete tiež použiť štandardné zástupné znaky šablóny pre dátum a čas:

| Zástupný znak | Popis |
| --- | --- |
| `{{date}}` | Aktuálny dátum |
| `{{date: YYYY-MM-DD}}` | Aktuálny dátum vo vlastnom formáte |
| `{{time}}` | Aktuálny čas |
| `{{time: HH:mm}}` | Aktuálny čas vo vlastnom formáte |

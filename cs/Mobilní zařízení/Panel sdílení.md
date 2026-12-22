---
permalink: share-sheet
description: Zachycujte obsah z webových stránek a dalších aplikací do svého trezoru Obsidian pomocí sdílecího panelu.
---
[[Panel sdílení]] v Obsidian umožňuje zachytit obsah z webových stránek. Funguje také s aplikacemi jako YouTube a dalšími sociálními sítěmi.

## iOS

> [!note]
> - Nativní Panel sdílení je dostupný na iOS a iPadOS 18 a vyšších.
> - Funkce Panelu sdílení popsané v této části vyžadují Obsidian 1.13.0 nebo novější.

Pomocí Panelu sdílení můžete rychle odeslat obsah z jiné aplikace do Obsidian:

1. V jiné aplikaci klepněte na tlačítko **Sdílet**.
2. Vyberte **Obsidian**.
3. Vyberte Umístění.
4. Zkontrolujte nebo upravte zachycený obsah.
5. Klepněte na **Uložit**.

![[ios-share-sheet-extension.png#phone|300]]

### Umístění

Umístění vám umožňují rozhodnout, kam se sdílený obsah uloží, ještě před uložením.

Umístění mohou zachytit do:

- **Nová poznámka** — Vytvoří novou poznámku v trezoru nebo složce.
- **Denní poznámka** — Připojí nebo vloží obsah na začátek dnešní denní poznámky.
- **Poznámka v záložkách** — Připojí nebo vloží obsah na začátek poznámky uložené v záložkách.
- **Poznámka** — Vyberte existující poznámku ve vašem trezoru.
- **Nová záložka** — Uloží sdílenou URL do záložek Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Přizpůsobení umístění

Můžete vytvářet Umístění pro běžné pracovní postupy, jako je ukládání článků do doručené pošty, připojování citátů k denní poznámce nebo přidávání odkazů do záložek.

Pro přizpůsobení Umístění:

1. Otevřete Obsidian z iOS Panelu sdílení.
2. Klepněte na aktuální Umístění v panelu nástrojů.
3. Klepněte na tlačítko **+** pro vytvoření nového Umístění, nebo vyberte existující Umístění k úpravě.
4. Vyberte trezor, chování a volitelná nastavení.

V závislosti na typu `Chování` můžete nastavit možnosti jako:

- Složka
- Šablona
- Skupina záložek
- Pozice připojení na konec nebo na začátek
- Zda sdílené odkazy zachytí **Celý text** nebo pouze **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Použití šablony při sdílení

Při sdílení obsahu z Panelu sdílení můžete použít šablonu. Šablony vám umožňují formátovat zachycený webový obsah s údaji, jako je název stránky, autor, zdrojový web a datum publikace.

Pro nastavení Umístění se šablonou:

1. Otevřete Obsidian z iOS Panelu sdílení.
2. Klepněte na aktuální Umístění v panelu nástrojů.
3. Klepněte na tlačítko **+** pro vytvoření nového Umístění.
4. Zadejte název Umístění.
5. Vyberte trezor.
6. Nastavte **Chování** na **Nová poznámka**.
7. V sekci **Volitelné** klepněte na **Šablona**.
8. Vyberte poznámku z vašeho trezoru, kterou chcete použít jako šablonu.
9. Klepněte na **Uložit** pro uložení Umístění.

![[ios-share-sheet-set-template.png#phone|300]]

Když sdílíte odkaz pomocí tohoto Umístění, Obsidian nejprve aplikuje šablonu a poté přidá sdílený obsah.

Podporované zástupné symboly šablony:

| Zástupný symbol | Popis |
| --- | --- |
| `{{author}}` | Autor článku |
| `{{description}}` | Popis nebo shrnutí článku |
| `{{domain}}` | Doménové jméno webu |
| `{{favicon}}` | URL faviconu webu |
| `{{image}}` | URL hlavního obrázku článku |
| `{{published}}` | Datum publikace článku ve výchozím formátu data |
| `{{published: YYYY-MM-DD}}` | Datum publikace ve vlastním formátu data |
| `{{site}}` | Název webu |
| `{{title}}` | Název článku |
| `{{url}}` | URL článku |
| `{{wordCount}}` | Celkový počet slov v extrahovaném obsahu |

Můžete také použít standardní zástupné symboly šablony pro datum a čas:

| Zástupný symbol | Popis |
| --- | --- |
| `{{date}}` | Aktuální datum |
| `{{date: YYYY-MM-DD}}` | Aktuální datum ve vlastním formátu |
| `{{time}}` | Aktuální čas |
| `{{time: HH:mm}}` | Aktuální čas ve vlastním formátu |

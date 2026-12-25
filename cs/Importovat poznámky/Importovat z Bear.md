---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje snadno migrovat vaše poznámky z Bear pomocí [[Importér|pluginu Importér]]. Tím se vaše data z Bear převedou do trvanlivých Markdown souborů, které můžete používat s Obsidian a mnoha dalšími aplikacemi.

## Export dat z Bear

Obsidian může využít zálohovací formáty Bear `.bear2bk` nebo `ApplicationData.zip`.

### iOS

1. Otevřete Bear.
2. Přejděte na **Nastavení** → **Rozšířené** → **Sdílet data aplikace**.
3. Vyberte umístění pro váš záložní soubor.
4. Nyní byste měli mít jeden soubor `ApplicationData.zip`, který obsahuje všechny vaše poznámky.

### macOS

1. Otevřete Bear.
2. Přejděte na **Soubor** → **Zálohovat poznámky**.
3. Vyberte umístění pro váš záložní soubor.
4. Klikněte na **Exportovat poznámky**.
5. Nyní byste měli mít jeden soubor `.bear2bk`, který obsahuje všechny vaše poznámky.

## Import dat z Bear do Obsidian

Budete potřebovat oficiální plugin Obsidian [[Importér]], který si můžete [nainstalovat zde](obsidian://show-plugin?id=obsidian-importer).

1. Otevřete **[[Nastavení]]**.
2. Přejděte na **Komunitní pluginy** a [nainstalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapněte plugin Importér.
4. Otevřete Importér v nastavení nebo pomocí [[Paleta příkazů|palety příkazů]].
5. V sekci **Formát souboru** zvolte **Bear (.bear2bk, .zip)**.
6. Vyberte umístění vašeho záložního souboru Bear.
7. Vyberte **Importovat**, abyste si mohli prohlédnout vygenerovanou šablonu a náhledy ukázek z vašich poznámek.
8. Znovu vyberte **Importovat** a počkejte, až se import dokončí.

## Šablony

Pomocí [[Šablony importéru|šablon importéru]] můžete plně nastavit, jak se vaše data z Bear importují.

![[Šablony importéru#Proměnné]]

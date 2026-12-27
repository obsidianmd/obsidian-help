---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje snadno migrovat vaše poznámky z Apple Notes pomocí [[Importér|pluginu Importér]]. Ten převede vaše data z Apple Notes na trvanlivé Markdown soubory, které můžete používat s Obsidian a mnoha dalšími aplikacemi.

V současné době Importér podporuje migraci z Apple Notes pouze na macOS. Na iOS zatím není k dispozici.

## Importování dat z Apple Notes do Obsidian

Budete potřebovat oficiální plugin Obsidian [[Importér]], který můžete [nainstalovat zde](obsidian://show-plugin?id=obsidian-importer).

1. Otevřete **[[Nastavení]]**.
2. Přejděte na **Komunitní pluginy** a [nainstalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapněte plugin Importér.
4. Otevřete Importér v Nastavení nebo pomocí [[Paleta příkazů|palety příkazů]].
5. V části **Formát souboru** vyberte **Apple Notes**.
6. Vyberte **Importovat**.
7. Vyberte **Otevřít** ve vyskakovacím okně s názvem `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Zkontrolujte vygenerovanou šablonu a prohlédněte si ukázky z vašich poznámek.
9. Vyberte **Importovat** a počkejte, dokud nebude import dokončen.

## Přizpůsobení importovaných poznámek

Před zahájením importu zobrazí Importér náhled vygenerovaný z vybraných poznámek z Apple Notes. Můžete upravit vygenerovanou šablonu, vlastnosti a název poznámky nebo vybrat šablonu Markdown ze svého trezoru. Viz [[Šablony importéru]].

## Podporovaný obsah

Plugin Obsidian Importér podporuje prakticky všechny typy obsahu Apple Notes. To zahrnuje tabulky, obrázky, kresby, skeny, PDF a odkazy zavedené v iOS 17.

> [!Warning]
> Poznámky chráněné heslem jsou šifrovány společností Apple, takže je před importem nutné je odemknout. Všechny zamknuté poznámky budou přeskočeny.

### Skeny

Apple ukládá skeny v různých formátech v závislosti na tom, jak byly vytvořeny. Pro zachování původních dat to znamená, že budou exportovány odlišně.

* Skeny vytvořené nebo zobrazené na starších verzích macOS nebo iOS budou exportovány jako série neoříznutých obrázků.
* Skeny vytvořené nebo zobrazené na novějších verzích macOS nebo iOS budou obvykle exportovány jako oříznuté obrázky.
* Skeny, které byly upraveny pomocí funkcí zavedených v iOS 17, budou obvykle exportovány jako PDF.

## Šablony

Pomocí [[Šablony importéru|šablon importéru]] můžete plně nastavit, jak se data z Apple Notes importují.

![[Šablony importéru#Proměnné]]

Apple Notes navíc poskytují následující proměnnou.

| Proměnná       | Popis                              |
| -------------- | ---------------------------------- |
| `{{isPinned}}` | Zda je poznámka připnutá.           |

---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian vám umožňuje jednoducho migrovať vaše poznámky z Apple Notes pomocou [[Importér|pluginu Importér]]. Tento nástroj skonvertuje vaše dáta z Apple Notes do trvanlivých Markdown súborov, ktoré môžete používať s Obsidian a mnohými ďalšími aplikáciami.

V súčasnosti Importér podporuje migráciu z Apple Notes iba na macOS. Na iOS zatiaľ nie je k dispozícii.

## Import dát z Apple Notes do Obsidian

Budete potrebovať oficiálny Obsidian plugin [[Importér]], ktorý môžete [nainštalovať tu](obsidian://show-plugin?id=obsidian-importer).

1. Otvorte **[[Nastavenia]]**.
2. Prejdite na **Komunitné pluginy** a [nainštalujte Importér](obsidian://show-plugin?id=obsidian-importer).
3. Zapnite plugin Importér.
4. Otvorte Importér v nastaveniach alebo pomocou [[Paleta príkazov|palety príkazov]].
5. V časti **Formát súboru** vyberte **Apple Notes**.
6. Vyberte **Importovať**.
7. Vyberte **Otvoriť** vo vyskakovacom okne s názvom `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Skontrolujte vygenerovanú šablónu a prezrite si ukážky zo svojich poznámok.
9. Vyberte **Importovať** a počkajte, kým sa import dokončí.

## Prispôsobenie importovaných poznámok

Pred začatím importu Importér zobrazí náhľad vygenerovaný z poznámok, ktoré ste vybrali v Apple Notes. Môžete upraviť vygenerovanú šablónu, vlastnosti a názov poznámky alebo vybrať šablónu Markdown zo svojho trezoru. Pozrite si [[Šablóny importéra]].

## Podporovaný obsah

Plugin Obsidian Importér podporuje prakticky všetky typy obsahu Apple Notes. To zahŕňa tabuľky, obrázky, kresby, skeny, PDF súbory a odkazy zavedené v iOS 17.

> [!Warning]
> Poznámky chránené heslom sú šifrované spoločnosťou Apple, preto ich pred importom musíte odomknúť. Všetky zamknuté poznámky budú preskočené.

### Skeny

Apple ukladá skeny v rôznych formátoch v závislosti od spôsobu ich vytvorenia. Na zachovanie pôvodných dát to znamená, že budú exportované rôzne.

* Skeny vytvorené alebo zobrazené na starších verziách macOS alebo iOS budú exportované ako séria neorezaných obrázkov.
* Skeny vytvorené alebo zobrazené na novších verziách macOS alebo iOS budú zvyčajne exportované ako orezané obrázky.
* Skeny, ktoré boli upravené pomocou funkcií zavedených v iOS 17, budú zvyčajne exportované ako PDF súbory.

## Šablóny

Pomocou [[Šablóny importéra|šablón importéra]] môžete úplne nakonfigurovať spôsob importu dát z Apple Notes.

![[Šablóny importéra#Premenné]]

Apple Notes navyše poskytuje nasledujúcu premennú.

| Premenná       | Popis                       |
| -------------- | --------------------------- |
| `{{isPinned}}` | Či je poznámka pripnutá.    |

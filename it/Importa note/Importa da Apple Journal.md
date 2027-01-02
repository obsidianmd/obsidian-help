---
permalink: import/apple-journal
aliases:
  - Import from Apple Journal
cssclasses:
  - soft-embed
---
Obsidian ti permette di migrare facilmente le voci del tuo diario da Apple Journal utilizzando il [[Importatore|plugin Importatore]]. Questo converte i tuoi diari in file Markdown durevoli, che puoi utilizzare con Obsidian e molte altre app.

## Esporta i tuoi dati da Apple Journal

### Su iPhone
Segui le istruzioni per [Stampare ed esportare le voci in Diario su iPhone](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. Vai all'app Diario sul tuo iPhone.
2. Scegli un diario o tocca Tutte le voci.
3. Tocca il pulsante Altro in alto sullo schermo.
4. Tocca Esporta, quindi scegli Esporta.
5. Scegli una posizione, quindi tocca il pulsante Selezionato.

### Su Mac (Tahoe)
Segui le istruzioni per [Stampare ed esportare le voci in Diario su Mac](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. Vai all'app Diario sul tuo Mac.
2. Vai su File > Esporta, quindi scegli Esporta.

## Importa i dati di Apple Journal in Obsidian

Avrai bisogno del plugin ufficiale Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri Importatore nelle Impostazioni o utilizzando il [[Riquadro comandi]].
5. In **Formato file**, scegli **Apple Journal (HTML Export)**.
6. In **File da importare**, seleziona la cartella con i dati esportati, solitamente _AppleJournalEntries_, o singoli file da _Entries_.
7. Rivedi e modifica le altre opzioni di importazione.
8. Seleziona **Importa** per esaminare il modello generato e visualizzare in anteprima alcuni esempi tratti dalle tue voci.
9. Seleziona di nuovo **Importa** e attendi il completamento dell'importazione.

## Modelli

Usa i [[Modelli per l'importazione]] per configurare in dettaglio come vengono importati i tuoi dati di Apple Journal.

![[Modelli per l'importazione#Variabili]]

Quando l'opzione **Aggiungi metadati come frontmatter** è abilitata, i metadati di Apple Journal vengono convertiti in [[Proprietà|proprietà]]. A seconda della voce, queste possono includere `state-of-mind`, `contact`, `location`, `motion-activity`, `third-party-media` e `workout-route`.

Usa la variabile `properties` per accedere a questi metadati. Ad esempio, usa `{{properties.location}}` per una posizione o `{{properties["state-of-mind"]}}` per uno stato d'animo.

---
permalink: import/apple-notes
aliases:
  - Import from Apple Notes
cssclasses:
  - soft-embed
---
Obsidian ti permette di migrare facilmente le tue note da Apple Notes utilizzando il [[Importatore|plugin Importatore]]. Questo converte i tuoi dati di Apple Notes in file Markdown durevoli, che puoi usare con Obsidian e molte altre app.

Attualmente, Importatore supporta la migrazione da Apple Notes solo su macOS. Non è ancora disponibile su iOS.

## Importa i dati di Apple Notes in Obsidian

Avrai bisogno del plugin ufficiale di Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri le **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri Importatore nelle Impostazioni o utilizzando il [[Riquadro comandi]].
5. Sotto **Formattazione file** scegli **Apple Notes**.
6. Seleziona **Importa**.
7. Seleziona **Apri** sul popup che appare con il titolo `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Esamina il modello generato e visualizza in anteprima alcuni esempi tratti dalle tue note.
9. Seleziona **Importa** e attendi il completamento dell'importazione.

## Personalizza le note importate

Prima che inizi l'importazione, Importatore mostra un'anteprima generata dalle note che hai selezionato in Apple Notes. Puoi modificare il modello generato, le proprietà e il nome della nota, oppure scegliere un modello Markdown dal tuo vault. Vedi [[Modelli per l'importazione]].

## Contenuti supportati

Il plugin Importatore di Obsidian supporta praticamente tutti i tipi di contenuto di Apple Notes. Questo include tabelle, immagini, disegni, scansioni, PDF e collegamenti introdotti in iOS 17.

> [!Warning]
> Le note protette da password sono crittografate da Apple, quindi devono essere sbloccate prima dell'importazione. Tutte le note bloccate verranno saltate.

### Scansioni

Apple archivia le scansioni in diversi formati a seconda di come sono state create. Per preservare i dati originali, questo significa che verranno esportate in modo diverso.

* Le scansioni create o visualizzate su versioni precedenti di macOS o iOS verranno esportate come una serie di immagini non ritagliate.
* Le scansioni create o visualizzate su versioni più recenti di macOS o iOS verranno solitamente esportate come immagini ritagliate.
* Le scansioni che sono state modificate utilizzando le funzionalità introdotte in iOS 17 verranno solitamente esportate come PDF.

## Modelli

Usa [[Modelli per l'importazione]] per configurare completamente come vengono importati i tuoi dati di Apple Notes.

![[Modelli per l'importazione#Variabili]]

Apple Notes fornisce inoltre la seguente variabile.

| Variabile      | Descrizione                       |
| -------------- | --------------------------------- |
| `{{isPinned}}` | Indica se la nota è fissata.       |

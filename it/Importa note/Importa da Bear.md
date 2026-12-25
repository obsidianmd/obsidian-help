---
permalink: import/bear
aliases:
  - Import from Bear
cssclasses:
  - soft-embed
---
Obsidian ti permette di migrare facilmente le tue note da Bear utilizzando il [[Importatore|plugin Importatore]]. Questo converte i tuoi dati di Bear in file Markdown durevoli, che puoi utilizzare con Obsidian e molte altre app.

## Esporta i tuoi dati da Bear

Obsidian può utilizzare i formati di backup di Bear `.bear2bk` o `ApplicationData.zip`.

### iOS

1. Apri Bear.
2. Vai su **Impostazioni** → **Avanzate** → **Condividi dati dell'applicazione**.
3. Scegli una posizione per il tuo file di backup.
4. Dovresti ora avere un file `ApplicationData.zip` che contiene tutte le tue note.

### macOS

1. Apri Bear.
2. Vai su **File** → **Backup delle note**.
3. Scegli una posizione per il tuo file di backup.
4. Clicca **Esporta note**.
5. Dovresti ora avere un file `.bear2bk` che contiene tutte le tue note.

## Importa i tuoi dati di Bear in Obsidian

Avrai bisogno del plugin ufficiale di Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri Importatore dalle impostazioni o utilizzando il [[Riquadro comandi]].
5. Sotto **Formattazione file** scegli **Bear (.bear2bk, .zip)**.
6. Seleziona la posizione del tuo file di backup di Bear.
7. Seleziona **Importa** per esaminare il modello generato e vedere in anteprima alcuni esempi tratti dalle tue note.
8. Seleziona di nuovo **Importa** e attendi il completamento dell'importazione.

## Modelli

Usa i [[Modelli per l'importazione|modelli per l'importazione]] per configurare completamente il modo in cui vengono importati i tuoi dati di Bear.

![[Modelli per l'importazione#Variabili]]

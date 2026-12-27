---
permalink: import/evernote
aliases:
  - Import from Evernote
cssclasses:
  - soft-embed
---
Obsidian ti permette di migrare facilmente le tue note da Evernote usando il [[Importatore|plugin Importatore]]. Questo converte i tuoi dati di Evernote in file Markdown durevoli, che puoi usare con Obsidian e molte altre app.

## Esporta i tuoi dati da Evernote

Obsidian utilizza il formato di esportazione di Evernote, i file `.enex`.

Puoi trovare le istruzioni di Evernote per esportare i tuoi dati [sul sito web di Evernote](https://help.evernote.com/hc/en-us/articles/209005557-Export-notes-and-notebooks-as-ENEX-or-HTML). Questo metodo ti permette di esportare interi taccuini nel client desktop.

1. Vai alla schermata Taccuini.
2. Fai clic su **Altre azioni** ( `•••` ) e scegli **Esporta taccuino...**
3. Seleziona **ENEX** come formato file.
3. Scegli una posizione per il tuo file `.enex` esportato.

## Importa i tuoi dati Evernote in Obsidian

Avrai bisogno del plugin ufficiale di Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri le **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri Importatore nelle Impostazioni o usando il [[Riquadro comandi]].
5. Sotto **Formattazione file** scegli **Evernote (.enex)**.
6. Seleziona la posizione del tuo file di backup di Evernote.
7. Seleziona **Importa** per esaminare il modello generato e vedere in anteprima alcuni esempi tratti dalle tue note.
8. Seleziona di nuovo **Importa** e attendi il completamento dell'importazione.

## Opzioni di importazione

### Mantenere la gerarchia delle etichette

L'esportazione di Evernote non mantiene la gerarchia delle etichette. Per mantenere la gerarchia delle etichette, puoi "appiattire" le etichette separandole con "/". Ad esempio, supponendo di avere la seguente struttura di etichette:

```
ParentTag
    ChildTag
```

Quello che devi fare per mantenere le etichette correlate in Obsidian è:

1. Fai clic con il tasto destro su ChildTag.
2. Seleziona "Rinomina."
3. Rinominala come `ParentTag/ChildTag`.

### Gestione degli stack di taccuini

Poiché il processo di esportazione è limitato a singoli taccuini, il file di esportazione predefinito non contiene informazioni sugli stack di taccuini. Tuttavia, l'Importatore può riconoscere schemi nel nome del file enex per ricreare gli stack di taccuini come cartelle.

Supponendo di avere un taccuino chiamato ```NotebookA``` in uno stack chiamato ```Stack1```, puoi ricreare uno stack di taccuini rinominando il file enex in ```Stack1@@@NotebookA```.

Questo fa sì che le note convertite vengano generate all'interno della cartella Stack1/NotebookA.

## Modelli

Usa i [[Modelli per l'importazione]] per configurare in ogni dettaglio come vengono importati i tuoi dati di Evernote.

![[Modelli per l'importazione#Variabili]]

---
permalink: import/google-keep
aliases:
  - Import from Google Keep
cssclasses:
  - soft-embed
---
Obsidian ti permette di migrare facilmente le tue note da Google Keep utilizzando il [[Importatore|plugin Importatore]]. Questo convertirà i tuoi dati di Google Keep in file Markdown durevoli, che puoi utilizzare con Obsidian e molte altre app.

## Esporta i tuoi dati da Google Keep

1. Vai su [Google Takeout](https://takeout.google.com/settings/takeout) e accedi al tuo account Google.
2. Fai clic su **Deseleziona tutto** nell'angolo in alto a destra.
3. Scorri verso il basso e seleziona **Keep** dall'elenco.
4. Scorri fino in fondo alla pagina e fai clic su **Passaggio successivo**.
5. Nella schermata successiva, fai clic sul pulsante **Crea esportazione**.
6. Scarica il file `.zip` una volta disponibile.

## Importa i tuoi dati di Google Keep in Obsidian

Avrai bisogno del plugin ufficiale Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri Importatore dalle Impostazioni o usando il [[Riquadro comandi]].
5. In **Formattazione file** scegli **Google Keep (.zip).**
6. Seleziona la posizione del tuo file `.zip`.
7. Seleziona **Importa** per esaminare il modello generato e vedere un'anteprima con esempi tratti dalle tue note.
8. Seleziona di nuovo **Importa** e attendi il completamento dell'importazione.

## Limitazioni

- Tutte le liste di controllo verranno importate come elementi di primo livello perché Google Keep non esporta le informazioni di indentazione.
- I promemoria e le assegnazioni utente nelle note non verranno importati perché queste funzionalità non sono supportate da Obsidian.


## Modelli

Usa i [[Modelli per l'importazione]] per configurare completamente il modo in cui vengono importati i tuoi dati di Google Keep.

![[Modelli per l'importazione#Variabili]]

Google Keep fornisce anche variabili per il testo originale, gli elenchi, le etichette, gli allegati, i colori, i dati di condivisione, le attività, le annotazioni e lo stato della nota.

| Variabile         | Descrizione                                      |
| ----------------- | ------------------------------------------------ |
| `{{isArchived}}`  | Indica se la nota è archiviata.                   |
| `{{isPinned}}`    | Indica se la nota è fissata.                      |
| `{{isTrashed}}`   | Indica se la nota è nel cestino.                  |
| `{{color}}`       | Nome del colore in Google Keep.                  |
| `{{labels}}`      | Array di record delle etichette.                 |
| `{{sharees}}`     | Array delle persone con cui è stata condivisa la nota. |
| `{{annotations}}` | Array di record delle annotazioni dei collegamenti. |

Il titolo originale di Google Keep è disponibile come `{{source.title}}`. La variabile condivisa `{{title}}` contiene il titolo della nota importata.

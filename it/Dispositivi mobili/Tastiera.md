---
permalink: keyboard
publish: true
mobile: true
description: 'Usa e personalizza la barra degli strumenti dell''editor, la tastiera di formattazione e il Markdown Gamepad su dispositivi mobili.'
---
Su [[iOS e iPadOS|iOS]] e [[Android]], Obsidian aggiunge una barra degli strumenti sopra la tastiera di sistema e due tastiere per la modifica del Markdown:

- La [[#Barra degli strumenti dell'editor|barra degli strumenti dell'editor]] inserisce collegamenti e allegati ed esegue comandi.
- La [[#Tastiera di formattazione|tastiera di formattazione]] formatta il testo.
- Il [[#Markdown Gamepad]] sposta il cursore, seleziona il testo e modifica blocchi e tabelle.

## Barra degli strumenti dell'editor

La barra degli strumenti dell'editor è la riga di pulsanti sopra la tastiera. Scorri verso sinistra o destra sulla barra degli strumenti per visualizzare altri pulsanti.

![[ios-editor-toolbar.png|386]]

Per impostazione predefinita, contiene questi pulsanti:

- ![[lucide-paperclip.svg#icon]] **Inserisci allegato** aggiunge un file, un disegno, una scansione o una foto. Vedi [[Allegati#Aggiungere un allegato su mobile|Aggiungere un allegato su mobile]].
- ![[lucide-command.svg#icon]] **Comandi** apre un elenco di comandi con funzione di ricerca.
- ![[lucide-link.svg#icon]] **Aggiungi collegamento** aggiunge un [[Collegamenti interni|collegamento interno]]. Tieni premuto per aggiungere un incorporamento o un collegamento esterno.
- ![[lucide-undo-2.svg#icon]] **Annulla** e ![[lucide-redo-2.svg#icon]] **Ripeti** consentono di spostarsi avanti e indietro tra le modifiche.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Tastiera di formattazione** apre la [[#Tastiera di formattazione|tastiera di formattazione]].
- ![[lucide-list-plus.svg#icon]] **Tastiera dei blocchi** apre il [[#Markdown Gamepad]].
- **Opzioni contestuali** dipendono dalla posizione del cursore.

### Opzioni contestuali

La barra degli strumenti aggiunge pulsanti quando il cursore si trova in uno di questi blocchi:

- **Elenco** — Aumenta o riduci il rientro dell'elemento, spostalo su o giù, o cambia il tipo di elenco.
- **Tabella** — Aggiungi o elimina righe e colonne, o sposta una riga su o giù.
- **Blocco di codice** — Scegli il linguaggio.
- **Callout** — Scegli il tipo.

### Personalizzare la barra degli strumenti dell'editor

1. Apri **[[Impostazioni]] → Interfaccia → Barra degli strumenti dell'editor**.
2. Trascina un pulsante per spostarlo, o rimuovi quelli che non usi.
3. Seleziona **Aggiungi un comando...** per aggiungere un pulsante per un comando.

Per ripristinare un pulsante predefinito, selezionalo sotto **Predefiniti**. Per annullare tutte le modifiche, seleziona **Ripristina predefinito**.

### Personalizzare l'elenco dei comandi

Il pulsante **Comandi** elenca prima i comandi scelti, seguiti dagli altri disponibili. Per scegliere quali mostrare per primi:

1. Apri **[[Impostazioni]] → Interfaccia → Comandi dell'editor**.
2. Sotto **Comandi**, trascina i comandi per riordinarli, o rimuovi quelli che non usi.
3. Per aggiungere un comando di modifica, selezionalo sotto **Altri comandi**. Per aggiungere qualsiasi altro comando, seleziona **Aggiungi un comando...**.

## Cambiare tastiera

La tastiera di formattazione e il Markdown Gamepad prendono il posto della tastiera di sistema. Durante la modifica di una nota, usa i pulsanti nella barra degli strumenti dell'editor:

- Seleziona ![[obsidian-icon-upper-lowercase.svg#icon]] per aprire la tastiera di formattazione.
- Seleziona ![[lucide-list-plus.svg#icon]] per aprire il Markdown Gamepad. Nelle impostazioni, questo pulsante è chiamato **Tastiera dei blocchi**.
- Scorri verso sinistra o destra sui tasti per passare da una tastiera all'altra. Sul Gamepad, inizia lo scorrimento fuori dai pad.
- Seleziona lo stesso pulsante di nuovo per tornare alla tastiera di sistema.

Se non vedi questi pulsanti, [[#Personalizzare la barra degli strumenti dell'editor|aggiungili di nuovo alla barra degli strumenti]].

## Tastiera di formattazione

Seleziona il testo, quindi seleziona un tasto per formattarlo. Se non è selezionato nulla, la formattazione si applica alla parola in corrispondenza del cursore o al testo successivo che digiti.

![[ios-formatting-keyboard.png|400]]

- **Intestazioni** — Trasforma la riga in un'intestazione, o riportala a testo del corpo.
- **Testo** — Grassetto, corsivo, barrato, codice ed evidenziazione. Scegli il colore di evidenziazione con il tasto accanto.
- **Elenchi** — Elenchi puntati, numerati e attività. Aumenta o riduci il rientro di un elemento.
- **Collegamenti** — Aggiungi un [[Collegamenti interni|collegamento interno]] o un collegamento esterno. La tastiera di sistema riappare per consentirti di digitare.
- **Matematica e note a piè di pagina** — Aggiungi formule matematiche inline o una [[Sintassi di formattazione di base#Note a piè di pagina|nota a piè di pagina]].

Seleziona di nuovo un tasto evidenziato per rimuovere quella formattazione.

## Markdown Gamepad

Il Markdown Gamepad è disposto come un controller di gioco, con un pad su ogni lato e dei tasti al centro.

![[ios-markdown-gamepad.png|400]]

- **Pad destro** — Sposta il cursore su, giù, a sinistra o a destra. Tieni premuta una direzione per continuare a spostarlo.
- **Pad sinistro** — Sposta la riga su o giù, e aumenta o riduci il rientro.
- **Tasti centrali** — Trasforma la riga in un elenco o una citazione, o inserisci un [[Riquadri|callout]], un blocco di codice, un blocco matematica, un incorporamento o una tabella. Scegli il tipo di callout o il linguaggio del codice con il tasto accanto.
- **Cestino** — Elimina il paragrafo.
- **Seleziona** — Attiva o disattiva la selezione. Questo tasto è accanto a **Cestino**.

### Selezionare il testo

Quando la selezione è attiva, i pad e i tasti cambiano:

![[ios-markdown-gamepad-select.png|400]]

- Il pad sinistro sposta l'inizio della selezione, e il pad destro sposta la fine.
- I tasti centrali consentono di tagliare, copiare e incollare.
- **Seleziona blocco** seleziona il blocco in corrispondenza del cursore. Il tasto diventa poi **Seleziona tutto** per l'intera nota, e quindi **Deseleziona tutto**. In una cella di tabella, seleziona invece il testo della cella.
- **Cestino** elimina il testo selezionato.

La selezione si disattiva anche quando chiudi la tastiera.

### Modificare le tabelle

Quando il cursore si trova in una [[Sintassi di formattazione avanzata#Tabelle|tabella]], i tasti cambiano in controlli per la tabella:

![[ios-markdown-gamepad-table.png|400]]

- **Pad sinistro** — Sposta la riga su o giù, o la colonna a sinistra o a destra.
- **Tasti centrali** — Aggiungi, duplica o elimina una riga o una colonna, e allinea una colonna a sinistra, al centro o a destra. Seleziona di nuovo l'allineamento attivo per ripristinarlo.
- **Cestino** — Elimina la tabella.

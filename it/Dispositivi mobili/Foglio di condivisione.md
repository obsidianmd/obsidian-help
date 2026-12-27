---
permalink: share-sheet
description: Cattura contenuti da pagine web e altre app nel tuo vault di Obsidian utilizzando il foglio di condivisione.
---
Il foglio di condivisione di Obsidian consente di acquisire contenuti dalle pagine web. Funziona anche con app come YouTube e altri social network.

## iOS

> [!note]
> - Il foglio di condivisione nativo è disponibile su iOS e iPadOS 18 e versioni successive.
> - Le funzionalità del foglio di condivisione descritte in questa sezione richiedono Obsidian 1.13.0 o versione successiva.

Utilizza il foglio di condivisione per inviare rapidamente contenuti da un'altra app a Obsidian:

1. In un'altra app, tocca il pulsante **Condividi**.
2. Seleziona **Obsidian**.
3. Scegli una posizione.
4. Rivedi o modifica il contenuto acquisito.
5. Tocca **Salva**.

![[ios-share-sheet-extension.png#phone|300]]

### Posizioni

Le posizioni consentono di decidere dove salvare il contenuto condiviso prima di confermarlo.

Le posizioni possono acquisire verso:

- **Nuova nota** — Crea una nuova nota in un vault o in una cartella.
- **Nota giornaliera** — Aggiungi in coda o in testa il contenuto alla nota giornaliera di oggi.
- **Nota aggiunta come segnalibro** — Aggiungi in coda o in testa il contenuto a una nota aggiunta come segnalibro.
- **Nota** — Scegli una nota esistente nel vault.
- **Nuovo segnalibro** — Salva un URL condiviso nei segnalibri di Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personalizzare le posizioni

È possibile creare posizioni per flussi di lavoro comuni, come salvare articoli in una casella di posta, aggiungere citazioni alla nota giornaliera o aggiungere collegamenti ai segnalibri.

Per personalizzare le posizioni:

1. Apri Obsidian dal foglio di condivisione di iOS.
2. Tocca la posizione corrente nella barra degli strumenti.
3. Tocca il pulsante **+** per creare una nuova posizione, oppure seleziona una posizione esistente da modificare.
4. Scegli il vault, il comportamento e le impostazioni opzionali.

A seconda del tipo di `Comportamento`, è possibile configurare opzioni come:

- Cartella
- Modello
- Gruppo segnalibri
- Posizione di aggiunta in coda o in testa
- Se i collegamenti condivisi acquisiscono il **Testo completo** o solo l'**URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Utilizzare un modello durante la condivisione

È possibile utilizzare un modello durante la condivisione di contenuti dal foglio di condivisione. I modelli consentono di formattare il contenuto web acquisito con dettagli come il titolo della pagina, l'autore, il sito web di origine e la data di pubblicazione.

Per configurare una posizione con un modello:

1. Apri Obsidian dal foglio di condivisione di iOS.
2. Tocca la posizione corrente nella barra degli strumenti.
3. Tocca il pulsante **+** per creare una nuova posizione.
4. Inserisci un nome per la posizione.
5. Seleziona un vault.
6. Imposta **Comportamento** su **Nuova nota**.
7. Nella sezione **Opzionale**, tocca **Modello**.
8. Seleziona una nota dal vault da utilizzare come modello.
9. Tocca **Salva** per salvare la posizione.

![[ios-share-sheet-set-template.png#phone|300]]

Quando condividi un collegamento utilizzando questa posizione, Obsidian applica prima il modello, quindi aggiunge il contenuto condiviso.

Segnaposto supportati nel modello:

| Segnaposto | Descrizione |
| --- | --- |
| `{{author}}` | Autore dell'articolo |
| `{{description}}` | Descrizione o riepilogo dell'articolo |
| `{{domain}}` | Nome di dominio del sito web |
| `{{favicon}}` | URL della favicon del sito web |
| `{{image}}` | URL dell'immagine principale dell'articolo |
| `{{published}}` | Data di pubblicazione dell'articolo, nel formato data predefinito |
| `{{published: YYYY-MM-DD}}` | Data di pubblicazione in un formato data personalizzato |
| `{{site}}` | Nome del sito web |
| `{{title}}` | Titolo dell'articolo |
| `{{url}}` | URL dell'articolo |
| `{{wordCount}}` | Numero totale di parole nel contenuto estratto |

È possibile utilizzare anche i segnaposto standard di data e ora del modello:

| Segnaposto | Descrizione |
| --- | --- |
| `{{date}}` | Data corrente |
| `{{date: YYYY-MM-DD}}` | Data corrente in un formato personalizzato |
| `{{time}}` | Ora corrente |
| `{{time: HH:mm}}` | Ora corrente in un formato personalizzato |

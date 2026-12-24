---
permalink: ribbon
publish: true
mobile: true
description: 'Scopri come usare la barra degli strumenti, uno spazio per i comandi comuni in Obsidian, e come personalizzarla su desktop e mobile.'
aliases:
  - Ribbon
---
La barra multifunzione funziona come spazio per i comandi comuni all'interno di Obsidian.

Su desktop, si trova nella [[Barra laterale#Aprire le barre laterali nascoste|barra laterale sinistra]] e rimane visibile anche quando la barra laterale sinistra è chiusa. I nuovi vault nascondono la barra multifunzione su desktop. Per attivarla, consulta [[#Mostrare la barra multifunzione]].

Sui tablet, si trova a sinistra, come su desktop, quando **Mostra barra multifunzione** è attivo. I telefoni non hanno una barra multifunzione per impostazione predefinita. Esegui le sue azioni dal [[Riquadro comandi]], oppure aggiungile alla [[Navigazione#Barra di navigazione|barra di navigazione]].

## Azioni

Ogni azione è rappresentata da un'icona nella barra multifunzione. Passando il mouse su queste icone verrà visualizzato un suggerimento, mentre selezionandole si attiverà l'azione associata. Su mobile, è possibile toccare queste icone per attivarle.

Quando la barra multifunzione è nascosta, è possibile eseguire la maggior parte delle sue azioni dal [[Riquadro comandi]]. Il selettore vault, l'aiuto e le [[Impostazioni]] si trovano nel [[Gestisci vault|Profilo vault]] nella parte inferiore della barra laterale sinistra.

## Personalizzare la barra multifunzione

La disposizione personalizzata della barra multifunzione viene memorizzata tra le sessioni. Si sincronizza con altri dispositivi e l'app mobile quando le impostazioni dell'app (nei file `workspace.json` e `workspace-mobile.json`) vengono sincronizzate.

### Desktop

Nella versione desktop, è possibile personalizzare la barra multifunzione come segue:

- Riordinare le azioni della barra multifunzione trascinando e rilasciando le icone.
- Per nascondere azioni specifiche, fare clic con il tasto destro su uno spazio vuoto all'interno della barra multifunzione e deselezionare le azioni che si desidera nascondere.

#### Nascondere la barra multifunzione

È possibile nascondere la barra multifunzione in uno dei seguenti modi:

- Fare clic con il tasto destro sulla barra multifunzione e selezionare **Nascondi barra multifunzione**.
- Nel menu dell'app, selezionare **Visualizza** → **Barra multifunzione**.
- Aprire **[[Impostazioni]]** → **Interfaccia** e disattivare **Mostra barra multifunzione**.

#### Mostrare la barra multifunzione

Per mostrare la barra multifunzione sul lato sinistro della finestra, utilizzare uno dei seguenti metodi:

- Nel menu dell'app, selezionare **Visualizza** → **Barra multifunzione**.
- Fare clic con il tasto destro sull'interruttore della barra laterale sinistra ![[obsidian-icon-side-bar-left.svg#icon]] e selezionare **Barra multifunzione**.
- Aprire **[[Impostazioni]]** → **Interfaccia** e attivare **Mostra barra multifunzione**.

> [!tip] CSS personalizzato
> Se si utilizza un tema della comunità o CSS personalizzato, assicurarsi che non nasconda la barra multifunzione tramite regole di stile personalizzate.

### Mobile

> [!note] Interfaccia nativa
> Sui telefoni, queste impostazioni appaiono solo quando l'[[App mobile#Interfaccia nativa|interfaccia nativa]] è disattivata. Per aprire il menu della barra multifunzione, selezionare **Apri menu** ![[lucide-menu.svg#icon]] alla fine della barra di navigazione.

Nella versione mobile di Obsidian, è possibile eseguire azioni di accesso rapido, riordinare gli elementi e personalizzare il menu della barra multifunzione. Per accedere a queste personalizzazioni, seguire questi passaggi:

1. Aprire le **[[Impostazioni]]** di Obsidian ![[lucide-cog.svg#icon]].
2. Selezionare **Interfaccia**.
3. Selezionare **Configurazione menu della barra multifunzione**.

#### Accesso rapido

Per impostazione predefinita, l'opzione di accesso rapido è impostata su "Apri barra multifunzione" con una *pressione breve*. Se si sceglie un'altra opzione come accesso rapido:

- L'opzione selezionata verrà attivata con una *pressione breve*.
- L'accesso al menu della barra multifunzione cambierà in una *pressione prolungata*.

> [!info] Le opzioni di accesso rapido dipendono dalle impostazioni di Obsidian e dai plugin principali abilitati.

#### Riordinamento e visibilità

Per cambiare l'ordine degli elementi nel menu della barra multifunzione, tenere premuto il pulsante **trascina e rilascia** ![[lucide-menu.svg#icon]] e spostare l'elemento selezionato verso l'alto o verso il basso.

È possibile mostrare o nascondere gli elementi nel menu della barra multifunzione utilizzando i pulsanti rosso **rimuovi** ![[lucide-minus-circle.svg#icon]] o verde **aggiungi** ![[lucide-plus-circle.svg#icon]] per alternarne la visibilità.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]

---
permalink: settings
publish: true
mobile: true
description: Scopri come personalizzare Obsidian attraverso l'interfaccia delle Impostazioni.
aliases:
  - Settings
---
Le impostazioni permettono di personalizzare l'esperienza con Obsidian. Configura le opzioni generali, le preferenze dell'editor, l'aspetto, le scorciatoie da tastiera e gestisci sia i plugin principali che quelli della community.

## Aprire le Impostazioni

### Desktop

Nella [[Barra laterale#Aprire le barre laterali nascoste|barra laterale]], seleziona **[[Impostazioni|Impostazioni]]** ![[lucide-cog.svg#icon]]. È possibile aprire le Impostazioni anche con il [[Riquadro comandi|riquadro comandi]].

### Mobile

Nella barra laterale, seleziona **[[Impostazioni|Impostazioni]]** ![[lucide-cog.svg#icon]]. Le impostazioni si aprono in un pannello sovrapposto all'app.

## Organizzazione delle impostazioni

Le impostazioni sono organizzate nelle seguenti categorie:

- **Opzioni** — Impostazioni principali dell'applicazione tra cui [[#Generale]], [[#Editor]], [[#File e collegamenti]], [[#Aspetto]], [[#Interfaccia]] e [[#Scorciatoie da tastiera]].
- **[[Plugin principali|Plugin principali]]** — Plugin integrati forniti con Obsidian.
- **[[Plugin della comunità|Plugin della comunità]]** — Plugin di terze parti installati dalla community.

## Generale

La pagina Generale contiene informazioni sulla versione, impostazioni di aggiornamento, preferenze di lingua e gestione dell'account.

### Versione e aggiornamenti

Visualizza la versione corrente di Obsidian e la versione del programma di installazione nella parte superiore della pagina. Seleziona **Controlla aggiornamenti** per verificare manualmente la disponibilità di nuove versioni, oppure seleziona **[Leggi il registro delle modifiche](<https://obsidian.md/changelog/>)** per visualizzare le note di rilascio.

**Aggiornamenti automatici**

Quando abilitato, Obsidian verifica automaticamente la disponibilità di nuove versioni e notifica quando sono disponibili aggiornamenti.

**Ricevi versioni ad accesso anticipato**

Aggiornamento automatico alle ultime [[Versioni ad accesso anticipato|versioni ad accesso anticipato]]. Queste versioni includono nuove funzionalità ma potrebbero essere meno stabili.

> [!info]+ Licenza Catalyst richiesta
> Questa opzione è disponibile solo per gli utenti con una [[Licenza Catalyst|licenza Catalyst]].

### Lingua

Seleziona la lingua preferita per l'interfaccia di Obsidian. Seleziona **[[Traduzioni|Scopri come aggiungere una nuova lingua a Obsidian]]** per contribuire a una traduzione.

### Aiuto

Seleziona **[[Home|Apri]]** per accedere alle risorse di aiuto, inclusi documentazione, forum della community e guide alla risoluzione dei problemi.

### Account

Gestisci il tuo account Obsidian e le licenze.

**Il tuo account**

Visualizza le informazioni del tuo account, inclusi nome utente ed email. Seleziona **[Gestisci](https://obsidian.md/account)** per accedere alle impostazioni dell'account, oppure seleziona **Esci** per disconnetterti dall'app.

**Licenza Catalyst**

Visualizza lo stato della tua licenza Catalyst. Se possiedi una [[Licenza Catalyst|licenza Catalyst]] attiva, il livello della licenza viene mostrato qui.

**Licenza commerciale**

Se supporti [Obsidian per il lavoro](<https://obsidian.md/blog/free-for-work/>), seleziona **Attiva** per inserire una chiave di licenza commerciale, oppure seleziona **[Acquista](https://obsidian.md/account/commercial)** per comprare una licenza. Seleziona **[[Licenza commerciale|Scopri di più]]** per informazioni sulle licenze commerciali.

### Formati

Scegli come vengono visualizzate le date e gli orari nell'app, ad esempio nelle [[Proprietà|proprietà]] di tipo Data.

- **Formato data** — Determina come vengono visualizzate le date. Per impostazione predefinita, le date seguono le impostazioni regionali del sistema.
- **Primo giorno della settimana** — Imposta il giorno in cui inizia la settimana nei calendari. Disponibile solo su desktop, perché su mobile si usa il selettore di date del sistema.
- **Formato a 24 ore** — Mostra gli orari come `14:00` invece di `2:00 PM`.
- **Cifre** — Imposta le cifre usate nei nomi delle note giornaliere, nei modelli e nelle altre date formattate. Questa impostazione compare quando la lingua usa cifre proprie, come l'arabo o il bengalese.

### Avanzate

#### Notifica se l'avvio richiede più tempo del previsto

Quando abilitato, Obsidian visualizza una notifica se l'avvio è insolitamente lento. La notifica include informazioni diagnostiche sulla causa del ritardo. Seleziona l'icona del timer ![[lucide-timer.svg#icon]] accanto a questa impostazione per [[Aiuto e supporto#Controllare il tempo di avvio|controllare il tempo di avvio]].

#### Accelerazione hardware

Attiva l'accelerazione hardware. Utilizza la tua GPU per rendere Obsidian più fluido. Se la disattivi, le prestazioni dell'app possono essere notevolmente ridotte, ma la disattivazione potrebbe risolvere alcuni problemi rari.

## Editor

La pagina Editor contiene le impostazioni per la visualizzazione e la modifica delle note.

### Passa sempre alle nuove schede

Quando apri un collegamento in una nuova scheda, passa subito alla nuova scheda.

### Vista predefinita per le nuove schede

La vista predefinita con cui viene aperta una nuova scheda di un file Markdown. Le opzioni includono:

- **Lettura** — Mostra la nota senza la sintassi Markdown. Consulta [[Viste e modalità di modifica#Vista lettura|Vista lettura]].
- **Modifica** — Formatta il testo Markdown mentre scrivi. Consulta [[Viste e modalità di modifica#Anteprima dal vivo|Anteprima dinamica]].
- **Codice sorgente** — Mostra tutta la sintassi Markdown. Consulta [[Viste e modalità di modifica#Modalità sorgente|Modalità sorgente]].

### Mostra modalità di modifica nella barra di stato

Mostra il selettore della modalità di modifica nella [[Barra di stato|barra di stato]].

### Visualizzazione

#### Titolo in linea

Mostra il nome del file come titolo modificabile in linea con il contenuto del file. Il titolo in linea funziona come un'intestazione all'interno di Obsidian ma non aggiunge un'intestazione alla nota.

#### Migliora leggibilità delle righe

Limita la lunghezza massima delle righe. Mostra meno contenuti sullo schermo ma rende i blocchi di testo lunghi più leggibili.

#### Non mostrare interruzioni di riga singole

Le specifiche Markdown ignorano le [[Sintassi di formattazione di base#Interruzioni di riga|interruzioni di riga]] singole nella vista lettura. Disattiva questa opzione per rendere visibili le interruzioni di riga singole.

#### Proprietà nel documento

Scegli come vengono visualizzate le [[Proprietà|proprietà]] nella parte superiore delle note. Seleziona **Codice sorgente** per mostrare le proprietà come YAML grezzo.

#### Comprimi intestazioni

[[Comprimi e espandi|Comprimi]] tutto il contenuto sotto un'intestazione selezionando l'icona di compressione accanto ad essa.

### Comprimi indentazioni

[[Comprimi e espandi|Comprimi]] parte di un'indentazione, come gli elenchi, selezionando l'icona di compressione.

#### Numeri di riga

Mostra il numero delle righe sul margine dell'editor.

#### Guide di indentazione

Mostra linee verticali di collegamento tra le voci degli elenchi.

#### Da destra a sinistra (RTL)

Imposta la direzione predefinita del testo delle note da destra a sinistra.

#### Chiusura automatica delle parentesi

Chiude le parentesi e le virgolette automaticamente.

#### Completamento automatico della sintassi Markdown

Accoppia automaticamente i simboli per grassetto, corsivo, codice e altro.

#### Elenchi intelligenti

Imposta automaticamente l'indentazione e posiziona correttamente le voci degli elenchi.

#### Indenta usando le tabulazioni

Usa le tabulazioni per indentare premendo il tasto Tab. Disattiva questa opzione per indentare usando 4 spazi.

#### Converti in Markdown l'HTML incollato

Converte automaticamente l'HTML in Markdown quando incolli o trascini e rilasci contenuti da pagine web.

Usa `Ctrl/Cmd+Shift+V` per incollare HTML senza convertirlo.

### Comportamento

#### Controllo ortografico

Attiva il controllo ortografico. Seleziona l'icona dell'ingranaggio per rimuovere le voci salvate dal dizionario personalizzato.

#### Lingue del controllo ortografico

**Windows e Linux:**

Scegli le lingue del controllo ortografico da usare. Seleziona l'icona più (+) per aggiungere lingue. Per rimuovere una lingua, seleziona la X accanto ad essa.

**macOS:**

Il controllo ortografico nativo rileva automaticamente la lingua utilizzata dal sistema operativo.

#### Larghezza visiva dell'indentazione

Numero di spazi con cui viene visualizzato un carattere di tabulazione.

### Avanzate

#### Tasti di scelta rapida Vim

Permette di utilizzare la mappatura dei tasti di Vim nell'editor.

## File e collegamenti

La pagina File e collegamenti contiene le impostazioni per la gestione dei file, i collegamenti e il comportamento del vault.

### Posizione predefinita delle nuove note

Indica dove inserire le note appena create. Le opzioni includono:

- **Cartella principale del vault** — Le note vengono create nella radice del vault.
- **Stessa cartella del file attuale** — Le note vengono create nella stessa cartella della nota attualmente attiva.
- **Cartella personalizzata** — Le note vengono create in una cartella specifica a tua scelta.

Questa impostazione non si applica quando un [[Collegamenti interni|collegamento interno]] include un percorso di cartella. Ad esempio, creando `[[Progetti/Tre leggi del moto]]` la nota viene creata nella cartella `Progetti` relativa alla radice del vault.

### Modello predefinito per le nuove note

Scegli una nota il cui contenuto viene aggiunto a ogni nota vuota che crei, ad esempio tramite **Nuova nota**, da Esplora file, da Canvas o da un collegamento a una nota che non esiste ancora. Le [[Note del giorno|note giornaliere]] e le [[Note univoche|note univoche]] usano i propri modelli.

### Posizione predefinita dei nuovi allegati

Dove vengono inseriti i nuovi [[Allegati|allegati]]. Le opzioni includono:

- **Cartella principale del vault** — Gli allegati vengono inseriti nella radice del vault.
- **Cartella personalizzata** — Gli allegati vengono inseriti in una cartella specifica a tua scelta.
- **Stessa cartella del file attuale** — Gli allegati vengono inseriti nella stessa cartella della nota attualmente attiva.
- **Sottocartella della cartella attuale** — Gli allegati vengono inseriti in una sottocartella all'interno della cartella della nota corrente.

### Collegamenti

#### Formato dei nuovi collegamenti

Quale formato di collegamento inserire durante la generazione automatica dei [[Collegamenti interni|collegamenti interni]]. Le opzioni includono:

- **Percorso più breve quando possibile** — Usa il percorso univoco più breve verso il file collegato.
- **Percorso relativo al file** — Usa un percorso relativo al file corrente.
- **Percorso assoluto nel vault** — Usa il percorso completo dalla radice del vault.

#### Aggiorna automaticamente i collegamenti interni

Quando abilitato, Obsidian aggiorna automaticamente i collegamenti interni quando rinomini un file. Disattiva questa opzione per ricevere una richiesta di aggiornamento dei collegamenti dopo la rinomina.

#### Usa Wikilink

Genera automaticamente Wikilink per `[[collegamenti]]` e `![[immagini]]` invece di collegamenti e immagini Markdown. Disabilita questa opzione per generare collegamenti Markdown.

#### Mostra tutti i tipi di file

Mostra i file con qualsiasi estensione anche se Obsidian non può aprirli nativamente, in modo da poterli collegare e vederli nell'esplora file e nel selettore rapido.

### Cestino

#### Conferma eliminazione file

Chiedi conferma prima di eliminare un file.

#### File eliminati

Indica cosa fare con i file dopo averli eliminati. Le opzioni includono:

- **Sposta nel cestino di sistema** — I file vengono spostati nel cestino del sistema operativo.
- **Sposta nel cestino di Obsidian** — I file vengono spostati nella cartella `.trash` nel vault.
- **Elimina definitivamente** — I file vengono eliminati definitivamente e non possono essere recuperati.

### Avanzate

#### File esclusi

I file esclusi vengono nascosti in [[Cerca|Cerca]], [[Vista grafo|vista grafo]] e Menzioni scollegate ([[Riferimenti|Riferimenti]] e [[Collegamenti in uscita|Collegamenti in uscita]]), e sono meno visibili nel [[Selezione rapida|selettore rapido]] e nei suggerimenti dei collegamenti. Seleziona **Gestisci** per configurare i file esclusi.

#### Cambia cartella di configurazione

Usa una [[Cartella di configurazione|cartella di configurazione]] diversa da quella predefinita. Deve iniziare con un punto.

#### Abilita callback URI

Abilita l'uso di x-callback-url tramite x-success o x-error durante la gestione degli [[Obsidian URI|URI di Obsidian]].

#### Ricostruisci cache del vault

Ricostruisce la [[Come Obsidian archivia i dati#Cache dei metadati|cache dei metadati]] del vault. La ricostruzione della cache potrebbe richiedere da pochi secondi a qualche minuto a seconda della dimensione del vault. Seleziona **Ricostruisci** per avviare il processo.

## Aspetto

La pagina Aspetto contiene le impostazioni per personalizzare l'aspetto di Obsidian.

### Combinazione di colori di base

Combinazione di colori predefinita di Obsidian. Le opzioni includono:

- **Adatta al sistema** — Si adatta alla modalità chiara o scura del sistema operativo.
- **Chiaro** — Usa la modalità chiara.
- **Scuro** — Usa la modalità scura.

### Colore d'accento

Scegli un colore d'accento da utilizzare nell'app. Seleziona il selettore di colore o l'icona di reset per personalizzare.

### Temi

Gestisci i [[Temi|temi]] installati e sfoglia i temi della community. Seleziona **Gestisci** per visualizzare e installare temi. Il menu a tendina mostra il tema attualmente attivo. L'icona della cartella ![[lucide-folder-open.svg#icon]] apre la cartella dei temi nella [[Cartella di configurazione|cartella di configurazione]].

### Temi installati

Mostra il numero di temi della community installati.

### Tipi di carattere

#### Carattere interfaccia

Imposta il carattere di base per Obsidian. Seleziona **Gestisci** per scegliere un carattere personalizzato o inserire il nome di un carattere.

#### Carattere testo

Imposta il carattere per la vista Modifica e la vista Lettura. Seleziona **Gestisci** per scegliere un carattere personalizzato o inserire il nome di un carattere.

#### Carattere monospazio

Imposta il carattere per elementi come i blocchi di codice o il frontmatter. Seleziona **Gestisci** per scegliere un carattere personalizzato o inserire il nome di un carattere.

#### Dimensione carattere

Dimensione del carattere in pixel nelle viste Modifica e Lettura. Seleziona **−** o **+** per modificarla.

La dimensione del carattere viene salvata separatamente su ogni dispositivo e non viene sincronizzata tramite [[Introduzione a Obsidian Sync|Obsidian Sync]]. Su mobile, il testo e gli elementi dell'interfaccia si adattano anche alla dimensione del testo preferita del sistema, incluse le dimensioni di accessibilità.

#### Regolazione rapida carattere

Regola la dimensione del carattere con `Ctrl+Scroll` (Windows/Linux) o `Cmd+Scroll` (macOS), oppure usando il gesto di pinch-zoom sul trackpad. È possibile anche usare **Aumenta la dimensione del carattere** e **Riduci la dimensione del carattere** nel [[Riquadro comandi|riquadro comandi]], oppure assegnare delle [[Tasti di scelta rapida|scorciatoie da tastiera]].

### Avanzate

#### Icona dell'app personalizzata

Imposta icona personalizzata per l'applicazione. Seleziona **Scegli** per selezionare un file icona (`.icns`, `.ico`, `.png` o `.svg`). Scopri di più sulle [[Aspetto#Icona dell'app personalizzata|icone personalizzate dell'app]].

#### Finestra Traslucida

Attiva l'effetto di traslucenza per aumentare il senso di profondità. Rende meglio in modalità scura. Non supportato su Linux.

> [!info]+ Solo macOS
> Questa funzionalità è progettata principalmente per macOS. Scopri di più sulla [[Aspetto#Trasparenza|traslucenza]].

### Snippet CSS

Gestisci e visualizza gli [[Snippet CSS|snippet CSS]] memorizzati nel vault. Gli snippet CSS sono memorizzati in `/vault/.obsidian/snippets/`. Seleziona l'icona di aggiornamento per ricaricare gli snippet, o l'icona della cartella ![[lucide-folder-open.svg#icon]] per aprire la cartella degli snippet.

## Interfaccia

La pagina Interfaccia contiene le impostazioni per le parti dell'app che circondano le note.

### Mostra barra del titolo della scheda

Visualizza intestazione nella parte superiore di ogni scheda.

### Mostra barra multifunzione

Visualizza la barra degli strumenti verticale sul lato della finestra. Nei nuovi vault la barra multifunzione è nascosta. Scopri di più sulla [[Barra multifunzione|barra multifunzione]].

### Configurazione menu della barra multifunzione

Configura i comandi visualizzati nel menu della barra multifunzione. Su desktop, questa impostazione compare quando **Mostra barra multifunzione** è attiva. Su mobile, compare sui tablet e sui telefoni con **Interfaccia nativa** disattivata.

> [!info]+ Configurazione barra multifunzione su mobile
> Su mobile, la personalizzazione della barra multifunzione funziona in modo diverso. Consulta [[Barra multifunzione#Mobile|Personalizzazione della barra multifunzione su mobile]] per i dettagli.

### Mobile

#### Interfaccia nativa

Usa i pulsanti, i menu e le finestre di dialogo del sistema. È attiva per impostazione predefinita sui telefoni con iOS 26, Android 12 o versioni successive. Scopri di più sull'[[App mobile#Interfaccia nativa|interfaccia nativa]].

#### Schermo intero

Nasconde automaticamente gli elementi dell'interfaccia durante la lettura. Disponibile solo sui telefoni.

#### Navigazione fluttuante

I pulsanti di navigazione fluttuano sopra il contenuto invece di essere ancorati. Con l'interfaccia nativa, i pulsanti fluttuano sempre e questa impostazione è nascosta.

#### Navigazione

Scegli i pulsanti da mostrare nella parte inferiore dello schermo. Disponibile sui telefoni con **Interfaccia nativa** attiva, tranne che su iPhone Duo. Scopri come [[Navigazione#Barra di navigazione|personalizzare la barra di navigazione]].

#### Barra degli strumenti dell’editor

Scegli i pulsanti da mostrare sopra la tastiera. Scopri come [[Tastiera#Personalizzare la barra degli strumenti dell'editor|personalizzare la barra degli strumenti dell’editor]].

#### Comandi dell’editor

Scegli quali comandi compaiono per primi sotto **Comandi** nella barra degli strumenti dell’editor. Scopri come [[Tastiera#Personalizzare l'elenco dei comandi|personalizzare l’elenco dei comandi]].

#### Comando con scorrimento verso il basso

Scegli il comando da eseguire quando scorri verso il basso a partire dalla parte superiore dello schermo. Scopri di più sul [[App mobile#Comando a trascinamento verso il basso|comando con scorrimento verso il basso]].

### Avanzate

#### Livello zoom

Livello di zoom generale dell'app. Regola tramite il cursore.

#### Menu nativi

Rende i menu nell'app come quelli del sistema operativo. Se attivo, i menu non saranno influenzati dal tema dell'app.

#### Cornice della finestra

Determina lo stile della barra del titolo delle finestre di Obsidian. Per applicare le modifiche è necessario riavviare completamente l'app. Le opzioni includono:

- **Cornice Obsidian** — Usa la cornice personalizzata di Obsidian.
- **Cornice nativa** — Usa la cornice predefinita del sistema operativo.
- **Cornice nascosta** — Nasconde completamente la barra del titolo.

#### Apri le impostazioni in una nuova finestra

Apri le impostazioni in una finestra separata invece che integrate nell'app.

## Scorciatoie da tastiera

La pagina [[Tasti di scelta rapida|Scorciatoie da tastiera]] permette di visualizzare, impostare e personalizzare le [[Scorciatoie di modifica|scorciatoie da tastiera]] per i comandi in Obsidian.

Usa la barra di ricerca per filtrare i comandi e seleziona l'icona del filtro per mostrare solo i comandi con scorciatoie assegnate. Per aggiungere una scorciatoia, seleziona l'icona più (+) accanto a un comando. Per rimuovere una scorciatoia, seleziona l'icona X accanto alla combinazione di tasti.

## Plugin principali

I [[Plugin principali|plugin principali]] sono plugin integrati forniti con Obsidian. Ogni plugin aggiunge funzionalità specifiche all'app.

Per abilitare o disabilitare un plugin principale, seleziona l'interruttore accanto al nome del plugin. Seleziona l'icona più ![[lucide-plus-circle.svg#icon]] per visualizzare le [[Tasti di scelta rapida|scorciatoie da tastiera]] del plugin. Seleziona l'icona delle impostazioni ![[lucide-settings.svg#icon]] per aprire la pagina delle impostazioni del plugin.

Usa la barra di ricerca per filtrare i plugin per nome.

## Plugin della comunità

I [[Plugin della comunità|plugin della comunità]] sono plugin di terze parti creati dalla community di Obsidian. Sfoglia e installa plugin selezionando **Sfoglia**.

### Modalità limitata

La [[Sicurezza dei plugin#Modalità con restrizioni|modalità limitata]] disabilita tutti i plugin della community per sicurezza. Seleziona **Attiva e ricarica** per abilitare la modalità limitata.

### Plugin installati

Mostra il numero di plugin della community installati. Seleziona **Controlla aggiornamenti** per verificare la disponibilità di aggiornamenti dei plugin.

### Plugin installati

Visualizza e gestisci i plugin della community installati. Usa la barra di ricerca per filtrare i plugin per nome. Ogni plugin ha icone per impostazioni, scorciatoie da tastiera, finanziamento, disinstallazione e un interruttore per abilitarlo o disabilitarlo.

---
permalink: bases/views
aliases:
  - Views
---
Le viste ti permettono di organizzare le informazioni in una [[Introduzione a Base|Base]] in diversi modi. Una base può contenere diverse viste, e ciascuna vista può avere una configurazione unica per visualizzare, ordinare e filtrare i file.

Ad esempio, potresti voler creare una base chiamata "Libri" con viste separate per "Lista di lettura" e "Finiti di recente".

## Barra degli strumenti

In cima a una base c'è una barra degli strumenti che ti permette di interagire con le viste e i loro risultati.

- ![[lucide-table.svg#icon]] **Menu vista** — crea, modifica e passa da una vista all'altra.
- **Risultati** — limita, copia ed esporta file.
- ![[lucide-arrow-up-down.svg#icon]] **Ordina** — ordina file.
- ![[lucide-stretch-horizontal.svg#icon]] **Raggruppa** — raggruppa file e gestisci ordine e visibilità dei gruppi.
- ![[lucide-list-filter.svg#icon]] **Filtro** — filtra file.
- ![[lucide-list.svg#icon]] **Proprietà** — scegli le proprietà da visualizzare e crea [[Formule|formule]].
- ![[lucide-search.svg#icon]] **Cerca** — cerca elementi usando le proprietà visualizzate.
- ![[lucide-plus.svg#icon]] **Nuovo** — crea un nuovo file nella vista corrente.

Sui telefoni, **Risultati**, **Ordina**, ![[lucide-stretch-horizontal.svg#icon]] **Raggruppa** e **Proprietà** si trovano nel menu ![[lucide-sliders-horizontal.svg#icon]] **Visualizzazione**.

## Aggiungere e cambiare vista

Ci sono due modi per aggiungere una vista a una base:

- Fai clic sul nome della vista in alto a sinistra e seleziona ![[lucide-plus.svg#icon]] **Aggiungi vista**.
- Usa la [[Riquadro comandi|tavolozza dei comandi]] e seleziona **Base: Aggiungi vista**.

La prima vista nel tuo elenco di viste verrà caricata per impostazione predefinita. Trascina le viste tramite la loro icona per cambiarne l'ordine.

## Impostazioni della vista

Ogni vista ha le proprie opzioni di configurazione. Per modificare le impostazioni della vista:

1. Fai clic sul nome della vista in alto a sinistra.
2. Fai clic sulla freccia destra accanto alla vista che vuoi configurare.

In alternativa, fai *clic destro* sul nome della vista nella barra degli strumenti della base per accedere rapidamente alle impostazioni della vista.

## Layout

Le viste possono essere visualizzate con diversi layout, tra cui ![[lucide-table.svg#icon]] **tabella**, ![[lucide-list.svg#icon]] **elenco**, ![[lucide-layout-grid.svg#icon]] **schede**, ![[lucide-kanban-square.svg#icon]] **Kanban**, e ![[lucide-map.svg#icon]] **mappa**. Layout aggiuntivi possono essere aggiunti tramite [[Plugin della comunità|Plugin della comunità]].

| Layout                          | Descrizione                                                                                                                        | Versione&nbsp;app |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| [[Table view\|Tabella]]         | Visualizza i file come righe in una tabella. Le colonne vengono popolate dalle [[Properties\|proprietà]] nelle tue note.           | 1.9               |
| [[Cards view\|Schede]]          | Visualizza i file come una griglia di schede. Ti permette di creare viste simili a gallerie con immagini.                          | 1.9               |
| [[List view\|Elenco]]           | Visualizza i file come un [[Sintassi di formattazione di base#Elenchi\|elenco]] con marcatori puntati o numerati.                             | 1.10              |
| [[Vista Kanban\|Kanban]]         | Visualizza i file come schede organizzate in colonne basate su una proprietà raggruppata.                                          | 1.14              |
| [[Map view\|Mappa]]             | Visualizza i file come segnaposti su una mappa interattiva. Richiede il plugin Mappe.                                             | 1.10              |


## Filtri

Apri il menu ![[lucide-list-filter.svg#icon]] **Filtro** in cima a una base per aggiungere filtri.

Una base senza filtri mostra tutti i file nella tua cassaforte. I filtri restringono i risultati per mostrare solo i file che soddisfano criteri specifici. Ad esempio, puoi usare i filtri per visualizzare solo i file con una specifica [[Etichette|etichetta]] o all'interno di una cartella specifica. Sono disponibili molti tipi di filtro.

I filtri possono essere applicati a tutte le viste in una base, o solo a una singola vista scegliendo tra le due sezioni nel menu ![[lucide-list-filter.svg#icon]] **Filtro**.

- **Tutte le viste** applica i filtri a tutte le viste nella base.
- **Questa vista** applica i filtri alla vista attiva.

#### Componenti di un filtro

I filtri hanno tre componenti:

1. **Proprietà** — ti permette di scegliere una [[Proprietà|proprietà]] nella tua cassaforte, incluse le [[Sintassi di Base#Proprietà del file|proprietà file]].
2. **Operatore** — ti permette di scegliere come confrontare le condizioni. L'elenco degli operatori disponibili dipende dal tipo di proprietà (testo, data, numero, ecc.)
3. **Valore** — ti permette di scegliere il valore con cui stai confrontando. I valori possono includere operazioni matematiche e [[Funzioni|funzioni]].

#### Congiunzioni

- **Tutte le seguenti condizioni sono vere** è un'istruzione `e` — i risultati verranno mostrati solo se *tutte* le condizioni nel gruppo di filtri sono soddisfatte.
- **Qualsiasi delle seguenti condizioni è vera** è un'istruzione `o` — i risultati verranno mostrati se *qualsiasi* delle condizioni nel gruppo di filtri è soddisfatta.
- **Nessuna delle seguenti condizioni è vera** è un'istruzione `non` — i risultati non verranno mostrati se *qualsiasi* delle condizioni nel gruppo di filtri è soddisfatta.

#### Gruppi di filtri

I gruppi di filtri ti permettono di creare logiche più complesse creando combinazioni di congiunzioni.

#### Editor filtro avanzato

Fai clic sul pulsante codice ![[lucide-code-xml.svg#icon]] per usare l'editor **filtro avanzato**. Questo mostra la [[Sintassi di Base|sintassi]] grezza del filtro e può essere usato con [[Funzioni|funzioni]] più complesse che non possono essere visualizzate tramite l'interfaccia punta e clicca.

## Ordinare e raggruppare i risultati

Usa il menu ![[lucide-arrow-up-down.svg#icon]] **Ordina** per disporre i risultati, e il menu ![[lucide-stretch-horizontal.svg#icon]] **Raggruppa** per organizzare elementi simili in sezioni.

Puoi disporre i risultati per una o più proprietà in ordine crescente o decrescente. Questo rende facile elencare le note per nome, data di ultima modifica o qualsiasi altra proprietà — incluse le formule.

Ogni vista può avere diversi ordinamenti, ma può raggruppare i risultati per una sola proprietà.

### Aggiungere un ordinamento

1. Apri il menu ![[lucide-arrow-up-down.svg#icon]] **Ordina** in cima alla vista.
2. Seleziona **Aggiungi ordinamento**, poi scegli la proprietà per cui vuoi ordinare.
3. Se hai più ordinamenti, trascinali su o giù usando la maniglia ![[lucide-grip-vertical.svg#icon]] per cambiarne la priorità.

Le opzioni per l'ordinamento dei risultati dipendono dal tipo di proprietà:

- **Testo**: ordina in *ordine alfabetico* (A→Z) o in *ordine alfabetico inverso* (Z→A).
- **Numero**: ordina dal *più piccolo al più grande* (0→1) o dal *più grande al più piccolo* (1→0).
- **Data e ora**: ordina *dal più vecchio al più recente*, o *dal più recente al più vecchio*.

### Rimuovere un ordinamento

1. Apri il menu ![[lucide-arrow-up-down.svg#icon]] **Ordina** in cima alla vista.
2. Seleziona il pulsante cestino ![[lucide-trash-2.svg#icon]] accanto all'ordinamento che vuoi rimuovere.

### Raggruppare i risultati

1. Apri il menu ![[lucide-stretch-horizontal.svg#icon]] **Raggruppa** in cima alla vista. Sui telefoni, apri **Visualizzazione → Raggruppa**.
2. Sotto **Raggruppa per**, scegli una proprietà.
3. Scegli un ordinamento automatico, oppure seleziona **Manuale** per ordinare i gruppi manualmente.

Per interrompere il raggruppamento dei risultati, seleziona il pulsante cestino ![[lucide-trash-2.svg#icon]] accanto alla proprietà di raggruppamento.

### Riordinare, nascondere e aggiungere gruppi

Nel menu ![[lucide-stretch-horizontal.svg#icon]] **Raggruppa**, seleziona **Manuale** dal menu di ordinamento per gestire quali gruppi appaiono e in quale ordine.

- Spunta un gruppo per mostrarlo, o deselezionalo per nasconderlo. Seleziona **Mostra tutto** o **Nascondi tutto** per cambiare la visibilità di tutti i gruppi.
- Trascina la maniglia ![[lucide-grip-vertical.svg#icon]] accanto a un gruppo per cambiarne la posizione.
- Seleziona **Aggiungi gruppo** e inserisci un valore per mostrare un nuovo gruppo vuoto. Questo non crea una nota né modifica le note esistenti.

Per ripristinare l'ordine automatico dei gruppi e mostrarli tutti, scegli un ordinamento automatico al posto di **Manuale**.

### Comprimere i gruppi

Nei layout [[Vista tabella|tabella]], [[Vista schede|schede]] ed [[Vista lista|elenco]], seleziona l'intestazione di un gruppo per comprimerlo o espanderlo. Comprimere un gruppo nasconde temporaneamente i suoi elementi senza modificarne le proprietà.

## Limitare, copiare ed esportare i risultati

### Limitare i risultati

Il menu *risultati* mostra il numero di risultati nella vista. Fai clic sul pulsante dei risultati per limitare il numero di risultati e accedere ad azioni aggiuntive.

### Copia negli Appunti

Questa azione copia la vista negli appunti. Una volta negli appunti puoi incollarla in un file Markdown o in altre app per documenti, inclusi fogli di calcolo come Google Sheets, Excel e Numbers.

### Esporta CSV

Questa azione salva un CSV della tua vista corrente.

## Incorporare una vista

Puoi incorporare file base in [[Incorporare file|qualsiasi altro file]] usando la sintassi `![[File.base]]`. Verrà usata la prima vista nell'elenco. Puoi cambiare l'ordine trascinando le viste nel menu vista.

Per specificare la vista predefinita per un incorporamento usa `![[File.base#Vista]]`.

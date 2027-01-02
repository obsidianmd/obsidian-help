---
permalink: import/notion
aliases:
  - Import from Notion
cssclasses:
  - soft-embed
---
Obsidian ti permette di migrare facilmente i tuoi dati da Notion utilizzando il [[Importatore|plugin Importatore]]. Il plugin converte il tuo spazio di lavoro di Notion in file Markdown durevoli che puoi usare offline con Obsidian e molte altre app.

Obsidian offre due modi per importare i tuoi dati da Notion:

1. **Account Notion (consigliato)** si connette direttamente al tuo spazio di lavoro e ti permette di preservare i Database e le formule che vengono convertiti in [[Introduzione a Base|Base]]. Richiede un token di integrazione Notion e una connessione internet.
2. **Importazione da file** utilizza i file `.zip` esportati da Notion. Non preserva i Database ma non richiede un token API o una connessione internet.

## Personalizzare le pagine importate

Entrambi i metodi di importazione mostrano un'anteprima prima dell'inizio dell'importazione. Puoi modificare il modello generato o scegliere un modello Markdown dal tuo vault. Impostazioni come la copertina e i nomi delle proprietà del database aggiornano le proprietà generate mostrate nell'anteprima. Vedi [[Modelli per l'importazione]].

## Importa dal tuo account Notion

### Creare un token di accesso API di Notion

Per accedere ai tuoi dati Notion tramite l'API hai bisogno di un token di accesso. Questo passaggio richiede circa due minuti per essere completato.

Il token è una lunga stringa di numeri e lettere che tipicamente inizia con `ntn_...` e ti permetterà di scaricare i tuoi dati da Notion.

1. Accedi alla dashboard delle [Connessioni di Notion](https://app.notion.com/developers/connections).
2. Scegli **Nuova connessione**.
	1. Dai un nome alla tua connessione, ad esempio "Personale". Puoi usare qualsiasi nome.
	2. Scegli **Token di accesso** come metodo di autenticazione.
	3. Scegli lo spazio di lavoro che vuoi esportare come **Installabile in**.

![[notion-integration.png#interface]]

3. Fai clic su **Crea connessione**.
4. Nella scheda **Configurazione** il tuo token API è accessibile nel campo **Token di accesso**.
5. Seleziona **Mostra** e poi **Copia**.
6. Salva il token in un posto sicuro come il tuo gestore di password.

![[notion-token.png#interface]]

Successivamente, concedi alla tua connessione l'accesso alle pagine e ai database di Notion che vuoi importare.

1. Vai alla scheda **Accesso ai contenuti** della connessione appena creata.
2. Aggiungi le pagine e i database che vuoi importare.

![[notion-content.png#interface]]

Ora puoi convertire i tuoi dati usando l'Importatore di Obsidian.

### Importare i dati da Notion tramite API

Avrai bisogno del plugin ufficiale Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri le **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa l'Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri l'Importatore dalle Impostazioni o usando il [[Riquadro comandi]].
5. In **Formato del file** seleziona **Notion (API)**
6. In **Token API**, fai clic su **Collega...** per aggiungere un nuovo segreto. Per l'**ID**, assegna un nome come `notion`, e per il **Segreto** incolla il tuo **Token di accesso** da Notion.
7. Fai clic su **Carica** per scegliere i database e le pagine che vuoi importare.
8. Rivedi e modifica le opzioni di importazione.
9. Seleziona **Importa** per rivedere il modello generato e visualizzare anteprime di esempio dalle tue pagine.
10. Seleziona **Importa** di nuovo e attendi il completamento dell'importazione.

### Limitazioni

> [!info] L'importazione via API è nuova
> L'importatore API di Notion è nuovo. A causa della complessità degli spazi di lavoro Notion, alcuni casi limite potrebbero non essere stati considerati. Se riscontri problemi con la conversione, [invia una segnalazione di bug](https://github.com/obsidianmd/obsidian-importer/issues) così possiamo migliorarlo.

A causa dei limiti di frequenza dell'API di Notion, l'importazione di spazi di lavoro di grandi dimensioni potrebbe richiedere un tempo considerevole. Ti preghiamo di essere paziente.

A causa di limitazioni nell'API di Notion, alcuni dati non sono disponibili o non possono essere convertiti:

- Le viste dei database diverse dalle board non vengono importate, e le board non mantengono i loro filtri, ordinamenti o sotto-gruppi.
- In una board raggruppata per una proprietà di tipo selezione multipla, persona o relazione, una scheda con più valori viene inserita in una singola colonna per quella combinazione di valori.
- Le [origini dati collegate](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) non vengono importate: *"L'API di Notion attualmente non supporta le origini dati collegate. Quando condividi un database con la tua integrazione, assicurati che contenga l'origine dati originale!"*
- Funzioni `People`: `name()` e `email()`
- Funzioni `Text`: `style()` e `unstyle()`

Inoltre, l'Importatore apporterà le seguenti modifiche:

- Le pagine senza sotto-pagine o database verranno importate come `[nome file].md` invece di `[nome file]/[nome file].md`.
- I database sono sempre rappresentati come cartelle denominate `[nome database]` con un file `[nome database].base` al loro interno. La base contiene una vista tabella con tutte le proprietà e, in Obsidian 1.14 e versioni successive, una [[Vista Kanban|vista Kanban]] per ogni board di Notion, raggruppata per la stessa proprietà.

## Importa file di Notion (.zip)

L'importazione da file è un modo alternativo per importare i tuoi dati da Notion. Questo metodo non preserva i Database ma non richiede un token API o una connessione internet.

### Esportare i dati da Notion

Per preparare i tuoi dati all'importazione, dovrai esportare l'intero spazio di lavoro usando il formato di esportazione HTML di Notion. Ti consigliamo di non usare l'esportazione Markdown di Notion poiché omette dati importanti. Devi avere accesso da amministratore allo spazio di lavoro Notion per esportare tutto il contenuto.

1. Vai su **Impostazioni** nella parte superiore della barra laterale di Notion.
2. In **Area di lavoro** seleziona **Generale**.
3. Trova e seleziona **Esporta tutto il contenuto dell'area di lavoro**.
4. In **Formato di esportazione** seleziona **HTML**.
5. Scegli **Includi tutto**.
6. Abilita **Crea cartelle per le sottopagine**.
7. Riceverai un file `.zip` via email o direttamente nel browser.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importare il file .zip di Notion

Avrai bisogno del plugin ufficiale Obsidian [[Importatore]], che puoi [installare qui](obsidian://show-plugin?id=obsidian-importer).

1. Apri le **[[Impostazioni]]**.
2. Vai su **Plugin della comunità** e [installa l'Importatore](obsidian://show-plugin?id=obsidian-importer).
3. Abilita il plugin Importatore.
4. Apri l'Importatore dalle Impostazioni o usando il [[Riquadro comandi]].
5. In **Formato del file** seleziona **Notion (.zip)**
6. Scegli il file `.zip` con i file di Notion che vuoi importare. *Si consiglia di importare tutti i dati di Notion in una volta sola in modo che i collegamenti interni possano essere riconciliati correttamente.*
7. _Opzionalmente_, seleziona una cartella per l'importazione. Le tue pagine e i tuoi database di Notion saranno annidati all'interno di questa cartella.
8. Abilita **Salva le pagine genitore nelle sottocartelle** per mantenere la struttura di Notion. *Nota che in Notion puoi scrivere contenuto nelle Cartelle, questo non è possibile in Obsidian e queste pagine verranno aggiunte come sotto-pagina nella cartella.*
9. Seleziona **Importa** per rivedere il modello generato e visualizzare anteprime di esempio dalle tue pagine.
10. Seleziona **Importa** di nuovo e attendi il completamento dell'importazione.

### Risoluzione dei problemi

Se riscontri problemi durante l'importazione da Notion:

- Assicurati di usare **HTML** come formato di esportazione in Notion, **non Markdown**.
- Se Obsidian sembra bloccarsi durante l'importazione, disabilita i plugin della comunità e riprova.

Hai riscontrato qualcos'altro? Cerca nel [repository dell'Importatore](https://github.com/obsidianmd/obsidian-importer/issues) per vedere se altri hanno avuto lo stesso problema.

#### Importazione di spazi di lavoro di grandi dimensioni

Se stai importando uno spazio di lavoro con diversi gigabyte di dati, l'esportazione da Notion potrebbe contenere file `.zip` annidati. In questo caso potresti vedere un messaggio di errore di importazione simile a questo:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Se vedi questo errore, puoi decomprimere il file da Notion e poi importare i file annidati `Export-{id}-Part-1.zip`.

## Modelli

Usa i [[Modelli per l'importazione|modelli per l'importazione]] per configurare completamente come vengono importati i tuoi dati da Notion.

![[Modelli per l'importazione#Variabili]]

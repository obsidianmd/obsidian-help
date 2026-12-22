---
permalink: android
aliases:
  - Obsidian for Android
  - Obsidian per Android
---
L'app mobile Obsidian per Android porta potenti funzionalità di presa appunti sul tuo dispositivo Android. Puoi scaricarla da [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) o come [file APK](https://obsidian.md/it/download).
Supporta le versioni Android 6.0 e successive.

Questa pagina tratta le funzionalità specifiche di Android, inclusi widget, riquadri Impostazioni rapide e scorciatoie.

## Sync

Per sincronizzare le tue note con Obsidian su Android consulta [[Sincronizza le note tra dispositivi|Sincronizzare le note tra dispositivi]].

## Posizione del vault

Quando avvii Obsidian su Android, ti verrà chiesto di scegliere dove archiviare i dati della tua cassaforte. Puoi scegliere **archiviazione del dispositivo** (consigliato) o **archiviazione dell'app**.

### Archiviazione del dispositivo

Con l'opzione **archiviazione del dispositivo**, i tuoi dati vengono archiviati in una posizione condivisa sul tuo dispositivo. Questo permette alla tua cassaforte Obsidian di essere accessibile da altre app e servizi, come strumenti di [[Sincronizza le note tra dispositivi|sync]] di terze parti.

Questa è l'opzione consigliata perché offre una migliore compatibilità con gli strumenti di sincronizzazione e garantisce che i tuoi dati persistano anche se disinstalli l'app. Tuttavia, questa opzione richiede permessi aggiuntivi per accedere ai file del tuo dispositivo.

A causa delle limitazioni di Android, Obsidian richiederà l'accesso "Tutti i file" per funzionare in modo affidabile. Google lo raccomanda per app come Obsidian che sono considerate "app di gestione documenti". [Scopri di più](https://developer.android.com/training/data-storage/manage-all-files).

L'app utilizza questo permesso solo per aiutarti ad accedere ai tuoi dati sul tuo dispositivo. I tuoi dati non sono mai accessibili a noi. Per saperne di più su come proteggiamo i tuoi dati e garantiamo la tua privacy, visita la nostra [pagina Sicurezza](https://obsidian.md/it/security).

### Archiviazione dell'app

Con l'opzione **archiviazione dell'app**, i tuoi dati vengono archiviati nell'archiviazione privata dell'app Obsidian. Questo mantiene i tuoi dati isolati dalle altre app per una maggiore privacy.

Questa è una buona opzione se non stai utilizzando strumenti di sincronizzazione esterni e preferisci un sandboxing più stretto a livello di app per le tue note.

Con questa opzione puoi utilizzare [[Introduzione a Obsidian Sync|Obsidian Sync]] e plugin di sincronizzazione di terze parti disponibili tramite i [[Plugin della comunità|Plugin della comunità]], ma non puoi utilizzare strumenti come Syncthing che si basano sull'archiviazione condivisa.

> [!warning] Disinstallare Obsidian eliminerà le tue note locali se stai utilizzando l'archiviazione dell'app
> Se utilizzi l'opzione **Archiviazione dell'app** i dati locali della tua cassaforte verranno eliminati se disinstalli l'app. I dati della tua cassaforte Obsidian su altri dispositivi non verranno eliminati.

## Widget

Obsidian per Android offre diverse opzioni di widget per accedere rapidamente alle tue cassaforti e note dalla schermata iniziale. I widget disponibili includono:

- **Visualizza nota** — Mostra una nota e il suo contenuto sulla schermata iniziale. Il widget renderizza la formattazione Markdown comune, nasconde il frontmatter e si limita a 500 righe. Tocca il widget per aprire la nota selezionata.
- **Nuova nota** — Crea una nuova nota in un vault.
- **Nota giornaliera** — Apri la nota giornaliera di oggi.
- **Cerca** — Apri la ricerca in un vault.
- **Apri Obsidian** — Avvia l'app Obsidian.

### Aggiungere un widget

1. Tocca e tieni premuto un'area vuota sulla schermata iniziale.
2. Seleziona **Widget**.
3. Trova Obsidian, quindi seleziona il widget che vuoi aggiungere.

> [!note] Nota
> I widget di Obsidian possono essere ridimensionati e hanno dimensione predefinita 2x1. Per ridimensionare un widget, toccalo e tienilo premuto, quindi trascina le maniglie di ridimensionamento.

Puoi aggiungere più widget dello stesso tipo per aprire note diverse o eseguire ricerche diverse.

### Personalizzare i widget

Per configurare un widget, toccalo e tienilo premuto sulla schermata iniziale, quindi seleziona **Modifica** o **Configura**.

> [!note] Nota
> Quando selezioni un vault, scegline uno dall'elenco, oppure seleziona **Vault attualmente aperto** per utilizzare qualsiasi vault sia aperto quando usi il widget.
>
> **Vault attualmente aperto** è disponibile per i widget Nuova nota, Nota giornaliera e Cerca.
>
> ![[android-currently-open-vault-selection.png|400]]

Opzioni di configurazione del widget **Visualizza nota**:

![[android-view-note-configuration.png|400]]

Opzioni di configurazione del widget **Nuova nota**:

![[android-new-note-configuration.png|400]]

Opzioni di configurazione del widget **Nota giornaliera**:

![[android-daily-note-configuration.png|400]]

Opzioni di configurazione del widget **Cerca**:

![[android-search-configuration.png|400]]

> [!note] Aggiornamento da una versione precedente
> I widget creati in una versione precedente potrebbero mostrare **Tocca per aprire Obsidian una volta per aggiornare**. Apri Obsidian per completare il loro aggiornamento.

## Riquadri Impostazioni rapide

Richiede Android 7.0 o successivo.

Aggiungi un riquadro Impostazioni rapide di Obsidian per un accesso veloce all'app dal pannello delle notifiche.

- **Apri nota** — Apri una nota specifica.
- **Nuova nota** — Crea una nuova nota.
- **Nota giornaliera** — Apri la nota giornaliera di oggi.
- **Cerca** — Apri la ricerca.
- **Apri Obsidian** — Avvia l'app Obsidian.

> [!note] Nota
> Puoi aggiungere solo un riquadro Impostazioni rapide per ogni tipo.

I riquadri utilizzano le stesse opzioni dei widget corrispondenti. Il riquadro **Apri nota** include **Vault**, **Nota** e **Apri in**, ma non le opzioni di visualizzazione di Visualizza nota.

### Aggiungere un riquadro

1. Apri il pannello delle notifiche, tipicamente scorrendo verso il basso dalla barra di stato. Potrebbe essere necessario scorrere un'altra volta per vedere più opzioni.
2. Seleziona **Modifica** nei riquadri Impostazioni rapide.
3. Trova un riquadro Obsidian, quindi trascinalo dove preferisci.
4. Per configurare un riquadro, toccalo e tienilo premuto.

I riquadri Nuova nota, Nota giornaliera e Cerca funzionano non appena li aggiungi. Toccandone uno si esegue la sua azione invece di aprire la configurazione, utilizzando il vault attualmente aperto a meno che tu non abbia scelto un vault specifico. Rimuovere un riquadro cancella le sue impostazioni.

![[android-tiles.png|400]]

## Scorciatoie dell'app

Richiede Android 7.1 o successivo.

Obsidian fornisce scorciatoie dell'app che puoi accedere in diversi modi:

- Tocca e tieni premuta l'icona dell'app Obsidian.
- Trascina una scorciatoia sulla schermata iniziale.
- Cerca Obsidian nel tuo launcher.

Scorciatoie disponibili:

- **Nuova nota** — Crea una nuova nota nel tuo vault.
- **Gestisci vault** — Apri il selettore vault per cambiare vault.
- **Oggi** — Apri la nota giornaliera di oggi. (Richiede il plugin principale Note giornaliere)
- **Nuova nota univoca** — Crea una nuova nota univoca. (Richiede il plugin principale Note univoche)

![[android-app-shortcuts.png|400]]

> [!note] Nota
> Le scorciatoie in Obsidian 1.11 non sono configurabili e verranno rinnovate nelle versioni successive per offrire opzioni più dinamiche personalizzate per le tue note specifiche.

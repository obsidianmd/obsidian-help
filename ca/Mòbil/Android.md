---
permalink: android
aliases:
  - Obsidian per a Android
---
L'aplicació mòbil d'Obsidian per a Android porta potents capacitats de presa de notes al teu dispositiu Android. Pots descarregar-la des de [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) o com a [fitxer APK](https://obsidian.md/download).
Suporta versions d'Android 6.0 i superiors.

Aquesta pàgina cobreix funcionalitats específiques d'Android, incloent-hi ginys, rajoles de Configuració ràpida i dreceres.

## Sincronització

Per sincronitzar les teves notes amb Obsidian a Android, consulta [[Sincronitza les teves notes entre dispositius]].

## Ubicació de la cambra forta

Quan inicies Obsidian a Android, se't demanarà que escullis on s'han d'emmagatzemar les dades de la teva cambra forta. Pots escollir **emmagatzematge del dispositiu** (recomanat) o **emmagatzematge de l'aplicació**.

### Emmagatzematge del dispositiu

Amb l'opció d'**emmagatzematge del dispositiu**, les teves dades s'emmagatzemen en una ubicació compartida al teu dispositiu. Això permet que la teva cambra forta d'Obsidian sigui accessible per altres aplicacions i serveis, com ara eines de [[Sincronitza les teves notes entre dispositius|sincronització]] de tercers.

Aquesta és l'opció recomanada perquè ofereix millor compatibilitat amb eines de sincronització i assegura que les teves dades persisteixin fins i tot si desintal·les l'aplicació. No obstant això, aquesta opció requereix permisos addicionals per accedir als fitxers del teu dispositiu.

A causa de limitacions d'Android, Obsidian sol·licitarà accés a "Tots els fitxers" per funcionar de manera fiable. Google recomana això per a aplicacions com Obsidian que es consideren "aplicacions de gestió de documents". [Aprèn'n més](https://developer.android.com/training/data-storage/manage-all-files).

L'aplicació només utilitza aquest permís per ajudar-te a accedir a les teves dades al teu dispositiu. Les teves dades mai són accessibles per a nosaltres. Per saber més sobre com protegim les teves dades i assegurem la teva privacitat, visita la nostra [pàgina de Seguretat](https://obsidian.md/security).

### Emmagatzematge de l'aplicació

Amb l'opció d'**emmagatzematge de l'aplicació**, les teves dades s'emmagatzemen a l'emmagatzematge privat de l'aplicació Obsidian. Això manté les teves dades aïllades d'altres aplicacions per a una privacitat addicional.

Aquesta és una bona opció si no utilitzes cap eina de sincronització externa i prefereixes un aïllament més estricte a nivell d'aplicació per a les teves notes.

Amb aquesta opció pots utilitzar [[Introducció a Obsidian Sync|Obsidian Sync]] i connectors de sincronització de tercers disponibles a través dels [[Connectors de la comunitat]], però no pots utilitzar eines com Syncthing que depenen de l'emmagatzematge compartit.

> [!warning] Desinstal·lar Obsidian suprimirà les teves notes locals si utilitzes l'emmagatzematge de l'aplicació
> Si utilitzes l'opció d'**Emmagatzematge de l'aplicació**, les dades de la teva cambra forta local se suprimiran si desintal·les l'aplicació. Les dades de la teva cambra forta d'Obsidian en altres dispositius no se suprimiran.

## Ginys

Obsidian per a Android ofereix diverses opcions de ginys per accedir ràpidament a les teves cambres fortes i notes des de la pantalla d'inici. Els ginys disponibles inclouen:

- **Veure nota** — Mostra una nota i el seu contingut a la pantalla d'inici. El giny renderitza el format Markdown comú, amaga les metadades inicials i es limita a 500 línies. Toca el giny per obrir la nota seleccionada.
- **Nota nova** — Crear una nota nova a una cambra forta.
- **Nota diària** — Obrir la nota diària d'avui.
- **Cerca** — Obrir la cerca a una cambra forta.
- **Obrir Obsidian** — Llançar l'aplicació Obsidian.

### Afegir un giny

1. Toca i mantén premuda una àrea buida de la pantalla d'inici.
2. Selecciona **Ginys**.
3. Cerca Obsidian i selecciona el giny que vulguis afegir.

> [!note] Nota
> Els ginys d'Obsidian es poden redimensionar i per defecte són de 2x1. Per redimensionar un giny, toca'l i mantén-lo premut, després arrossega les nanses de redimensionament.

Pots afegir múltiples ginys del mateix tipus per obrir notes diferents o executar cerques diferents.

### Personalització dels ginys

Per configurar un giny, toca'l i mantén-lo premut a la pantalla d'inici, després selecciona **Edita** o **Configura**.

> [!note] Nota
> Quan seleccionis una cambra forta, escull-ne una de la llista, o selecciona **Cambra forta oberta actualment** per utilitzar la cambra forta que estigui oberta quan facis servir el giny.
>
> **Cambra forta oberta actualment** està disponible per als ginys de Nota nova, Nota diària i Cerca.
>
> ![[android-currently-open-vault-selection.png|400]]

Opcions de configuració del giny **Veure nota**:

![[android-view-note-configuration.png|400]]

Opcions de configuració del giny **Nota nova**:

![[android-new-note-configuration.png|400]]

Opcions de configuració del giny **Nota diària**:

![[android-daily-note-configuration.png|400]]

Opcions de configuració del giny **Cerca**:

![[android-search-configuration.png|400]]

> [!note] Actualització des d'una versió anterior
> Els ginys creats en una versió anterior poden mostrar **Toca per obrir Obsidian una vegada per actualitzar**. Obre Obsidian per acabar d'actualitzar-los.

## Rajoles de Configuració ràpida

Requereix Android 7.0 o superior.

Afegeix una rajola de Configuració ràpida d'Obsidian per accedir ràpidament a l'aplicació des del panell de notificacions.

- **Obrir nota** — Obrir una nota específica.
- **Nota nova** — Crear una nota nova.
- **Nota diària** — Obrir la nota diària d'avui.
- **Cerca** — Obrir la cerca.
- **Obrir Obsidian** — Llançar l'aplicació Obsidian.

> [!note] Nota
> Només pots afegir una rajola de Configuració ràpida de cada tipus.

Les rajoles utilitzen les mateixes opcions que els ginys corresponents. La rajola **Obrir nota** inclou **Cambra forta**, **Nota** i **Obrir a**, però no les opcions de visualització de Veure nota.

### Afegir una rajola

1. Obre el panell de notificacions, normalment lliscant cap avall des de la barra d'estat. Pot ser que hagis de lliscar una vegada més per veure més opcions.
2. Selecciona **Edita** a les rajoles de Configuració ràpida.
3. Cerca una rajola d'Obsidian i arrossega-la on vulguis.
4. Per configurar una rajola, toca-la i mantén-la premuda.

Les rajoles de Nota nova, Nota diària i Cerca funcionen tan bon punt les afegeixes. Tocar-ne una executa la seva acció en lloc d'obrir la seva configuració, utilitzant la cambra forta oberta actualment tret que hagis escollit una cambra forta específica. Eliminar una rajola esborra la seva configuració.

![[android-tiles.png|400]]

## Dreceres d'aplicació

Requereix Android 7.1 o superior.

Obsidian proporciona dreceres d'aplicació que pots accedir de diverses maneres:

- Toca i mantén premuda la icona de l'aplicació Obsidian.
- Arrossega una drecera a la pantalla d'inici.
- Cerca Obsidian al llançador.

Dreceres disponibles:

- **Nota nova** — Crear una nota nova a la teva cambra forta.
- **Gestiona les cambres fortes** — Obrir el selector de cambres fortes per canviar de cambra forta.
- **Avui** — Obrir la nota diària d'avui. (Requereix el connector principal Notes diàries)
- **Nota única nova** — Crear una nota única nova. (Requereix el connector principal Creador de notes úniques)

![[android-app-shortcuts.png|400]]

> [!note] Nota
> Les dreceres a Obsidian 1.11 no són configurables i es renovaran en versions posteriors per oferir opcions més dinàmiques adaptades a les teves notes específiques.

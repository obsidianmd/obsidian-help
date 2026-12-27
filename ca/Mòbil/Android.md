---
permalink: android
aliases:
  - Obsidian per a Android
---
L'aplicació mòbil d'Obsidian per a Android porta potents capacitats de presa de notes al teu dispositiu Android. Pots descarregar-la des de [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) o com a [fitxer APK](https://obsidian.md/download).
Suporta versions d'Android 6.0 i superiors.

Aquesta pàgina cobreix funcionalitats específiques d'Android, incloent-hi les opcions d'emmagatzematge de les arques, les rajoles de Configuració ràpida i les dreceres d'aplicació. Consulta també [[Widgets]] i [[Captura ràpida]].

## Sincronització

Per sincronitzar les teves notes amb Obsidian a Android, consulta [[Sincronitza les teves notes entre dispositius]].

## Ubicació de l'Arca

Quan inicies Obsidian a Android, se't demanarà que escullis on s'han d'emmagatzemar les dades de la teva arca. Pots escollir **emmagatzematge del dispositiu** (recomanat) o **emmagatzematge de l'aplicació**.

### Emmagatzematge del dispositiu

Amb l'opció d'**emmagatzematge del dispositiu**, les teves dades s'emmagatzemen en una ubicació compartida al teu dispositiu. Això permet que la teva arca d'Obsidian sigui accessible per altres aplicacions i serveis, com ara eines de [[Sincronitza les teves notes entre dispositius|sincronització]] de tercers.

Aquesta és l'opció recomanada perquè ofereix millor compatibilitat amb eines de sincronització i assegura que les teves dades persisteixin fins i tot si desintal·les l'aplicació. No obstant això, aquesta opció requereix permisos addicionals per accedir als fitxers del teu dispositiu.

A causa de limitacions d'Android, Obsidian sol·licitarà accés a "Tots els fitxers" per funcionar de manera fiable. Google recomana això per a aplicacions com Obsidian que es consideren "aplicacions de gestió de documents". [Aprèn-ne més](https://developer.android.com/training/data-storage/manage-all-files).

L'aplicació només utilitza aquest permís per ajudar-te a accedir a les teves dades al teu dispositiu. Les teves dades mai són accessibles per a nosaltres. Per saber més sobre com protegim les teves dades i assegurem la teva privacitat, visita la nostra [pàgina de Seguretat](https://obsidian.md/security).

### Emmagatzematge de l'aplicació

Amb l'opció d'**emmagatzematge de l'aplicació**, les teves dades s'emmagatzemen a l'emmagatzematge privat de l'aplicació Obsidian. Això manté les teves dades aïllades d'altres aplicacions per a una privacitat addicional.

Aquesta és una bona opció si no utilitzes cap eina de sincronització externa i prefereixes un aïllament més estricte a nivell d'aplicació per a les teves notes.

Amb aquesta opció pots utilitzar [[Introducció a Obsidian Sync|Obsidian Sync]] i connectors de sincronització de tercers disponibles a través dels [[Connectors de la comunitat]], però no pots utilitzar eines com Syncthing que depenen de l'emmagatzematge compartit.

> [!warning] Desinstal·lar Obsidian suprimirà les teves notes locals si utilitzes l'emmagatzematge de l'aplicació
> Si utilitzes l'opció d'**Emmagatzematge de l'aplicació**, les dades de la teva arca local se suprimiran si desinstal·les l'aplicació. Les dades de la teva arca d'Obsidian en altres dispositius no se suprimiran.

## Rajoles de Configuració ràpida

Requereix Android 7.0 o superior.

Afegeix una rajola de Configuració ràpida d'Obsidian per accedir ràpidament a l'aplicació des del panell de notificacions.

- **Captura ràpida 1–4** — Obrir [[Captura ràpida]] amb una ubicació de captura o un tipus de captura configurat.
- **Obrir nota** — Obrir una nota específica.
- **Nota nova** — Crear una nota nova.
- **Nota diària** — Obrir la nota diària d'avui.
- **Cerca** — Obrir la cerca.
- **Obrir Obsidian** — Llançar l'aplicació Obsidian.

> [!note] Nota
> Només pots afegir una rajola de Configuració ràpida de cada tipus.

Les rajoles utilitzen les mateixes opcions que els ginys corresponents. La rajola **Obrir nota** inclou **Arca**, **Nota** i **Obrir a**, però no les opcions de visualització de Veure nota.

### Afegir una rajola

1. Obre el panell de notificacions, normalment lliscant cap avall des de la barra d'estat. Pot ser que hagis de lliscar una vegada més per veure més opcions.
2. Selecciona **Edita** a les rajoles de Configuració ràpida.
3. Cerca una rajola d'Obsidian i arrossega-la on vulguis.
4. Per configurar una rajola, toca-la i mantén-la premuda.

Les rajoles de Nota nova, Nota diària i Cerca funcionen tan bon punt les afegeixes. Tocar-ne una executa la seva acció en lloc d'obrir la seva configuració, utilitzant l'arca oberta actualment tret que hagis escollit una arca específica. Eliminar una rajola esborra la seva configuració.

![[android-tiles.png|400]]

## Dreceres d'aplicació

Requereix Android 7.1 o superior.

Obsidian proporciona dreceres d'aplicació a les quals pots accedir de diverses maneres:

- Toca i mantén premuda la icona de l'aplicació Obsidian.
- Arrossega una drecera a la pantalla d'inici.
- Cerca Obsidian al llançador.

Dreceres disponibles:

- **Nota nova** — Crear una nota nova a la teva arca.
- **Gestiona les arques** — Obrir el selector d'arques per canviar d'arca.
- **Avui** — Obrir la nota diària d'avui. (Requereix el connector bàsic Notes diàries)
- **Nota única nova** — Crear una nota única nova. (Requereix el connector bàsic Creador de notes úniques)

![[android-app-shortcuts.png|400]]

> [!note] Nota
> Les dreceres a Obsidian 1.11 no són configurables i es renovaran en versions posteriors per oferir opcions més dinàmiques adaptades a les teves notes específiques.

---
permalink: ios
aliases:
  - Obsidian per a iOS i iPadOS
---
L'aplicació mòbil d'Obsidian per a iOS i iPadOS porta funcionalitats potents de presa de notes al teu iPhone i iPad. La pots baixar de l'[Apple App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Aquesta pàgina cobreix funcionalitats específiques d'iOS, inclosos els widgets, la integració amb Siri i les Dreceres.

## Sincronització

Per obtenir informació sobre la sincronització de notes entre dispositius, consulta [[Sincronitza les teves notes entre dispositius]].

## Widgets

Obsidian per a iOS ofereix diversos widgets per fer accions ràpides a la teva cambra forta.

> [!note] Nota
> Els widgets estan disponibles a iOS i iPadOS 18 i versions posteriors.
> Els widgets no estan disponibles quan s'utilitza "Requerir Face ID" per desbloquejar l'aplicació.


### Widgets de la pantalla de bloqueig i del Centre de control

Els widgets de la pantalla de bloqueig i del Centre de control et permeten:
- Obrir Captura ràpida
- Crear una nota nova
- Obrir una nota específica
- Obrir la nota diària
- Obrir la cerca
- Obrir Obsidian

### Widgets de la pantalla d'inici

Els widgets de la pantalla d'inici et permeten:
- Obrir Captura ràpida
- Crear una nota
- Veure una nota
- Obrir la teva nota diària

### Personalitzar widgets

Pots personalitzar els widgets per adaptar-los al teu flux de treball, com ara escollir quina cambra forta utilitzar o especificar una nota concreta per obrir.

- **Widgets de la pantalla d'inici:** Toca i mantén premut el widget, després selecciona **Edita el Widget**.
- **Widgets de la pantalla de bloqueig:** Toca i mantén premuda la pantalla de bloqueig, toca **Personalitza**, selecciona la pantalla de bloqueig i després toca el widget que vols personalitzar.
- **Widgets del Centre de control:** Obre el Centre de control, toca el botó **+** a la part superior esquerra per començar a editar, i després toca el widget que vols personalitzar.

Opcions de configuració del widget **Nota nova**:

![[ios-new-note-configuration.png|400]]

Opcions de configuració del widget **Veure nota**:

![[ios-view-note-configuration.png|400]]

## Captura ràpida

La Captura ràpida et permet desar text a la teva cambra forta des dels widgets de la pantalla de bloqueig, el Centre de control, la pantalla d'inici o les Dreceres sense esperar que la teva cambra forta es carregui. Depenent de la ubicació de captura que seleccionis, la Captura ràpida pot crear una nota nova o afegir el text a una nota existent.

![[ios-quick-capture-view.png|400]]

> [!note] Nota
> La Captura ràpida requereix Obsidian 1.14 o posterior i iOS o iPadOS 26 o posterior.

Per capturar text:

1. Afegeix el widget **Captura ràpida** a la teva pantalla de bloqueig, Centre de control o pantalla d'inici.
2. Toca el widget per obrir la Captura ràpida.
3. Introdueix el teu text.
4. Per canviar on es desarà el text, toca la ubicació de captura a la part superior de la pantalla i selecciona una altra ubicació.
5. Toca la marca de verificació per desar el text.

**Nota**: Si les Activitats en directe estan activades, la nota de captura ràpida també apareix a la pantalla de bloqueig i, en models d'iPhone compatibles, a l'Illa Dinàmica. Toca la barra o l'Activitat en directe per continuar editant.

![[ios-quick-capture-live-activity.png|400]]

### Captura de veu

La Captura de veu et permet gravar una nota de veu amb la Captura ràpida. Obsidian transcriu el que dius mentre parles, i pot desar l'enregistrament a la teva cambra forta juntament amb la transcripció.

Per capturar una nota de veu:

1. Obre la Captura ràpida, després toca el botó del micròfon a la cantonada inferior esquerra. L'enregistrament comença immediatament.
2. Parla la teva nota. La transcripció apareix a l'àrea de text mentre parles, i pots editar-la en qualsevol moment.
3. Toca el botó d'enregistrament a la part inferior de la pantalla per pausar, i toca'l de nou per reprendre.
4. Toca la marca de verificació per desar la transcripció i l'enregistrament a la ubicació de captura seleccionada.

![[ios-voice-capture.png|400]]

També pots començar a gravar directament des d'un widget. Quan personalitzis un widget de Captura ràpida, escull una acció de la secció **Captura de veu**.

L'enregistrament continua si minimitzes la Captura ràpida o bloqueges el dispositiu. Mentre s'enregistra, la pantalla de bloqueig i l'Illa Dinàmica mostren la transcripció en directe i un temporitzador. Toca el temporitzador per pausar o reprendre l'enregistrament.

![[ios-voice-capture-live-activity.png|400]]

#### Configuració de la Captura de veu

Per canviar la configuració de la Captura de veu, toca la icona de l'engranatge a la part superior de la pantalla mentre estàs a la Captura de veu.

- **Idioma**: L'idioma utilitzat per a la transcripció. Consulta [[#Idiomes compatibles]]. Selecciona **Cap** per desactivar la transcripció i gravar només àudio.
- **Micròfon**: El micròfon utilitzat per a l'enregistrament, com ara el micròfon integrat o uns auriculars connectats.
- **Desar fitxer d'àudio**: Si es desa l'enregistrament a la teva cambra forta.
- **Àudio d'altres aplicacions**: Què passa amb la música o altre àudio que s'està reproduint quan graves: **Continuar reproduint**, **Baixar el volum** o **Pausar**. Els canvis s'apliquen a partir del proper enregistrament.

#### Idiomes compatibles

La Captura de veu pot transcriure parla en els idiomes següents. Alguns dispositius admeten menys idiomes, i els idiomes disponibles poden canviar amb les actualitzacions d'iOS. Si el teu idioma no està disponible, pots gravar àudio igualment sense transcripció.

- Bangla
- Cantonès
- Xinès
- Anglès
- Francès
- Alemany
- Gujarati
- Hindi
- Italià
- Japonès
- Kannada
- Caixmiri
- Coreà
- Maithili
- Malaiàlam
- Marathi
- Nepalès
- Odia
- Portuguès
- Panjabi
- Espanyol
- Tàmil
- Telugu
- Urdú

### Ubicacions de captura

Les ubicacions de captura determinen on la Captura ràpida desa el teu text. Una ubicació de captura pot:

- Crear una nota nova en una carpeta seleccionada, amb una plantilla opcional i un nom de nota personalitzat.
- Afegir o anteposar el text a la teva nota diària.
- Afegir o anteposar el text a una nota marcada.
- Afegir o anteposar el text a una altra nota que seleccionis.

Per crear una ubicació de captura:
1. Obre la Captura ràpida.
2. Toca la ubicació de captura a la part superior de la pantalla.
3. Toca el botó més (+).
4. Selecciona un comportament i configura les opcions opcionals.
5. Toca **Desa**.

També pots utilitzar **Obrir nota després de la captura** per escollir si Obsidian obre la nota de destinació després de desar la captura.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Plantilles de Captura ràpida

Pots aplicar una plantilla per formatar el text capturat. Les plantilles de Captura ràpida admeten els marcadors de posició següents:

| Marcador de posició | Descripció |
| --- | --- |
| `{{content}}` | Text capturat |
| `{{date}}` | Data actual |
| `{{time}}` | Hora actual |
| `{{latitude}}` | Latitud actual |
| `{{longitude}}` | Longitud actual |
| `{{shortAddress}}` | Format curt de l'adreça actual |
| `{{fullAddress}}` | Adreça actual completa |
| `{{googleMapsLink}}` | Enllaç de Google Maps a la ubicació actual |
| `{{appleMapsLink}}` | Enllaç d'Apple Maps a la ubicació actual |
| `{{openStreetMapLink}}` | Enllaç d'OpenStreetMap a la ubicació actual |

Per configurar un widget de Captura ràpida per a una ubicació de captura específica, utilitza els passos a [[#Personalitzar widgets]]. Els widgets de la pantalla d'inici poden mostrar múltiples ubicacions de captura.

![[ios-quick-capture-widget.png|400]]

## Dreceres

Obsidian s'integra amb l'aplicació Dreceres d'Apple, permetent-te crear automatitzacions potents. Les dreceres disponibles inclouen:

- **Captura ràpida** — Obre la Captura ràpida utilitzant una ubicació de captura configurada
- **Obrir marcador** - Obre una nota marcada de la teva cambra forta
- **Obrir nota nova** — Crea una nota nova a la teva cambra forta
- **Obrir la nota diària** — Salta directament a la nota diària d'avui
- **Capturar a la nota diària** — Afegeix o antepon text a la nota diària sense obrir l'aplicació Obsidian
- **Capturar al marcador** — Afegeix o antepon text a una nota marcada sense obrir l'aplicació Obsidian
- **Obtenir nota marcada** — Obté el text d'una nota marcada
- **Obtenir nota diària** — Obté el text d'una nota diària
- **Cercar a la cambra forta** — Cerca una paraula clau a la teva cambra forta
- **Marcar enllaç** — Afegeix un enllaç web als teus marcadors
- **Obrir Obsidian** — Obre Obsidian

Les dreceres de captura són especialment útils per a la presa ràpida de notes, ja que et permeten afegir contingut a una nota en segon pla.

## Full de compartir

El full de compartir d'Obsidian et permet capturar contingut de pàgines web. També funciona amb aplicacions com YouTube i altres xarxes socials.

> [!note]
> - El full de compartir natiu està disponible a iOS i iPadOS 18 i versions posteriors.
> - Les funcionalitats del full de compartir descrites en aquesta secció requereixen Obsidian 1.13.0 o posterior.

Utilitza el full de compartir per enviar ràpidament contingut d'una altra aplicació a Obsidian:
1. En una altra aplicació, toca el botó **Compartir**.
2. Selecciona **Obsidian**.
3. Escull una ubicació.
4. Revisa o edita el contingut capturat.
5. Toca **Desa**.

![[ios-share-sheet-extension.png|400]]

### Ubicacions

Les ubicacions et permeten decidir on ha d'anar el contingut compartit abans de desar-lo.

Les ubicacions poden capturar a:
- **Nota nova** — Crea una nota nova en una cambra forta o carpeta.
- **Nota diària** — Afegeix o antepon contingut a la nota diària d'avui.
- **Nota marcada** — Afegeix o antepon contingut a una nota marcada.
- **Nota** — Escull una nota existent a la teva cambra forta.
- **Marcador nou** — Desa una URL compartida als marcadors d'Obsidian.

![[ios-share-sheet-locations.png|400]]

### Personalitzar ubicacions

Pots crear ubicacions per a fluxos de treball habituals, com ara desar articles a una safata d'entrada, afegir cites a la teva nota diària o afegir enllaços als marcadors.

Per personalitzar les ubicacions:

1. Obre Obsidian des del full de compartir d'iOS.
2. Toca la ubicació actual a la barra d'eines.
3. Toca el botó **+** per crear una ubicació nova, o selecciona una ubicació existent per editar-la.
4. Escull la cambra forta, el comportament i les opcions opcionals.

Depenent del tipus de `Comportament`, pots configurar opcions com ara:
- Carpeta
- Plantilla
- Grup de marcadors
- Posició d'afegir o anteposar
- Si els enllaços compartits capturen el **Text complet** o només la **URL**

![[ios-share-sheet-add-location.png|400]]

### Utilitzar una plantilla en compartir

Pots utilitzar una plantilla quan comparteixes contingut des del full de compartir. Les plantilles et permeten formatar el contingut web capturat amb detalls com el títol de la pàgina, l'autor, el lloc web d'origen i la data de publicació.

Per configurar una ubicació amb una plantilla:

1. Obre Obsidian des del full de compartir d'iOS.
2. Toca la ubicació actual a la barra d'eines.
3. Toca el botó **+** per crear una ubicació nova.
4. Introdueix un nom per a la ubicació.
5. Selecciona una cambra forta.
6. Estableix el **Comportament** a **Nota nova**.
7. A la secció **Opcional**, toca **Plantilla**.
8. Selecciona una nota de la teva cambra forta per utilitzar-la com a plantilla.
9. Toca **Desa** per desar la ubicació.

![[ios-share-sheet-set-template.png|400]]

Quan comparteixes un enllaç utilitzant aquesta ubicació, Obsidian aplica primer la plantilla i després afegeix el contingut compartit.

Marcadors de posició de plantilla compatibles:

| Marcador de posició | Descripció |
| --- | --- |
| `{{author}}` | Autor de l'article |
| `{{description}}` | Descripció o resum de l'article |
| `{{domain}}` | Nom de domini del lloc web |
| `{{favicon}}` | URL de la icona del lloc web |
| `{{image}}` | URL de la imatge principal de l'article |
| `{{published}}` | Data de publicació de l'article, utilitzant el format de data per defecte |
| `{{published: YYYY-MM-DD}}` | Data de publicació utilitzant un format de data personalitzat |
| `{{site}}` | Nom del lloc web |
| `{{title}}` | Títol de l'article |
| `{{url}}` | URL de l'article |
| `{{wordCount}}` | Nombre total de paraules del contingut extret |

També pots utilitzar els marcadors de posició estàndard de data i hora de les plantilles:

| Marcador de posició | Descripció |
| --- | --- |
| `{{date}}` | Data actual |
| `{{date: YYYY-MM-DD}}` | Data actual amb un format personalitzat |
| `{{time}}` | Hora actual |
| `{{time: HH:mm}}` | Hora actual amb un format personalitzat |

## Integració amb Siri

Pots utilitzar ordres de veu de Siri per interactuar amb Obsidian:

- "Captura amb Obsidian"
- "Captura a Obsidian"
- "Obre la meva nota diària a Obsidian"
- "Cerca a Obsidian"

## Integració amb Spotlight

Quan cerques "Obsidian" al Spotlight d'iOS, veuràs accions ràpides:
- Nota nova
- Cerca
- Nota diària

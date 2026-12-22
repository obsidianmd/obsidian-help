---
permalink: share-sheet
description: Captura contingut de pàgines web i altres aplicacions a la teva volta d'Obsidian utilitzant el full de compartició.
---
El full de compartició d'Obsidian et permet capturar contingut de pàgines web. També funciona amb aplicacions com YouTube i altres xarxes socials.

## iOS

> [!note]
> - El full de compartició natiu està disponible a iOS i iPadOS 18 i versions posteriors.
> - Les funcions del full de compartició descrites en aquesta secció requereixen Obsidian 1.13.0 o posterior.

Utilitza el full de compartició per enviar ràpidament contingut d'una altra aplicació a Obsidian:

1. En una altra aplicació, toca el botó **Compartir**.
2. Selecciona **Obsidian**.
3. Escull una ubicació.
4. Revisa o edita el contingut capturat.
5. Toca **Desa**.

![[ios-share-sheet-extension.png#phone|300]]

### Ubicacions

Les ubicacions et permeten decidir on ha d'anar el contingut compartit abans de desar-lo.

Les ubicacions poden capturar a:

- **Nota nova** — Crear una nota nova en una cambra forta o carpeta.
- **Nota diària** — Afegir o anteposar contingut a la nota diària d'avui.
- **Nota marcada** — Afegir o anteposar contingut a una nota marcada.
- **Nota** — Escollir una nota existent a la teva cambra forta.
- **Marcador nou** — Desar un URL compartit als marcadors d'Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personalització d'ubicacions

Pots crear ubicacions per a fluxos de treball habituals, com desar articles a una safata d'entrada, afegir cites a la teva nota diària o afegir enllaços als marcadors.

Per personalitzar les ubicacions:

1. Obre Obsidian des del full de compartició d'iOS.
2. Toca la ubicació actual a la barra d'eines.
3. Toca el botó **+** per crear una ubicació nova, o selecciona una ubicació existent per editar-la.
4. Escull la cambra forta, el comportament i la configuració opcional.

Depenent del tipus de `Comportament`, pots configurar opcions com:

- Carpeta
- Plantilla
- Grup de marcadors
- Posició d'afegir o anteposar
- Si els enllaços compartits capturen el **Text complet** o només l'**URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Utilitzar una plantilla en compartir

Pots utilitzar una plantilla en compartir contingut des del full de compartició. Les plantilles et permeten formatar el contingut web capturat amb detalls com el títol de la pàgina, l'autor, el lloc web d'origen i la data de publicació.

Per configurar una ubicació amb una plantilla:

1. Obre Obsidian des del full de compartició d'iOS.
2. Toca la ubicació actual a la barra d'eines.
3. Toca el botó **+** per crear una ubicació nova.
4. Introdueix un nom per a la ubicació.
5. Selecciona una cambra forta.
6. Estableix **Comportament** a **Nota nova**.
7. A la secció **Opcional**, toca **Plantilla**.
8. Selecciona una nota de la teva cambra forta per utilitzar-la com a plantilla.
9. Toca **Desa** per desar la ubicació.

![[ios-share-sheet-set-template.png#phone|300]]

Quan comparteixis un enllaç utilitzant aquesta ubicació, Obsidian aplica primer la plantilla i després afegeix el contingut compartit.

Marcadors de posició compatibles per a plantilles:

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

També pots utilitzar marcadors de posició estàndard de plantilla per a data i hora:

| Marcador de posició | Descripció |
| --- | --- |
| `{{date}}` | Data actual |
| `{{date: YYYY-MM-DD}}` | Data actual utilitzant un format personalitzat |
| `{{time}}` | Hora actual |
| `{{time: HH:mm}}` | Hora actual utilitzant un format personalitzat |

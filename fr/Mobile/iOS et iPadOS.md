---
permalink: ios
localized: '2026-03-18'
aliases:
  - Obsidian pour iOS et iPadOS
---
L'application mobile Obsidian pour iOS et iPadOS apporte de puissantes capacités de prise de notes à votre iPhone et iPad. Vous pouvez la télécharger depuis l'[Apple App Store](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442).

Cette page couvre les fonctionnalités spécifiques à iOS, notamment les widgets, l'intégration de Siri et les Raccourcis.

## Synchronisation

Pour des informations sur la synchronisation des notes entre appareils, veuillez consulter [[Synchroniser vos notes entre appareils]].

## Widgets

Obsidian pour iOS propose plusieurs widgets pour effectuer des actions rapides sur votre coffre.

> [!note] Note
> Les widgets sont disponibles sur iOS et iPadOS 18 et versions ultérieures.
> Les widgets ne sont pas disponibles lorsque l'option « Exiger Face ID » est utilisée pour déverrouiller l'application.

### Widgets de l'écran de verrouillage et du Centre de contrôle

Les widgets de l'écran de verrouillage et du Centre de contrôle vous permettent de :
- Ouvrir la capture rapide
- Créer une nouvelle note
- Ouvrir une note spécifique
- Ouvrir la note quotidienne
- Ouvrir la recherche
- Ouvrir Obsidian

### Widgets de l'écran d'accueil

Les widgets de l'écran d'accueil vous permettent de :
- Ouvrir la capture rapide
- Créer une note
- Afficher une note
- Ouvrir votre note quotidienne

### Personnaliser les widgets

Vous pouvez personnaliser les widgets selon votre flux de travail, par exemple en choisissant le coffre à utiliser ou en spécifiant une note particulière à ouvrir.

- **Widgets de l'écran d'accueil :** Appuyez longuement sur le widget, puis sélectionnez **Modifier le widget**.
- **Widgets de l'écran de verrouillage :** Appuyez longuement sur votre écran de verrouillage, touchez **Personnaliser**, sélectionnez l'écran de verrouillage, puis touchez le widget que vous souhaitez personnaliser.
- **Widgets du Centre de contrôle :** Ouvrez le Centre de contrôle, touchez le bouton **+** en haut à gauche pour commencer la modification, puis touchez le widget que vous souhaitez personnaliser.

Options de configuration du widget **Nouvelle note** :

![[ios-new-note-configuration.png|400]]

Options de configuration du widget **Afficher la note** :

![[ios-view-note-configuration.png|400]]

## Capture rapide

La capture rapide vous permet d'enregistrer du texte dans votre coffre depuis l'écran de verrouillage, le Centre de contrôle, les widgets de l'écran d'accueil ou les Raccourcis, sans attendre le chargement de votre coffre. Selon l'emplacement de capture sélectionné, la capture rapide peut créer une nouvelle note ou ajouter le texte à une note existante.

![[ios-quick-capture-view.png|400]]

> [!note] Note
> La capture rapide nécessite Obsidian 1.14 ou une version ultérieure et iOS ou iPadOS 26 ou une version ultérieure.

Pour capturer du texte :

1. Ajoutez le widget **Capture rapide** à votre écran de verrouillage, Centre de contrôle ou écran d'accueil.
2. Touchez le widget pour ouvrir la capture rapide.
3. Saisissez votre texte.
4. Pour modifier l'endroit où le texte sera enregistré, touchez l'emplacement de capture en haut de l'écran et sélectionnez un autre emplacement.
5. Touchez la coche pour enregistrer le texte.

**Note** : Si les activités en direct sont activées, la note de capture rapide apparaît également sur l'écran de verrouillage et, sur les modèles d'iPhone compatibles, dans la Dynamic Island. Touchez la barre ou l'activité en direct pour continuer la modification.

![[ios-quick-capture-live-activity.png|400]]

### Capture vocale

La capture vocale vous permet d'enregistrer une note vocale avec la capture rapide. Obsidian transcrit ce que vous dites en temps réel et peut enregistrer l'enregistrement audio dans votre coffre accompagné de la transcription.

Pour capturer une note vocale :

1. Ouvrez la capture rapide, puis touchez le bouton microphone dans le coin inférieur gauche. L'enregistrement démarre immédiatement.
2. Dictez votre note. La transcription apparaît dans la zone de texte au fur et à mesure que vous parlez, et vous pouvez la modifier à tout moment.
3. Touchez le bouton d'enregistrement en bas de l'écran pour mettre en pause, puis touchez-le à nouveau pour reprendre.
4. Touchez la coche pour enregistrer la transcription et l'enregistrement audio dans l'emplacement de capture sélectionné.

![[ios-voice-capture.png|400]]

Vous pouvez également démarrer un enregistrement directement depuis un widget. Lors de la personnalisation d'un widget de capture rapide, choisissez une action dans la section **Capture vocale**.

L'enregistrement continue si vous réduisez la capture rapide ou verrouillez votre appareil. Pendant l'enregistrement, l'écran de verrouillage et la Dynamic Island affichent la transcription en direct et un minuteur. Touchez le minuteur pour mettre en pause ou reprendre l'enregistrement.

![[ios-voice-capture-live-activity.png|400]]

#### Paramètres de la capture vocale

Pour modifier les paramètres de la capture vocale, touchez l'icône d'engrenage en haut de l'écran lorsque vous êtes dans la capture vocale.

- **Langue** : La langue utilisée pour la transcription. Voir [[#Langues prises en charge]]. Sélectionnez **Aucune** pour désactiver la transcription et enregistrer uniquement l'audio.
- **Microphone** : Le microphone utilisé pour l'enregistrement, comme le microphone intégré ou un casque connecté.
- **Enregistrer le fichier audio** : Si l'enregistrement doit être sauvegardé dans votre coffre.
- **Audio d'autres applications** : Ce qui se passe avec la musique ou autre audio en cours de lecture lorsque vous enregistrez : **Continuer la lecture**, **Baisser le volume** ou **Mettre en pause**. Les modifications s'appliquent à partir de votre prochain enregistrement.

#### Langues prises en charge

La capture vocale peut transcrire la parole dans les langues suivantes. Certains appareils prennent en charge moins de langues, et les langues disponibles peuvent changer avec les mises à jour d'iOS. Si votre langue n'est pas disponible, vous pouvez tout de même enregistrer l'audio sans transcription.

- Bengali
- Cantonais
- Chinois
- Anglais
- Français
- Allemand
- Gujarati
- Hindi
- Italien
- Japonais
- Kannada
- Cachemiri
- Coréen
- Maïthili
- Malayalam
- Marathi
- Népalais
- Odia
- Portugais
- Pendjabi
- Espagnol
- Tamoul
- Télougou
- Ourdou

### Emplacements de capture

Les emplacements de capture déterminent où la capture rapide enregistre votre texte. Un emplacement de capture peut :

- Créer une nouvelle note dans un dossier sélectionné, avec un modèle optionnel et un nom de note personnalisé.
- Ajouter le texte au début ou à la fin de votre note quotidienne.
- Ajouter le texte au début ou à la fin d'une note marquée comme signet.
- Ajouter le texte au début ou à la fin d'une autre note que vous sélectionnez.

Pour créer un emplacement de capture :
1. Ouvrez la capture rapide.
2. Touchez l'emplacement de capture en haut de l'écran.
3. Touchez le bouton plus (+).
4. Sélectionnez un comportement et configurez les paramètres optionnels.
5. Touchez **Enregistrer**.

Vous pouvez également utiliser **Ouvrir la note après la capture** pour choisir si Obsidian ouvre la note de destination après l'enregistrement de la capture.

![[ios-quick-capture-locations.png|400]]

![[ios-quick-capture-config.png|400]]

### Modèles de capture rapide

Vous pouvez appliquer un modèle pour formater le texte capturé. Les modèles de capture rapide prennent en charge les variables suivantes :

| Variable | Description |
| --- | --- |
| `{{content}}` | Texte capturé |
| `{{date}}` | Date actuelle |
| `{{time}}` | Heure actuelle |
| `{{latitude}}` | Latitude actuelle |
| `{{longitude}}` | Longitude actuelle |
| `{{shortAddress}}` | Forme abrégée de l'adresse actuelle |
| `{{fullAddress}}` | Adresse actuelle complète |
| `{{googleMapsLink}}` | Lien Google Maps vers l'emplacement actuel |
| `{{appleMapsLink}}` | Lien Apple Maps vers l'emplacement actuel |
| `{{openStreetMapLink}}` | Lien OpenStreetMap vers l'emplacement actuel |

Pour configurer un widget de capture rapide pour un emplacement de capture spécifique, utilisez les étapes décrites dans [[#Personnaliser les widgets]]. Les widgets de l'écran d'accueil peuvent afficher plusieurs emplacements de capture.

![[ios-quick-capture-widget.png|400]]

## Raccourcis

Obsidian s'intègre avec l'application Raccourcis d'Apple, vous permettant de créer de puissantes automatisations. Les raccourcis disponibles incluent :

- **Capture rapide** — Ouvrir la capture rapide en utilisant un emplacement de capture configuré
- **Ouvrir un signet** - Ouvrir une note marquée comme signet depuis votre coffre
- **Ouvrir une nouvelle note** — Créer une nouvelle note dans votre coffre
- **Ouvrir la note quotidienne** — Accéder directement à la note quotidienne du jour
- **Capturer dans la note quotidienne** — Ajouter du texte au début ou à la fin de la note quotidienne sans ouvrir l'application Obsidian
- **Capturer dans un signet** — Ajouter du texte au début ou à la fin d'une note marquée comme signet sans ouvrir l'application Obsidian
- **Obtenir la note marquée** — Récupère le texte d'une note marquée comme signet
- **Obtenir la note quotidienne** — Récupère le texte d'une note quotidienne
- **Rechercher dans le coffre** — Rechercher un mot-clé dans votre coffre
- **Ajouter un lien aux signets** — Ajouter un lien web à vos signets
- **Ouvrir Obsidian** — Ouvre Obsidian

Les raccourcis de capture sont particulièrement utiles pour la prise de notes rapide, car ils vous permettent d'ajouter du contenu à une note en arrière-plan.

## Feuille de partage

La feuille de partage d'Obsidian vous permet de capturer du contenu depuis des pages web. Elle fonctionne également avec des applications comme YouTube et d'autres réseaux sociaux.

> [!note]
> - La feuille de partage native est disponible sur iOS et iPadOS 18 et versions ultérieures.
> - Les fonctionnalités de la feuille de partage décrites dans cette section nécessitent Obsidian 1.13.0 ou une version ultérieure.

Utilisez la feuille de partage pour envoyer rapidement du contenu depuis une autre application vers Obsidian :
1. Dans une autre application, touchez le bouton **Partager**.
2. Sélectionnez **Obsidian**.
3. Choisissez un emplacement.
4. Vérifiez ou modifiez le contenu capturé.
5. Touchez **Enregistrer**.

![[ios-share-sheet-extension.png|400]]

### Emplacements

Les emplacements vous permettent de décider où le contenu partagé doit aller avant de l'enregistrer.

Les emplacements peuvent capturer vers :
- **Nouvelle note** — Créer une nouvelle note dans un coffre ou un dossier.
- **Note quotidienne** — Ajouter du contenu au début ou à la fin de la note quotidienne du jour.
- **Note marquée comme signet** — Ajouter du contenu au début ou à la fin d'une note marquée comme signet.
- **Note** — Choisir une note existante dans votre coffre.
- **Nouveau signet** — Enregistrer une URL partagée dans les signets d'Obsidian.

![[ios-share-sheet-locations.png|400]]

### Personnaliser les emplacements

Vous pouvez créer des emplacements pour des flux de travail courants, comme enregistrer des articles dans une boîte de réception, ajouter des citations à votre note quotidienne ou ajouter des liens aux signets.

Pour personnaliser les emplacements :

1. Ouvrez Obsidian depuis la feuille de partage iOS.
2. Touchez l'emplacement actuel dans la barre d'outils.
3. Touchez le bouton **+** pour créer un nouvel emplacement, ou sélectionnez un emplacement existant pour le modifier.
4. Choisissez le coffre, le comportement et les paramètres optionnels.

Selon le type de `Comportement`, vous pouvez configurer des options telles que :
- Dossier
- Modèle
- Groupe de signets
- Position d'ajout au début ou à la fin
- Si les liens partagés capturent le **Texte complet** ou uniquement l'**URL**

![[ios-share-sheet-add-location.png|400]]

### Utiliser un modèle lors du partage

Vous pouvez utiliser un modèle lors du partage de contenu depuis la feuille de partage. Les modèles vous permettent de formater le contenu web capturé avec des détails tels que le titre de la page, l'auteur, le site source et la date de publication.

Pour configurer un emplacement avec un modèle :

1. Ouvrez Obsidian depuis la feuille de partage iOS.
2. Touchez l'emplacement actuel dans la barre d'outils.
3. Touchez le bouton **+** pour créer un nouvel emplacement.
4. Saisissez un nom pour l'emplacement.
5. Sélectionnez un coffre.
6. Définissez **Comportement** sur **Nouvelle note**.
7. Dans la section **Optionnel**, touchez **Modèle**.
8. Sélectionnez une note de votre coffre à utiliser comme modèle.
9. Touchez **Enregistrer** pour sauvegarder l'emplacement.

![[ios-share-sheet-set-template.png|400]]

Lorsque vous partagez un lien en utilisant cet emplacement, Obsidian applique d'abord le modèle, puis ajoute le contenu partagé.

Variables de modèle prises en charge :

| Variable | Description |
| --- | --- |
| `{{author}}` | Auteur de l'article |
| `{{description}}` | Description ou résumé de l'article |
| `{{domain}}` | Nom de domaine du site web |
| `{{favicon}}` | URL du favicon du site web |
| `{{image}}` | URL de l'image principale de l'article |
| `{{published}}` | Date de publication de l'article, utilisant le format de date par défaut |
| `{{published: YYYY-MM-DD}}` | Date de publication utilisant un format de date personnalisé |
| `{{site}}` | Nom du site web |
| `{{title}}` | Titre de l'article |
| `{{url}}` | URL de l'article |
| `{{wordCount}}` | Nombre total de mots dans le contenu extrait |

Vous pouvez également utiliser les variables de modèle standard pour la date et l'heure :

| Variable | Description |
| --- | --- |
| `{{date}}` | Date actuelle |
| `{{date: YYYY-MM-DD}}` | Date actuelle utilisant un format personnalisé |
| `{{time}}` | Heure actuelle |
| `{{time: HH:mm}}` | Heure actuelle utilisant un format personnalisé |

## Intégration de Siri

Vous pouvez utiliser les commandes vocales de Siri pour interagir avec Obsidian :

- « Capturer avec Obsidian »
- « Capturer dans Obsidian »
- « Ouvrir ma note quotidienne dans Obsidian »
- « Rechercher dans Obsidian »

## Intégration de Spotlight

Lorsque vous recherchez « Obsidian » dans Spotlight sur iOS, vous verrez des actions rapides :
- Nouvelle note
- Rechercher
- Note quotidienne

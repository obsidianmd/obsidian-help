---
permalink: share-sheet
description: Capturez du contenu provenant de pages web et d'autres applications dans votre coffre Obsidian à l'aide de la feuille de partage.
---
La feuille de partage d'Obsidian vous permet de capturer du contenu depuis des pages web. Elle fonctionne également avec des applications comme YouTube et d'autres réseaux sociaux.

## iOS

> [!note]
> - La feuille de partage native est disponible sur iOS et iPadOS 18 et versions ultérieures.
> - Les fonctionnalités de la feuille de partage décrites dans cette section nécessitent Obsidian 1.13.0 ou version ultérieure.

Utilisez la feuille de partage pour envoyer rapidement du contenu depuis une autre application vers Obsidian :

1. Dans une autre application, appuyez sur le bouton **Partager**.
2. Sélectionnez **Obsidian**.
3. Choisissez un emplacement.
4. Vérifiez ou modifiez le contenu capturé.
5. Appuyez sur **Sauvegarder**.

![[ios-share-sheet-extension.png#phone|300]]

### Emplacements

Les emplacements vous permettent de décider où le contenu partagé doit aller avant de le sauvegarder.

Les emplacements peuvent capturer vers :

- **Nouvelle note** — Créer une nouvelle note dans un coffre ou un dossier.
- **Note quotidienne** — Ajouter du contenu à la fin ou au début de la note quotidienne du jour.
- **Note en signet** — Ajouter du contenu à la fin ou au début d'une note marquée en signet.
- **Note** — Choisir une note existante dans votre coffre.
- **Nouveau signet** — Sauvegarder une URL partagée dans les signets d'Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personnaliser les emplacements

Vous pouvez créer des emplacements pour des flux de travail courants, comme sauvegarder des articles dans une boîte de réception, ajouter des citations à votre note quotidienne ou ajouter des liens aux signets.

Pour personnaliser les emplacements :

1. Ouvrez Obsidian depuis la feuille de partage iOS.
2. Appuyez sur l'emplacement actuel dans la barre d'outils.
3. Appuyez sur le bouton **+** pour créer un nouvel emplacement, ou sélectionnez un emplacement existant pour le modifier.
4. Choisissez le coffre, le comportement et les paramètres optionnels.

Selon le type de `Comportement`, vous pouvez configurer des options telles que :

- Dossier
- Modèle
- Groupe de signets
- Position d'ajout en fin ou en début
- Si les liens partagés capturent le **Texte complet** ou uniquement l'**URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Utiliser un modèle lors du partage

Vous pouvez utiliser un modèle lors du partage de contenu depuis la feuille de partage. Les modèles vous permettent de formater le contenu web capturé avec des détails tels que le titre de la page, l'auteur, le site source et la date de publication.

Pour configurer un emplacement avec un modèle :

1. Ouvrez Obsidian depuis la feuille de partage iOS.
2. Appuyez sur l'emplacement actuel dans la barre d'outils.
3. Appuyez sur le bouton **+** pour créer un nouvel emplacement.
4. Saisissez un nom pour l'emplacement.
5. Sélectionnez un coffre.
6. Définissez **Comportement** sur **Nouvelle note**.
7. Dans la section **Optionnel**, appuyez sur **Modèle**.
8. Sélectionnez une note de votre coffre à utiliser comme modèle.
9. Appuyez sur **Sauvegarder** pour sauvegarder l'emplacement.

![[ios-share-sheet-set-template.png#phone|300]]

Lorsque vous partagez un lien en utilisant cet emplacement, Obsidian applique d'abord le modèle, puis ajoute le contenu partagé.

Variables de modèle prises en charge :

| Variable | Description |
| --- | --- |
| `{{author}}` | Auteur de l'article |
| `{{description}}` | Description ou résumé de l'article |
| `{{domain}}` | Nom de domaine du site web |
| `{{favicon}}` | URL du favicon du site web |
| `{{image}}` | URL de l'image principale de l'article |
| `{{published}}` | Date de publication de l'article, selon le format de date par défaut |
| `{{published: YYYY-MM-DD}}` | Date de publication avec un format de date personnalisé |
| `{{site}}` | Nom du site web |
| `{{title}}` | Titre de l'article |
| `{{url}}` | URL de l'article |
| `{{wordCount}}` | Nombre total de mots dans le contenu extrait |

Vous pouvez également utiliser les variables de modèle standard pour la date et l'heure :

| Variable | Description |
| --- | --- |
| `{{date}}` | Date actuelle |
| `{{date: YYYY-MM-DD}}` | Date actuelle avec un format personnalisé |
| `{{time}}` | Heure actuelle |
| `{{time: HH:mm}}` | Heure actuelle avec un format personnalisé |

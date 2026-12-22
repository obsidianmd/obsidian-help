---
permalink: android
localized: '2026-03-18'
aliases:
  - Obsidian pour Android
---
L'application mobile Obsidian pour Android apporte de puissantes capacités de prise de notes à votre appareil Android. Vous pouvez la télécharger depuis [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) ou sous forme de [fichier APK](https://obsidian.md/download).
Elle prend en charge les versions Android 6.0 et supérieures.

Cette page couvre les fonctionnalités spécifiques à Android, notamment les widgets, les tuiles de Réglages rapides et les raccourcis.

## Synchronisation

Pour synchroniser vos notes avec Obsidian sur Android, consultez [[Synchroniser vos notes entre appareils]].

## Emplacement du coffre

Lorsque vous lancez Obsidian sur Android, il vous sera demandé de choisir où vos données de coffre doivent être stockées. Vous pouvez choisir le **stockage de l'appareil** (recommandé) ou le **stockage de l'application**.

### Stockage de l'appareil

Avec l'option **stockage de l'appareil**, vos données sont stockées dans un emplacement partagé sur votre appareil. Cela permet à votre coffre Obsidian d'être accessible par d'autres applications et services, comme des outils de [[Synchroniser vos notes entre appareils|synchronisation]] tiers.

C'est l'option recommandée car elle offre une meilleure compatibilité avec les outils de synchronisation et garantit la persistance de vos données même si vous désinstallez l'application. Cependant, cette option nécessite des permissions supplémentaires pour accéder aux fichiers de votre appareil.

En raison des limitations d'Android, Obsidian demandera l'accès « Tous les fichiers » pour fonctionner de manière fiable. Google recommande cela pour les applications comme Obsidian qui sont considérées comme des « applications de gestion de documents ». [En savoir plus](https://developer.android.com/training/data-storage/manage-all-files).

L'application n'utilise cette permission que pour vous aider à accéder à vos données sur votre appareil. Vos données ne nous sont jamais accessibles. Pour en savoir plus sur la façon dont nous protégeons vos données et assurons votre confidentialité, visitez notre [page Sécurité](https://obsidian.md/security).

### Stockage de l'application

Avec l'option **stockage de l'application**, vos données sont stockées dans le stockage privé de l'application Obsidian. Cela isole vos données des autres applications pour une confidentialité accrue.

C'est une bonne option si vous n'utilisez aucun outil de synchronisation externe et préférez un cloisonnement plus strict au niveau de l'application pour vos notes.

Avec cette option, vous pouvez utiliser [[Introduction à Obsidian Sync|Obsidian Sync]] et des modules de synchronisation tiers disponibles via les [[Modules complémentaires]], mais vous ne pouvez pas utiliser des outils comme Syncthing qui reposent sur un stockage partagé.

> [!warning] La désinstallation d'Obsidian supprimera vos notes locales si vous utilisez le stockage de l'application
> Si vous utilisez l'option **Stockage de l'application**, les données locales de votre coffre seront supprimées si vous désinstallez l'application. Les données de votre coffre Obsidian sur d'autres appareils ne seront pas supprimées.

## Widgets

Obsidian pour Android propose plusieurs options de widgets pour accéder rapidement à vos coffres et notes depuis votre écran d'accueil. Les widgets disponibles incluent :

- **Voir la note** — Affiche une note et son contenu sur votre écran d'accueil. Le widget effectue le rendu du formatage Markdown courant, masque les métadonnées et se limite à 500 lignes. Appuyez sur le widget pour ouvrir la note sélectionnée.
- **Nouvelle note** — Créer une nouvelle note dans un coffre.
- **Note quotidienne** — Ouvrir la note quotidienne du jour.
- **Rechercher** — Ouvrir la recherche dans un coffre.
- **Ouvrir Obsidian** — Lancer l'application Obsidian.

### Ajouter un widget

1. Appuyez longuement sur une zone vide de votre écran d'accueil.
2. Sélectionnez **Widgets**.
3. Trouvez Obsidian, puis sélectionnez le widget que vous souhaitez ajouter.

> [!note] Note
> Les widgets Obsidian peuvent être redimensionnés et leur taille par défaut est de 2x1. Pour redimensionner un widget, appuyez longuement dessus, puis faites glisser les poignées de redimensionnement.

Vous pouvez ajouter plusieurs widgets du même type pour ouvrir différentes notes ou lancer différentes recherches.

### Personnaliser les widgets

Pour configurer un widget, appuyez longuement dessus sur votre écran d'accueil, puis sélectionnez **Modifier** ou **Configurer**.

> [!note] Note
> Lors de la sélection d'un coffre, choisissez-en un dans la liste, ou sélectionnez **Coffre actuellement ouvert** pour utiliser le coffre qui est ouvert lorsque vous utilisez le widget.
>
> **Coffre actuellement ouvert** est disponible pour les widgets Nouvelle note, Note quotidienne et Rechercher.
>
> ![[android-currently-open-vault-selection.png|400]]

Options de configuration du widget **Voir la note** :

![[android-view-note-configuration.png|400]]

Options de configuration du widget **Nouvelle note** :

![[android-new-note-configuration.png|400]]

Options de configuration du widget **Note quotidienne** :

![[android-daily-note-configuration.png|400]]

Options de configuration du widget **Rechercher** :

![[android-search-configuration.png|400]]

> [!note] Mise à niveau depuis une version antérieure
> Les widgets créés dans une version antérieure peuvent afficher **Appuyez pour ouvrir Obsidian une fois pour mettre à jour**. Ouvrez Obsidian pour terminer leur mise à jour.

## Tuiles de Réglages rapides

Nécessite Android 7.0 ou supérieur.

Ajoutez une tuile de Réglages rapides Obsidian pour un accès rapide à l'application depuis votre panneau de notifications.

- **Ouvrir une note** — Ouvrir une note spécifique.
- **Nouvelle note** — Créer une nouvelle note.
- **Note quotidienne** — Ouvrir la note quotidienne du jour.
- **Rechercher** — Ouvrir la recherche.
- **Ouvrir Obsidian** — Lancer l'application Obsidian.

> [!note] Note
> Vous ne pouvez ajouter qu'une seule tuile de Réglages rapides de chaque type.

Les tuiles utilisent les mêmes options que les widgets correspondants. La tuile **Ouvrir une note** inclut **Coffre**, **Note** et **Ouvrir dans**, mais pas les options d'affichage de la vue de note.

### Ajouter une tuile

1. Ouvrez votre panneau de notifications, généralement en faisant glisser vers le bas depuis votre barre d'état. Vous devrez peut-être faire glisser une fois de plus pour voir plus d'options.
2. Sélectionnez **Modifier** dans les tuiles de Réglages rapides.
3. Trouvez une tuile Obsidian, puis faites-la glisser à l'endroit souhaité.
4. Pour configurer une tuile, appuyez longuement dessus.

Les tuiles Nouvelle note, Note quotidienne et Rechercher fonctionnent dès que vous les ajoutez. Appuyer sur l'une d'elles exécute son action au lieu d'ouvrir sa configuration, en utilisant le coffre actuellement ouvert sauf si vous avez choisi un coffre spécifique. Supprimer une tuile efface ses paramètres.

![[android-tiles.png|400]]

## Raccourcis d'application

Nécessite Android 7.1 ou supérieur.

Obsidian fournit des raccourcis d'application accessibles de plusieurs manières :

- Appuyez longuement sur l'icône de l'application Obsidian.
- Faites glisser un raccourci vers votre écran d'accueil.
- Recherchez Obsidian dans votre lanceur.

Raccourcis disponibles :

- **Nouvelle note** — Créer une nouvelle note dans votre coffre.
- **Gérer les coffres** — Ouvrir le sélecteur de coffre pour changer de coffre.
- **Aujourd'hui** — Ouvrir la note quotidienne du jour. (Nécessite le module principal Notes quotidiennes)
- **Nouvelle note unique** — Créer une nouvelle note unique. (Nécessite le module principal Créateur de note unique)

![[android-app-shortcuts.png|400]]

> [!note] Note
> Les raccourcis dans Obsidian 1.11 ne sont pas configurables et seront remaniés dans les versions ultérieures pour offrir des options plus dynamiques adaptées à vos notes spécifiques.

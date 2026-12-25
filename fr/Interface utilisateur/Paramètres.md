---
permalink: settings
description: Découvrez comment personnaliser Obsidian via l'interface des Paramètres.
publish: true
mobile: true
aliases:
  - How to/Paramètres
localized: '2026-03-18'
---
Les paramètres vous permettent de personnaliser votre expérience Obsidian. Configurez les options générales, les préférences de l'éditeur, l'apparence, les raccourcis clavier, et gérez les modules principaux et complémentaires.

## Ouvrir les paramètres

### Bureau

Dans la [[Barre latérale#Ouvrir les barres latérales masquées|barre latérale]], sélectionnez **[[Paramètres]]** ![[lucide-cog.svg#icon]]. Vous pouvez également ouvrir les paramètres avec la [[Palette de commandes]].

### Mobile

Dans la barre latérale, sélectionnez **[[Paramètres]]** ![[lucide-cog.svg#icon]]. Les paramètres s'ouvrent dans un panneau superposé à l'application.

## Organisation des paramètres

Les paramètres sont organisés dans les catégories suivantes :

- **Options** — Paramètres principaux de l'application incluant [[#Général]], [[#Éditeur]], [[#Fichiers et liens]], [[#Apparence]], [[#Interface]] et [[#Raccourcis clavier]].
- **[[Modules principaux]]** — Modules intégrés fournis avec Obsidian.
- **[[Modules complémentaires]]** — Modules tiers installés depuis la communauté.

## Général

La page Général contient les informations de version, les paramètres de mise à jour, les préférences de langue et la gestion du compte.

### Version et mises à jour

Consultez votre version actuelle d'Obsidian et la version du programme d'installation en haut de la page. Sélectionnez **Rechercher les mises à jour** pour rechercher manuellement de nouvelles versions, ou sélectionnez **[Lire le journal des modifications](<https://obsidian.md/changelog/>)** pour consulter les notes de version.

**Mises à jour automatiques**

Lorsque cette option est activée, Obsidian vérifie automatiquement les nouvelles versions et vous notifie lorsque des mises à jour sont disponibles.

**Recevoir les pré-versions**

Mise à jour automatique vers les dernières [[Versions en accès anticipé]]. Ces versions incluent de nouvelles fonctionnalités mais peuvent être moins stables.

> [!info]+ Licence Catalyst requise
> Cette option est uniquement disponible pour les utilisateurs disposant d'une [[Licence Catalyst]].

### Langue

Sélectionnez votre langue préférée pour l'interface d'Obsidian. Sélectionnez **[[Traductions|Apprendre comment ajouter une nouvelle langue à Obsidian]]** pour contribuer à une traduction.

### Aide

Sélectionnez **[[Accueil|Ouvrir]]** pour accéder aux ressources d'aide, incluant la documentation, les forums communautaires et les guides de dépannage.

### Compte

Gérez votre compte Obsidian et vos licences.

**Compte**

Consultez les informations de votre compte, incluant le nom d'utilisateur et l'adresse électronique. Sélectionnez **[Gérer](https://obsidian.md/account)** pour accéder aux paramètres du compte, ou sélectionnez **Se déconnecter** pour vous déconnecter de l'application.

**Licence Catalyst**

Consultez l'état de votre licence Catalyst. Si vous disposez d'une [[Licence Catalyst]] active, votre niveau de licence apparaît ici.

**Licence commerciale**

Si vous soutenez [Obsidian pour le travail](<https://obsidian.md/blog/free-for-work/>), sélectionnez **Activer** pour entrer une clé de licence commerciale, ou sélectionnez **[Acheter](https://obsidian.md/account/commercial)** pour acquérir une licence. Sélectionnez **[[Licence commerciale|En savoir plus]]** pour des informations sur les licences commerciales.

### Formats

Choisissez comment les dates et les heures s'affichent dans l'application, par exemple dans les [[Propriétés|propriétés]] de type date.

- **Format de date** — Définit l'affichage des dates. Par défaut, les dates suivent les paramètres régionaux de votre système.
- **Premier jour de la semaine** — Définit le jour où commence la semaine dans les calendriers. Ce paramètre est disponible uniquement sur ordinateur, car l'application mobile utilise le sélecteur de date du système.
- **Format horaire sur 24 heures** — Affiche les heures au format `14:00` au lieu de `2:00 PM`.
- **Chiffres** — Définit les chiffres utilisés dans les noms des notes quotidiennes, les modèles et les autres dates mises en forme. Ce paramètre apparaît lorsque votre langue utilise ses propres chiffres, comme l'arabe ou le bengali.

### Avancé

#### Alerter si le démarrage est plus long que prévu

Lorsque cette option est activée, Obsidian affiche une notification si le démarrage est inhabituellement lent. La notification inclut des informations de diagnostic sur la cause du délai. Sélectionnez l'icône du minuteur ![[lucide-timer.svg#icon]] à côté de ce paramètre pour [[Aide et support#Vérifier le temps de démarrage|vérifier votre temps de démarrage]].

#### Accélération matérielle

Active l'accélération matérielle. Utilise le GPU de la machine pour rendre l'affichage plus fluide. Si vous désactivez cette option, les performances de l'application peuvent être sévèrement dégradées mais cela peut résoudre certains problèmes rares.

## Éditeur

La page Éditeur contient les paramètres relatifs à la façon dont vous consultez et modifiez vos notes.

### Toujours focaliser sur les nouveaux onglets

Permet de basculer immédiatement dans un nouvel onglet lorsqu'on ouvre un lien.

### Mode par défaut pour les nouveaux onglets

La vue par défaut dans laquelle un nouvel onglet de fichier Markdown est ouvert. Les options incluent :

- **Lecture** — Affiche la note sans la syntaxe Markdown. Voir [[Vues et mode d'édition#Mode lecture|Mode lecture]].
- **Édition** — Applique la mise en forme Markdown au fur et à mesure de la saisie. Voir [[Vues et mode d'édition#Aperçu en direct|Aperçu en direct]].
- **Source** — Affiche toute la syntaxe Markdown. Voir [[Vues et mode d'édition#Mode source|Mode source]].

### Afficher le mode d'édition dans la barre d'état

Afficher le bouton de basculement du mode d'édition dans la [[Barre d'état|barre d'état]].

### Affichage

#### Titre intégré

Affiche le nom du fichier comme titre modifiable au sein du contenu du fichier. Le titre intégré fait office de titre dans Obsidian sans ajouter de titre à votre note.

#### Longueur de ligne lisible

Limiter la longueur maximale des lignes. Moins de contenu est affiché à l'écran, mais les longs blocs de texte sont plus lisibles.

#### Sauts de ligne stricts

Les spécifications Markdown ignorent les [[Syntaxe de mise en forme de base#Sauts de ligne|sauts de ligne]] simples en mode lecture. Désactivez cette option pour rendre les sauts de ligne simples visibles.

#### Propriétés dans les documents

Choisissez comment les [[Propriétés|propriétés]] sont affichées en haut des notes. Sélectionnez **source** pour afficher les propriétés en YAML brut.

#### Pliage des titres

[[Plier]] tout le contenu sous un titre en sélectionnant l'icône de pliage à côté de celui-ci.

### Pliage de l'indentation

[[Plier]] une partie de l'indentation, comme les listes, en sélectionnant l'icône de pliage.

#### Afficher les numéros de ligne

Affiche le numéro de ligne dans la marge.

#### Afficher les guides d'indentation

Affiche les lignes verticales pour relier entre elles les puces d'indentation de même niveau afin d'offrir un guide visuel.

#### De droite à gauche (RTL)

Définit la direction du texte des notes de droite à gauche (RTL).

#### Association automatique des crochets

Associe automatiquement entre eux les crochets et les guillemets.

#### Association automatique de la syntaxe Markdown

Associe automatiquement les symboles pour : gras, italique, code, etc.

#### Listes intelligentes

Prise en charge automatique de l'indentation des éléments des listes.

#### Utiliser des tabulations

Utiliser les tabulations pour indenter en appuyant sur la touche Tab. Désactivez cette option pour indenter avec 4 espaces.

#### Convertir automatiquement le HTML en Markdown

Convertir automatiquement le HTML en Markdown lors du collage et du glisser-déposer depuis des pages web.

Utilisez `Ctrl/Cmd+Maj+V` pour coller le HTML sans conversion.

### Comportement

#### Vérification orthographique

Active le correcteur orthographique. Sélectionnez l'icône d'engrenage pour supprimer les éléments enregistrés du dictionnaire personnalisé.

#### Langues du correcteur orthographique

**Windows et Linux :**

Sélectionne les langues que le correcteur orthographique doit vérifier. Sélectionnez l'icône plus (+) pour ajouter des langues. Pour supprimer une langue, sélectionnez le X à côté de celle-ci.

**macOS :**

Le correcteur orthographique natif détecte automatiquement la langue utilisée par le système d'exploitation.

#### Taille des tabulations

Nombre d'espaces auquel une tabulation équivaut.

### Avancé

#### Raccourcis clavier Vim

Permet d'utiliser les raccourcis clavier Vim en mode éditeur.

## Fichiers et liens

La page Fichiers et liens contient les paramètres de gestion des fichiers, des liens et du comportement du coffre.

### Emplacement par défaut de la nouvelle note

Indique où placer les nouvelles notes. Les options incluent :

- **Dossier du coffre** — Les notes sont créées à la racine de votre coffre.
- **Même dossier que le fichier actuel** — Les notes sont créées dans le même dossier que la note actuellement active.
- **Dans le dossier spécifié ci-dessous** — Les notes sont créées dans un dossier spécifique que vous choisissez.

Ce paramètre ne s'applique pas lorsqu'un [[Liens internes|lien interne]] inclut un chemin de dossier. Par exemple, créer `[[Projets/Trois lois du mouvement]]` crée la note dans le dossier `Projets` relatif à la racine du coffre.

### Modèle par défaut pour les nouvelles notes

Choisissez une note dont le contenu sera ajouté à chaque note vierge que vous créez, par exemple depuis la commande **Nouvelle note**, l'explorateur de fichiers, Canvas ou un lien vers une note qui n'existe pas encore. Les [[Notes quotidiennes]] et les [[Créateur de note unique|notes uniques]] utilisent leurs propres modèles.

### Emplacement par défaut des nouvelles pièces jointes

Où les [[Pièces jointes|pièces jointes]] nouvellement ajoutées sont placées. Les options incluent :

- **Dossier du coffre** — Les pièces jointes sont placées à la racine de votre coffre.
- **Dans le dossier spécifié ci-dessous** — Les pièces jointes sont placées dans un dossier spécifique que vous choisissez.
- **Même dossier que le fichier actuel** — Les pièces jointes sont placées dans le même dossier que la note actuellement active.
- **Dans le sous-dossier, sous le dossier actuel** — Les pièces jointes sont placées dans un sous-dossier du dossier de la note actuelle.

### Liens

#### Format des nouveaux liens

Quel format de liens insérer lors de la génération automatique de [[Liens internes|liens internes]]. Les options incluent :

- **Chemin le plus court si possible** — Utilise le chemin unique le plus court vers le fichier lié.
- **Chemin relatif au fichier** — Utilise un chemin relatif au fichier actuel.
- **Chemin absolu dans le coffre** — Utilise le chemin complet depuis la racine du coffre.

#### Mettre à jour automatiquement les liens internes

Lorsque cette option est activée, Obsidian met automatiquement à jour les liens internes lorsque vous renommez un fichier. Désactivez cette option pour être invité à mettre à jour les liens après un renommage.

#### Utiliser les liens wiki

Générer automatiquement des liens wiki pour les `[[liens]]` et `![[images]]` au lieu de liens et images Markdown. Désactivez cette option pour générer des liens Markdown à la place.

#### Afficher tous les types de fichiers

Afficher les fichiers de toute extension même si Obsidian ne peut pas les ouvrir nativement, afin que vous puissiez les lier et les voir dans l'explorateur de fichiers et le sélecteur rapide.

### Corbeille

#### Confirmer la suppression de fichier

Demander confirmation avant de supprimer un fichier.

#### Fichiers supprimés

Permet d'indiquer que faire des fichiers après les avoir supprimés. Les options incluent :

- **Déplacer vers la corbeille du système** — Les fichiers sont déplacés vers la corbeille de votre système d'exploitation.
- **Déplacer vers la corbeille Obsidian** — Les fichiers sont déplacés vers le dossier `.trash` de votre coffre.
- **Supprimer définitivement** — Les fichiers sont définitivement supprimés et ne peuvent pas être récupérés.

### Avancé

#### Fichiers exclus

Les fichiers exclus seront masqués dans la [[Rechercher|Recherche]], la [[Vue graphique]], et les mentions non liées ([[Rétroliens]] et [[Liens sortants]]), et moins visibles dans le [[Sélecteur rapide]] et les suggestions de liens. Sélectionnez **Gérer** pour configurer les fichiers exclus.

#### Modifier le dossier de configuration

Utiliser un [[Dossier de configuration|dossier de configuration]] différent de celui par défaut. Doit commencer par un point.

#### Autoriser les rappels URI

Activer l'utilisation de x-callback-url via x-success ou x-error lors du traitement des [[Obsidian URI|URI Obsidian]].

#### Reconstruire le cache du coffre

Reconstruit le [[Comment Obsidian stocke les données#Cache des métadonnées|cache des métadonnées]] du coffre. La reconstruction du cache peut prendre de quelques secondes à quelques minutes selon la taille de votre coffre. Sélectionnez **Reconstruire** pour lancer le processus.

## Apparence

La page Apparence contient les paramètres pour personnaliser l'aspect visuel d'Obsidian.

### Jeu de couleurs de base

Permet de choisir le jeu de couleurs par défaut d'Obsidian. Les options incluent :

- **Adapter au système** — Correspond au mode clair ou sombre de votre système d'exploitation.
- **Clair** — Utilise le mode clair.
- **Sombre** — Utilise le mode sombre.

### Couleur d'accentuation

Permet de choisir la couleur d'accentuation utilisée dans toute l'application. Sélectionnez le sélecteur de couleur ou l'icône de réinitialisation pour personnaliser.

### Thèmes

Gérez les [[Thèmes|thèmes]] installés et parcourez les thèmes de la communauté. Sélectionnez **Gérer** pour voir et installer des thèmes. Le menu déroulant affiche votre thème actuellement actif. L'icône de dossier ![[lucide-folder-open.svg#icon]] ouvre le dossier des thèmes dans votre [[Dossier de configuration|dossier de configuration]].

### Thèmes communautaires actuels

Affiche le nombre de thèmes communautaires que vous avez installés.

### Police

#### Police de l'interface

Définit la police de base utilisée dans Obsidian. Sélectionnez **Gérer** pour choisir une police personnalisée ou entrer un nom de police.

#### Police de texte

Définit la police pour les modes édition et lecture. Sélectionnez **Gérer** pour choisir une police personnalisée ou entrer un nom de police.

#### Police monospace

Définit la police pour des textes tels que des blocs de code et des métadonnées. Sélectionnez **Gérer** pour choisir une police personnalisée ou entrer un nom de police.

#### Taille de police

Définit la taille de police en pixels utilisée dans les modes édition et lecture. Sélectionnez **−** ou **+** pour modifier la taille.

La taille de la police est enregistrée séparément sur chaque appareil et n'est pas synchronisée via [[Introduction à Obsidian Sync|Obsidian Sync]]. Sur mobile, le texte et les éléments d'interface s'adaptent également à la taille de texte préférée de votre système, y compris les tailles d'accessibilité.

#### Réglage rapide de la taille de police

Ajuster la taille de la police avec `Ctrl+Défilement` (Windows/Linux) ou `Cmd+Défilement` (macOS), ou en utilisant le geste de pincement sur le pavé tactile. Vous pouvez également utiliser **Augmenter la taille de la police** et **Diminuer la taille de la police** dans la [[Palette de commandes]], ou leur attribuer des [[Raccourcis clavier|raccourcis clavier]].

### Avancé

#### Icône d'app personnalisée

Définit une icône personnalisée pour l'app. Sélectionnez **Choisir** pour sélectionner un fichier d'icône (`.icns`, `.ico`, `.png`, ou `.svg`). En savoir plus sur les [[Apparence#Icône d'application personnalisée|icônes d'application personnalisées]].

#### Transparence de la fenêtre

Activer l'effet de translucidité pour renforcer la sensation de profondeur. Fonctionne mieux avec le mode sombre. Non pris en charge sur Linux.

> [!info]+ macOS uniquement
> Cette fonctionnalité est principalement conçue pour macOS. En savoir plus sur la [[Apparence#Translucidité|translucidité]].

### Extraits de CSS

Gérez et consultez les [[Extraits CSS|extraits CSS]] stockés dans votre coffre. Les extraits CSS sont stockés dans `/vault/.obsidian/snippets/`. Sélectionnez l'icône d'actualisation pour recharger les extraits, ou l'icône de dossier ![[lucide-folder-open.svg#icon]] pour ouvrir le dossier des extraits.

## Interface

La page Interface contient les paramètres des éléments de l'application qui entourent vos notes.

### Afficher la barre de titre des onglets

Affiche l'entête en haut de chaque onglet.

### Afficher le ruban

Affiche la barre d'outils verticale sur le côté de la fenêtre. Le ruban est masqué dans les nouveaux coffres. En savoir plus sur le [[Ruban|ruban]].

### Configuration du menu du ruban

Configure les commandes apparaissant dans le menu du ruban. Sur ordinateur, ce paramètre apparaît lorsque **Afficher le ruban** est activé. Sur mobile, il apparaît sur les tablettes et sur les téléphones où l'**Interface native** est désactivée.

> [!info]+ Configuration du ruban sur mobile
> Sur mobile, la personnalisation du ruban fonctionne différemment. Voir [[Ruban#Mobile|Personnalisation du ruban sur mobile]] pour plus de détails.

### Mobile

#### Interface native

Utilisez les boutons, les menus et les boîtes de dialogue de votre système. Ce paramètre est activé par défaut sur les téléphones équipés d'iOS 26 ou d'Android 12, ou d'une version ultérieure de ces systèmes. En savoir plus sur l'[[Application mobile#Interface native|interface native]].

#### Plein écran

Permet de masquer automatiquement les éléments de l’interface pendant la lecture. Sur les téléphones uniquement.

#### Navigation flottante

Permet de faire flotter les boutons de navigation au-dessus du contenu au lieu d’être ancrés. Avec l'interface native, les boutons flottent toujours et ce paramètre est masqué.

#### Navigation

Choisissez les boutons à afficher en bas de l’écran. Ce paramètre est disponible sur les téléphones où l'**Interface native** est activée, à l'exception de l'iPhone Duo. Découvrez comment [[Navigation#Barre de navigation|personnaliser la barre de navigation]].

#### Barre d’outils de l’éditeur

Choisissez les boutons à afficher au-dessus du clavier. Découvrez comment [[Clavier#Personnaliser la barre d'outils de l'éditeur|personnaliser la barre d’outils de l’éditeur]].

#### Commandes de l’éditeur

Choisissez les commandes qui apparaissent en premier sous **Commandes** dans la barre d’outils de l’éditeur. Découvrez comment [[Clavier#Personnaliser la liste de commandes|personnaliser la liste de commandes]].

#### Commande de balayage vers le bas

Choisissez la commande exécutée lorsque vous balayez l'écran vers le bas depuis le haut de l'écran. En savoir plus sur la [[Application mobile#Commande par glissement vers le bas|commande de balayage vers le bas]].

### Avancé

#### Niveau de zoom

Contrôler le niveau global du zoom de l'application. Ajustez à l'aide du curseur.

#### Menus natifs

Les menus dans toute l'application correspondront au système d'exploitation. Ils ne seront pas affectés par votre thème.

#### Style du cadre des fenêtres

Détermine le style de la barre de titre des fenêtres d'Obsidian. Nécessite un redémarrage complet pour prendre effet. Les options incluent :

- **Cadre Obsidian** — Utilise le cadre de fenêtre personnalisé d'Obsidian.
- **Cadre natif** — Utilise le cadre de fenêtre par défaut de votre système d'exploitation.
- **Cadre masqué** — Masque complètement la barre de titre.

#### Ouvrir les paramètres dans une nouvelle fenêtre

Ouvrir les paramètres dans leur propre fenêtre au lieu de les intégrer à l’application.

## Raccourcis clavier

La page [[Raccourcis clavier]] vous permet de consulter, définir et personnaliser les [[Raccourcis d'édition|raccourcis clavier]] pour les commandes dans Obsidian.

Utilisez la barre de recherche pour filtrer les commandes, et sélectionnez l'icône de filtre pour afficher uniquement les commandes avec des raccourcis clavier assignés. Pour ajouter un raccourci clavier, sélectionnez l'icône plus (+) à côté d'une commande. Pour supprimer un raccourci clavier, sélectionnez l'icône X à côté de la combinaison de touches.

## Modules principaux

Les [[Modules principaux]] sont des modules intégrés fournis avec Obsidian. Chaque module ajoute des fonctionnalités spécifiques à l'application.

Pour activer ou désactiver un module principal, sélectionnez le bouton à bascule à côté du nom du module. Sélectionnez l'icône plus ![[lucide-plus-circle.svg#icon]] pour voir les [[Raccourcis clavier]] du module. Sélectionnez l'icône de paramètres ![[lucide-settings.svg#icon]] pour ouvrir la page de paramètres du module.

Utilisez la barre de recherche pour filtrer les modules par nom.

## Modules complémentaires

Les [[Modules complémentaires]] sont des modules tiers créés par la communauté Obsidian. Parcourez et installez des modules en sélectionnant **Parcourir**.

### Mode restreint

Le [[Sécurité des plugins#Mode restreint|mode restreint]] désactive tous les modules complémentaires pour des raisons de sécurité. Sélectionnez **Activer et recharger** pour activer le mode restreint.

### Modules actuels

Affiche le nombre de modules complémentaires que vous avez installés. Sélectionnez **Rechercher les mises à jour** pour rechercher des mises à jour de modules.

### Modules installés

Consultez et gérez vos modules complémentaires installés. Utilisez la barre de recherche pour filtrer les modules par nom. Chaque module dispose d'icônes pour les paramètres, les raccourcis clavier, le financement, la désinstallation, et d'un bouton à bascule pour l'activer ou le désactiver.

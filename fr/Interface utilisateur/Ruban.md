---
permalink: ribbon
description: 'Découvrez comment utiliser le ruban, un espace dédié aux commandes courantes dans Obsidian, et comment le personnaliser sur ordinateur et mobile.'
publish: true
mobile: true
localized: '2026-03-18'
---
Le ruban fonctionne comme un espace pour les commandes courantes dans Obsidian.

Sur ordinateur, il est situé dans la [[Barre latérale#Ouvrir les barres latérales masquées|barre latérale gauche]] et reste visible même lorsque la barre latérale gauche est fermée. Les nouveaux coffres masquent le ruban sur ordinateur. Pour l'activer, voir [[#Afficher le ruban]].

Sur les tablettes, il est situé à gauche, comme sur ordinateur, lorsque **Afficher le ruban** est activé. Sur les téléphones, la [[Navigation#Barre de navigation|barre de navigation]] remplace le ruban. Vous pouvez y ajouter des boutons pour les commandes que vous utilisez le plus souvent.

## Actions

Chaque action est représentée par une icône dans le ruban. Le survol de ces icônes affiche une infobulle, tandis que leur sélection active l'action associée. Sur tablette, vous pouvez appuyer sur ces icônes pour les activer.

Lorsque le ruban est masqué, vous pouvez exécuter la plupart de ses actions depuis la [[Palette de commandes]]. Le sélecteur de coffre, l'aide et les [[Paramètres]] se trouvent dans le [[Gérer les coffres|Profil du coffre]] en bas de la barre latérale gauche.

## Personnaliser le ruban

La disposition personnalisée de votre ruban est mémorisée entre les sessions. Elle se synchronise avec les autres appareils et l'application mobile lorsque les paramètres de l'application (dans les fichiers `workspace.json` et `workspace-mobile.json`) sont synchronisés.

### Ordinateur

Sur la version de bureau, vous pouvez personnaliser le ruban comme suit :

- Réorganisez l'ordre des actions du ruban en glissant-déposant les icônes.
- Pour masquer des actions spécifiques, faites un clic droit sur un espace vide dans le ruban et décochez les actions que vous souhaitez masquer.

#### Masquer le ruban

Vous pouvez masquer le ruban de plusieurs façons :

- Faites un clic droit sur le ruban et sélectionnez **Masquer le ruban**.
- Dans le menu de l'application, sélectionnez **Affichage** → **Ruban**.
- Ouvrez **[[Paramètres]]** → **Interface** et désactivez **Afficher le ruban**.

#### Afficher le ruban

Pour afficher le ruban sur le côté gauche de la fenêtre, utilisez l'une de ces méthodes :

- Dans le menu de l'application, sélectionnez **Affichage** → **Ruban**.
- Faites un clic droit sur le bouton de la barre latérale gauche ![[obsidian-icon-side-bar-left.svg#icon]] et sélectionnez **Ruban**.
- Ouvrez **[[Paramètres]]** → **Interface** et activez **Afficher le ruban**.

> [!tip] CSS personnalisé
> Si vous utilisez un thème communautaire ou du CSS personnalisé, assurez-vous qu'il ne masque pas le ruban via des règles de style personnalisées.

### Tablettes

1. Ouvrez **[[Paramètres]] → Interface → Configuration du menu du ruban**.
2. Faites glisser ![[lucide-menu.svg#icon]] pour déplacer une action, ou sélectionnez ![[lucide-x.svg#icon]] pour la masquer.
3. Pour afficher une action masquée, sélectionnez-la dans **Autres éléments du ruban**.

---
permalink: ribbon
description: 'Découvrez comment utiliser le ruban, un espace dédié aux commandes courantes dans Obsidian, et comment le personnaliser sur ordinateur et mobile.'
publish: true
mobile: true
localized: '2026-03-18'
---
Le ruban fonctionne comme un espace pour les commandes courantes dans Obsidian.

Sur ordinateur, il est situé dans la [[Barre latérale#Ouvrir les barres latérales masquées|barre latérale gauche]] et reste visible même lorsque la barre latérale gauche est fermée. Les nouveaux coffres masquent le ruban sur ordinateur. Pour l'activer, voir [[#Afficher le ruban]].

Sur les tablettes, il est situé à gauche, comme sur ordinateur, lorsque **Afficher le ruban** est activé. Les téléphones n'ont pas de ruban par défaut. Exécutez ses actions depuis la [[Palette de commandes]], ou ajoutez-les à la [[Navigation#Barre de navigation|barre de navigation]].

## Actions

Chaque action est représentée par une icône dans le ruban. Le survol de ces icônes affiche une infobulle, tandis que leur sélection active l'action associée. Sur mobile, vous pouvez appuyer sur ces icônes pour les activer.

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

### Mobile

> [!note] Interface native
> Sur les téléphones, ces paramètres n'apparaissent que lorsque l'[[Application mobile#Interface native|interface native]] est désactivée. Pour ouvrir le menu du ruban, sélectionnez **Ouvrir le menu** ![[lucide-menu.svg#icon]] à l'extrémité de la barre de navigation.

Dans la version mobile d'Obsidian, vous pouvez effectuer des actions d'accès rapide, réorganiser les éléments et personnaliser le menu du ruban. Pour accéder à ces personnalisations, suivez ces étapes :

1. Ouvrez les **[[Paramètres]]** d'Obsidian ![[lucide-cog.svg#icon]].
2. Sélectionnez **Interface**.
3. Sélectionnez **Configuration du menu du ruban**.

#### Accès rapide

Par défaut, l'option d'accès rapide est définie sur « Ouvrir le menu du ruban » avec un *appui court*. Si vous choisissez une autre option comme accès rapide :

- L'option sélectionnée sera déclenchée par un *appui court*.
- L'accès au menu du ruban passera à un *appui long*.

> [!info] Les options d'accès rapide dépendent des paramètres d'Obsidian et des modules principaux que vous avez activés.

#### Réorganisation et visibilité

Pour modifier l'ordre des éléments dans le menu du ruban, appuyez longuement sur le bouton **glisser-déposer** ![[lucide-menu.svg#icon]] et déplacez l'élément sélectionné vers le haut ou vers le bas.

Vous pouvez afficher ou masquer des éléments dans le menu du ruban en utilisant les boutons rouge **supprimer** ![[lucide-minus-circle.svg#icon]] ou vert **ajouter** ![[lucide-plus-circle.svg#icon]] pour basculer leur visibilité.

 ![[ribbon-rearrange-visibility.jpeg#interface]]

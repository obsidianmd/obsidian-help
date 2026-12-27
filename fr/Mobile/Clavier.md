---
permalink: keyboard
publish: true
mobile: true
description: 'Utiliser et personnaliser la barre d''outils de l''éditeur, le clavier de mise en forme et le Gamepad Markdown sur mobile.'
---
Sur [[iOS et iPadOS|iOS]] et [[Android]], Obsidian ajoute une barre d'outils au-dessus du clavier système, ainsi que deux claviers pour l'édition Markdown :

- La [[#Barre d'outils de l'éditeur|barre d'outils de l'éditeur]] insère des liens et des pièces jointes, et exécute des commandes.
- Le [[#Clavier de mise en forme|clavier de mise en forme]] met en forme le texte.
- Le [[#Gamepad Markdown]] déplace le curseur, sélectionne du texte et modifie les blocs et les tableaux.

## Barre d'outils de l'éditeur

La barre d'outils de l'éditeur est la rangée de boutons au-dessus du clavier. Faites glisser vers la gauche ou la droite sur la barre d'outils pour voir plus de boutons.

![[ios-editor-toolbar.png|386]]

Par défaut, elle contient ces boutons :

- ![[lucide-paperclip.svg#icon]] **Insérer une pièce jointe** ajoute un fichier, un dessin, une numérisation ou une photo. Voir [[Pièces jointes#Ajouter une pièce jointe sur mobile|Ajouter une pièce jointe sur mobile]].
- ![[lucide-command.svg#icon]] **Commandes** ouvre une liste de commandes avec recherche.
- ![[lucide-link.svg#icon]] **Ajouter un lien** ajoute un [[Liens internes|lien interne]]. Appuyez longuement pour ajouter une intégration ou un lien externe à la place.
- ![[lucide-undo-2.svg#icon]] **Annuler** et ![[lucide-redo-2.svg#icon]] **Rétablir** permettent de revenir en arrière ou en avant dans vos modifications.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Clavier de mise en forme** ouvre le [[#Clavier de mise en forme|clavier de mise en forme]].
- ![[lucide-list-plus.svg#icon]] **Clavier de blocs** ouvre le [[#Gamepad Markdown]].
- **Options contextuelles** dépendent de la position du curseur.

### Options contextuelles

La barre d'outils ajoute des boutons lorsque votre curseur se trouve dans l'un de ces blocs :

- **Liste** — Indenter ou désindenter l'élément, le déplacer vers le haut ou vers le bas, ou changer le type de liste.
- **Tableau** — Ajouter ou supprimer des lignes et des colonnes, ou déplacer une ligne vers le haut ou vers le bas.
- **Bloc de code** — Choisir le langage.
- **Encadré** — Choisir le type.

### Personnaliser la barre d'outils de l'éditeur

1. Ouvrez **[[Paramètres]] → Interface → Barre d'outils de l'éditeur**.
2. Faites glisser un bouton pour le déplacer, ou supprimez ceux que vous n'utilisez pas.
3. Sélectionnez **Ajouter une commande…** pour ajouter un bouton pour une commande.

Pour rétablir un bouton par défaut, sélectionnez-le sous **Paramètres par défaut**. Pour annuler toutes vos modifications, sélectionnez **Restaurer par défaut**.

### Personnaliser la liste de commandes

Le bouton **Commandes** affiche d'abord vos commandes choisies, suivies des autres commandes disponibles. Pour choisir celles qui apparaissent en premier :

1. Ouvrez **[[Paramètres]] → Interface → Commandes de l'éditeur**.
2. Sous **Commandes**, faites glisser les commandes pour les réorganiser, ou supprimez celles que vous n'utilisez pas.
3. Pour ajouter une commande d'édition, sélectionnez-la sous **Autres commandes**. Pour ajouter toute autre commande, sélectionnez **Ajouter une commande…**.

## Changer de clavier

Le clavier de mise en forme et le Gamepad Markdown prennent la place du clavier système. Lors de l'édition d'une note, utilisez les boutons de la barre d'outils de l'éditeur :

- Sélectionnez ![[obsidian-icon-upper-lowercase.svg#icon]] pour ouvrir le clavier de mise en forme.
- Sélectionnez ![[lucide-list-plus.svg#icon]] pour ouvrir le Gamepad Markdown. Dans les paramètres, ce bouton est nommé **Clavier de blocs**.
- Faites glisser vers la gauche ou la droite sur les touches pour passer de l'un à l'autre. Sur le Gamepad, commencez le glissement en dehors des pads.
- Sélectionnez le même bouton à nouveau pour revenir au clavier système.

Si vous ne voyez pas ces boutons, [[#Personnaliser la barre d'outils de l'éditeur|ajoutez-les à nouveau à la barre d'outils]].

## Clavier de mise en forme

Sélectionnez du texte, puis sélectionnez une touche pour le mettre en forme. Si rien n'est sélectionné, le format s'applique au mot situé au curseur, ou au prochain texte que vous tapez.

![[ios-formatting-keyboard.png|400]]

- **Titres** — Transforme la ligne en titre, ou la remet en texte de corps.
- **Texte** — Gras, italique, barré, code et surlignage. Choisissez la couleur de surlignage avec la touche adjacente.
- **Listes** — Listes à puces, numérotées et de tâches. Indenter ou désindenter un élément.
- **Liens** — Ajouter un [[Liens internes|lien interne]] ou un lien externe. Le clavier système réapparaît pour vous permettre de taper.
- **Maths et notes de bas de page** — Ajouter des maths en ligne ou une [[Syntaxe de mise en forme de base#Notes de bas de page|note de bas de page]].

Sélectionnez à nouveau une touche en surbrillance pour supprimer cette mise en forme.

## Gamepad Markdown

Le Gamepad Markdown est disposé comme une manette de jeu, avec un pad de chaque côté et des touches au milieu.

![[ios-markdown-gamepad.png|400]]

- **Pad droit** — Déplace le curseur vers le haut, le bas, la gauche ou la droite. Maintenez une direction pour continuer à se déplacer.
- **Pad gauche** — Déplace la ligne vers le haut ou le bas, et l'indente ou la désindente.
- **Touches du milieu** — Transforme la ligne en liste ou en citation, ou insère un [[Mises en avant (callouts)|encadré]], un bloc de code, un bloc mathématique, une intégration ou un tableau. Choisissez le type d'encadré ou le langage du code avec la touche adjacente.
- **Corbeille** — Supprime le paragraphe.
- **Sélectionner** — Active ou désactive la sélection. Cette touche est à côté de **Corbeille**.

### Sélectionner du texte

Lorsque la sélection est activée, les pads et les touches changent :

![[ios-markdown-gamepad-select.png|400]]

- Le pad gauche déplace le début de la sélection, et le pad droit déplace la fin.
- Les touches du milieu permettent de couper, copier et coller.
- **Sélectionner le bloc** sélectionne le bloc au niveau du curseur. La touche devient ensuite **Tout sélectionner** pour la note entière, puis **Tout désélectionner**. Dans une cellule de tableau, elle sélectionne le texte de la cellule à la place.
- **Corbeille** supprime le texte sélectionné.

La sélection se désactive également lorsque vous fermez le clavier.

### Modifier les tableaux

Lorsque votre curseur se trouve dans un [[Syntaxe de mise en forme avancée#Tableaux|tableau]], les touches changent pour afficher les contrôles de tableau :

![[ios-markdown-gamepad-table.png|400]]

- **Pad gauche** — Déplace la ligne vers le haut ou le bas, ou la colonne vers la gauche ou la droite.
- **Touches du milieu** — Ajouter, dupliquer ou supprimer une ligne ou une colonne, et aligner une colonne à gauche, au centre ou à droite. Sélectionnez à nouveau l'alignement actif pour le réinitialiser.
- **Corbeille** — Supprime le tableau.

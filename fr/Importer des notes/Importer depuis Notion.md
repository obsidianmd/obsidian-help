---
permalink: import/notion
localized: '2026-03-18'
cssclasses:
  - soft-embed
---
Obsidian vous permet de migrer facilement vos données depuis Notion en utilisant le [[Importer|module Importer]]. Cela convertit votre espace de travail Notion en fichiers Markdown durables que vous pouvez utiliser hors ligne avec Obsidian et de nombreuses autres applications.

Obsidian propose deux façons d'importer vos données Notion :

1. **Compte Notion (recommandé)** se connecte directement à votre espace de travail et vous permet de préserver les bases de données et les formules qui sont converties en [[Introduction aux Bases|Bases]]. Nécessite un jeton d'intégration Notion et une connexion internet.
2. **L'import par fichier** utilise les fichiers d'export `.zip` de Notion. Ne préserve pas les bases de données mais ne nécessite ni jeton API ni connexion internet.

## Personnaliser les pages importées

Les deux méthodes d'import affichent un aperçu avant le début de l'import. Vous pouvez modifier le modèle généré ou choisir un modèle Markdown depuis votre coffre. Les paramètres tels que la couverture et les noms de propriétés de base de données mettent à jour les propriétés générées affichées dans l'aperçu. Voir [[Importer des modèles]].

## Importer depuis votre compte Notion

### Créer un jeton d'accès API Notion

Pour accéder à vos données Notion via l'API, vous avez besoin d'un jeton d'accès. Cette étape prend environ deux minutes.

Le jeton est une longue chaîne de chiffres et de lettres commençant généralement par `ntn_...` qui vous permettra de télécharger vos données depuis Notion.

1. Connectez-vous à votre tableau de bord [Notion Connections](https://app.notion.com/developers/connections).
2. Choisissez **Nouvelle connexion**.
	1. Donnez un nom à votre connexion, par ex. « Personnel ». N'importe quel nom peut être utilisé.
	2. Choisissez **Jeton d'accès** comme méthode d'authentification.
	3. Sélectionnez l'espace de travail que vous souhaitez exporter dans **Installable dans**.

![[notion-integration.png#interface]]

3. Cliquez sur **Créer la connexion**.
4. Dans l'onglet **Configuration**, votre jeton API est accessible dans le champ **Jeton d'accès**.
5. Sélectionnez **Afficher** puis **Copier**.
6. Enregistrez le jeton dans un endroit sûr comme votre gestionnaire de mots de passe.

![[notion-token.png#interface]]

Ensuite, donnez à votre connexion l'accès aux pages et bases de données Notion que vous souhaitez importer.

1. Allez dans l'onglet **Accès au contenu** de la connexion que vous venez de créer.
2. Ajoutez les pages et bases de données que vous souhaitez importer.

![[notion-content.png#interface]]

Vous pouvez maintenant convertir vos données à l'aide d'Obsidian Importer.

### Importer vos données Notion via l'API

Vous aurez besoin du module officiel Obsidian [[Importer]], que vous pouvez [installer ici](obsidian://show-plugin?id=obsidian-importer).

1. Ouvrez les **[[Paramètres]]**.
2. Allez dans **Modules complémentaires** et [installez Importer](obsidian://show-plugin?id=obsidian-importer).
3. Activez le module Importer.
4. Ouvrez Importer dans les paramètres ou depuis la [[Palette de commandes]].
5. Sous **Format de fichier**, sélectionnez **Notion (API)**.
6. Sous **Jeton API**, cliquez sur **Lier...** pour ajouter un nouveau secret. Pour l'**ID**, donnez-lui un nom comme `notion`, et pour le **Secret**, collez votre **Jeton d'accès** depuis Notion.
7. Cliquez sur **Charger** pour choisir les bases de données et pages que vous souhaitez importer.
8. Vérifiez et modifiez les options d'import.
9. Sélectionnez **Importer** pour examiner le modèle généré et prévisualiser des exemples de vos pages.
10. Sélectionnez **Importer** à nouveau et attendez que l'import soit terminé.

### Limitations

> [!info] L'import par API est récent
> L'importateur API Notion est récent. En raison de la complexité des espaces de travail Notion, certains cas particuliers peuvent ne pas avoir été pris en compte. Si vous rencontrez des problèmes avec la conversion, [soumettez un rapport de bug](https://github.com/obsidianmd/obsidian-importer/issues) afin que nous puissions l'améliorer.

En raison des limites de débit de l'API Notion, l'import de grands espaces de travail peut prendre un temps considérable. Veuillez patienter.

En raison des limitations de l'API Notion, certaines données ne sont pas disponibles ou ne peuvent pas être converties :

- Les vues de base de données autres que les tableaux kanban ne sont pas importées, et les tableaux kanban ne conservent pas leurs filtres, tris ou sous-groupes.
- Sur un tableau kanban regroupé par une propriété de sélection multiple, de personne ou de relation, une carte avec plusieurs valeurs est placée dans une seule colonne pour cette combinaison de valeurs.
- Les [sources de données liées](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) ne sont pas importées : *"L'API de Notion ne prend actuellement pas en charge les sources de données liées. Lorsque vous partagez une base de données avec votre intégration, assurez-vous qu'elle contient la source de données d'origine !"*
- Fonctions `People` : `name()` et `email()`
- Fonctions `Text` : `style()` et `unstyle()`

De plus, Importer effectuera les modifications suivantes :

- Les pages sans pages enfants ni bases de données seront importées sous la forme `[nom_du_fichier].md` au lieu de `[nom_du_fichier]/[nom_du_fichier].md`.
- Les bases de données sont toujours représentées sous forme de dossiers nommés `[nom de la base de données]` avec un fichier `[nom de la base de données].base` à l'intérieur. La base contient une vue tableau avec toutes les propriétés et, à partir d'Obsidian 1.14, une [[Vue Kanban]] pour chaque tableau kanban Notion, regroupée par la même propriété.

## Importer des fichiers Notion (.zip)

L'import par fichier est une méthode alternative pour importer vos données Notion. Cette méthode ne préserve pas les bases de données mais ne nécessite ni jeton API ni connexion internet.

### Exporter vos données depuis Notion

Pour préparer vos données à l'import, vous devrez exporter l'ensemble de votre espace de travail en utilisant le format d'export HTML de Notion. Nous vous recommandons de ne pas utiliser l'export Markdown de Notion car il omet des données importantes. Vous devez avoir un accès administrateur à l'espace de travail Notion pour exporter tout le contenu de l'espace de travail.

1. Allez dans **Paramètres** en haut de la barre latérale de Notion.
2. Sous **Espace de travail**, sélectionnez **Général**.
3. Trouvez et sélectionnez **Exporter tout le contenu de l'espace de travail**.
4. Sous **Format d'export**, sélectionnez **HTML**.
5. Choisissez **Tout inclure**.
6. Activez **Créer des dossiers pour les sous-pages**.
7. Vous recevrez un fichier `.zip` par courrier électronique ou directement dans le navigateur.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importer votre fichier .zip Notion

Vous aurez besoin du module officiel Obsidian [[Importer]], que vous pouvez [installer ici](obsidian://show-plugin?id=obsidian-importer).

1. Ouvrez les **[[Paramètres]]**.
2. Allez dans **Modules complémentaires** et [installez Importer](obsidian://show-plugin?id=obsidian-importer).
3. Activez le module Importer.
4. Ouvrez Importer dans les paramètres ou depuis la [[Palette de commandes]].
5. Sous **Format de fichier**, sélectionnez **Notion (.zip)**.
6. Choisissez le fichier `.zip` contenant les fichiers Notion que vous souhaitez importer. *Il est recommandé d'importer tout votre Notion en une seule fois afin que les liens internes puissent être correctement réconciliés.*
7. _Facultativement_, sélectionnez un dossier pour l'import. Vos pages et bases de données Notion seront imbriquées dans ce dossier.
8. Activez **Sauvegarder les pages parentes dans des sous-dossiers** pour conserver la structure Notion. *Notez que dans Notion vous pouvez écrire du contenu dans des dossiers, ce qui n'est pas possible dans Obsidian : chacune de ces pages sera ajoutée comme sous-page dans le dossier.*
9. Sélectionnez **Importer** pour examiner le modèle généré et prévisualiser des exemples de vos pages.
10. Sélectionnez **Importer** à nouveau et attendez que l'import soit terminé.

### Dépannage

Si vous rencontrez des problèmes lors de l'import depuis Notion :

- Assurez-vous d'utiliser **HTML** comme format d'export dans Notion, **pas Markdown**.
- Si Obsidian semble se figer pendant l'import, désactivez les modules complémentaires et réessayez.

Vous rencontrez autre chose ? Recherchez dans [le dépôt d'Importer](https://github.com/obsidianmd/obsidian-importer/issues) pour voir si d'autres personnes ont rencontré le même problème.

#### Importer de grands espaces de travail

Si vous importez un espace de travail de plusieurs gigaoctets de données, l'export depuis Notion peut contenir des fichiers `.zip` imbriqués. Dans ce cas, vous pouvez voir un message d'erreur d'import ressemblant à ceci :

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Si vous voyez cette erreur, vous pouvez décompresser le fichier provenant de Notion, puis importer les fichiers `Export-{id}-Part-1.zip` imbriqués.

## Modèles

Utilisez les [[Importer des modèles|modèles Importer]] pour configurer entièrement la façon dont vos données Notion sont importées.

![[Importer des modèles#Variables]]

---
permalink: bases/functions
description: Cette page détaille les fonctions utilisées dans Obsidian Bases pour manipuler les données des propriétés dans les filtres et les formules.
publish: true
mobile: true
localized: '2026-03-18'
---
Les fonctions sont utilisées dans les [[Introduction aux Bases|Bases]] pour manipuler les données des [[Propriétés|propriétés]] dans les [[Vues#Filtres|filtres]] et les [[Formules|formules]]. Consultez la référence de la [[Syntaxe des Bases|syntaxe des bases]] pour en savoir plus sur l'utilisation des fonctions.

Les fonctions des Bases suivent le comportement de JavaScript. Pour une documentation de référence complète, consultez [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference).

En dehors des fonctions [[Fonctions#Globales|Globales]], la plupart des fonctions dépendent du type de valeur que vous souhaitez modifier :

- [[Fonctions#Type quelconque|Quelconque]]
- [[Fonctions#Type date|Date]]
- [[Fonctions#Type chaîne de caractères|Chaîne de caractères]]
- [[Fonctions#Type nombre|Nombre]]
- [[Fonctions#Type liste|Liste]]
- [[Fonctions#Type lien|Lien]]
- [[Fonctions#Type URL|URL]]
- [[Fonctions#Type fichier|Fichier]]
- [[Fonctions#Type objet|Objet]]
- [[Fonctions#Type expression régulière|Expression régulière]]

## Globales

Les fonctions globales s'utilisent sans type.

### `escapeHTML()`

`escapeHTML(html: string): string`

- Échappe les caractères spéciaux dans une chaîne de caractères pour la rendre sûre lors de l'inclusion dans du HTML.

### `date()`

`date(date: string): date`

- `date(string): date` analyse la chaîne fournie et retourne un objet date.
- La chaîne `date` doit être au format `YYYY-MM-DD HH:mm:ss`.

### `duration()`

`duration(value: string): duration`

- Analyse une chaîne de caractères en tant que durée. Consultez la [[Syntaxe des Bases#Arithmétique des dates|section sur l'arithmétique des dates]] pour le format de la chaîne `value`.
- L'analyse explicite n'est pas nécessaire pour l'arithmétique des dates (par exemple, `now() + '1d'`), mais elle l'est lors de l'arithmétique sur les durées (par exemple, `now() + (duration('1d') * 2)`).
- Lors de l'arithmétique entre durées et scalaires, la durée doit être à gauche. Par exemple `duration('5h') * 2`, au lieu de `2 * duration('5h')`.

### `file()`

`file(path: string | file | url): file`

- Retourne un objet fichier pour le fichier ou le chemin donné.
- Exemple : `file(link("[[filename]]"))` ou `file("path to file")`.

### `html()`

`html(html: string): html`

- Convertit une chaîne de caractères en un extrait de code qui s'affiche en tant que HTML.

### `if()`

`if(condition: any, trueResult: any, falseResult?: any): any`

- `condition` est l'expression à évaluer.
- `trueResult` est le résultat si `condition` est vraie.
- `falseResult` est le résultat optionnel si `condition` est fausse. S'il est omis, la valeur par défaut est `null`.
- Retourne `trueResult` si `condition` est vraie ou évaluée comme vraie, sinon retourne `falseResult`.
- Exemple : `if(isModified, "Modified", "Unmodified")`

### `image()`

`image(path: string | file | url): image`

- Retourne un objet image qui affiche l'image dans la vue.
- Exemple : `image(image-property)` ou `image("https://obsidian.md/images/obsidian-logo-gradient.svg")`.

### `icon()`

`icon(name: string): icon`

- Retourne une valeur qui s'affiche en tant qu'icône dans une vue. Le nom de l'icône doit correspondre à une icône Lucide prise en charge.
- Exemple : `icon("arrow-right")`.

### `link()`

`link(path: string | file, display?: value): Link | URL`

- Analyse une chaîne `path` et retourne un objet Link qui s'affiche comme un lien vers le chemin donné.
- Si `path` est une URL, retourne un objet URL à la place.
- Fournissez optionnellement le paramètre `display` pour définir le texte d'affichage du lien.

### `list()`

`list(element: any): List`

- Si l'élément fourni est une liste, le retourne sans modification.
- Sinon, enveloppe l'`element` fourni dans une liste, créant une liste avec un seul élément.
- Utilisez cette fonction lorsqu'une propriété contient un mélange de chaînes de caractères ou de listes à travers le coffre.
- Exemple : `list("value")` retourne `["value"]`.

### `max()`

`max(value1: number, value2: number...): number`

- Retourne le plus grand de tous les nombres fournis.

### `min()`

`min(value1: number, value2: number...): number`

- Retourne le plus petit de tous les nombres fournis.

### `now()`

`now(): date`

- Retourne un objet date pour l'instant présent.

### `number()`

`number(input: any): number`

- Tente de retourner la valeur fournie sous forme de nombre.
- Retourne les objets date en millisecondes depuis l'époque Unix.
- Retourne les booléens sous forme de `1` ou `0`.
- Analyse les chaînes de caractères en nombres, et retourne une erreur si la chaîne n'est pas un nombre valide.
- Exemple : `number("3.4")` retourne `3.4`.

### `today()`

`today(): date`

- Retourne un objet date pour la date actuelle. La partie horaire est mise à minuit.

### `random()`

`random(): number`

- Retourne un nombre aléatoire entre 0 et 1.
- La génération du nombre est actualisée à chaque chargement d'une vue. Naviguer entre les vues change le nombre aléatoire.

## Type quelconque

Fonctions utilisables avec n'importe quelle valeur. Cela inclut les chaînes de caractères (par ex. `"hello"`), les nombres (par ex. `42`), les listes (par ex. `[1,2,3]`), les objets, et plus encore.

### `isTruthy()`

`any.isTruthy(): boolean`

- Retourne la valeur convertie en booléen.
- Exemple : `(1).isTruthy()` retourne `true`.

### `isType()`

`any.isType(type: string): boolean`

- Retourne `true` si la valeur est du type fourni.
- Exemple : `"example".isType("string")` et `true.isType("boolean")` retournent tous deux `true`.

### `toString()`

`any.toString(): string`

- Retourne la représentation sous forme de chaîne de caractères de n'importe quelle valeur.
- Exemple : `(123).toString()` retourne `"123"`.

## Type date

Fonctions utilisables avec une date et une heure telles que `date("2025-05-27")`. Les comparaisons de dates peuvent être effectuées en utilisant l'[[Syntaxe des Bases#Arithmétique des dates|arithmétique des dates]].

### Champs

Les champs suivants sont disponibles pour les dates :

| Champ              | Type     | Description                      |
| ------------------ | -------- | -------------------------------- |
| `date.year`        | `number` | L'année de la date               |
| `date.month`       | `number` | Le mois de la date (1–12)        |
| `date.day`         | `number` | Le jour du mois                  |
| `date.hour`        | `number` | L'heure (0–23)                   |
| `date.minute`      | `number` | La minute (0–59)                 |
| `date.second`      | `number` | La seconde (0–59)                |
| `date.millisecond` | `number` | La milliseconde (0–999)          |

### `date()`

`date.date(): date`

- Retourne un objet date sans la partie horaire.
- Exemple : `now().date().format("YYYY-MM-DD HH:mm:ss")` retourne une chaîne telle que "2025-12-31 00:00:00".

### `format()`

`date.format(format: string): string`

- `format` est la chaîne de format (par ex., `"YYYY-MM-DD"`).
- Retourne la date formatée selon une chaîne de format Moment.js.
- Exemple : `date.format("YYYY-MM-DD")` retourne `"2025-05-27"`.

### `time()`

`date.time(): string`

- Retourne la partie horaire sous forme de chaîne.
- Exemple : `now().time()` retourne une chaîne telle que "23:59:59".

### `relative()`

`date.relative(): string`

- Retourne une comparaison lisible de la date par rapport à la date et l'heure actuelles.
- Exemple : `file.mtime.relative()` retourne une valeur telle que `3 days ago`.

### `isEmpty()`

`date.isEmpty(): boolean`

- Retourne `false`.

## Type chaîne de caractères

Fonctions utilisables avec une séquence de caractères telle que `"hello"`.

### Champs

| Champ           | Type     | Description                                        |
| --------------- | -------- | -------------------------------------------------- |
| `string.length` | `number` | Le nombre de caractères dans la chaîne             |

### `contains()`

`string.contains(value: string): boolean`

- `value` est la sous-chaîne à rechercher.
- Retourne `true` si la chaîne contient `value`.
- Exemple : `"hello".contains("ell")` retourne `true`.

### `containsAll()`

`string.containsAll(...values: string): boolean`

- `values` sont une ou plusieurs sous-chaînes à rechercher.
- Retourne `true` si la chaîne contient toutes les `values`.
- Exemple : `"hello".containsAll("h", "e")` retourne `true`.

### `containsAny()`

`string.containsAny(...values: string): boolean`

- `values` sont une ou plusieurs sous-chaînes à rechercher.
- Retourne `true` si la chaîne contient au moins une des `values`.
- Exemple : `"hello".containsAny("x", "y", "e")` retourne `true`.

### `endsWith()`

`string.endsWith(query: string): boolean`

- `query` est la chaîne à vérifier à la fin.
- Retourne `true` si cette chaîne se termine par `query`.
- Exemple : `"hello".endsWith("lo")` retourne `true`.

### `isEmpty()`

`string.isEmpty(): boolean`

- Retourne `true` si la chaîne ne contient aucun caractère, ou n'est pas présente.
- Exemple : `"Hello world".isEmpty()` retourne `false`.
- Exemple : `"".isEmpty()` retourne `true`.

### `lower()`

`string.lower(): string`

- Retourne la chaîne convertie en minuscules.

### `replace()`

`string.replace(pattern: string | Regexp, replacement: string): string`

- `pattern` est la valeur à rechercher dans la chaîne cible.
- `replacement` est la valeur par laquelle remplacer les correspondances trouvées. Lorsque `pattern` est une Regexp, vous pouvez référencer les groupes de capture dans `replacement` en utilisant `$1`, `$2`, et ainsi de suite.
- Si `pattern` est une chaîne de caractères, toutes les occurrences du motif seront remplacées.
- Si `pattern` est une Regexp, le drapeau `g` détermine si seule la première ou toutes les occurrences sont remplacées.
- Exemple : `"a:b:c:d".replace(/:/, "-")` retourne `"a-b:c:d"`, tandis que `"a:b:c:d".replace(/:/g, "-")` retourne `"a-b-c-d"`.
- Exemple avec des groupes de capture : `"John Smith".replace(/(\w+) (\w+)/, "$2, $1")` retourne `"Smith, John"`.

### `repeat()`

`string.repeat(count: number): string`

- `count` est le nombre de fois que la chaîne doit être répétée.
- Exemple : `"123".repeat(2)` retourne `"123123"`.

### `reverse()`

`string.reverse(): string`

- Inverse la chaîne de caractères.
- Exemple : `"hello".reverse()` retourne `"olleh"`.

### `slice()`

`string.slice(start: number, end?: number): string`

- `start` est l'index de début inclus.
- `end` est l'index de fin exclusif optionnel.
- Retourne une sous-chaîne de `start` (inclus) à `end` (exclus).
- Exemple : `"hello".slice(1, 4)` retourne `"ell"`.
- Si `end` est omis, extrait jusqu'à la fin de la chaîne.

### `split()`

`string.split(separator: string | Regexp, n?: number): list`

- `separator` est le délimiteur pour découper la chaîne.
- `n` est un nombre optionnel. S'il est fourni, le résultat contiendra les `n` premiers éléments.
- Retourne une liste de sous-chaînes.
- Exemple : `"a,b,c,d".split(",", 3)` ou `"a,b,c,d".split(/,/, 3)` retourne `["a", "b", "c"]`.

### `startsWith()`

`string.startsWith(query: string): boolean`

- `query` est la chaîne à vérifier au début.
- Retourne `true` si cette chaîne commence par `query`.
- Exemple : `"hello".startsWith("he")` retourne `true`.

### `title()`

`string.title(): string`

- Convertit la chaîne en casse de titre (première lettre de chaque mot en majuscule).
- Exemple : `"hello world".title()` retourne `"Hello World"`.

### `trim()`

`string.trim(): string`

- Supprime les espaces aux deux extrémités de la chaîne.
- Exemple : `"  hi  ".trim()` retourne `"hi"`.

## Type nombre

Fonctions utilisables avec des valeurs numériques telles que `42`, `3.14`.

### `abs()`

`number.abs(): number`

- Retourne la valeur absolue du nombre.
- Exemple : `(-5).abs()` retourne `5`.

### `ceil()`

`number.ceil(): number`

- Arrondit le nombre à l'entier supérieur.
- Exemple : `(2.1).ceil()` retourne `3`.

### `floor()`

`number.floor(): number`

- Arrondit le nombre à l'entier inférieur.
- Exemple : `(2.9).floor()` retourne `2`.

### `isEmpty()`

`number.isEmpty(): boolean`

- Retourne `true` si le nombre n'est pas présent.
- Exemple : `(5).isEmpty()` retourne `false`.

### `round()`

`number.round(digits: number): number`

- Arrondit le nombre à l'entier le plus proche.
- Optionnellement, fournissez un paramètre `digits` pour arrondir à ce nombre de décimales.
- Exemple : `(2.5).round()` retourne `3`, et `(2.3333).round(2)` retourne `2.33`.

### `toFixed()`

`number.toFixed(precision: number): string`

- `precision` est le nombre de décimales.
- Retourne une chaîne avec le nombre en notation à virgule fixe.
- Exemple : `(3.14159).toFixed(2)` retourne `"3.14"`.

## Type liste

Fonctions utilisables avec une liste ordonnée d'éléments telle que `[1, 2, 3]`.

### Champs

| Champ         | Type     | Description                           |
| ------------- | -------- | ------------------------------------- |
| `list.length` | `number` | Le nombre d'éléments dans la liste    |

### `contains()`

`list.contains(value: any): boolean`

- `value` est l'élément à rechercher.
- Retourne `true` si la liste contient `value`.
- Exemple : `[1,2,3].contains(2)` retourne `true`.

### `containsAll()`

`list.containsAll(...values: any): boolean`

- `values` sont un ou plusieurs éléments à rechercher.
- Retourne `true` si la liste contient toutes les `values`.
- Exemple : `[1,2,3].containsAll(2,3)` retourne `true`.

### `containsAny()`

`list.containsAny(...values: any): boolean`

- `values` sont un ou plusieurs éléments à rechercher.
- Retourne `true` si la liste contient au moins une des `values`.
- Exemple : `[1,2,3].containsAny(3,4)` retourne `true`.

### `filter()`

`list.filter(value: Boolean): list`

- Filtre la liste et ne conserve que les éléments pour lesquels l'expression est vraie.
- `value` est la valeur d'un élément de la liste.
- `index` est l'index de la valeur courante.
- Exemple : `[1,2,3,4].filter(value > 2)` retourne `[3,4]`.

### `flat()`

`list.flat(): list`

- Aplatit une liste imbriquée en une seule liste.
- Exemple : `[1,[2,3]].flat()` retourne `[1,2,3]`.

### `isEmpty()`

`list.isEmpty(): boolean`

- Retourne `true` si la liste ne contient aucun élément.
- Exemple : `[1,2,3].isEmpty()` retourne `false`.

### `join()`

`list.join(separator: string): string`

- `separator` est la chaîne à insérer entre les éléments.
- Joint tous les éléments de la liste en une seule chaîne de caractères.
- Exemple : `[1,2,3].join(",")` retourne `"1,2,3"`.

### `map()`

`list.map(value: Any): list`

- Transforme chaque élément de la liste en utilisant une expression.
- `value` est la valeur d'un élément de la liste.
- `index` est l'index de la valeur courante.
- Exemple : `[1,2,3,4].map(value + 1)` retourne `[2,3,4,5]`.

### `reduce()`

`list.reduce(expression: Any, acc: Any): Any`

- Réduit la liste en une seule valeur en exécutant une expression pour chaque élément. L'expression doit retourner la valeur suivante de `acc`. Utilisez `value` pour l'élément courant, `index` pour sa position, et `acc` pour le résultat accumulé jusqu'à présent.
- `expression` est évaluée pour chaque élément de la liste.
- `value` est la valeur de l'élément courant dans la liste.
- `index` est l'index de l'élément courant.
- `acc` est la valeur accumulée jusqu'à présent.
- Exemple (somme) : `[1,2,3].reduce(acc + value, 0)` retourne `6`.
- Exemple (max) : `values.filter(value.isType("number")).reduce(if(acc == null || value > acc, value, acc), null)` retourne le plus grand nombre, ou `null` s'il n'y en a aucun.

### `reverse()`

`list.reverse(): list`

- Inverse la liste sur place.
- Exemple : `[1,2,3].reverse()` retourne `[3,2,1]`.

### `slice()`

`list.slice(start: number, end?: number): list`

- `start` est l'index de début inclus.
- `end` est l'index de fin exclusif optionnel.
- Retourne une copie superficielle d'une portion de la liste de `start` (inclus) à `end` (exclus).
- Exemple : `[1,2,3,4].slice(1,3)` retourne `[2,3]`.
- Si `end` est omis, extrait jusqu'à la fin de la liste.

### `sort()`

`list.sort(): list`

- Trie les éléments de la liste du plus petit au plus grand.
- Exemple : `[3, 1, 2].sort()` retourne `[1, 2, 3]`.
- Exemple : `["c", "a", "b"].sort()` retourne `["a", "b", "c"]`.

### `unique()`

`list.unique(): list`

- Supprime les éléments en double.
- Exemple : `[1,2,2,3].unique()` retourne `[1,2,3]`.

## Type lien

Fonctions utilisables sur un lien. Les liens peuvent être créés à partir d'un fichier (`file.asLink()`) ou d'un chemin (`link("path")`).

### `asFile()`

`link.asFile(): file`

- Retourne un objet fichier si le lien fait référence à un fichier local valide.
- Exemple : `link("[[filename]]").asFile()`.

### `linksTo()`

`link.linksTo(file): boolean`

- Retourne `true` si le fichier représenté par `link` possède un lien vers `file`.

## Type URL

Fonctions utilisables avec une URL telle que `link("https://obsidian.md")`. Les URL peuvent utiliser toutes les fonctions du [[Fonctions#Type chaîne de caractères|type chaîne de caractères]], mais pas celles du [[Fonctions#Type lien|type lien]].

## Type fichier

Fonctions utilisables avec un fichier dans le coffre.

### Champs

Les champs suivants sont disponibles pour les fichiers :

| Champ             | Type     | Description                                                     |
| ----------------- | -------- | --------------------------------------------------------------- |
| `file.name`       | `string` | Le nom de ce fichier.                                           |
| `file.basename`   | `string` | Le nom de ce fichier sans l'extension.                          |
| `file.path`       | `string` | Le chemin complet vers ce fichier, relatif à la racine du coffre. |
| `file.folder`     | `string` | Le chemin complet vers le dossier parent.                       |
| `file.ext`        | `string` | L'extension de ce fichier.                                      |
| `file.size`       | `number` | La taille de ce fichier, en octets.                             |
| `file.properties` | `object` | Les propriétés de la note pour ce fichier.                      |
| `file.tags`       | `list`   | Les mots-clés de ce fichier. Inclut les mots-clés en ligne.    |
| `file.links`      | `list`   | Les liens internes dans ce fichier.                             |
| `file.ctime`      | `date`   | Horodatage de la création de ce fichier.                        |
| `file.mtime`      | `date`   | Horodatage de la dernière modification de ce fichier.           |

### `asLink()`

`file.asLink(display?: string): Link`

- `display` est le texte d'affichage optionnel pour le lien.
- Retourne un objet Link qui s'affiche comme un lien fonctionnel.
- Exemple : `file.asLink()`

### `hasLink()`

`file.hasLink(otherFile: file | string): boolean`

- `otherFile` est un autre objet fichier ou un chemin sous forme de chaîne à vérifier.
- Retourne `true` si `file` possède un lien vers `otherFile`.
- Exemple : `file.hasLink(otherFile)` retourne `true` s'il existe un lien de `file` vers `otherFile`.

### `hasProperty()`

`file.hasProperty(name: string): boolean`

- Retourne `true` si le fichier possède la propriété donnée.

### `hasTag()`

`file.hasTag(...values: string): boolean`

- `values` sont un ou plusieurs noms de mots-clés.
- Retourne `true` si le fichier possède l'un des mots-clés dans `values`.
- Exemple : `file.hasTag("tag1", "tag2")` retourne `true` si le fichier possède le mot-clé `#tag1` ou `#tag2`. Cela inclut également les [[Mots-clés#Mots-clés imbriqués|mots-clés imbriqués]], tels que `#tag1/a` ou `#tag2/b`.

### `inFolder()`

`file.inFolder(folder: string): boolean`

- `folder` est le nom du dossier à vérifier.
- Retourne `true` si le fichier se trouve dans le dossier spécifié ou dans l'un de ses sous-dossiers.
- Exemple : `file.inFolder("notes")` retourne `true`.

## Type objet

Fonctions utilisables avec des valeurs objet telles que `file.properties`, qui contiennent une collection de paires clé-valeur.

### `isEmpty()`

`object.isEmpty(): boolean`

- Retourne `true` si l'objet ne possède aucune propriété propre.
- Exemple : `file.properties.isEmpty()` retourne `true` si le fichier ne possède aucune propriété.

### `keys()`

`object.keys(): list`

- Retourne une liste contenant les clés de l'objet.

### `values()`

`object.values(): list`

- Retourne une liste contenant les valeurs de l'objet.

## Type expression régulière

Fonctions utilisables avec un motif d'expression régulière. Exemple : `/abc/`.

### `matches()`

`regexp.matches(value: string): boolean`

- `value` est la chaîne à tester.
- Retourne `true` si l'expression régulière correspond à `value`.
- Exemple : `/abc/.matches("abcde")` retourne `true`.

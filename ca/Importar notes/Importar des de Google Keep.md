---
permalink: import/google-keep
cssclasses:
  - soft-embed
---
Obsidian et permet migrar fàcilment les teves notes de Google Keep utilitzant el [[Importador|connector Importador]]. Això convertirà les teves dades de Google Keep a fitxers Markdown duradors, que pots utilitzar amb Obsidian i moltes altres aplicacions.

## Exporta les teves dades de Google Keep

1. Ves a [Google Takeout](https://takeout.google.com/settings/takeout) i inicia sessió al teu compte de Google.
2. Fes clic a **Desselecciona-ho tot** a la cantonada superior dreta.
3. Desplaça't cap avall i selecciona **Conserva** de la llista.
4. Desplaça't fins al final de la pàgina i fes clic a **Següent pas**.
5. A la pantalla següent, fes clic al botó **Crear exportació**.
6. Baixa el fitxer `.zip` un cop estigui disponible.

## Importa les teves dades de Google Keep a Obsidian

Necessitaràs el connector oficial d'Obsidian [[Importador]], que pots [instal·lar aquí](obsidian://show-plugin?id=obsidian-importer).

1. Obre **[[Configuració]]**.
2. Ves a **Connectors de la comunitat** i [instal·la l'Importador](obsidian://show-plugin?id=obsidian-importer).
3. Habilita el connector Importador.
4. Obre l'Importador des de Configuració o amb la [[Paleta d'ordres]].
5. A **Format de fitxer** escull **Google Keep (.zip).**
6. Selecciona la ubicació del teu fitxer `.zip`.
7. Selecciona **Importar** per revisar la plantilla generada i previsualitzar exemples de les teves notes.
8. Selecciona **Importar** un altre cop i espera fins que la importació es completi.

## Limitacions

- Totes les llistes de verificació s'importaran com a elements de primer nivell perquè Google Keep no exporta la informació de sagnat.
- Els recordatoris i les assignacions d'usuaris a les notes no s'importaran perquè aquestes funcionalitats no són compatibles amb Obsidian.


## Plantilles

Utilitza les [[Plantilles de l'importador|plantilles de l'importador]] per configurar del tot com s'importen les teves dades de Google Keep.

![[Plantilles de l'importador#Variables]]

A més, Google Keep proporciona variables per al text original, les llistes, les etiquetes, els fitxers adjunts, els colors, les dades de compartició, les tasques, les anotacions i l'estat de la nota.

| Variable          | Descripció                                      |
| ----------------- | ----------------------------------------------- |
| `{{isArchived}}`  | Indica si la nota està arxivada.                 |
| `{{isPinned}}`    | Indica si la nota està fixada.                   |
| `{{isTrashed}}`   | Indica si la nota és a la paperera.              |
| `{{color}}`       | Nom del color de Google Keep.                   |
| `{{labels}}`      | Matriu de registres d'etiquetes.                 |
| `{{sharees}}`     | Matriu de persones amb qui s'ha compartit la nota. |
| `{{annotations}}` | Matriu de registres d'anotacions d'enllaç.        |

El títol original de Google Keep està disponible com a `{{source.title}}`. La variable compartida `{{title}}` conté el títol de la nota importada.

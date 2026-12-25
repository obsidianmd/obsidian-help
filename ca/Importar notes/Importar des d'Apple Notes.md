---
permalink: import/apple-notes
cssclasses:
  - soft-embed
---
Obsidian et permet migrar fàcilment les teves notes des d'Apple Notes utilitzant el [[Importador|connector Importador]]. Això convertirà les teves dades d'Apple Notes a fitxers Markdown duradors, que pots utilitzar amb Obsidian i moltes altres aplicacions.

Actualment, l'Importador només permet migrar des d'Apple Notes a macOS. Encara no està disponible a iOS.

## Importar dades d'Apple Notes a Obsidian

Necessitaràs el connector oficial d'Obsidian [[Importador]], que pots [instal·lar aquí](obsidian://show-plugin?id=obsidian-importer).

1. Obre **[[Configuració]]**.
2. Ves a **Connectors de la comunitat** i [instal·la l'Importador](obsidian://show-plugin?id=obsidian-importer).
3. Habilita el connector Importador.
4. Obre l'Importador a Configuració o mitjançant la [[Paleta d'ordres]].
5. A **Format de fitxer** escull **Apple Notes**.
6. Selecciona **Importar**.
7. Selecciona **Obrir** a la finestra emergent que apareix amb el títol `Select the "group.com.apple.notes" folder to allow Obsidian to read Apple Notes data`.
8. Revisa la plantilla generada i previsualitza exemples de les teves notes.
9. Selecciona **Importar** i espera fins que la importació s'hagi completat.

## Personalitzar les notes importades

Abans que comenci la importació, l'Importador mostra una previsualització generada a partir de la teva selecció d'Apple Notes. Pots editar la plantilla generada, les propietats i el nom de la nota, o escollir una plantilla Markdown de la teva arca. Consulta [[Plantilles de l'importador]].

## Contingut compatible

El connector Importador d'Obsidian admet pràcticament tots els tipus de contingut d'Apple Notes. Això inclou taules, imatges, dibuixos, escanejos, PDFs i enllaços introduïts a iOS 17.

> [!Warning]
> Les notes protegides amb contrasenya estan xifrades per Apple, per la qual cosa cal desbloquejar-les abans d'importar-les. Qualsevol nota bloquejada serà omesa.

### Escanejos

Apple emmagatzema els escanejos en diversos formats segons com es van crear. Per preservar les dades originals, això significa que s'exportaran de manera diferent.

* Els escanejos creats o visualitzats en versions anteriors de macOS o iOS s'exportaran com una sèrie d'imatges sense retallar.
* Els escanejos creats o visualitzats en versions més noves de macOS o iOS normalment s'exportaran com a imatges retallades.
* Els escanejos que han estat editats utilitzant les funcionalitats introduïdes a iOS 17 normalment s'exportaran com a PDFs.

## Plantilles

Fes servir les [[Plantilles de l'importador|plantilles de l'importador]] per configurar completament com s'importen les teves dades d'Apple Notes.

![[Plantilles de l'importador#Variables]]

A més, Apple Notes proporciona la variable següent.

| Variable       | Descripció                 |
| -------------- | -------------------------- |
| `{{isPinned}}` | Si la nota està fixada.    |

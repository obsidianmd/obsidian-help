---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian et permet migrar fàcilment les teves notes de Bear utilitzant el [[Importador|connector Importador]]. Això convertirà les teves dades de Bear a fitxers Markdown duradors, que pots utilitzar amb Obsidian i moltes altres aplicacions.

## Exporta les teves dades de Bear

Obsidian pot utilitzar els formats de còpia de seguretat de Bear `.bear2bk` o `ApplicationData.zip`.

### iOS

1. Obre Bear.
2. Ves a **Configuració** → **Avançat** → **Comparteix les dades de l'aplicació**.
3. Tria una ubicació per al teu fitxer de còpia de seguretat.
4. Ara hauries de tenir un fitxer `ApplicationData.zip` que conté totes les teves notes.

### macOS

1. Obre Bear.
2. Ves a **Fitxer** → **Fes una còpia de seguretat de les notes**.
3. Tria una ubicació per al teu fitxer de còpia de seguretat.
4. Fes clic a **Exporta les notes**.
5. Ara hauries de tenir un fitxer `.bear2bk` que conté totes les teves notes.

## Importa les teves dades de Bear a Obsidian

Necessitaràs el connector oficial d'Obsidian [[Importador]], que pots [instal·lar aquí](obsidian://show-plugin?id=obsidian-importer).

1. Obre **[[Configuració]]**.
2. Ves a **Connectors de la comunitat** i [instal·la l'Importador](obsidian://show-plugin?id=obsidian-importer).
3. Habilita el connector Importador.
4. Obre l'Importador des de la configuració o amb la [[Paleta d'ordres|paleta d'ordres]].
5. A **Format de fitxer** tria **Bear (.bear2bk, .zip)**.
6. Selecciona la ubicació del teu fitxer de còpia de seguretat de Bear.
7. Selecciona **Importar** per revisar la plantilla generada i previsualitzar exemples de les teves notes.
8. Selecciona **Importar** de nou i espera fins que la importació estigui completa.

## Plantilles

Utilitza les [[Plantilles de l'importador|plantilles de l'importador]] per configurar completament com s'importen les teves dades de Bear.

![[Plantilles de l'importador#Variables]]

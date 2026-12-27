---
permalink: import/notion
cssclasses:
  - soft-embed
---
Obsidian et permet migrar fàcilment les teves dades des de Notion utilitzant el [[Importador|connector Importador]]. Això converteix el teu espai de treball de Notion en fitxers Markdown duradors que pots utilitzar fora de línia amb Obsidian i moltes altres aplicacions.

Obsidian ofereix dues maneres d'importar les teves dades de Notion:

1. **Compte de Notion (recomanat)** es connecta directament al teu espai de treball i et permet conservar bases de dades i fórmules que es converteixen a [[Introducció a Bases|Bases]]. Requereix un token d'integració de Notion i una connexió a internet.
2. **Importació per fitxer** utilitza els fitxers d'exportació `.zip` de Notion. No conserva les bases de dades però no requereix un token d'API ni connexió a internet.

## Personalitzar les pàgines importades

Ambdós mètodes d'importació mostren una previsualització abans que comenci la importació. Pots editar la plantilla generada o escollir una plantilla Markdown de la teva arca. Configuracions com la portada i els noms de propietats de la base de dades actualitzen les propietats generades que es mostren a la previsualització. Consulta [[Plantilles de l'importador]].

## Importar des del teu compte de Notion

### Crear un token d'accés a l'API de Notion

Per accedir a les teves dades de Notion mitjançant l'API necessites un token d'accés. Aquest pas triga uns dos minuts a completar-se.

El token és una cadena llarga de números i lletres que normalment comença amb `ntn_...` i que et permetrà descarregar les teves dades de Notion.

1. Inicia la sessió al teu panell de [Connexions de Notion](https://app.notion.com/developers/connections).
2. Escull **Nova connexió**.
	1. Dona un nom a la teva connexió, p. ex. "Personal". Es pot utilitzar qualsevol nom.
	2. Escull **Token d'accés** com a mètode d'autenticació.
	3. Escull l'espai de treball que vols exportar al camp **Instal·lable a**.

![[notion-integration.png#interface]]

3. Fes clic a **Crear connexió**.
4. A la pestanya **Configuració** el teu token d'API és accessible al camp **Token d'accés**.
5. Selecciona **Mostra** i després **Copia**.
6. Desa el token en un lloc segur com el teu gestor de contrasenyes.

![[notion-token.png#interface]]

A continuació, dona accés a la teva connexió a les pàgines i bases de dades de Notion que vols importar.

1. Vés a la pestanya **Accés al contingut** de la connexió que acabes de crear.
2. Afegeix les pàgines i bases de dades que vols importar.

![[notion-content.png#interface]]

Ara pots convertir les teves dades utilitzant l'Importador d'Obsidian.

### Importar les teves dades de Notion via API

Necessitaràs el connector oficial d'Obsidian [[Importador]], que pots [instal·lar aquí](obsidian://show-plugin?id=obsidian-importer).

1. Obre **[[Configuració]]**.
2. Vés a **Connectors de la comunitat** i [instal·la l'Importador](obsidian://show-plugin?id=obsidian-importer).
3. Habilita el connector Importador.
4. Obre l'Importador a Configuració o amb la [[Paleta d'ordres]].
5. Sota **Format del fitxer** selecciona **Notion (API)**
6. Sota **Token d'API**, fes clic a **Enllaça...** per afegir un nou secret. Per a l'**ID**, dona-li un nom com `notion`, i per al **Secret** enganxa el teu **Token d'accés** de Notion.
7. Fes clic a **Carrega** per escollir les bases de dades i pàgines que vols importar.
8. Revisa i edita les opcions d'importació.
9. Selecciona **Importar** per revisar la plantilla generada i previsualitzar exemples de les teves pàgines.
10. Selecciona **Importar** de nou i espera fins que la importació sigui completa.

### Limitacions

> [!info] La importació per API és nova
> L'importador de l'API de Notion és nou. A causa de la complexitat dels espais de treball de Notion, alguns casos especials poden no haver-se tingut en compte. Si trobes problemes amb la conversió, [envia un informe d'error](https://github.com/obsidianmd/obsidian-importer/issues) perquè puguem millorar-lo.

A causa dels límits de velocitat de l'API de Notion, importar espais de treball grans pot trigar un temps considerable. Si us plau, tingues paciència.

A causa de les limitacions de l'API de Notion algunes dades no estan disponibles o no es poden convertir:

- Les vistes de bases de dades que no siguin taulers no s'importen, i els taulers no conserven els seus filtres, ordenacions ni subgrups.
- En un tauler agrupat per una propietat de selecció múltiple, persona o relació, una targeta amb diversos valors va en una sola columna per a aquella combinació de valors.
- Les [fonts de dades vinculades](https://developers.notion.com/docs/working-with-databases#additional-types-of-databases) no s'importen: *"L'API de Notion no admet actualment fonts de dades vinculades. Quan comparteixis una base de dades amb la teva integració, assegura't que contingui la font de dades original!"*
- Funcions `People`: `name()` i `email()`
- Funcions `Text`: `style()` i `unstyle()`

A més, l'Importador farà els canvis següents:

- Les pàgines sense pàgines secundàries o bases de dades s'importaran com a `[nom del fitxer].md` en lloc de `[nom del fitxer]/[nom del fitxer].md`.
- Les bases de dades sempre es representen com a carpetes amb el nom `[nom de la base de dades]` amb un fitxer `[nom de la base de dades].base` al seu interior. La base té una vista de taula amb totes les propietats i, a Obsidian 1.14 i posteriors, una [[Vista Kanban]] per a cada tauler de Notion, agrupada per la mateixa propietat.

## Importar fitxers de Notion (.zip)

La importació per fitxer és una manera alternativa d'importar les teves dades de Notion. Aquest mètode no conserva les bases de dades però no requereix un token d'API ni connexió a internet.

### Exportar les teves dades de Notion

Per preparar les teves dades per a la importació, hauràs d'exportar tot el teu espai de treball utilitzant el format d'exportació HTML de Notion. Recomanem que no utilitzis l'exportació Markdown de Notion ja que omet dades importants. Has de tenir accés d'administrador a l'espai de treball de Notion per exportar tot el contingut de l'espai de treball.

1. Vés a **Configuració** a la part superior de la barra lateral de Notion.
2. Sota **Espai de treball** selecciona **General**.
3. Cerca i selecciona **Exportar tot el contingut de l'espai de treball**.
4. Sota **Format d'exportació** selecciona **HTML**.
5. Escull **Inclou-ho tot**.
6. Habilita **Crear carpetes per a les subpàgines**.
7. Rebràs un fitxer `.zip` per correu electrònic o directament al navegador.

![[notion-export.png#interface]]

![[notion-export-2.png#interface]]

### Importar el teu fitxer .zip de Notion

Necessitaràs el connector oficial d'Obsidian [[Importador]], que pots [instal·lar aquí](obsidian://show-plugin?id=obsidian-importer).

1. Obre **[[Configuració]]**.
2. Vés a **Connectors de la comunitat** i [instal·la l'Importador](obsidian://show-plugin?id=obsidian-importer).
3. Habilita el connector Importador.
4. Obre l'Importador a Configuració o amb la [[Paleta d'ordres]].
5. Sota **Format del fitxer** selecciona **Notion (.zip)**
6. Escull el fitxer `.zip` amb els fitxers de Notion que vols importar. *Es recomana importar tot el teu Notion alhora perquè els enllaços interns es puguin conciliar correctament.*
7. _Opcionalment_, selecciona una carpeta per a la importació. Les teves pàgines i bases de dades de Notion s'imbricaran dins d'aquesta carpeta.
8. Habilita **Desa les pàgines pare en subcarpetes** per mantenir l'estructura de Notion. *Tingues en compte que a Notion pots escriure contingut en carpetes, això no és possible a Obsidian i aquestes pàgines s'afegiran com a subpàgina dins de la carpeta.*
9. Selecciona **Importar** per revisar la plantilla generada i previsualitzar exemples de les teves pàgines.
10. Selecciona **Importar** de nou i espera fins que la importació sigui completa.

### Resolució de problemes

Si trobes problemes en importar des de Notion:

- Assegura't d'utilitzar **HTML** com a format d'exportació a Notion, **no Markdown**.
- Si Obsidian sembla congelar-se durant la importació, desactiva els connectors de la comunitat i torna-ho a intentar.

Has trobat alguna altra cosa? Cerca al [repositori de l'Importador](https://github.com/obsidianmd/obsidian-importer/issues) per veure si altres persones ho han experimentat.

#### Importar espais de treball grans

Si estàs important un espai de treball amb múltiples gigabytes de dades, l'exportació des de Notion pot contenir fitxers `.zip` imbricats. En aquest cas pots veure un missatge d'error d'importació que s'assembla a alguna cosa com això:

```
Import failed {id}.zip/{id}-Part-1.zip undefined.
```

Si veus aquest error, pots descomprimir el fitxer de Notion i després importar els fitxers `Export-{id}-Part-1.zip` imbricats.

## Plantilles

Utilitza [[Plantilles de l'importador|Plantilles de l'importador]] per configurar completament com s'importen les teves dades de Notion.

![[Plantilles de l'importador#Variables]]

---
permalink: plugins/templates
cssclasses:
  - soft-embed
publish: true
mobile: true
description: Plantilles és un connector bàsic que us permet inserir fragments de text predefinits a la vostra nota activa.
---
Plantilles és un [[Connectors principals|connector bàsic]] que et permet inserir fragments de text predefinits a la nota activa.

## Configura la carpeta de plantilles

1. A la cantonada inferior esquerra, selecciona **[[Configuració]]** ![[lucide-cog.svg#icon]].
2. A **Connectors bàsics → Plantilles → Ubicació de la carpeta de plantilles**, introdueix la carpeta que conté les teves plantilles.

## Variables de plantilla

Pots afegir informació dinàmica a les teves plantilles utilitzant _variables de plantilla_. Quan insereixes una plantilla que conté una variable de plantilla, Plantilles la substitueix pel seu valor corresponent.

| Variable    | Descripció                                          |
|-------------|-----------------------------------------------------|
| `{{title}}` | Títol de la nota activa.                            |
| `{{date}}`  | Data d'avui. **Format per defecte:** `YYYY-MM-DD`.  |
| `{{time}}`  | Hora actual. **Format per defecte:** `HH:mm`.       |

Tant `{{date}}` com `{{time}}` et permeten canviar el format per defecte utilitzant una _cadena de format_.

Per establir una cadena de format, afegeix dos punts (`:`) seguits d'una cadena de [tokens de format de Moment.js](https://momentjs.com/docs/#/displaying/format/), per exemple `{{date:YYYY-MM-DD}}`.

Pots utilitzar `{{date}}` i `{{time}}` amb cadenes de format de la mateixa manera, per exemple `{{time:YYYY-MM-DD}}`.

Pots canviar els formats de data i hora per defecte a **[[Configuració]] → Connectors bàsics → Plantilles → Format de data** i **[[Configuració]] → Connectors bàsics → Plantilles → Format d'hora**. ^template-settings-date-time-formatting

> [!tip]- Utilitza variables de data i hora en altres connectors
> També pots utilitzar les variables de plantilla `{{date}}` i `{{time}}` als connectors [[Notes diàries]] i [[Creador de notes úniques]].

## Crear una plantilla

A la [[#Configura la carpeta de plantilles|carpeta de plantilles]], [[Gestionar notes#Crear una nota nova|crea una nota]] que contingui el text que vols que aparegui quan utilitzis la plantilla. Pots fer servir [[#Variables de plantilla|variables de plantilla]] per a text dinàmic com la data actual.

Per exemple, aquí tens una plantilla per a notes d'estudi:

```markdown
---
topic: 
date: "{{date}}"
course: 
tags:
  - studies
---

# {{title}}

## Conceptes clau


## Detalls importants


## Exemples


## Preguntes
- 

## Resum


## Temes relacionats
- [[]]
```

> [!warning]+ Edita les plantilles en mode de codi font
> A la [[Vistes i mode d'edició#Previsualització en viu|previsualització en viu]], el panell **Propietats en el document** pot sobreescriure les variables de plantilla que no tinguin cometes.
>
> Per evitar-ho, edita les plantilles en [[Vistes i mode d'edició#Mode de codi font|mode de codi font]], o estableix **[[Configuració]] → Editor → [[Configuració#Propietats en el document|Propietats en el document]]** a **Codi font**.

## Inserir una plantilla a la nota activa

> [!todo] [[#Configura la carpeta de plantilles]] abans d'inserir una plantilla. L'ordre **Inserir plantilla** només apareix si has configurat la carpeta i estàs editant una nota.

1. Obre la [[Paleta d'ordres]] i executa **Plantilles: Inserir plantilla**.
2. Selecciona la plantilla per inserir-la a la posició del cursor a la nota activa.

Per inserir plantilles amb una drecera de teclat, [[Tecles d'accés ràpid#Configurar una drecera de teclat|configura una drecera de teclat]] per a `Plantilles: Inserir plantilla`.

El contingut de la plantilla s'insereix a la posició actual del cursor. Si el cursor no és al cos de la nota, el contingut s'insereix a l'última posició del cursor.

Per començar cada nota nova amb la mateixa plantilla, estableix una [[Configuració#Plantilla per defecte per a les notes noves|plantilla per defecte per a les notes noves]].

### Propietats de plantilla

![[Propietats#^templates-properties]]

## Inserir la data i hora actuals a la nota activa

Utilitza les ordres `Plantilles: Inserir data actual` i `Plantilles: Inserir hora actual` per inserir la data i hora actuals a la posició actual del cursor. Com l'ordre `Inserir plantilla`, també pots fer-ho amb la paleta d'ordres o una drecera de teclat personalitzada.

La data i hora inserides utilitzen el [[#^template-settings-date-time-formatting|format establert a la configuració del connector]].

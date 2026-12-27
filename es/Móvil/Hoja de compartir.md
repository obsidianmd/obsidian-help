---
permalink: share-sheet
description: Captura contenido de páginas web y otras aplicaciones en tu bóveda de Obsidian usando la hoja de compartir.
---
La hoja de compartir de Obsidian te permite capturar contenido de páginas web. También funciona con aplicaciones como YouTube y otras redes sociales.

## iOS

> [!note]
> - La hoja de compartir nativa está disponible en iOS e iPadOS 18 y versiones posteriores.
> - Las funciones de la hoja de compartir descritas en esta sección requieren Obsidian 1.13.0 o posterior.

Usa la hoja de compartir para enviar rápidamente contenido desde otra aplicación a Obsidian:

1. En otra aplicación, toca el botón **Compartir**.
2. Selecciona **Obsidian**.
3. Elige una ubicación.
4. Revisa o edita el contenido capturado.
5. Toca **Guardar**.

![[ios-share-sheet-extension.png#phone|300]]

### Ubicaciones

Las ubicaciones te permiten decidir a dónde debe ir el contenido compartido antes de guardarlo.

Las ubicaciones pueden capturar en:

- **Nueva nota** — Crear una nueva nota en una bóveda o carpeta.
- **Nota diaria** — Añadir contenido al principio o al final de la nota diaria de hoy.
- **Nota marcada** — Añadir contenido al principio o al final de una nota marcada.
- **Nota** — Elegir una nota existente en tu bóveda.
- **Nuevo marcador** — Guardar una URL compartida en los marcadores de Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Personalizar ubicaciones

Puedes crear ubicaciones para flujos de trabajo comunes, como guardar artículos en una bandeja de entrada, añadir citas a tu nota diaria o agregar enlaces a marcadores.

Para personalizar las ubicaciones:

1. Abre Obsidian desde la hoja de compartir de iOS.
2. Toca la ubicación actual en la barra de herramientas.
3. Toca el botón **+** para crear una nueva ubicación, o selecciona una ubicación existente para editarla.
4. Elige la bóveda, el comportamiento y los ajustes opcionales.

Dependiendo del tipo de `Comportamiento`, puedes configurar opciones como:

- Carpeta
- Plantilla
- Grupo de marcadores
- Posición de añadir al principio o al final
- Si los enlaces compartidos capturan el **Texto completo** o solo la **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Usar una plantilla al compartir

Puedes usar una plantilla al compartir contenido desde la hoja de compartir. Las plantillas te permiten formatear el contenido web capturado con detalles como el título de la página, el autor, el sitio web de origen y la fecha de publicación.

Para configurar una ubicación con una plantilla:

1. Abre Obsidian desde la hoja de compartir de iOS.
2. Toca la ubicación actual en la barra de herramientas.
3. Toca el botón **+** para crear una nueva ubicación.
4. Introduce un nombre para la ubicación.
5. Selecciona una bóveda.
6. Establece **Comportamiento** en **Nueva nota**.
7. En la sección **Opcional**, toca **Plantilla**.
8. Selecciona una nota de tu bóveda para usarla como plantilla.
9. Toca **Guardar** para guardar la ubicación.

![[ios-share-sheet-set-template.png#phone|300]]

Cuando compartes un enlace usando esta ubicación, Obsidian aplica primero la plantilla y luego añade el contenido compartido.

Marcadores de posición compatibles en plantillas:

| Marcador de posición | Descripción |
| --- | --- |
| `{{author}}` | Autor del artículo |
| `{{description}}` | Descripción o resumen del artículo |
| `{{domain}}` | Nombre de dominio del sitio web |
| `{{favicon}}` | URL del favicon del sitio web |
| `{{image}}` | URL de la imagen principal del artículo |
| `{{published}}` | Fecha de publicación del artículo, usando el formato de fecha predeterminado |
| `{{published: YYYY-MM-DD}}` | Fecha de publicación usando un formato de fecha personalizado |
| `{{site}}` | Nombre del sitio web |
| `{{title}}` | Título del artículo |
| `{{url}}` | URL del artículo |
| `{{wordCount}}` | Número total de palabras en el contenido extraído |

También puedes usar los marcadores de posición estándar de fecha y hora de plantillas:

| Marcador de posición | Descripción |
| --- | --- |
| `{{date}}` | Fecha actual |
| `{{date: YYYY-MM-DD}}` | Fecha actual usando un formato personalizado |
| `{{time}}` | Hora actual |
| `{{time: HH:mm}}` | Hora actual usando un formato personalizado |

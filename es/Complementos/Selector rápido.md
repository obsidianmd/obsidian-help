---
permalink: plugins/quick-switcher
description: El Selector rápido es un complemento principal que te permite buscar y abrir notas usando solo tu teclado.
---
El Selector rápido es un [[Complementos principales|complemento principal]] que te permite buscar y abrir notas usando solo tu teclado.

## Abrir el Selector rápido

Hay varias formas de abrir el Selector rápido cuando está habilitado:
- Presiona `Ctrl+O` (o `Cmd+O` en macOS) para abrir el Selector rápido;
- En escritorio, selecciona **Archivo** → **Abrir rápidamente...** en el menú de la aplicación;
- En teléfonos, cuando no estás editando una nota, selecciona ![[lucide-search.svg#icon]] en la [[Navegación#Barra de navegación|barra de navegación]].

## Abrir una nota con el Selector rápido

1. [[#Abrir el Selector rápido]].
2. Escribe para buscar una nota por nombre o alias.
3. Navega hasta la nota usando las teclas de flecha.
4. Presiona `Enter` para abrir la nota seleccionada.

> [!info] Coincidencia difusa
> Las sugerencias de archivos coinciden con las letras en orden, incluso si omites algunas. Por ejemplo, `nd` puede coincidir con `Notas diarias`.

Si el texto no coincide con ninguna nota, puedes presionar `Enter` para crear una nota con ese nombre. Incluso si el texto coincide con una o más notas similares, puedes crear una nota con el nombre exacto presionando `Shift+Enter`.

Puedes abrir la nota seleccionada en una nueva pestaña presionando `Ctrl+Enter` (o `Cmd+Enter` en macOS).

> [!tip] Alternar entre dos notas
> Si el término de búsqueda está vacío, el Selector rápido muestra las notas más recientes. Alterna entre dos notas abriendo el Selector rápido, presionando la flecha `Abajo` y luego presionando `Enter`.


> [!info] Archivos excluidos
> Los archivos que coincidan con tus patrones de [[Configuración#Archivos excluidos|Archivos excluidos]] se despriorizan en los resultados del Selector rápido.

## Buscar en el menú de un archivo

Puedes ejecutar una acción sobre un archivo, como renombrarlo o moverlo, sin abrirlo primero.

1. [[#Abrir el Selector rápido]] y busca el archivo.
2. Presiona la flecha `Derecha` para buscar en el menú del archivo. En iPhone con la [[Aplicación móvil#Native interface|interfaz nativa]], desliza hacia la izquierda sobre el archivo.
3. Escribe para encontrar una acción, y luego selecciónala o presiona `Enter`.

Para buscar en el menú del archivo activo, ejecuta **Selector rápido: Buscar en el menú del archivo actual** desde la [[Paleta de comandos|paleta de comandos]].

---
permalink: keyboard
publish: true
mobile: true
description: 'Usa y personaliza la barra de herramientas del editor, el teclado de formato y el Gamepad de Markdown en dispositivos móviles.'
---
En [[iOS e iPadOS|iOS]] y [[Android]], Obsidian añade una barra de herramientas sobre el teclado del sistema, y dos teclados para editar Markdown:

- La [[#Barra de herramientas del editor|barra de herramientas del editor]] inserta enlaces y adjuntos, y ejecuta comandos.
- El [[#Teclado de formato|teclado de formato]] aplica estilos al texto.
- El [[#Gamepad de Markdown]] mueve el cursor, selecciona texto y edita bloques y tablas.

## Barra de herramientas del editor

La barra de herramientas del editor es la fila de botones sobre el teclado. Desliza a la izquierda o derecha en la barra de herramientas para ver más botones.

![[ios-editor-toolbar.png|386]]

De forma predeterminada, tiene estos botones:

- ![[lucide-paperclip.svg#icon]] **Insertar archivo adjunto** añade un archivo, dibujo, escaneo o foto. Consulta [[Archivos adjuntos#Añadir un adjunto en el móvil|Añadir un adjunto en móvil]].
- ![[lucide-command.svg#icon]] **Comandos** abre una lista de comandos con búsqueda.
- ![[lucide-link.svg#icon]] **Añadir enlace** añade un [[Enlaces internos|enlace interno]]. Mantén presionado para añadir una incrustación o un enlace externo en su lugar.
- ![[lucide-undo-2.svg#icon]] **Deshacer** y ![[lucide-redo-2.svg#icon]] **Rehacer** retroceden y avanzan a través de tus ediciones.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Teclado de formato** abre el [[#Teclado de formato|teclado de formato]].
- ![[lucide-list-plus.svg#icon]] **Teclado de bloques** abre el [[#Gamepad de Markdown]].
- **Opciones contextuales** dependen de dónde se encuentra tu cursor.

### Opciones contextuales

La barra de herramientas añade botones cuando tu cursor está en uno de estos bloques:

- **Lista** — Aplica o quita sangría al elemento, muévelo arriba o abajo, o cambia el tipo de lista.
- **Tabla** — Añade o elimina filas y columnas, o mueve una fila arriba o abajo.
- **Bloque de código** — Elige el lenguaje.
- **Destacado** — Elige el tipo.

### Personalizar la barra de herramientas del editor

1. Abre **[[Configuración]] → Interfaz → Barra de herramientas del editor**.
2. Arrastra un botón para moverlo, o elimina los que no uses.
3. Selecciona **Añadir un comando...** para añadir un botón para un comando.

Para recuperar un botón predeterminado, selecciónalo en **Valores predeterminados**. Para deshacer todos tus cambios, selecciona **Restaurar los valores por defecto**.

### Personalizar la lista de comandos

El botón **Comandos** muestra primero tus comandos elegidos, seguidos de los demás que puedes ejecutar. Para elegir cuáles aparecen primero:

1. Abre **[[Configuración]] → Interfaz → Comandos del editor**.
2. En **Comandos**, arrastra los comandos para reordenarlos, o elimina los que no uses.
3. Para añadir un comando de edición, selecciónalo en **Más comandos**. Para añadir cualquier otro comando, selecciona **Añadir un comando...**.

## Cambiar de teclado

El teclado de formato y el Gamepad de Markdown toman el lugar del teclado del sistema. Mientras editas una nota, usa los botones en la barra de herramientas del editor:

- Selecciona ![[obsidian-icon-upper-lowercase.svg#icon]] para abrir el teclado de formato.
- Selecciona ![[lucide-list-plus.svg#icon]] para abrir el Gamepad de Markdown. En los ajustes, este botón se llama **Teclado de bloques**.
- Desliza a la izquierda o derecha en las teclas para moverte entre los dos. En el Gamepad, inicia el deslizamiento fuera de los pads.
- Selecciona el mismo botón de nuevo para volver al teclado del sistema.

Si no ves estos botones, [[#Personalizar la barra de herramientas del editor|añádelos de nuevo a la barra de herramientas]].

## Teclado de formato

Selecciona texto y luego selecciona una tecla para darle formato. Si no hay nada seleccionado, el formato se aplica a la palabra en el cursor, o al siguiente texto que escribas.

![[ios-formatting-keyboard.png|400]]

- **Encabezados** — Convierte la línea en un encabezado, o de vuelta en texto del cuerpo.
- **Texto** — Negrita, cursiva, tachado, código y resaltado. Elige el color de resaltado con la tecla junto a él.
- **Listas** — Viñeta, numerada y listas de tareas. Aplica o quita sangría a un elemento.
- **Enlaces** — Añade un [[Enlaces internos|enlace interno]] o enlace externo. El teclado del sistema vuelve para que puedas escribir.
- **Ecuaciones y notas al pie** — Añade ecuaciones en línea o una [[Sintaxis de formato básico#Notas al pie|nota al pie]].

Selecciona una tecla resaltada de nuevo para eliminar ese formato.

## Gamepad de Markdown

El Gamepad de Markdown tiene la disposición de un mando de juego, con un pad a cada lado y teclas en el medio.

![[ios-markdown-gamepad.png|400]]

- **Pad derecho** — Mueve el cursor arriba, abajo, izquierda o derecha. Mantén una dirección para seguir moviéndote.
- **Pad izquierdo** — Mueve la línea arriba o abajo, y aplica o quita sangría.
- **Teclas centrales** — Convierte la línea en una lista o cita, o inserta un [[Destacados|destacado]], bloque de código, bloque matemático, incrustación o tabla. Elige el tipo de destacado o el lenguaje de código con la tecla junto a él.
- **Papelera** — Elimina el párrafo.
- **Seleccionar** — Activa o desactiva la selección. Esta tecla está junto a **Papelera**.

### Seleccionar texto

Cuando la selección está activada, los pads y las teclas cambian:

![[ios-markdown-gamepad-select.png|400]]

- El pad izquierdo mueve el inicio de la selección, y el pad derecho mueve el final.
- Las teclas centrales cortan, copian y pegan.
- **Seleccionar bloque** selecciona el bloque en el cursor. La tecla luego cambia a **Seleccionar todo** para toda la nota, y después a **Deseleccionar todo**. En una celda de tabla, selecciona el texto de la celda en su lugar.
- **Papelera** elimina el texto seleccionado.

La selección también se desactiva cuando cierras el teclado.

### Editar tablas

Cuando tu cursor está en una [[Sintaxis de formato avanzado#Tablas|tabla]], las teclas cambian a controles de tabla:

![[ios-markdown-gamepad-table.png|400]]

- **Pad izquierdo** — Mueve la fila arriba o abajo, o la columna a la izquierda o derecha.
- **Teclas centrales** — Añade, duplica o elimina una fila o columna, y alinea una columna a la izquierda, centro o derecha. Selecciona la alineación activa de nuevo para restablecerla.
- **Papelera** — Elimina la tabla.

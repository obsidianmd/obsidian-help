---
permalink: edit-and-read
---
Obsidian te permite controlar cómo lees y editas notas escritas en Markdown usando _vistas_ y _modos_.

- **Vistas** alternan entre leer y editar tus notas.
- **Modos** controlan cómo se muestra el Markdown mientras estás editando.

> [!note] Nota
> De forma predeterminada, Obsidian abre nuevas pestañas en modo de edición. Puedes cambiar esto en **[[Configuración]] → Editor → Vista por defecto para nuevas pestañas**.

Los menús y ajustes usan nombres más cortos: **Leer** para la vista de lectura, **Editar** para la vista previa en vivo, y **Fuente** para el modo de código fuente. Algunos menús solo muestran **Leer** y **Fuente**.

## Vista de lectura

La *vista de lectura* muestra tu nota sin la sintaxis Markdown, ofreciendo un formato limpio y legible para una revisión enfocada.

Para cambiar a la *vista de lectura*:

- Haz clic en el selector de vista ![[lucide-book-icon.svg#icon]] en la esquina superior derecha del editor.
- O haz clic en el icono de estado interactivo ![[lucide-edit-3.svg#icon]] o ![[lucide-code-xml.svg#icon]] en la barra de estado y selecciona **Leer**.
- O selecciona **Más opciones** ![[lucide-more-horizontal.svg#icon]] y luego **Leer**.
- O presiona `Ctrl+E` (`Cmd+E` en macOS).

> [!note] Nota
> Activa **[[Configuración]] → Interfaz → Mostrar la barra de título de pestaña** para ver el icono del selector de vista.
> 
> Si está desactivado, activa **[[Configuración]] → Editor → Estado del editor** para alternar las vistas desde la barra de estado.

> [!tip] Ver lado a lado
> Para abrir una nota tanto en *vista de edición* como en *vista de lectura* al mismo tiempo, mantén presionado `Ctrl` (o `Cmd` en macOS) y haz clic en el selector de vista.

## Vista de edición

La *vista de edición* te permite realizar cambios en tu nota.

Mientras estás en la *vista de edición*, el *modo de edición* define cómo se muestra el Markdown. Puedes elegir uno de dos *modos de edición*: *Vista previa en vivo* o *Modo de código fuente*.

### Vista previa en vivo

La *vista previa en vivo* muestra texto formateado en línea mientras oculta la mayor parte de la sintaxis Markdown. Cuando tu cursor entra en contenido formateado, la sintaxis subyacente se vuelve visible para su edición.

Para cambiar a *vista previa en vivo*:

- Haz clic en el selector de vista ![[lucide-edit-3.svg#icon]] en la esquina superior derecha del editor.
- O haz clic en el icono de estado interactivo ![[lucide-book-icon.svg#icon]] o ![[lucide-code-xml.svg#icon]] en la barra de estado y selecciona **Editar**.
- O presiona `Ctrl+E` (`Cmd+E` en macOS).
- O usa el [[Paleta de comandos|comando]] **Alternar vista de lectura**.

> [!tip] En muchos casos, la vista previa en vivo puede eliminar la necesidad de cambiar a la [[#Vista de lectura]].

### Modo de código fuente

El *modo de código fuente* muestra toda la sintaxis Markdown exactamente como fue escrita. Úsalo si prefieres texto sin formato o necesitas un control preciso del formato.

Para cambiar al *modo de código fuente*:

- Haz clic en el icono de estado interactivo ![[lucide-book-icon.svg#icon]] o ![[lucide-edit-3.svg#icon]] en la barra de estado y selecciona **Fuente**.
- O selecciona **Más opciones** ![[lucide-more-horizontal.svg#icon]] y luego **Fuente**.
- O usa el [[Paleta de comandos|comando]] **Alternar modo de código fuente**.

> [!note] Nota
> Para abrir nuevas pestañas en *modo de código fuente*, configura **[[Configuración]] → Editor → Vista por defecto para nuevas pestañas** a **Fuente**.

> [!tip] Alternar *modo de edición*
> Para alternar entre *vista previa en vivo* y *modo de código fuente* rápidamente, configura un [[Teclas de acceso rápido|atajo de teclado]] para el [[Paleta de comandos|comando]] **Alternar modo de código fuente**.

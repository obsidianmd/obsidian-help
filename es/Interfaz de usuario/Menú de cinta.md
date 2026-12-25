---
permalink: ribbon
publish: true
mobile: true
description: 'Aprende a usar el menú de cinta, un espacio para comandos comunes en Obsidian, y a personalizarla en escritorio y móvil.'
---
El menú de cinta funciona como un espacio para comandos comunes dentro de Obsidian.

En escritorio, se encuentra en la [[Barra lateral#Abrir barras laterales ocultas|barra lateral izquierda]] y permanece visible incluso cuando la barra lateral izquierda está cerrada. Las bóvedas nuevas ocultan el menú de cinta en escritorio. Para activarlo, consulta [[#Mostrar el menú de cinta]].

En tabletas, se encuentra a la izquierda, como en escritorio, cuando **Mostrar menú de cinta** está activado. Los teléfonos no tienen menú de cinta por defecto. Ejecuta sus acciones desde la [[Paleta de comandos]], o añádelas a la [[Navegación#Barra de navegación|barra de navegación]].

## Acciones

Cada acción está representada por un icono en el menú de cinta. Al pasar el cursor sobre estos iconos se mostrará una descripción emergente, mientras que al seleccionarlos se activará la acción asociada. En móvil, puedes tocar estos iconos para activarlos.

Cuando el menú de cinta está oculto, puedes ejecutar la mayoría de sus acciones desde la [[Paleta de comandos]]. El selector de bóvedas, la ayuda y los [[Configuración|ajustes]] se encuentran en el [[Gestionar bóvedas|Perfil de bóveda]] en la parte inferior de la barra lateral izquierda.

## Personalizar el menú de cinta

La disposición personalizada de tu menú de cinta se recuerda entre sesiones. Se sincroniza con otros dispositivos y la aplicación móvil cuando los ajustes de la aplicación (en los archivos `workspace.json` y `workspace-mobile.json`) están sincronizados.

### Escritorio

En la versión de escritorio, puedes personalizar el menú de cinta de la siguiente manera:

- Reordena las acciones del menú de cinta arrastrando y soltando los iconos.
- Para ocultar acciones específicas, haz clic derecho en un espacio vacío dentro del menú de cinta y desmarca las acciones que deseas ocultar.

#### Ocultar el menú de cinta

Puedes ocultar el menú de cinta de cualquiera de estas formas:

- Haz clic derecho en el menú de cinta y selecciona **Ocultar menú de cinta**.
- En el menú de la aplicación, selecciona **Vista** → **Menú de cinta**.
- Abre **[[Configuración|Ajustes]]** → **Interfaz** y desactiva **Mostrar menú de cinta**.

#### Mostrar el menú de cinta

Para mostrar el menú de cinta en el lado izquierdo de la ventana, usa cualquiera de estas opciones:

- En el menú de la aplicación, selecciona **Vista** → **Menú de cinta**.
- Haz clic derecho en el botón de alternar la barra lateral izquierda ![[obsidian-icon-side-bar-left.svg#icon]] y selecciona **Menú de cinta**.
- Abre **[[Configuración|Ajustes]]** → **Interfaz** y activa **Mostrar menú de cinta**.

> [!tip] CSS personalizado
> Si estás usando un tema de la comunidad o CSS personalizado, asegúrate de que no oculte el menú de cinta mediante reglas de estilo personalizadas.

### Móvil

> [!note] Interfaz nativa
> En teléfonos, estos ajustes solo aparecen cuando la [[Aplicación móvil#Interfaz nativa|interfaz nativa]] está desactivada. Para abrir el menú de cinta, selecciona **Abrir menú** ![[lucide-menu.svg#icon]] al final de la barra de navegación.

En la versión móvil de Obsidian, puedes realizar acciones de acceso rápido, reordenar elementos y personalizar el menú de cinta. Para acceder a estas personalizaciones, sigue estos pasos:

1. Abre los **[[Configuración|Ajustes]]** de Obsidian ![[lucide-cog.svg#icon]].
2. Selecciona **Interfaz**.
3. Selecciona **Configuración del menú de cinta**.

#### Acceso rápido

Por defecto, la opción de acceso rápido está configurada como "Abrir el menú de cinta" con una *pulsación corta*. Si eliges otra opción como acceso rápido:

- La opción seleccionada se activará con una *pulsación corta*.
- El acceso al menú de cinta cambiará a una *pulsación larga*.

> [!info] Las opciones de acceso rápido dependen de los ajustes de Obsidian y los complementos principales que tengas habilitados.

#### Reordenar y visibilidad

Para cambiar el orden de los elementos en el menú de cinta, mantén presionado el botón de **arrastrar y soltar** ![[lucide-menu.svg#icon]] y mueve el elemento seleccionado hacia arriba o hacia abajo.

Puedes mostrar u ocultar elementos en el menú de cinta usando los botones rojo de **eliminar** ![[lucide-minus-circle.svg#icon]] o verde de **añadir** ![[lucide-plus-circle.svg#icon]] para alternar su visibilidad.

 ![[ribbon-rearrange-visibility.jpeg#interface]]

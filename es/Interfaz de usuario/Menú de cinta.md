---
permalink: ribbon
publish: true
mobile: true
description: 'Aprende a usar el menú de cinta, un espacio para comandos comunes en Obsidian, y a personalizarla en escritorio y móvil.'
---
El menú de cinta funciona como un espacio para comandos comunes dentro de Obsidian.

En escritorio, se encuentra en la [[Barra lateral#Abrir barras laterales ocultas|barra lateral izquierda]] y permanece visible incluso cuando la barra lateral izquierda está cerrada. Las bóvedas nuevas ocultan el menú de cinta en escritorio. Para activarlo, consulta [[#Mostrar el menú de cinta]].

En tabletas, se encuentra a la izquierda, como en escritorio, cuando **Mostrar menú de cinta** está activado. En su lugar, los teléfonos usan la [[Navegación#Barra de navegación|barra de navegación]], donde puedes añadir botones para los comandos que más usas.

## Acciones

Cada acción está representada por un icono en el menú de cinta. Al pasar el cursor sobre estos iconos se mostrará una descripción emergente, mientras que al seleccionarlos se activará la acción asociada. En tabletas, puedes tocar estos iconos para activarlos.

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

### Tabletas

1. Abre **[[Configuración|Ajustes]] → Interfaz → Configuración del menú de cinta**.
2. Arrastra ![[lucide-menu.svg#icon]] para mover una acción o selecciona ![[lucide-x.svg#icon]] para ocultarla.
3. Para mostrar una acción oculta, selecciónala en **Otros elementos de la cinta**.

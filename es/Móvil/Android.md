---
permalink: android
aliases:
  - Obsidian para Android
---
La aplicación móvil de Obsidian para Android lleva poderosas capacidades de toma de notas a tu dispositivo Android. Puedes descargarla desde [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) o como un [archivo APK](https://obsidian.md/download).
Es compatible con Android versión 6.0 y superior.

Esta página cubre características específicas de Android, incluyendo opciones de almacenamiento de la bóveda, mosaicos de Ajustes rápidos y accesos directos de la aplicación. Consulta también [[Widgets]] y [[Captura rápida]].

## Sync

Para sincronizar tus notas con Obsidian en Android, consulta [[Sincronizar notas entre dispositivos]].

## Ubicación de la bóveda

Cuando inicies Obsidian en Android, se te pedirá elegir dónde deben almacenarse los datos de tu bóveda. Puedes elegir **almacenamiento del dispositivo** (recomendado) o **almacenamiento de la aplicación**.

### Almacenamiento del dispositivo

Con la opción de **almacenamiento del dispositivo**, tus datos se guardan en una ubicación compartida en tu dispositivo. Esto permite que tu bóveda de Obsidian sea accesible por otras aplicaciones y servicios, como herramientas de [[Sincronizar notas entre dispositivos|sincronización]] de terceros.

Esta es la opción recomendada porque ofrece mejor compatibilidad con herramientas de sincronización y asegura que tus datos persistan incluso si desinstalas la aplicación. Sin embargo, esta opción requiere permisos adicionales para acceder a los archivos de tu dispositivo.

Debido a limitaciones de Android, Obsidian solicitará acceso a "Todos los archivos" para funcionar de manera confiable. Google recomienda esto para aplicaciones como Obsidian que se consideran "aplicaciones de gestión de documentos". [Aprender más](https://developer.android.com/training/data-storage/manage-all-files).

La aplicación solo usa este permiso para ayudarte a acceder a tus datos en tu dispositivo. Tus datos nunca son accesibles para nosotros. Para conocer más sobre cómo protegemos tus datos y aseguramos tu privacidad, visita nuestra [página de Seguridad](https://obsidian.md/security).

### Almacenamiento de la aplicación

Con la opción de **almacenamiento de la aplicación**, tus datos se guardan en el almacenamiento privado de la aplicación Obsidian. Esto mantiene tus datos aislados de otras aplicaciones para mayor privacidad.

Esta es una buena opción si no estás usando herramientas de sincronización externas y prefieres un aislamiento más estricto a nivel de aplicación para tus notas.

Con esta opción puedes usar [[Introducción a Obsidian Sync|Obsidian Sync]] y complementos de sincronización de terceros disponibles a través de [[Complementos de la comunidad]], pero no puedes usar herramientas como Syncthing que dependen del almacenamiento compartido.

> [!warning] Desinstalar Obsidian eliminará tus notas locales si estás usando almacenamiento de la aplicación
> Si usas la opción de **Almacenamiento de la aplicación**, los datos de tu bóveda local se eliminarán si desinstalas la aplicación. Los datos de tu bóveda de Obsidian en otros dispositivos no se eliminarán.

## Mosaicos de Ajustes rápidos

Requiere Android 7.0 o superior.

Añade un mosaico de Ajustes rápidos de Obsidian para un acceso rápido a la aplicación desde tu panel de notificaciones.

- **Captura rápida 1–4** — Abrir [[Captura rápida]] usando una ubicación o un tipo de captura configurado.
- **Abrir nota** — Abrir una nota específica.
- **Nueva nota** — Crear una nueva nota.
- **Nota diaria** — Abrir la nota diaria de hoy.
- **Buscar** — Abrir la búsqueda.
- **Abrir Obsidian** — Iniciar la aplicación Obsidian.

> [!note] Nota
> Solo puedes añadir un mosaico de Ajustes rápidos de cada tipo.

Los mosaicos usan las mismas opciones que los widgets correspondientes. El mosaico **Abrir nota** incluye **Bóveda**, **Nota** y **Abrir en**, pero no las opciones de visualización de Ver nota.

### Añadir un mosaico

1. Abre tu panel de notificaciones, normalmente deslizando hacia abajo desde tu barra de estado. Es posible que necesites deslizar de nuevo para ver más opciones.
2. Selecciona **Editar** en los mosaicos de Ajustes rápidos.
3. Busca un mosaico de Obsidian, luego arrástralo a donde desees.
4. Para configurar un mosaico, mantenlo pulsado.

Los mosaicos de Nueva nota, Nota diaria y Buscar funcionan tan pronto como los añades. Al tocar uno se ejecuta su acción en lugar de abrir su configuración, usando la bóveda abierta actualmente a menos que hayas elegido una bóveda específica. Eliminar un mosaico borra su configuración.

![[android-tiles.png|400]]

## Accesos directos de la aplicación

Requiere Android 7.1 o superior.

Obsidian proporciona accesos directos de la aplicación que puedes utilizar de varias formas:

- Mantén pulsado el ícono de la aplicación Obsidian.
- Arrastra un acceso directo a tu pantalla de inicio.
- Busca Obsidian en tu lanzador.

Accesos directos disponibles:

- **Nueva nota** — Crear una nueva nota en tu bóveda.
- **Gestionar bóvedas** — Abrir el selector de bóvedas para cambiar de bóveda.
- **Hoy** — Abrir la nota diaria de hoy. (Requiere el complemento principal Notas diarias)
- **Nueva nota única** — Crear una nueva nota única. (Requiere el complemento principal Creador de notas únicas)

![[android-app-shortcuts.png|400]]

> [!note] Nota
> Los accesos directos en Obsidian 1.11 no son configurables y serán renovados en versiones posteriores para ofrecer opciones más dinámicas adaptadas a tus notas específicas.

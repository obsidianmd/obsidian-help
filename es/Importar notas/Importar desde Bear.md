---
permalink: import/bear
cssclasses:
  - soft-embed
---
Obsidian te permite migrar fácilmente tus notas desde Bear usando el [[Importador|complemento Importador]]. Esto convierte tus datos de Bear a archivos Markdown duraderos que puedes usar con Obsidian y muchas otras aplicaciones.

## Exportar tus datos desde Bear

Obsidian puede utilizar los formatos de copia de seguridad de Bear `.bear2bk` o `ApplicationData.zip`.

### iOS

1. Abre Bear.
2. Ve a **Ajustes** → **Avanzado** → **Compartir datos de la aplicación**.
3. Elige una ubicación para tu archivo de copia de seguridad.
4. Ahora deberías tener un archivo `ApplicationData.zip` que contiene todas tus notas.

### macOS

1. Abre Bear.
2. Ve a **Archivo** → **Hacer copia de seguridad de las notas**.
3. Elige una ubicación para tu archivo de copia de seguridad.
4. Haz clic en **Exportar notas**.
5. Ahora deberías tener un archivo `.bear2bk` que contiene todas tus notas.

## Importar tus datos de Bear a Obsidian

Necesitarás el complemento oficial de Obsidian [[Importador]], que puedes [instalar aquí](obsidian://show-plugin?id=obsidian-importer).

1. Abre **[[Configuración]]**.
2. Ve a **Complementos de la comunidad** e [instala el Importador](obsidian://show-plugin?id=obsidian-importer).
3. Activa el complemento Importador.
4. Abre el Importador desde Ajustes o usando la [[Paleta de comandos|paleta de comandos]].
5. En **Formato de archivo** elige **Bear (.bear2bk, .zip)**.
6. Selecciona la ubicación de tu archivo de copia de seguridad de Bear.
7. Selecciona **Importar** para revisar la plantilla generada y previsualizar ejemplos de tus notas.
8. Selecciona **Importar** de nuevo y espera a que la importación finalice.

## Plantillas

Usa las [[Plantillas del importador|plantillas del importador]] para configurar completamente cómo se importan tus datos de Bear.

![[Plantillas del importador#Variables]]

---
permalink: attachments
aliases:
  - How to/Administrar archivos adjuntos
---
Puedes importar [[Formatos de archivo aceptados]], o _adjuntos_, a tu bóveda, como imágenes, archivos de audio o PDFs. Los adjuntos son archivos regulares a los que puedes acceder usando tu sistema de archivos. Los adjuntos pueden ser [[Incrustar archivos|incrustados]].

## Añadir un adjunto

Puedes añadir adjuntos a tu bóveda de múltiples maneras. Solo se pueden añadir [[Formatos de archivo aceptados]].

> [!todo]- Copiar y pegar adjuntos
> Puedes pegar adjuntos directamente en tus notas. Obsidian crea un archivo con el contenido pegado en la ubicación predeterminada de adjuntos y lo [[Incrustar archivos|incrusta]] en la nota.

> [!todo]- Arrastrar y soltar adjuntos
> Si arrastras un archivo desde tu sistema de archivos a un editor abierto, Obsidian copia el archivo a la ubicación predeterminada de adjuntos y lo [[Incrustar archivos|incrusta]] en la nota.

 > [!todo]- Descargar adjuntos a la carpeta de la bóveda
 > Puedes descargar un adjunto directamente a tu bóveda, por ejemplo si [[Importar notas#Más formatos|importas desde tu navegador]], o desde otras aplicaciones que guardan archivos directamente en tu sistema de archivos.

## Añadir un adjunto en el móvil

Mientras editas una nota, selecciona **Insertar archivo adjunto** ![[lucide-paperclip.svg#icon]] en la [[Teclado#Barra de herramientas del editor|barra de herramientas del editor]], y luego elige qué añadir:

- **Archivos** — Elige archivos desde tu dispositivo.
- **Dibujo** — Dibuja con un bolígrafo, marcador y goma de borrar. En Android, requiere la versión 7 o posterior.
- **Escanear** — Escanea documentos en papel con tu cámara. En Android, requiere Google Play Services.
- **Cámara** — Toma una foto.
- **Fotos** — Elige una o más fotos de tu biblioteca.

Obsidian guarda el archivo en tu ubicación predeterminada de adjuntos y lo incrusta en la nota.

### Dibujar

Los dibujos se guardan como imágenes. Obsidian añade `#invert` a la incrustación, para que la tinta negra siga siendo legible en el modo oscuro. Consulta [[Incrustar archivos#Invertir una imagen en modo oscuro|Invertir una imagen en modo oscuro]].

### Escanear un documento

Después de escanear las páginas, elige **Guardar como PDF** para conservarlas en un solo archivo, o **Guardar como imágenes** para guardar cada página por separado.

## Cambiar la ubicación predeterminada de adjuntos

Por defecto, los adjuntos se añaden a la raíz de tu bóveda.

Puedes cambiar la ubicación predeterminada de adjuntos en **[[Configuración]] → Archivos y enlaces → Ubicación predeterminada para los archivos adjuntos nuevos**.

- **Carpeta de la bóveda** añade el adjunto a la raíz de tu bóveda.
- **En la carpeta especificada abajo** añade el adjunto a una carpeta especificada.
- **Misma carpeta donde está el archivo** añade el adjunto a la misma carpeta que la nota donde lo añadiste.
- **En la subcarpeta de la carpeta actual** añade los adjuntos a una carpeta especificada junto a la nota donde añadiste el adjunto. Si no existe, Obsidian la crea cuando añades un adjunto.

---
permalink: plugins/quick-switcher
description: Quick switcher adalah plugin inti yang memungkinkan Anda mencari dan membuka catatan hanya dengan menggunakan keyboard.
aliases:
  - Plugin/Peralih cepat
---
Peralih cepat adalah [[Plugin inti|plugin inti]] yang memungkinkan Anda mencari dan membuka catatan hanya menggunakan keyboard.

## Membuka Peralih cepat

Ada beberapa cara untuk membuka Peralih cepat, ketika diaktifkan:
- Tekan `Ctrl+O` (atau `Cmd+O` di macOS) untuk membuka Peralih cepat;
- Di desktop, pilih **File** → **Buka Secara Cepat...** di menu aplikasi;
- Di ponsel, saat Anda tidak sedang menyunting catatan, pilih ![[lucide-search.svg#icon]] di [[Navigasi#Bilah navigasi|bilah navigasi]].

## Membuka catatan dengan Peralih cepat

1. [[#Membuka Peralih cepat]].
2. Ketik untuk mencari catatan berdasarkan nama atau alias.
3. Navigasi ke catatan menggunakan tombol panah.
4. Tekan `Enter` untuk membuka catatan yang dipilih.

> [!info] Pencocokan fuzzy
> Saran file mencocokkan huruf secara berurutan, bahkan jika Anda melewatkan beberapa huruf. Misalnya, `ch` dapat mencocokkan `Catatan harian`.

Jika teks tidak cocok dengan catatan apa pun, Anda dapat menekan `Enter` untuk membuat catatan dengan nama tersebut. Bahkan jika teks cocok dengan satu atau lebih catatan serupa, Anda tetap dapat membuat catatan dengan nama persis tersebut dengan menekan `Shift+Enter`.

Anda dapat membuka catatan yang dipilih di tab baru dengan menekan `Ctrl+Enter` (atau `Cmd+Enter` di macOS).

> [!tip] Beralih antara dua catatan
> Jika istilah pencarian kosong, Peralih cepat menampilkan catatan terbaru. Beralih antara dua catatan dengan membuka Peralih cepat, menekan tombol panah `Bawah`, lalu menekan `Enter`.


> [!info] Berkas yang dikecualikan
> File yang cocok dengan pola [[Pengaturan#Berkas yang dikecualikan|Berkas yang dikecualikan]] Anda diprioritaskan lebih rendah dalam hasil Peralih cepat.

## Mencari menu file

Anda dapat menjalankan tindakan pada file, seperti mengubah nama atau memindahkannya, tanpa membukanya terlebih dahulu.

1. [[#Membuka Peralih cepat]] dan temukan file tersebut.
2. Tekan tombol panah `Kanan` untuk mencari menu file. Di iPhone dengan [[Aplikasi seluler#Native interface|antarmuka native]], geser ke kiri pada file.
3. Ketik untuk menemukan tindakan, lalu pilih atau tekan `Enter`.

Untuk mencari menu file yang aktif, jalankan **Peralih cepat: Cari di menu file aktif** dari [[Palet perintah|palet perintah]].

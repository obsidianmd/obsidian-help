---
permalink: ribbon
publish: true
mobile: true
description: 'Pelajari cara menggunakan ribbon, ruang untuk perintah umum di Obsidian, dan cara menyesuaikannya di desktop dan seluler.'
aliases:
  - Antarmuka pengguna/Ruang kerja/Ribbon
---
Ribbon berfungsi sebagai tempat untuk perintah-perintah umum di dalam Obsidian.

Di desktop, ribbon terletak di [[Bilah samping#Buka bilah samping tersembunyi|Bilah Sisi kiri]] dan tetap terlihat meskipun Bilah Sisi kiri ditutup. Vault baru menyembunyikan ribbon di desktop. Untuk mengaktifkannya, lihat [[#Menampilkan ribbon]].

Di tablet, ribbon berada di kiri, seperti di desktop, saat **Tampilkan ribbon** diaktifkan. Sebagai gantinya, ponsel menggunakan [[Navigasi#Bilah navigasi|bilah navigasi]], tempat Anda dapat menambahkan tombol untuk perintah yang paling sering Anda gunakan.

## Aksi

Setiap aksi diwakili oleh ikon di ribbon. Mengarahkan kursor ke ikon-ikon ini akan menampilkan petunjuk, sementara memilihnya akan mengaktifkan aksi terkait. Di tablet, Anda dapat mengetuk ikon-ikon ini untuk mengaktifkannya.

Saat ribbon disembunyikan, Anda dapat menjalankan sebagian besar aksinya dari [[Palet perintah]]. Pengalih vault, bantuan, dan [[Pengaturan]] ada di [[Kelola brankas|Profil Vault]] di bagian bawah bilah sisi kiri.

## Kustomisasi ribbon

Tata letak ribbon yang dikustomisasi akan diingat antar sesi. Tata letak ini disinkronkan dengan perangkat lain dan aplikasi seluler ketika pengaturan aplikasi (dalam file `workspace.json` dan `workspace-mobile.json`) disinkronkan.

### Desktop

Di versi desktop, Anda dapat mengkustomisasi ribbon sebagai berikut:

- Atur ulang urutan aksi ribbon dengan menyeret dan melepaskan ikon.
- Untuk menyembunyikan aksi tertentu, klik kanan pada area kosong di ribbon dan hapus centang pada aksi yang ingin Anda sembunyikan.

#### Menyembunyikan ribbon

Anda dapat menyembunyikan ribbon dengan cara berikut:

- Klik kanan pada ribbon dan pilih **Sembunyikan ribbon**.
- Di menu aplikasi, pilih **Tampilan** → **Ribbon**.
- Buka **[[Pengaturan]]** → **Antarmuka**, dan nonaktifkan **Tampilkan ribbon**.

#### Menampilkan ribbon

Untuk menampilkan ribbon di sisi kiri jendela, gunakan salah satu cara berikut:

- Di menu aplikasi, pilih **Tampilan** → **Ribbon**.
- Klik kanan tombol alih bilah sisi kiri ![[obsidian-icon-side-bar-left.svg#icon]] dan pilih **Ribbon**.
- Buka **[[Pengaturan]]** → **Antarmuka**, dan aktifkan **Tampilkan ribbon**.

> [!tip] CSS Kustom
> Jika Anda menggunakan tema komunitas atau CSS kustom, pastikan tema atau CSS tersebut tidak menyembunyikan ribbon melalui aturan gaya kustom.

### Tablet

1. Buka **[[Pengaturan]] → Antarmuka → Konfigurasi menu ribbon**.
2. Seret ![[lucide-menu.svg#icon]] untuk memindahkan aksi, atau pilih ![[lucide-x.svg#icon]] untuk menyembunyikannya.
3. Untuk menampilkan aksi yang tersembunyi, pilih aksi tersebut di bagian **Item ribbon lain**.

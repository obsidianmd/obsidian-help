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

Di tablet, ribbon berada di kiri, seperti di desktop, saat **Tampilkan ribbon** diaktifkan. Ponsel tidak memiliki ribbon secara bawaan. Jalankan aksinya dari [[Palet perintah|Palet perintah]], atau tambahkan ke [[Navigasi#Bilah navigasi|bilah navigasi]].

## Aksi

Setiap aksi diwakili oleh ikon di ribbon. Mengarahkan kursor ke ikon-ikon ini akan menampilkan tooltip, sementara memilihnya akan mengaktifkan aksi terkait. Di perangkat seluler, Anda dapat mengetuk ikon-ikon ini untuk mengaktifkannya.

Saat ribbon disembunyikan, Anda dapat menjalankan sebagian besar aksinya dari [[Palet perintah|Palet perintah]]. Pengalih vault, bantuan, dan [[Pengaturan|Pengaturan]] ada di [[Kelola brankas|Profil Vault]] di bagian bawah bilah sisi kiri.

## Kustomisasi ribbon

Tata letak ribbon yang dikustomisasi akan diingat antar sesi. Tata letak ini disinkronkan dengan perangkat lain dan aplikasi seluler ketika pengaturan aplikasi (dalam file `workspace.json` dan `workspace-mobile.json`) disinkronkan.

### Desktop

Di versi desktop, Anda dapat mengkustomisasi ribbon sebagai berikut:

- Atur ulang urutan aksi ribbon dengan menyeret dan melepaskan ikon.
- Untuk menyembunyikan aksi tertentu, klik kanan pada area kosong di ribbon dan hapus centang pada aksi yang ingin Anda sembunyikan.

#### Menyembunyikan ribbon

Anda dapat menyembunyikan ribbon dengan cara berikut:

- Klik kanan pada ribbon dan pilih **Sembunyikan ribbon**.
- Di menu aplikasi, pilih **Lihat** → **Ribbon**.
- Buka **[[Pengaturan|Pengaturan]]** → **Antarmuka**, dan nonaktifkan **Tampilkan ribbon**.

#### Menampilkan ribbon

Untuk menampilkan ribbon di sisi kiri jendela, gunakan salah satu cara berikut:

- Di menu aplikasi, pilih **Lihat** → **Ribbon**.
- Klik kanan tombol alih bilah sisi kiri ![[obsidian-icon-side-bar-left.svg#icon]] dan pilih **Ribbon**.
- Buka **[[Pengaturan|Pengaturan]]** → **Antarmuka**, dan aktifkan **Tampilkan ribbon**.

> [!tip] CSS Kustom
> Jika Anda menggunakan tema komunitas atau CSS kustom, pastikan tema atau CSS tersebut tidak menyembunyikan ribbon melalui aturan gaya kustom.

### Seluler

> [!note] Antarmuka native
> Di ponsel, pengaturan ini hanya muncul saat [[Aplikasi seluler#Native interface|antarmuka native]] dinonaktifkan. Untuk membuka menu ribbon, pilih **Buka menu** ![[lucide-menu.svg#icon]] di ujung bilah navigasi.

Di versi seluler Obsidian, Anda dapat melakukan aksi akses cepat, mengatur ulang item, dan mengkustomisasi menu ribbon. Untuk mengakses kustomisasi ini, ikuti langkah-langkah berikut:

1. Buka **[[Pengaturan|Pengaturan]]** Obsidian ![[lucide-cog.svg#icon]].
2. Pilih **Antarmuka**.
3. Pilih **Konfigurasi menu ribbon**.

#### Akses cepat

Secara bawaan, opsi akses cepat diatur ke "Buka menu ribbon" dengan *tekan singkat*. Jika Anda memilih opsi lain sebagai akses cepat:

- Opsi yang dipilih akan dipicu dengan *tekan singkat*.
- Akses menu ribbon akan berubah menjadi *tekan lama*.

> [!info] Opsi akses cepat bergantung pada pengaturan Obsidian dan plugin inti yang Anda aktifkan.

#### Mengatur ulang dan visibilitas

Untuk mengubah urutan item di menu ribbon, tekan dan tahan tombol **seret dan lepas** ![[lucide-menu.svg#icon]] lalu pindahkan item yang dipilih ke atas atau ke bawah.

Anda dapat menampilkan atau menyembunyikan item di menu ribbon menggunakan tombol merah **hapus** ![[lucide-minus-circle.svg#icon]] atau tombol hijau **tambah** ![[lucide-plus-circle.svg#icon]] untuk mengubah visibilitasnya.

 ![[ribbon-rearrange-visibility.jpeg#interface]]

---
permalink: android
aliases:
  - Obsidian/Aplikasi Android
  - Obsidian untuk Android
---
Aplikasi seluler Obsidian untuk Android menghadirkan kemampuan pencatatan yang powerful ke perangkat Android Anda. Anda dapat mengunduhnya dari [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) atau sebagai [file APK](https://obsidian.md/download).
Aplikasi ini mendukung Android versi 6.0 ke atas.

Halaman ini mencakup fitur-fitur khusus Android termasuk widget, ubin Quick Settings, dan pintasan.

## Sinkronisasi

Untuk menyinkronkan catatan Anda dengan Obsidian di Android, lihat [[Sinkronisasi catatan antar perangkat]].

## Lokasi brankas

Saat Anda meluncurkan Obsidian di Android, Anda akan diminta memilih di mana data brankas Anda harus disimpan. Anda dapat memilih **penyimpanan perangkat** (direkomendasikan) atau **penyimpanan aplikasi**.

### Penyimpanan perangkat

Dengan opsi **penyimpanan perangkat**, data Anda disimpan di lokasi bersama pada perangkat Anda. Ini memungkinkan brankas Obsidian Anda diakses oleh aplikasi dan layanan lain, seperti alat [[Sinkronisasi catatan antar perangkat|sinkronisasi]] pihak ketiga.

Ini adalah opsi yang direkomendasikan karena menawarkan kompatibilitas yang lebih baik dengan alat sinkronisasi dan memastikan data Anda tetap ada meskipun Anda menghapus pemasangan aplikasi. Namun, opsi ini memerlukan izin tambahan untuk mengakses file perangkat Anda.

Karena keterbatasan Android, Obsidian akan meminta akses "Semua file" agar dapat berfungsi dengan andal. Google merekomendasikan ini untuk aplikasi seperti Obsidian yang dianggap sebagai "aplikasi pengelola dokumen". [Pelajari lebih lanjut](https://developer.android.com/training/data-storage/manage-all-files).

Aplikasi hanya menggunakan izin ini untuk membantu Anda mengakses data di perangkat Anda. Data Anda tidak pernah dapat diakses oleh kami. Untuk mempelajari lebih lanjut tentang cara kami melindungi data Anda dan memastikan privasi Anda, kunjungi [halaman Keamanan](https://obsidian.md/security) kami.

### Penyimpanan aplikasi

Dengan opsi **penyimpanan aplikasi**, data Anda disimpan di penyimpanan aplikasi privat Obsidian. Ini menjaga data Anda terisolasi dari aplikasi lain untuk privasi tambahan.

Ini adalah opsi yang baik jika Anda tidak menggunakan alat sinkronisasi eksternal dan lebih memilih sandboxing tingkat aplikasi yang lebih ketat untuk catatan Anda.

Dengan opsi ini Anda dapat menggunakan [[Pengantar Obsidian Sync|Obsidian Sync]] dan plugin sinkronisasi pihak ketiga yang tersedia melalui [[Plugin komunitas]], tetapi Anda tidak dapat menggunakan alat seperti Syncthing yang bergantung pada penyimpanan bersama.

> [!warning] Menghapus pemasangan Obsidian akan menghapus catatan lokal Anda jika Anda menggunakan penyimpanan aplikasi
> Jika Anda menggunakan opsi **Penyimpanan aplikasi**, data brankas lokal Anda akan dihapus jika Anda menghapus pemasangan aplikasi. Data brankas Obsidian Anda di perangkat lain tidak akan dihapus.

## Widget

Obsidian untuk Android menawarkan beberapa opsi widget untuk mengakses brankas dan catatan Anda dengan cepat dari layar beranda. Widget yang tersedia meliputi:

- **View note** — Tampilkan catatan dan isinya di layar beranda Anda. Widget merender format Markdown umum, menyembunyikan frontmatter, dan dibatasi hingga 500 baris. Ketuk widget untuk membuka catatan yang dipilih.
- **New note** — Buat catatan baru di brankas.
- **Daily note** — Buka catatan harian hari ini.
- **Search** — Buka pencarian di brankas.
- **Open Obsidian** — Luncurkan aplikasi Obsidian.

### Menambahkan widget

1. Sentuh dan tahan area kosong di layar beranda Anda.
2. Pilih **Widget**.
3. Temukan Obsidian, lalu pilih widget yang ingin Anda tambahkan.

> [!note] Catatan
> Widget Obsidian dapat diubah ukurannya dan ukuran bawaannya adalah 2x1. Untuk mengubah ukuran widget, sentuh dan tahan widget tersebut, lalu seret gagang pengubah ukuran.

Anda dapat menambahkan beberapa widget dengan tipe yang sama untuk membuka catatan berbeda atau menjalankan pencarian yang berbeda.

### Menyesuaikan widget

Untuk mengonfigurasi widget, sentuh dan tahan widget tersebut di layar beranda Anda, lalu pilih **Ubah** atau **Konfigurasi**.

> [!note] Catatan
> Saat memilih brankas, pilih satu dari daftar, atau pilih **Currently open vault** untuk menggunakan brankas mana pun yang sedang terbuka saat Anda menggunakan widget.
>
> **Currently open vault** tersedia untuk widget New note, Daily note, dan Search.
>
> ![[android-currently-open-vault-selection.png|400]]

Opsi konfigurasi widget **View note**:

![[android-view-note-configuration.png|400]]

Opsi konfigurasi widget **New note**:

![[android-new-note-configuration.png|400]]

Opsi konfigurasi widget **Daily note**:

![[android-daily-note-configuration.png|400]]

Opsi konfigurasi widget **Search**:

![[android-search-configuration.png|400]]

> [!note] Memperbarui dari versi sebelumnya
> Widget yang dibuat di versi sebelumnya mungkin menampilkan **Tap to open Obsidian once to update**. Buka Obsidian untuk menyelesaikan pembaruannya.

## Ubin Quick Settings

Memerlukan Android 7.0 atau lebih tinggi.

Tambahkan ubin Quick Settings Obsidian untuk akses cepat ke aplikasi dari panel notifikasi Anda.

- **Open note** — Buka catatan tertentu.
- **New note** — Buat catatan baru.
- **Daily note** — Buka catatan harian hari ini.
- **Search** — Buka pencarian.
- **Open Obsidian** — Luncurkan aplikasi Obsidian.

> [!note] Catatan
> Anda hanya dapat menambahkan satu ubin Quick Settings dari setiap tipe.

Ubin menggunakan opsi yang sama dengan widget yang sesuai. Ubin **Open note** mencakup **Vault**, **Note**, dan **Open in**, tetapi tidak mencakup opsi tampilan View note.

### Menambahkan ubin

1. Buka panel notifikasi Anda, biasanya dengan mengusap ke bawah dari bilah status. Anda mungkin perlu mengusap sekali lagi untuk melihat opsi lebih banyak.
2. Pilih **Ubah** di ubin Quick Settings.
3. Temukan ubin Obsidian, lalu seret ke posisi yang Anda inginkan.
4. Untuk mengonfigurasi ubin, sentuh dan tahan ubin tersebut.

Ubin New note, Daily note, dan Search langsung berfungsi setelah Anda menambahkannya. Mengetuk salah satu akan menjalankan aksinya alih-alih membuka konfigurasinya, menggunakan brankas yang sedang terbuka kecuali Anda memilih brankas tertentu. Menghapus ubin akan menghapus pengaturannya.

![[android-tiles.png|400]]

## Pintasan aplikasi

Memerlukan Android 7.1 atau lebih tinggi.

Obsidian menyediakan pintasan aplikasi yang dapat Anda akses dengan beberapa cara:

- Sentuh dan tahan ikon aplikasi Obsidian.
- Seret pintasan ke layar beranda Anda.
- Cari Obsidian di launcher Anda.

Pintasan yang tersedia:

- **New note** — Buat catatan baru di brankas Anda.
- **Manage vaults** — Buka pemilih brankas untuk beralih brankas.
- **Today** — Buka catatan harian hari ini. (Memerlukan plugin inti Daily Notes)
- **New unique note** — Buat catatan unik baru. (Memerlukan plugin inti Unique Note Creator)

![[android-app-shortcuts.png|400]]

> [!note] Catatan
> Pintasan di Obsidian 1.11 tidak dapat dikonfigurasi dan akan diperbarui di versi mendatang untuk menawarkan opsi yang lebih dinamis yang disesuaikan dengan catatan spesifik Anda.

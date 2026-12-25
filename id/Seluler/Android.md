---
permalink: android
aliases:
  - Obsidian/Aplikasi Android
  - Obsidian untuk Android
---
Aplikasi seluler Obsidian untuk Android menghadirkan kemampuan pencatatan yang canggih ke perangkat Android Anda. Anda dapat mengunduhnya dari [Google Play](https://play.google.com/store/apps/details?id=md.obsidian) atau sebagai [file APK](https://obsidian.md/download).
Aplikasi ini mendukung Android versi 6.0 ke atas.

Halaman ini mencakup fitur-fitur khusus Android termasuk opsi penyimpanan vault, ubin Setelan Cepat, dan pintasan aplikasi. Lihat juga [[Widget]] dan [[Tangkap cepat]].

## Sinkronisasi

Untuk menyinkronkan catatan Anda dengan Obsidian di Android, lihat [[Sinkronisasi catatan antar perangkat]].

## Lokasi vault

Saat Anda meluncurkan Obsidian di Android, Anda akan diminta memilih di mana data vault Anda harus disimpan. Anda dapat memilih **penyimpanan perangkat** (direkomendasikan) atau **penyimpanan aplikasi**.

### Penyimpanan perangkat

Dengan opsi **penyimpanan perangkat**, data Anda disimpan di lokasi bersama pada perangkat Anda. Ini memungkinkan vault Obsidian Anda diakses oleh aplikasi dan layanan lain, seperti alat [[Sinkronisasi catatan antar perangkat|sinkronisasi]] pihak ketiga.

Ini adalah opsi yang direkomendasikan karena menawarkan kompatibilitas yang lebih baik dengan alat sinkronisasi dan memastikan data Anda tetap ada meskipun Anda menghapus pemasangan aplikasi. Namun, opsi ini memerlukan izin tambahan untuk mengakses file perangkat Anda.

Karena keterbatasan Android, Obsidian akan meminta akses "Semua file" agar dapat berfungsi dengan andal. Google merekomendasikan ini untuk aplikasi seperti Obsidian yang dianggap sebagai "aplikasi pengelola dokumen". [Pelajari lebih lanjut](https://developer.android.com/training/data-storage/manage-all-files).

Aplikasi hanya menggunakan izin ini untuk membantu Anda mengakses data di perangkat Anda. Data Anda tidak pernah dapat diakses oleh kami. Untuk mempelajari lebih lanjut tentang cara kami melindungi data Anda dan memastikan privasi Anda, kunjungi [halaman Keamanan](https://obsidian.md/security) kami.

### Penyimpanan aplikasi

Dengan opsi **penyimpanan aplikasi**, data Anda disimpan di penyimpanan aplikasi privat Obsidian. Ini menjaga data Anda terisolasi dari aplikasi lain untuk privasi tambahan.

Ini adalah opsi yang baik jika Anda tidak menggunakan alat sinkronisasi eksternal dan lebih memilih sandboxing tingkat aplikasi yang lebih ketat untuk catatan Anda.

Dengan opsi ini Anda dapat menggunakan [[Pengantar Obsidian Sync|Obsidian Sync]] dan plugin sinkronisasi pihak ketiga yang tersedia melalui [[Plugin komunitas]], tetapi Anda tidak dapat menggunakan alat seperti Syncthing yang bergantung pada penyimpanan bersama.

> [!warning] Menghapus pemasangan Obsidian akan menghapus catatan lokal Anda jika Anda menggunakan penyimpanan aplikasi
> Jika Anda menggunakan opsi **Penyimpanan aplikasi**, data vault lokal Anda akan dihapus jika Anda menghapus pemasangan aplikasi. Data vault Obsidian Anda di perangkat lain tidak akan dihapus.

## Ubin Setelan Cepat

Memerlukan Android 7.0 atau lebih tinggi.

Tambahkan ubin Setelan Cepat Obsidian untuk akses cepat ke aplikasi dari panel notifikasi Anda.

- **Tangkap cepat 1–4** — Buka [[Tangkap cepat]] menggunakan lokasi atau jenis tangkapan yang telah dikonfigurasi.
- **Buka catatan** — Buka catatan tertentu.
- **Catatan baru** — Buat catatan baru.
- **Catatan harian** — Buka catatan harian hari ini.
- **Cari** — Buka pencarian.
- **Buka Obsidian** — Luncurkan aplikasi Obsidian.

> [!note] Catatan
> Anda hanya dapat menambahkan satu ubin Setelan Cepat dari setiap tipe.

Ubin menggunakan opsi yang sama dengan widget yang sesuai. Ubin **Buka catatan** mencakup **Vault**, **Catatan**, dan **Buka di**, tetapi tidak mencakup opsi tampilan widget Tampilkan catatan.

### Menambahkan ubin

1. Buka panel notifikasi Anda, biasanya dengan mengusap ke bawah dari bilah status. Anda mungkin perlu mengusap sekali lagi untuk melihat opsi lebih banyak.
2. Pilih **Edit** di ubin Setelan Cepat.
3. Temukan ubin Obsidian, lalu seret ke posisi yang Anda inginkan.
4. Untuk mengonfigurasi ubin, sentuh dan tahan ubin tersebut.

Ubin Catatan baru, Catatan harian, dan Cari langsung berfungsi setelah Anda menambahkannya. Mengetuk salah satu akan menjalankan aksinya alih-alih membuka konfigurasinya, menggunakan vault yang sedang terbuka kecuali Anda memilih vault tertentu. Menghapus ubin akan menghapus pengaturannya.

![[android-tiles.png|400]]

## Pintasan aplikasi

Memerlukan Android 7.1 atau lebih tinggi.

Obsidian menyediakan pintasan aplikasi yang dapat Anda akses dengan beberapa cara:

- Sentuh dan tahan ikon aplikasi Obsidian.
- Seret pintasan ke layar beranda Anda.
- Cari Obsidian di peluncur aplikasi Anda.

Pintasan yang tersedia:

- **Catatan baru** — Buat catatan baru di vault Anda.
- **Kelola vault** — Buka pemilih vault untuk beralih vault.
- **Hari ini** — Buka catatan harian hari ini. (Memerlukan plugin inti Catatan harian)
- **Catatan unik baru** — Buat catatan unik baru. (Memerlukan plugin inti Pembuat catatan unik)

![[android-app-shortcuts.png|400]]

> [!note] Catatan
> Pintasan di Obsidian 1.11 tidak dapat dikonfigurasi dan akan diperbarui di versi mendatang untuk menawarkan opsi yang lebih dinamis yang disesuaikan dengan catatan spesifik Anda.

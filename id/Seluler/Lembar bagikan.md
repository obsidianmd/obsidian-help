---
permalink: share-sheet
description: Tangkap konten dari halaman web dan aplikasi lain ke dalam vault Obsidian Anda menggunakan Share Sheet.
---
Lembar Bagikan Obsidian memungkinkan Anda menangkap konten dari halaman web. Fitur ini juga berfungsi dengan aplikasi seperti YouTube dan jejaring sosial lainnya.

## iOS

> [!note]
> - Lembar Bagikan bawaan tersedia di iOS dan iPadOS 18 ke atas.
> - Fitur Lembar Bagikan yang dijelaskan di bagian ini memerlukan Obsidian 1.13.0 atau yang lebih baru.

Gunakan Lembar Bagikan untuk mengirim konten dengan cepat dari aplikasi lain ke Obsidian:

1. Di aplikasi lain, ketuk tombol **Bagikan**.
2. Pilih **Obsidian**.
3. Pilih Lokasi.
4. Tinjau atau edit konten yang ditangkap.
5. Ketuk **Simpan**.

![[ios-share-sheet-extension.png#phone|300]]

### Lokasi

Lokasi memungkinkan Anda menentukan ke mana konten yang dibagikan akan disimpan sebelum Anda menyimpannya.

Lokasi dapat menangkap ke:

- **Catatan baru** — Buat catatan baru di brankas atau folder.
- **Catatan harian** — Tambahkan di akhir atau awal konten ke catatan harian hari ini.
- **Catatan yang di-bookmark** — Tambahkan di akhir atau awal konten ke catatan yang di-bookmark.
- **Catatan** — Pilih catatan yang sudah ada di brankas Anda.
- **Bookmark baru** — Simpan URL yang dibagikan ke bookmark Obsidian.

![[ios-share-sheet-locations.png#phone|300]]

### Menyesuaikan lokasi

Anda dapat membuat Lokasi untuk alur kerja umum, seperti menyimpan artikel ke kotak masuk, menambahkan kutipan ke catatan harian, atau menambahkan tautan ke bookmark.

Untuk menyesuaikan Lokasi:

1. Buka Obsidian dari Lembar Bagikan iOS.
2. Ketuk Lokasi saat ini di bilah alat.
3. Ketuk tombol **+** untuk membuat Lokasi baru, atau pilih Lokasi yang sudah ada untuk diedit.
4. Pilih brankas, perilaku, dan pengaturan opsional.

Tergantung pada tipe `Perilaku`, Anda dapat mengonfigurasi opsi seperti:

- Folder
- Templat
- Grup penanda
- Posisi tambah di akhir atau awal
- Apakah tautan yang dibagikan menangkap **Teks Lengkap** atau hanya **URL**

![[ios-share-sheet-add-location.png#phone|300]]

### Menggunakan templat saat berbagi

Anda dapat menggunakan templat saat berbagi konten dari Lembar Bagikan. Templat memungkinkan Anda memformat konten web yang ditangkap dengan detail seperti judul halaman, penulis, situs web sumber, dan tanggal publikasi.

Untuk menyiapkan Lokasi dengan templat:

1. Buka Obsidian dari Lembar Bagikan iOS.
2. Ketuk Lokasi saat ini di bilah alat.
3. Ketuk tombol **+** untuk membuat Lokasi baru.
4. Masukkan nama untuk Lokasi.
5. Pilih brankas.
6. Atur **Perilaku** ke **Catatan Baru**.
7. Di bagian **Opsional**, ketuk **Templat**.
8. Pilih catatan dari brankas Anda untuk digunakan sebagai templat.
9. Ketuk **Simpan** untuk menyimpan Lokasi.

![[ios-share-sheet-set-template.png#phone|300]]

Saat Anda berbagi tautan menggunakan Lokasi ini, Obsidian menerapkan templat terlebih dahulu, kemudian menambahkan konten yang dibagikan.

Placeholder templat yang didukung:

| Placeholder | Deskripsi |
| --- | --- |
| `{{author}}` | Penulis artikel |
| `{{description}}` | Deskripsi atau ringkasan artikel |
| `{{domain}}` | Nama domain situs web |
| `{{favicon}}` | URL favicon situs web |
| `{{image}}` | URL gambar utama artikel |
| `{{published}}` | Tanggal publikasi artikel, menggunakan format tanggal bawaan |
| `{{published: YYYY-MM-DD}}` | Tanggal publikasi menggunakan format tanggal kustom |
| `{{site}}` | Nama situs web |
| `{{title}}` | Judul artikel |
| `{{url}}` | URL artikel |
| `{{wordCount}}` | Jumlah total kata dalam konten yang diekstrak |

Anda juga dapat menggunakan placeholder tanggal dan waktu templat standar:

| Placeholder | Deskripsi |
| --- | --- |
| `{{date}}` | Tanggal saat ini |
| `{{date: YYYY-MM-DD}}` | Tanggal saat ini menggunakan format kustom |
| `{{time}}` | Waktu saat ini |
| `{{time: HH:mm}}` | Waktu saat ini menggunakan format kustom |

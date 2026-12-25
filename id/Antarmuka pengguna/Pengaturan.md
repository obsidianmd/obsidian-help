---
permalink: settings
publish: true
mobile: true
description: Pelajari cara menyesuaikan Obsidian melalui antarmuka Pengaturan.
aliases:
  - Bagaimana/Mengubah pengaturan
---
Pengaturan memungkinkan Anda menyesuaikan pengalaman Obsidian Anda. Konfigurasikan opsi umum, preferensi editor, tampilan, pintasan keyboard, dan kelola plugin inti maupun komunitas.

## Buka Pengaturan

### Desktop

Di [[Bilah samping#Buka bilah samping tersembunyi|bilah samping]], pilih **[[Pengaturan]]** ![[lucide-cog.svg#icon]]. Anda juga dapat membuka Pengaturan dengan [[Palet perintah]].

### Seluler

Di bilah samping, pilih **[[Pengaturan]]** ![[lucide-cog.svg#icon]]. Pengaturan terbuka dalam lembar di atas aplikasi.

## Organisasi pengaturan

Pengaturan diorganisasikan ke dalam kategori berikut:

- **Pengaturan** — Pengaturan inti aplikasi termasuk [[#Umum]], [[#Editor]], [[#File & Tautan]], [[#Tampilan]], [[#Antarmuka]], dan [[#Pintasan]].
- **[[Plugin inti]]** — Plugin bawaan yang sudah tersedia di Obsidian.
- **[[Plugin komunitas]]** — Plugin pihak ketiga yang dipasang dari komunitas.

## Umum

Halaman Umum berisi informasi versi, pengaturan pembaruan, preferensi bahasa, dan manajemen akun.

### Versi dan pembaruan

Lihat versi Obsidian dan versi penginstal Anda saat ini di bagian atas halaman. Pilih **Cek pembaruan** untuk memeriksa versi baru secara manual, atau pilih **[Baca log perubahan](<https://obsidian.md/changelog/>)** untuk melihat catatan rilis.

**Perbarui otomatis**

Saat diaktifkan, Obsidian secara otomatis memeriksa versi baru dan memberi tahu Anda ketika pembaruan tersedia.

**Dapatkan versi akses awal**

Perbarui otomatis ke [[Versi akses awal]] terbaru. Versi ini mencakup fitur baru tetapi mungkin kurang stabil.

> [!info]+ Lisensi Catalyst diperlukan
> Opsi ini hanya tersedia untuk pengguna dengan [[Lisensi Catalyst]].

### Bahasa

Pilih bahasa pilihan Anda untuk antarmuka Obsidian. Pilih **[[Terjemahan|Pelajari cara menambahkan bahasa baru ke Obsidian]]** untuk berkontribusi terjemahan.

### Bantuan

Pilih **[[Beranda|Buka]]** untuk mengakses sumber bantuan, termasuk dokumentasi, forum komunitas, dan panduan pemecahan masalah.

### Akun

Kelola akun dan lisensi Obsidian Anda.

**Akun Anda**

Lihat informasi akun Anda, termasuk nama pengguna dan email. Pilih **[Kelola](https://obsidian.md/account)** untuk mengakses pengaturan akun, atau pilih **Keluar** untuk keluar dari aplikasi.

**Lisensi Catalyst**

Lihat status lisensi Catalyst Anda. Jika Anda memiliki [[Lisensi Catalyst]] aktif, tingkat lisensi Anda akan muncul di sini.

**Lisensi Komersial**

Jika Anda mendukung [Obsidian untuk kerja](<https://obsidian.md/blog/free-for-work/>), pilih **Aktifkan** untuk memasukkan kunci lisensi komersial, atau pilih **[Beli](https://obsidian.md/account/commercial)** untuk membeli lisensi. Pilih **[[Lisensi Komersial|Pelajari lebih lanjut]]** untuk informasi tentang lisensi komersial.

### Format

Pilih cara tanggal dan waktu ditampilkan di seluruh aplikasi, misalnya pada [[Properti|properti]] tanggal.

- **Format tanggal** — Menentukan cara tanggal ditampilkan. Secara bawaan, tanggal mengikuti setelan wilayah sistem Anda.
- **Hari pertama dalam seminggu** — Menentukan hari pertama dalam seminggu pada kalender. Hanya tersedia di desktop karena perangkat seluler menggunakan pemilih tanggal sistem.
- **Format waktu 24 jam** — Menampilkan waktu sebagai `14:00` alih-alih `2:00 PM`.
- **Digit** — Menentukan digit yang digunakan dalam nama catatan harian, template, dan tanggal lain yang diformat. Pengaturan ini muncul jika bahasa Anda memiliki digit tersendiri, seperti bahasa Arab atau Bengali.

### Lanjutan

#### Beri tahu jika startup lebih lama dari perkiraan

Saat diaktifkan, Obsidian menampilkan notifikasi jika startup lebih lambat dari biasanya. Notifikasi tersebut menyertakan informasi diagnostik tentang penyebab keterlambatan. Pilih ikon timer ![[lucide-timer.svg#icon]] di sebelah pengaturan ini untuk [[Bantuan dan dukungan#Periksa waktu startup|memeriksa waktu startup Anda]].

#### Akselerasi Perangkat Keras

Aktifkan Akselerasi Perangkat Keras, menggunakan GPU Anda untuk membuat Obsidian lebih lancar. Jika Anda menonaktifkan ini, performa aplikasi dapat sangat menurun tetapi mungkin menyelesaikan beberapa masalah langka.

## Editor

Halaman Editor berisi pengaturan untuk cara Anda melihat dan mengedit catatan.

### Selalu fokus ke tab baru

Saat Anda membuka tautan di tab baru, langsung beralih ke tab tersebut.

### Tampilan bawaan untuk tab baru

Tampilan bawaan saat tab file Markdown baru dibuka. Pilih salah satu opsi berikut.

- **Baca** — Menampilkan catatan tanpa sintaks Markdown. Lihat [[Tampilan dan mode penyuntingan#Tampilan baca|Tampilan baca]].
- **Edit** — Memformat Markdown saat Anda mengetik. Lihat [[Tampilan dan mode penyuntingan#Pratinjau Langsung|Pratinjau Langsung]].
- **Sumber** — Menampilkan semua sintaks Markdown. Lihat [[Tampilan dan mode penyuntingan#Mode Sumber|Mode Sumber]].

### Tampilkan mode pengeditan di bilah status

Tampilkan tombol mode pengeditan di [[Bilah status|bilah status]].

### Tampilan

#### Judul sebaris

Menampilkan nama file sebagai judul yang dapat diedit secara sebaris dengan konten file. Judul sebaris berfungsi sebagai judul di dalam Obsidian tetapi tidak menambahkan judul ke catatan Anda.

#### Panjang baris yang dapat dibaca

Membatasi panjang maksimum baris. Lebih sedikit konten terlihat, tetapi teks panjang lebih mudah dibaca.

#### Pemisah baris ketat

Spesifikasi Markdown mengabaikan [[Sintaksis format dasar#Pemisah baris|pemisah baris]] tunggal dalam tampilan baca. Matikan ini untuk membuat pemisah baris tunggal terlihat.

#### Properti di dokumen

Pilih bagaimana [[Properti|properti]] ditampilkan di bagian atas catatan. Pilih **sumber** untuk menampilkan properti sebagai YAML mentah.

#### Lipat judul

[[Melipat|Lipat]] semua konten di bawah judul dengan memilih ikon lipat di sebelahnya.

### Lipat indentasi

[[Melipat|Lipat]] bagian dari indentasi, seperti daftar, dengan memilih ikon lipat.

#### Tampilkan nomor baris

Tampilkan nomor baris di sisi.

#### Tampilkan bantuan indentasi

Tampilkan garis hubungan vertikal di antara item daftar.

#### Kanan-ke-Kiri (RTL)

Atur arah teks bawaan catatan menjadi kanan-ke-kiri.

#### Pasangkan tanda kurung otomatis

Memasangkan tanda kurung dan tanda kutip secara otomatis.

#### Pasangkan sintaks Markdown otomatis

Memasangkan simbol otomatis untuk tebal, miring, kode, dan lainnya.

#### Daftar cerdas

Secara otomatis mengatur indentasi dan penempatan item daftar.

#### Indentasi menggunakan tab

Gunakan tab untuk indentasi dengan menekan tombol Tab. Matikan ini untuk menggunakan 4 spasi sebagai indentasi.

#### Ubah HTML yang ditempel ke Markdown

Secara otomatis mengubah HTML ke Markdown saat menempel dan seret-dan-lepas dari halaman web.

Gunakan `Ctrl/Cmd+Shift+V` untuk menempel HTML tanpa mengonversi.

### Perilaku

#### Pemeriksa ejaan

Aktifkan pemeriksa ejaan. Pilih ikon roda gigi untuk menghapus item tersimpan dari kamus kustom.

#### Bahasa pemeriksa ejaan

**Windows dan Linux:**

Pilih bahasa yang digunakan oleh pemeriksa ejaan. Pilih ikon plus (+) untuk menambahkan bahasa. Untuk menghapus bahasa, pilih X di sebelahnya.

**macOS:**

Pemeriksa ejaan bawaan secara otomatis mendeteksi bahasa yang digunakan oleh OS.

#### Lebar visual indentasi

Jumlah spasi yang digunakan untuk menampilkan karakter tab.

### Lanjutan

#### Key binding Vim

Gunakan key binding Vim saat mengedit.

## File & Tautan

Halaman File & Tautan berisi pengaturan untuk manajemen file, tautan, dan perilaku brankas.

### Lokasi bawaan untuk catatan baru

Di mana menaruh setiap catatan yang baru dibuat. Opsi meliputi:

- **Folder vault** — Catatan dibuat di root brankas Anda.
- **Satu folder dengan file sekarang** — Catatan dibuat di folder yang sama dengan catatan yang sedang aktif.
- **Di folder yang ditentukan di bawah** — Catatan dibuat di folder spesifik yang Anda pilih.

Pengaturan ini tidak berlaku ketika [[Tautan internal|tautan internal]] menyertakan jalur folder. Misalnya, membuat `[[Projects/Three laws of motion]]` akan membuat catatan di folder `Projects` relatif terhadap root brankas.

### Template bawaan untuk catatan baru

Pilih catatan yang isinya akan ditambahkan ke setiap catatan kosong yang Anda buat, misalnya melalui **Catatan baru**, penjelajah file, Canvas, atau tautan ke catatan yang belum ada. [[Catatan harian]] dan [[Pembuat catatan unik|catatan unik]] menggunakan template masing-masing.

### Lokasi bawaan untuk lampiran baru

Di mana [[Lampiran|lampiran]] yang baru ditambahkan ditempatkan. Opsi meliputi:

- **Folder vault** — Lampiran ditempatkan di root brankas Anda.
- **Di folder yang ditentukan di bawah** — Lampiran ditempatkan di folder spesifik yang Anda pilih.
- **Satu folder dengan file sekarang** — Lampiran ditempatkan di folder yang sama dengan catatan yang sedang aktif.
- **Di subfolder di bawah folder sekarang** — Lampiran ditempatkan di subfolder dalam folder catatan saat ini.

### Tautan

#### Format tautan baru

Tautan apa yang disisipkan saat menghasilkan [[Tautan internal|tautan internal]] secara otomatis. Opsi meliputi:

- **Jalur terpendek jika memungkinkan** — Menggunakan jalur unik terpendek ke file yang ditautkan.
- **Jalur relatif ke file** — Menggunakan jalur relatif terhadap file saat ini.
- **Jalur absolut dalam vault** — Menggunakan jalur lengkap dari root brankas.

#### Secara otomatis perbarui tautan internal

Saat diaktifkan, Obsidian secara otomatis memperbarui tautan internal ketika Anda mengganti nama file. Matikan ini untuk diminta memperbarui tautan setelah mengganti nama.

#### Gunakan Wikilink

Hasilkan Wikilink secara otomatis untuk `[[tautan]]` dan `![[gambar]]` alih-alih tautan dan gambar Markdown. Nonaktifkan opsi ini untuk menghasilkan tautan Markdown sebagai gantinya.

#### Tampilkan semua jenis file

Tampilkan file dengan ekstensi apa pun, meski Obsidian tidak dapat membukanya secara bawaan, agar Anda dapat menautkan dan melihatnya di penjelajah file dan Peralih cepat.

### Tempat sampah

#### Konfirmasi penghapusan file

Tanyakan sebelum menghapus file.

#### File terhapus

Apa yang terjadi pada file setelah Anda hapus. Opsi meliputi:

- **Pindahkan ke tempat sampah sistem** — File dipindahkan ke tempat sampah sistem operasi Anda.
- **Pindahkan ke tempat sampah Obsidian** — File dipindahkan ke folder `.trash` di brankas Anda.
- **Hapus secara permanen** — File dihapus secara permanen dan tidak dapat dipulihkan.

### Lanjutan

#### File yang dikecualikan

File yang dikecualikan akan disembunyikan di [[Cari]], [[Tampilan grafik]], dan Sebutan yang belum tertaut ([[Backlink]] dan [[Tautan Keluar]]), dan kurang terlihat di [[Peralih cepat]] dan saran tautan. Pilih **Kelola** untuk mengonfigurasi file yang dikecualikan.

#### Timpa folder konfigurasi

Gunakan [[Folder konfigurasi|folder konfigurasi]] yang berbeda dari bawaan. Harus dimulai dengan titik.

#### Izinkan callback URI

Aktifkan penggunaan x-callback-url melalui x-success atau x-error saat menangani [[Obsidian URI|URI Obsidian]].

#### Bangun ulang cache vault

Membangun ulang [[Cara Obsidian menyimpan data#Cache metadata|cache metadata]] brankas. Membangun ulang cache dapat memakan waktu beberapa detik hingga beberapa menit tergantung pada ukuran brankas Anda. Pilih **Bangun ulang** untuk memulai proses.

## Tampilan

Halaman Tampilan berisi pengaturan untuk menyesuaikan tampilan Obsidian.

### Skema warna dasar

Pilih skema warna bawaan Obsidian. Opsi meliputi:

- **Mengikuti sistem** — Menyesuaikan mode terang atau gelap sistem operasi Anda.
- **Terang** — Menggunakan mode terang.
- **Gelap** — Menggunakan mode gelap.

### Warna aksen

Pilih warna aksen yang digunakan pada aplikasi. Pilih pemilih warna atau ikon atur ulang untuk menyesuaikan.

### Tema

Kelola [[Tema|tema]] yang terpasang dan telusuri tema komunitas. Pilih **Kelola** untuk melihat dan memasang tema. Dropdown menampilkan tema yang sedang aktif. Ikon folder ![[lucide-folder-open.svg#icon]] membuka folder tema di [[Folder konfigurasi|folder konfigurasi]] Anda.

### Tema komunitas saat ini

Menampilkan jumlah tema komunitas yang telah Anda pasang.

### Font

#### Font antarmuka

Atur font dasar untuk semua bagian Obsidian. Pilih **Kelola** untuk memilih font kustom atau masukkan nama font.

#### Font teks

Atur font untuk tampilan edit dan baca. Pilih **Kelola** untuk memilih font kustom atau masukkan nama font.

#### Font monospace

Atur font untuk tempat-tempat seperti blok kode dan frontmatter. Pilih **Kelola** untuk memilih font kustom atau masukkan nama font.

#### Ukuran font

Ukuran font dalam piksel yang mempengaruhi tampilan edit dan baca. Pilih **−** atau **+** untuk mengubahnya.

Ukuran font disimpan secara terpisah di setiap perangkat dan tidak disinkronkan melalui [[Pengantar Obsidian Sync|Obsidian Sync]]. Di seluler, teks dan elemen antarmuka juga menyesuaikan dengan ukuran teks pilihan sistem Anda, termasuk ukuran aksesibilitas.

#### Pengaturan cepat ukuran font

Sesuaikan ukuran font menggunakan `Ctrl+Scroll` (Windows/Linux) atau `Cmd+Scroll` (macOS), atau menggunakan gerakan cubit-perbesar trackpad. Anda juga dapat menggunakan **Perbesar ukuran font** dan **Perkecil ukuran font** di [[Palet perintah]], atau menetapkan [[Pintasan|pintasan keyboard]] untuk mereka.

### Lanjutan

#### Ikon aplikasi kustom

Atur ikon kustom untuk aplikasi. Pilih **Pilih** untuk memilih file ikon (`.icns`, `.ico`, `.png`, atau `.svg`). Pelajari lebih lanjut tentang [[Tampilan#Ikon aplikasi kustom|ikon aplikasi kustom]].

#### Jendela transparan

Aktifkan efek transparan untuk memberi kesan lebih dalam. Paling baik digunakan dengan mode gelap. Tidak didukung di Linux.

> [!info]+ Khusus macOS
> Fitur ini terutama dirancang untuk macOS. Pelajari lebih lanjut tentang [[Tampilan#Transparansi|transparansi]].

### Cuplikan CSS

Kelola dan lihat [[Cuplikan CSS|cuplikan CSS]] yang tersimpan di brankas Anda. Cuplikan CSS disimpan di `/vault/.obsidian/snippets/`. Pilih ikon muat ulang untuk memuat ulang cuplikan, atau ikon folder ![[lucide-folder-open.svg#icon]] untuk membuka folder cuplikan.

## Antarmuka

Halaman Antarmuka berisi pengaturan untuk bagian-bagian aplikasi di sekitar catatan Anda.

### Tampilkan bilah judul tab

Menampilkan judul pada bagian atas setiap tab.

### Tampilkan ribbon

Tampilkan bilah alat vertikal di sisi jendela. Ribbon disembunyikan di vault baru. Pelajari lebih lanjut tentang [[Bilah alat|bilah alat]].

### Konfigurasi menu ribbon

Atur perintah apa yang tampil pada menu ribbon. Di desktop, pengaturan ini muncul saat **Tampilkan ribbon** diaktifkan. Di perangkat seluler, pengaturan ini muncul di tablet dan di ponsel dengan **Antarmuka native** dinonaktifkan.

> [!info]+ Konfigurasi ribbon seluler
> Di seluler, kustomisasi ribbon bekerja secara berbeda. Lihat [[Bilah alat#Seluler|Kustomisasi ribbon di seluler]] untuk detail.

### Seluler

#### Antarmuka native

Gunakan tombol, menu, dan dialog bawaan sistem Anda. Pengaturan ini diaktifkan secara bawaan di ponsel dengan iOS 26 atau lebih baru maupun Android 12 atau lebih baru. Pelajari lebih lanjut tentang [[Aplikasi seluler#Antarmuka native|antarmuka native]].

#### Layar penuh

Sembunyikan elemen antarmuka secara otomatis saat membaca. Hanya tersedia di ponsel.

#### Navigasi mengambang

Tombol navigasi mengambang di atas konten alih-alih ditambatkan. Saat antarmuka native diaktifkan, tombol navigasi selalu mengambang sehingga pengaturan ini disembunyikan.

#### Navigasi

Pilih tombol yang ditampilkan di bagian bawah layar. Tersedia di ponsel dengan **Antarmuka native** diaktifkan, kecuali iPhone Duo. Pelajari cara [[Navigasi#Bilah navigasi|menyesuaikan bilah navigasi]].

#### Bilah alat editor

Pilih tombol yang ditampilkan di atas keyboard. Pelajari cara [[Papan ketik#Kustomisasi bilah alat editor|menyesuaikan bilah alat editor]].

#### Perintah editor

Pilih perintah yang ditampilkan paling atas dalam daftar **Perintah** di bilah alat editor. Pelajari cara [[Papan ketik#Kustomisasi daftar perintah|menyesuaikan daftar perintah]].

#### Perintah tarik ke bawah

Pilih perintah yang dijalankan saat Anda menarik ke bawah dari bagian atas layar. Pelajari lebih lanjut tentang [[Aplikasi seluler#Perintah tarik-turun|perintah tarik ke bawah]].

### Lanjutan

#### Tingkat pembesaran

Atur tingkat pembesaran dari keseluruhan aplikasi. Sesuaikan menggunakan slider.

#### Menu bawaan

Menu pada aplikasi akan menyesuaikan sistem operasi. Menu tersebut tidak akan dipengaruhi oleh tema Anda.

#### Gaya bingkai jendela

Menentukan gaya bilah judul jendela Obsidian. Obsidian harus dimulai ulang sepenuhnya agar perubahan diterapkan. Opsi meliputi:

- **Bingkai Obsidian** — Menggunakan bingkai jendela kustom Obsidian.
- **Bingkai bawaan sistem** — Menggunakan bingkai jendela bawaan sistem operasi Anda.
- **Bingkai tersembunyi** — Menyembunyikan bilah judul sepenuhnya.

#### Buka pengaturan di jendela baru

Buka pengaturan di jendelanya sendiri alih-alih disematkan di aplikasi.

## Pintasan

Halaman [[Pintasan]] memungkinkan Anda melihat, mengatur, dan menyesuaikan [[Pintasan penyuntingan|pintasan keyboard]] untuk perintah di Obsidian.

Gunakan bilah pencarian untuk memfilter perintah, dan pilih ikon filter untuk hanya menampilkan perintah yang sudah memiliki pintasan. Untuk menambahkan pintasan, pilih ikon plus (+) di sebelah perintah. Untuk menghapus pintasan, pilih ikon X di sebelah kombinasi keyboard.

## Plugin inti

[[Plugin inti]] adalah plugin bawaan yang sudah tersedia di Obsidian. Setiap plugin menambahkan fungsionalitas spesifik ke aplikasi.

Untuk mengaktifkan atau menonaktifkan plugin inti, pilih sakelar di sebelah nama plugin. Pilih ikon plus ![[lucide-plus-circle.svg#icon]] untuk melihat [[Pintasan]] untuk plugin tersebut. Pilih ikon pengaturan ![[lucide-settings.svg#icon]] untuk membuka halaman pengaturan plugin.

Gunakan bilah pencarian untuk memfilter plugin berdasarkan nama.

## Plugin komunitas

[[Plugin komunitas]] adalah plugin pihak ketiga yang dibuat oleh komunitas Obsidian. Telusuri dan pasang plugin dengan memilih **Telusuri**.

### Mode terbatas

[[Keamanan plugin#Mode terbatas|Mode terbatas]] menonaktifkan semua plugin komunitas untuk keamanan. Pilih **Nyalakan dan muat ulang** untuk mengaktifkan mode terbatas.

### Plugin saat ini

Menampilkan jumlah plugin komunitas yang telah Anda pasang. Pilih **Cek pembaruan** untuk memeriksa pembaruan plugin.

### Plugin terpasang

Lihat dan kelola plugin komunitas yang terpasang. Gunakan bilah pencarian untuk memfilter plugin berdasarkan nama. Setiap plugin memiliki ikon untuk pengaturan, pintasan, pendanaan, dan penghapusan pemasangan, serta sakelar untuk mengaktifkan atau menonaktifkannya.

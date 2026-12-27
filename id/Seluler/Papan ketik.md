---
permalink: keyboard
publish: true
mobile: true
description: 'Gunakan dan sesuaikan bilah alat editor, papan ketik pemformatan, dan Markdown Gamepad di perangkat seluler.'
---
Di [[iOS dan iPadOS|iOS]] dan [[Android]], Obsidian menambahkan bilah alat di atas keyboard sistem, dan dua keyboard untuk menyunting Markdown:

- [[#Bilah alat editor|Bilah alat editor]] menyisipkan tautan dan lampiran, serta menjalankan perintah.
- [[#Keyboard pemformatan|Keyboard pemformatan]] memberi gaya pada teks.
- [[#Markdown Gamepad]] memindahkan kursor, memilih teks, dan menyunting blok serta tabel.

## Bilah alat editor

Bilah alat editor adalah baris tombol di atas keyboard. Geser ke kiri atau kanan pada bilah alat untuk melihat tombol lainnya.

![[ios-editor-toolbar.png|386]]

Secara bawaan, bilah alat memiliki tombol-tombol berikut:

- ![[lucide-paperclip.svg#icon]] **Sisipkan lampiran** menambahkan file, gambar, pindaian, atau foto. Lihat [[Lampiran#Menambahkan lampiran di seluler|Menambahkan lampiran di seluler]].
- ![[lucide-command.svg#icon]] **Perintah** membuka daftar perintah yang bisa dicari.
- ![[lucide-link.svg#icon]] **Tambah tautan** menambahkan [[Tautan internal|tautan internal]]. Tekan dan tahan untuk menambahkan sematan atau tautan eksternal.
- ![[lucide-undo-2.svg#icon]] **Urungkan** dan ![[lucide-redo-2.svg#icon]] **Ulangi** untuk mundur dan maju melalui suntingan Anda.
- ![[obsidian-icon-upper-lowercase.svg#icon]] **Keyboard pemformatan** membuka [[#Keyboard pemformatan|keyboard pemformatan]].
- ![[lucide-list-plus.svg#icon]] **Keyboard blok** membuka [[#Markdown Gamepad]].
- **Opsi kontekstual** bergantung pada posisi kursor Anda.

### Opsi kontekstual

Bilah alat menambahkan tombol saat kursor Anda berada di salah satu blok berikut:

- **Daftar** — Indentasi atau kurangi indentasi item, pindahkan ke atas atau bawah, atau ubah jenis daftar.
- **Tabel** — Tambah atau hapus baris dan kolom, atau pindahkan baris ke atas atau bawah.
- **Blok kode** — Pilih bahasa.
- **Callout** — Pilih jenis.

### Kustomisasi bilah alat editor

1. Buka **[[Pengaturan]] → Antarmuka → Bilah alat editor**.
2. Seret tombol untuk memindahkannya, atau hapus yang tidak Anda gunakan.
3. Pilih **Tambahkan perintah...** untuk menambahkan tombol untuk sebuah perintah.

Untuk mengembalikan tombol bawaan, pilih tombol tersebut di bawah **Bawaan**. Untuk membatalkan semua perubahan Anda, pilih **Pulihkan bawaan**.

### Kustomisasi daftar perintah

Tombol **Perintah** menampilkan perintah pilihan Anda terlebih dahulu, diikuti perintah lain yang bisa Anda jalankan. Untuk memilih yang ditampilkan pertama:

1. Buka **[[Pengaturan]] → Antarmuka → Perintah editor**.
2. Di bawah **Perintah**, seret perintah untuk mengurutkan ulang, atau hapus yang tidak Anda gunakan.
3. Untuk menambahkan perintah penyuntingan, pilih di bawah **Perintah lainnya**. Untuk menambahkan perintah lain, pilih **Tambahkan perintah...**.

## Beralih keyboard

Keyboard pemformatan dan Markdown Gamepad menggantikan keyboard sistem. Saat menyunting catatan, gunakan tombol di bilah alat editor:

- Pilih ![[obsidian-icon-upper-lowercase.svg#icon]] untuk membuka keyboard pemformatan.
- Pilih ![[lucide-list-plus.svg#icon]] untuk membuka Markdown Gamepad. Di pengaturan, tombol ini bernama **Keyboard blok**.
- Geser ke kiri atau kanan pada tombol untuk berpindah antara keduanya. Pada Gamepad, mulai geseran dari luar pad.
- Pilih tombol yang sama lagi untuk kembali ke keyboard sistem.

Jika Anda tidak melihat tombol-tombol ini, [[#Kustomisasi bilah alat editor|tambahkan kembali ke bilah alat]].

## Keyboard pemformatan

Pilih teks, lalu pilih tombol untuk memformatnya. Jika tidak ada yang dipilih, format diterapkan pada kata di posisi kursor, atau pada teks berikutnya yang Anda ketik.

![[ios-formatting-keyboard.png|400]]

- **Judul** — Ubah baris menjadi judul, atau kembali menjadi teks isi.
- **Teks** — Tebal, miring, coret, kode, dan sorotan. Pilih warna sorotan dengan tombol di sampingnya.
- **Daftar** — Daftar berpoin, bernomor, dan tugas. Indentasi atau kurangi indentasi item.
- **Tautan** — Tambahkan [[Tautan internal|tautan internal]] atau tautan eksternal. Keyboard sistem akan muncul kembali agar Anda bisa mengetik.
- **Matematis dan catatan kaki** — Tambahkan matematis inline atau [[Sintaksis format dasar#Catatan kaki|catatan kaki]].

Pilih tombol yang disorot lagi untuk menghapus format tersebut.

## Markdown Gamepad

Markdown Gamepad ditata seperti kontroler permainan, dengan pad di setiap sisi dan tombol di antaranya.

![[ios-markdown-gamepad.png|400]]

- **Pad kanan** — Pindahkan kursor ke atas, bawah, kiri, atau kanan. Tahan arah untuk terus bergerak.
- **Pad kiri** — Pindahkan baris ke atas atau bawah, dan indentasi atau kurangi indentasi.
- **Tombol tengah** — Ubah baris menjadi daftar atau kutipan, atau sisipkan [[Callout|callout]], blok kode, blok matematis, sematan, atau tabel. Pilih jenis callout atau bahasa kode dengan tombol di sampingnya.
- **Tempat sampah** — Hapus paragraf.
- **Pilih** — Aktifkan atau nonaktifkan pemilihan. Tombol ini di samping **Tempat sampah**.

### Memilih teks

Saat pemilihan aktif, pad dan tombol berubah:

![[ios-markdown-gamepad-select.png|400]]

- Pad kiri memindahkan awal pemilihan, dan pad kanan memindahkan akhirnya.
- Tombol tengah untuk memotong, menyalin, dan menempel.
- **Pilih blok** memilih blok di posisi kursor. Tombol kemudian berubah menjadi **Pilih semua** untuk seluruh catatan, lalu menjadi **Batal pilih semua**. Di sel tabel, ini memilih teks sel sebagai gantinya.
- **Tempat sampah** menghapus teks yang dipilih.

Pemilihan juga dinonaktifkan saat Anda menutup keyboard.

### Menyunting tabel

Saat kursor Anda berada di [[Sintaksis format lanjutan#Tabel|tabel]], tombol berubah menjadi kontrol tabel:

![[ios-markdown-gamepad-table.png|400]]

- **Pad kiri** — Pindahkan baris ke atas atau bawah, atau kolom ke kiri atau kanan.
- **Tombol tengah** — Tambah, duplikasi, atau hapus baris atau kolom, dan ratakan kolom ke kiri, tengah, atau kanan. Pilih perataan yang aktif lagi untuk mengatur ulang.
- **Tempat sampah** — Hapus tabel.

---
permalink: bases/functions
publish: true
mobile: true
description: Halaman ini merinci fungsi-fungsi yang digunakan dalam Obsidian Bases untuk memanipulasi data dari properti dalam filter dan formula.
---
Fungsi digunakan dalam [[Pengenalan Basis|Basis]] untuk memanipulasi data dari [[Properti|properti]] di [[Tampilan#Filter|filter]] dan [[Rumus|rumus]]. Lihat referensi [[Sintaksis Basis|sintaksis basis]] untuk mempelajari lebih lanjut tentang cara menggunakan fungsi.

Fungsi Basis mengikuti perilaku JavaScript. Untuk dokumentasi referensi lengkap, lihat [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference).

Selain fungsi [[Fungsi#Global|Global]], sebagian besar fungsi bergantung pada tipe nilai yang ingin Anda modifikasi:

- [[Fungsi#Tipe apa pun|Apa pun]]
- [[Fungsi#Tipe Tanggal|Tanggal]]
- [[Fungsi#Tipe String|String]]
- [[Fungsi#Tipe Angka|Angka]]
- [[Fungsi#Tipe Daftar|Daftar]]
- [[Fungsi#Tipe Tautan|Tautan]]
- [[Fungsi#Tipe URL|URL]]
- [[Fungsi#Tipe File|File]]
- [[Fungsi#Tipe Objek|Objek]]
- [[Fungsi#Tipe ekspresi reguler|Ekspresi reguler]]

## Global

Fungsi global digunakan tanpa tipe.

### `escapeHTML()`

`escapeHTML(html: string): string`

- Mengodekan karakter khusus dalam string agar aman untuk disertakan dalam HTML.

### `date()`

`date(date: string): date`

- `date(string): date` menguraikan string yang diberikan dan mengembalikan objek tanggal.
- String `date` harus dalam format `YYYY-MM-DD HH:mm:ss`.

### `duration()`

`duration(value: string): duration`

- Menguraikan string sebagai durasi. Lihat [[Sintaksis Basis#Aritmatika tanggal|bagian aritmetika tanggal]] untuk format string `value`.
- Penguraian eksplisit tidak diperlukan untuk aritmetika tanggal (misalnya, `now() + '1d'`), tetapi diperlukan saat melakukan aritmetika pada durasi (misalnya, `now() + (duration('1d') * 2)`).
- Saat melakukan aritmetika pada durasi dengan skalar, durasi harus berada di sisi kiri. Misalnya `duration('5h') * 2`, bukan `2 * duration('5h')`.

### `file()`

`file(path: string | file | url): file`

- Mengembalikan objek file untuk file atau jalur yang diberikan.
- Contoh: `file(link("[[namafile]]"))` atau `file("path ke file")`.

### `html()`

`html(html: string): html`

- Mengonversi string menjadi cuplikan kode yang dirender sebagai HTML.

### `if()`

`if(condition: any, trueResult: any, falseResult?: any): any`

- `condition` adalah ekspresi yang akan dievaluasi.
- `trueResult` adalah hasil jika `condition` bernilai benar.
- `falseResult` adalah hasil opsional jika `condition` bernilai salah. Jika tidak diberikan, nilai bawaannya adalah `null`.
- Mengembalikan `trueResult` jika `condition` bernilai benar atau dianggap benar, sebaliknya mengembalikan `falseResult`.
- Contoh: `if(isModified, "Modified", "Unmodified")`

### `image()`

`image(path: string | file | url): image`

- Mengembalikan objek gambar yang merender gambar dalam tampilan.
- Contoh: `image(image-property)` atau `image("https://obsidian.md/images/obsidian-logo-gradient.svg")`.

### `icon()`

`icon(name: string): icon`

- Mengembalikan nilai yang akan dirender sebagai ikon dalam tampilan. Nama ikon harus sesuai dengan ikon Lucide yang didukung.
- Contoh: `icon("arrow-right")`.

### `link()`

`link(path: string | file, display?: value): Link | URL`

- Menguraikan string `path` dan mengembalikan objek Link yang dirender sebagai tautan ke jalur yang diberikan.
- Jika `path` adalah URL, fungsi ini mengembalikan objek URL.
- Secara opsional berikan parameter `display` untuk mengatur teks tampilan tautan.

### `list()`

`list(element: any): List`

- Jika elemen yang diberikan adalah daftar, mengembalikannya tanpa modifikasi.
- Jika tidak, membungkus `element` yang diberikan dalam daftar, membuat daftar dengan satu elemen.
- Gunakan fungsi ini ketika properti berisi campuran string atau daftar di seluruh vault.
- Contoh: `list("value")` mengembalikan `["value"]`.

### `max()`

`max(value1: number, value2: number...): number`

- Mengembalikan angka terbesar dari semua angka yang diberikan.

### `min()`

`min(value1: number, value2: number...): number`

- Mengembalikan angka terkecil dari semua angka yang diberikan.

### `now()`

`now(): date`

- Mengembalikan objek tanggal untuk momen saat ini.

### `number()`

`number(input: any): number`

- Mencoba mengembalikan nilai yang diberikan sebagai angka.
- Mengembalikan objek tanggal sebagai milidetik sejak epoch Unix.
- Mengembalikan boolean sebagai `1` atau `0`.
- Menguraikan string sebagai angka, dan mengembalikan kesalahan jika string bukan angka yang valid.
- Contoh: `number("3.4")` mengembalikan `3.4`.

### `today()`

`today(): date`

- Mengembalikan objek tanggal untuk tanggal saat ini. Bagian waktu diatur ke tengah malam.

### `random()`

`random(): number`

- Mengembalikan angka acak antara 0 dan 1.
- Pembangkitan angka diperbarui setiap kali tampilan dimuat. Berpindah antar tampilan mengubah angka acak.

## Tipe apa pun

Fungsi yang dapat Anda gunakan dengan nilai apa pun. Ini termasuk string (misalnya `"hello"`), angka (misalnya `42`), daftar (misalnya `[1,2,3]`), objek, dan lainnya.

### `isTruthy()`

`any.isTruthy(): boolean`

- Mengembalikan nilai yang dikonversi menjadi boolean.
- Contoh: `(1).isTruthy()` mengembalikan `true`.

### `isType()`

`any.isType(type: string): boolean`

- Mengembalikan true jika nilai bertipe yang diberikan.
- Contoh: `"example".isType("string")` dan `true.isType("boolean")` keduanya mengembalikan true.

### `toString()`

`any.toString(): string`

- Mengembalikan representasi string dari nilai apa pun.
- Contoh: `(123).toString()` mengembalikan `"123"`.

## Tipe Tanggal

Fungsi yang dapat Anda gunakan dengan tanggal dan waktu seperti `date("2025-05-27")`. Perbandingan tanggal dapat dilakukan menggunakan [[Sintaksis Basis#Aritmatika tanggal|aritmetika tanggal]].

### Bidang

Bidang berikut tersedia untuk tanggal:

| Bidang             | Tipe     | Deskripsi                      |
| ------------------ | -------- | ------------------------------ |
| `date.year`        | `number` | Tahun dari tanggal             |
| `date.month`       | `number` | Bulan dari tanggal (1–12)      |
| `date.day`         | `number` | Hari dalam bulan               |
| `date.hour`        | `number` | Jam (0–23)                     |
| `date.minute`      | `number` | Menit (0–59)                   |
| `date.second`      | `number` | Detik (0–59)                   |
| `date.millisecond` | `number` | Milidetik (0–999)              |

### `date()`

`date.date(): date`

- Mengembalikan objek tanggal dengan waktu dihapus.
- Contoh: `now().date().format("YYYY-MM-DD HH:mm:ss")` mengembalikan string seperti "2025-12-31 00:00:00".

### `format()`

`date.format(format: string): string`

- `format` adalah string format (misalnya, `"YYYY-MM-DD"`).
- Mengembalikan tanggal yang diformat sesuai dengan string format Moment.js.
- Contoh: `date.format("YYYY-MM-DD")` mengembalikan `"2025-05-27"`.

### `time()`

`date.time(): string`

- Mengembalikan bagian waktu sebagai string.
- Contoh: `now().time()` mengembalikan string seperti "23:59:59".

### `relative()`

`date.relative(): string`

- Mengembalikan perbandingan yang mudah dibaca antara tanggal tersebut dan tanggal serta waktu saat ini.
- Contoh: `file.mtime.relative()` mengembalikan nilai seperti `3 days ago`.

### `isEmpty()`

`date.isEmpty(): boolean`

- Mengembalikan false.

## Tipe String

Fungsi yang dapat Anda gunakan dengan urutan karakter seperti `"hello"`.

### Bidang

| Bidang          | Tipe     | Deskripsi                          |
| --------------- | -------- | ---------------------------------- |
| `string.length` | `number` | Jumlah karakter dalam string       |

### `contains()`

`string.contains(value: string): boolean`

- `value` adalah substring yang dicari.
- Mengembalikan true jika string mengandung `value`.
- Contoh: `"hello".contains("ell")` mengembalikan `true`.

### `containsAll()`

`string.containsAll(...values: string): boolean`

- `values` adalah satu atau lebih substring yang dicari.
- Mengembalikan true jika string mengandung semua `values`.
- Contoh: `"hello".containsAll("h", "e")` mengembalikan `true`.

### `containsAny()`

`string.containsAny(...values: string): boolean`

- `values` adalah satu atau lebih substring yang dicari.
- Mengembalikan true jika string mengandung setidaknya satu dari `values`.
- Contoh: `"hello".containsAny("x", "y", "e")` mengembalikan `true`.

### `endsWith()`

`string.endsWith(query: string): boolean`

- `query` adalah string yang diperiksa di akhir.
- Mengembalikan true jika string ini diakhiri dengan `query`.
- Contoh: `"hello".endsWith("lo")` mengembalikan `true`.

### `isEmpty()`

`string.isEmpty(): boolean`

- Mengembalikan true jika string tidak memiliki karakter, atau tidak ada.
- Contoh: `"Hello world".isEmpty()` mengembalikan `false`.
- Contoh: `"".isEmpty()` mengembalikan `true`.

### `lower()`

`string.lower(): string`

- Mengembalikan string yang dikonversi ke huruf kecil.

### `replace()`

`string.replace(pattern: string | Regexp, replacement: string): string`

- `pattern` adalah nilai yang dicari dalam string target.
- `replacement` adalah nilai untuk menggantikan pola yang ditemukan. Ketika `pattern` adalah Regexp, Anda dapat mereferensikan grup tangkapan dalam `replacement` menggunakan `$1`, `$2`, dan seterusnya.
- Jika `pattern` adalah string, semua kemunculan pola akan diganti.
- Jika `pattern` adalah Regexp, penanda `g` menentukan apakah hanya kemunculan pertama atau semua kemunculan yang diganti.
- Contoh: `"a:b:c:d".replace(/:/, "-")` mengembalikan `"a-b:c:d"`, sedangkan `"a:b:c:d".replace(/:/g, "-")` mengembalikan `"a-b-c-d"`.
- Contoh dengan grup tangkapan: `"John Smith".replace(/(\w+) (\w+)/, "$2, $1")` mengembalikan `"Smith, John"`.

### `repeat()`

`string.repeat(count: number): string`

- `count` adalah jumlah kali string diulang.
- Contoh: `"123".repeat(2)` mengembalikan `"123123"`.

### `reverse()`

`string.reverse(): string`

- Membalikkan string.
- Contoh: `"hello".reverse()` mengembalikan `"olleh"`.

### `slice()`

`string.slice(start: number, end?: number): string`

- `start` adalah indeks awal inklusif.
- `end` adalah indeks akhir eksklusif opsional.
- Mengembalikan substring dari `start` (inklusif) hingga `end` (eksklusif).
- Contoh: `"hello".slice(1, 4)` mengembalikan `"ell"`.
- Jika `end` dihilangkan, memotong hingga akhir string.

### `split()`

`string.split(separator: string | Regexp, n?: number): list`

- `separator` adalah pembatas untuk memisahkan string.
- `n` adalah angka opsional. Jika diberikan, hasilnya akan memiliki `n` elemen pertama.
- Mengembalikan daftar substring.
- Contoh: `"a,b,c,d".split(",", 3)` atau `"a,b,c,d".split(/,/, 3)` mengembalikan `["a", "b", "c"]`.

### `startsWith()`

`string.startsWith(query: string): boolean`

- `query` adalah string yang diperiksa di awal.
- Mengembalikan true jika string ini dimulai dengan `query`.
- Contoh: `"hello".startsWith("he")` mengembalikan `true`.

### `title()`

`string.title(): string`

- Mengonversi string ke kapitalisasi judul (huruf pertama setiap kata menjadi huruf kapital).
- Contoh: `"hello world".title()` mengembalikan `"Hello World"`.

### `trim()`

`string.trim(): string`

- Menghapus karakter spasi putih dari kedua ujung string.
- Contoh: `"  hi  ".trim()` mengembalikan `"hi"`.

## Tipe Angka

Fungsi yang dapat Anda gunakan dengan nilai numerik seperti `42`, `3.14`.

### `abs()`

`number.abs(): number`

- Mengembalikan nilai absolut dari angka.
- Contoh: `(-5).abs()` mengembalikan `5`.

### `ceil()`

`number.ceil(): number`

- Membulatkan angka ke atas ke bilangan bulat terdekat.
- Contoh: `(2.1).ceil()` mengembalikan `3`.

### `floor()`

`number.floor(): number`

- Membulatkan angka ke bawah ke bilangan bulat terdekat.
- Contoh: `(2.9).floor()` mengembalikan `2`.

### `isEmpty()`

`number.isEmpty(): boolean`

- Mengembalikan true jika angka tidak ada.
- Contoh: `(5).isEmpty()` mengembalikan `false`.

### `round()`

`number.round(digits: number): number`

- Membulatkan angka ke bilangan bulat terdekat.
- Secara opsional, berikan parameter `digits` untuk membulatkan ke jumlah tempat desimal tersebut.
- Contoh: `(2.5).round()` mengembalikan `3`, dan `(2.3333).round(2)` mengembalikan `2.33`.

### `toFixed()`

`number.toFixed(precision: number): string`

- `precision` adalah jumlah tempat desimal.
- Mengembalikan string dengan angka dalam notasi titik tetap.
- Contoh: `(3.14159).toFixed(2)` mengembalikan `"3.14"`.

## Tipe Daftar

Fungsi yang dapat Anda gunakan dengan daftar berurutan seperti `[1, 2, 3]`.

### Bidang

| Bidang        | Tipe     | Deskripsi                        |
| ------------- | -------- | -------------------------------- |
| `list.length` | `number` | Jumlah elemen dalam daftar       |

### `contains()`

`list.contains(value: any): boolean`

- `value` adalah elemen yang dicari.
- Mengembalikan true jika daftar mengandung `value`.
- Contoh: `[1,2,3].contains(2)` mengembalikan `true`.

### `containsAll()`

`list.containsAll(...values: any): boolean`

- `values` adalah satu atau lebih elemen yang dicari.
- Mengembalikan true jika daftar mengandung semua `values`.
- Contoh: `[1,2,3].containsAll(2,3)` mengembalikan `true`.

### `containsAny()`

`list.containsAny(...values: any): boolean`

- `values` adalah satu atau lebih elemen yang dicari.
- Mengembalikan true jika daftar mengandung setidaknya satu dari `values`.
- Contoh: `[1,2,3].containsAny(3,4)` mengembalikan `true`.

### `filter()`

`list.filter(value: Boolean): list`

- Menyaring daftar dan hanya mempertahankan elemen yang ekspresinya bernilai benar.
- `value` adalah nilai dari item dalam daftar.
- `index` adalah indeks dari nilai saat ini.
- Contoh: `[1,2,3,4].filter(value > 2)` mengembalikan `[3,4]`.

### `flat()`

`list.flat(): list`

- Meratakan daftar bersarang menjadi daftar tunggal.
- Contoh: `[1,[2,3]].flat()` mengembalikan `[1,2,3]`.

### `isEmpty()`

`list.isEmpty(): boolean`

- Mengembalikan true jika daftar tidak memiliki elemen.
- Contoh: `[1,2,3].isEmpty()` mengembalikan `false`.

### `join()`

`list.join(separator: string): string`

- `separator` adalah string yang disisipkan di antara elemen.
- Menggabungkan semua elemen daftar menjadi satu string.
- Contoh: `[1,2,3].join(",")` mengembalikan `"1,2,3"`.

### `map()`

`list.map(value: Any): list`

- Mengubah setiap elemen daftar menggunakan ekspresi.
- `value` adalah nilai dari item dalam daftar.
- `index` adalah indeks dari nilai saat ini.
- Contoh: `[1,2,3,4].map(value + 1)` mengembalikan `[2,3,4,5]`.

### `reduce()`

`list.reduce(expression: Any, acc: Any): Any`

- Mereduksi daftar menjadi satu nilai dengan menjalankan ekspresi untuk setiap elemen. Ekspresi harus mengembalikan nilai `acc` berikutnya. Gunakan `value` untuk elemen saat ini, `index` untuk posisinya, dan `acc` untuk hasil yang diakumulasi sejauh ini.
- `expression` dievaluasi untuk setiap elemen dalam daftar.
- `value` adalah nilai dari item saat ini dalam daftar.
- `index` adalah indeks dari item saat ini.
- `acc` adalah nilai yang diakumulasi sejauh ini.
- Contoh (jumlah): `[1,2,3].reduce(acc + value, 0)` mengembalikan `6`.
- Contoh (maksimum): `values.filter(value.isType("number")).reduce(if(acc == null || value > acc, value, acc), null)` mengembalikan angka terbesar, atau `null` jika tidak ada.

### `reverse()`

`list.reverse(): list`

- Membalikkan urutan elemen langsung pada daftar itu sendiri.
- Contoh: `[1,2,3].reverse()` mengembalikan `[3,2,1]`.

### `slice()`

`list.slice(start: number, end?: number): list`

- `start` adalah indeks awal inklusif.
- `end` adalah indeks akhir eksklusif opsional.
- Mengembalikan salinan dangkal dari sebagian daftar dari `start` (inklusif) hingga `end` (eksklusif).
- Contoh: `[1,2,3,4].slice(1,3)` mengembalikan `[2,3]`.
- Jika `end` dihilangkan, memotong hingga akhir daftar.

### `sort()`

`list.sort(): list`

- Mengurutkan elemen daftar dari terkecil ke terbesar.
- Contoh: `[3, 1, 2].sort()` mengembalikan `[1, 2, 3]`.
- Contoh: `["c", "a", "b"].sort()` mengembalikan `["a", "b", "c"]`.

### `unique()`

`list.unique(): list`

- Menghapus elemen duplikat.
- Contoh: `[1,2,2,3].unique()` mengembalikan `[1,2,3]`.

## Tipe Tautan

Fungsi yang dapat Anda gunakan pada tautan. Tautan dapat dibuat dari file (`file.asLink()`) atau jalur (`link("path")`).

### `asFile()`

`link.asFile(): file`

- Mengembalikan objek file jika tautan merujuk ke file lokal yang valid.
- Contoh: `link("[[namafile]]").asFile()`.

### `linksTo()`

`link.linksTo(file): boolean`

- Mengembalikan `true` jika file yang direpresentasikan oleh `link` memiliki tautan ke `file`.

## Tipe URL

Fungsi yang dapat Anda gunakan dengan URL seperti `link("https://obsidian.md")`. URL dapat menggunakan semua fungsi [[Fungsi#Tipe String|tipe string]], tetapi tidak dapat menggunakan fungsi [[Fungsi#Tipe Tautan|tipe tautan]].

## Tipe File

Fungsi yang dapat Anda gunakan dengan file di vault.

### Bidang

Bidang berikut tersedia untuk file:

| Bidang            | Tipe     | Deskripsi                                                   |
| ----------------- | -------- | ----------------------------------------------------------- |
| `file.name`       | `string` | Nama file ini.                                              |
| `file.basename`   | `string` | Nama file ini tanpa ekstensi file.                          |
| `file.path`       | `string` | Jalur lengkap ke file ini, relatif terhadap akar vault.    |
| `file.folder`     | `string` | Jalur lengkap ke folder induk.                             |
| `file.ext`        | `string` | Ekstensi file ini.                                         |
| `file.size`       | `number` | Ukuran file ini, dalam byte.                                |
| `file.properties` | `object` | Properti catatan untuk file ini.                            |
| `file.tags`       | `list`   | Tag untuk file ini. Termasuk tag di dalam teks.             |
| `file.links`      | `list`   | Tautan internal dalam file ini.                             |
| `file.ctime`      | `date`   | Stempel waktu saat file ini dibuat.                        |
| `file.mtime`      | `date`   | Stempel waktu saat file ini terakhir dimodifikasi.         |

### `asLink()`

`file.asLink(display?: string): Link`

- `display` adalah teks tampilan opsional untuk tautan.
- Mengembalikan objek Link yang dirender sebagai tautan yang berfungsi.
- Contoh: `file.asLink()`

### `hasLink()`

`file.hasLink(otherFile: file | string): boolean`

- `otherFile` adalah objek file lain atau jalur dalam bentuk string yang diperiksa.
- Mengembalikan true jika `file` menautkan ke `otherFile`.
- Contoh: `file.hasLink(otherFile)` mengembalikan `true` jika ada tautan dari `file` ke `otherFile`.

### `hasProperty()`

`file.hasProperty(name: string): boolean`

- Mengembalikan `true` jika file memiliki properti yang diberikan.

### `hasTag()`

`file.hasTag(...values: string): boolean`

- `values` adalah satu atau lebih nama tag.
- Mengembalikan true jika file memiliki salah satu tag dalam `values`.
- Contoh: `file.hasTag("tag1", "tag2")` mengembalikan `true` jika file memiliki tag `#tag1` atau `#tag2`. Ini juga mencakup [[Tag#Tag bertingkat|tag bertingkat]], seperti `#tag1/a` atau `#tag2/b`.

### `inFolder()`

`file.inFolder(folder: string): boolean`

- `folder` adalah nama folder yang diperiksa.
- Mengembalikan true jika file berada di folder yang ditentukan atau salah satu sub-foldernya.
- Contoh: `file.inFolder("notes")` mengembalikan `true`.

## Tipe Objek

Fungsi yang dapat Anda gunakan dengan nilai objek seperti `file.properties`, yang berisi kumpulan pasangan kunci-nilai.

### `isEmpty()`

`object.isEmpty(): boolean`

- Mengembalikan true jika objek tidak memiliki properti sendiri.
- Contoh: `file.properties.isEmpty()` mengembalikan `true` jika file tidak memiliki properti.

### `keys()`

`object.keys(): list`

- Mengembalikan daftar yang berisi kunci-kunci dari objek.

### `values()`

`object.values(): list`

- Mengembalikan daftar yang berisi nilai-nilai dari objek.

## Tipe ekspresi reguler

Fungsi yang dapat Anda gunakan dengan pola ekspresi reguler. Contoh: `/abc/`.

### `matches()`

`regexp.matches(value: string): boolean`

- `value` adalah string yang diuji.
- Mengembalikan true jika ekspresi reguler cocok dengan `value`.
- Contoh: `/abc/.matches("abcde")` mengembalikan `true`.

---
title: "Tema dan pengaki"
description: "Ubah rupa invois dan dokumen lain, dan tambah teks seperti butiran bank dan terma di bahagian bawah."
sourceHash: "6bffc3093548"
---
Tiga perkara menentukan rupa dokumen bercetak:

| Apa | Menentukan | Usaha |
|---|---|---|
| Maklumat perniagaan | Nama, alamat dan logo anda di bahagian atas | Seminit |
| Pengaki | Teks di bahagian bawah: butiran pembayaran, terma, nota | Beberapa minit |
| Tema | Keseluruhan susun atur | Lebih banyak. Memerlukan HTML, atau bantuan |

Kebanyakan perniagaan hanya memerlukan dua yang pertama.

## Maklumat perniagaan

`Settings` → `Business Details`. Masukkan nama dan alamat anda, dan tambah logo anda dalam `Image`. Semuanya dipaparkan pada setiap dokumen.

## Pengaki

Pengaki ialah blok teks yang dicetak di bahagian bawah dokumen. Pengaki yang biasa:

- Butiran akaun bank untuk pembayaran
- Terma bayaran dan dasar caj lewat bayar
- Ucapan terima kasih
- Teks undang-undang yang diwajibkan oleh negara anda pada invois

### Cipta pengaki

1. Pergi ke `Settings` → `Footers`.
2. Pilih jenis dokumen: invois jualan, sebut harga jualan, pesanan belian, penyata gaji dan sebagainya. Setiap jenis mempunyai senarainya sendiri.
3. Klik `New Footer`.
4. Masukkan `Name` untuk rujukan anda sendiri dan `Content`.

`Content` boleh berupa teks biasa atau HTML. Borang itu menyenaraikan tag cantuman yang boleh anda sisipkan: ruang letak yang digantikan dengan nilai daripada dokumen apabila dokumen itu dicetak.

Teks biasa mengekalkan pemisah barisnya. HTML memberi anda kawalan ke atas rupanya:

| Anda mahu | Kandungan |
|---|---|
| Terma dalam cetakan kecil berwarna kelabu | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Kotak kosong untuk tandatangan | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Gunakan pengaki untuk teks yang sama pada setiap dokumen, seperti butiran bank dan terma. Gunakan [ruangan khas](/customize/custom-fields/) untuk sesuatu yang berubah dari satu dokumen ke dokumen yang lain. Letakkan teks berformat dalam pengaki, bukan dalam butiran atau ruangan khas teks: kedua-duanya dicetak seperti yang ditaip, jadi HTML di situ akan kelihatan sebagai kod.

### Gunakan pengaki

Pada dokumen, pilih pengaki itu dalam medan `Footers`. Anda boleh memilih lebih daripada satu: semuanya dicetak satu demi satu.


Untuk meletakkan pengaki pada setiap dokumen baharu daripada jenis itu, tetapkannya dalam `Form Defaults` pada tab: buka `Sales Invoices`, klik `Form Defaults`, pilih pengaki, klik `Update`.

### Imej dalam pengaki

Untuk memasukkan imej, seperti tandatangan atau kod QR pembayaran, imej itu mesti dibenamkan dalam HTML pengaki sebagai tag `<img>` Base64.

## Tajuk

Setiap jenis dokumen mempunyai kotak semak `Custom title`. Tandakan kotak itu untuk menggantikan tajuk lalai: “Invois Cukai” menggantikan “Invois”, “Pro forma” untuk sebut harga.

## Tema

Tema menggantikan susun atur standard dokumen dengan reka bentuk anda sendiri.

### Dapatkan tema siap pakai

Buka `Extensions` pada bar atas dan cari sambungan tema. Sambungan itu menawarkan reka bentuk yang boleh anda pasang tanpa menulis apa-apa. Lihat [Sambungan](/customize/extensions/).

### Cipta tema sendiri

1. Pergi ke `Settings` → `Themes` dan klik `New Theme`.
2. Berikan `Name` kepadanya.
3. `Template` mengandungi reka bentuknya. Tema baharu bermula dengan rangka yang sudah berfungsi.

Tema ialah halaman HTML yang lengkap dengan gaya dan skripnya sendiri. Apabila dokumen dipaparkan, halaman itu memuatkan data dokumen dan menyusunnya. Komen dalam rangka itu menerangkan datanya dan mencadangkan supaya rangka itu diserahkan kepada pembantu AI bersama-sama dengan penerangan tentang reka bentuk yang anda mahu, iaitu cara praktikal untuk mendapatkan tema tanpa mempelajari HTML.

Tema daripada versi lama, yang ditulis dalam bahasa templat Liquid (boleh dikenali melalui tag seperti `{{ business.name }}`), masih berfungsi, tetapi tema baharu patut menggunakan format semasa.

### Gunakan tema

- Pada satu dokumen: tandakan `Custom theme` dan pilih tema itu.
- Pada setiap dokumen baharu daripada sesuatu jenis: tetapkannya dalam `Form Defaults` pada tab itu.

Tema tidak mempunyai pratonton sendiri. Biarkan dokumen yang menggunakan tema itu terbuka dalam tab pelayar kedua dan muat semula selepas setiap perubahan.

## Apa yang dipaparkan pada dokumen

Banyak perkara pada dokumen bercetak ditentukan oleh kotak semak pada dokumen itu sendiri, bukan oleh tema:

| Kotak semak | Kesan |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Memaparkan lajur-lajur itu |
| `Show tax amount column` | Memaparkan cukai bagi setiap baris |
| `Show item images` | Memaparkan gambar item pada setiap baris |
| `Hide` → `Due date`, `Balance due` | Tidak memaparkan kedua-duanya |
| `Total amount in base currency` | Menambah jumlah dalam mata wang anda sendiri pada invois mata wang asing |
| `Hide item name on printed documents` (pada item) | Mencetak kod item sahaja |

Tetapkan yang anda sentiasa mahu dalam `Form Defaults`.

Format tarikh dan nombor datang daripada `Settings` → `Date & Number Format`.

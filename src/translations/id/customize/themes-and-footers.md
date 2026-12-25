---
title: "Tema dan catatan kaki"
description: "Ubah tampilan faktur dan dokumen lain, serta tambahkan teks seperti rincian bank dan syarat di bagian bawah."
sourceHash: "6bffc3093548"
---
Tiga hal mengatur tampilan dokumen yang dicetak:

| Apa | Mengatur | Upaya |
|---|---|---|
| Detail bisnis | Nama, alamat, dan logo Anda di bagian atas | Satu menit |
| Catatan kaki | Teks di bagian bawah: rincian pembayaran, syarat, catatan | Beberapa menit |
| Tema | Seluruh tata letak | Lebih banyak. Memerlukan HTML, atau bantuan |

Sebagian besar bisnis hanya memerlukan dua yang pertama.

## Detail bisnis

`Settings` → `Business Details`. Isikan nama dan alamat Anda, lalu tambahkan logo Anda di `Image`. Semuanya tampil pada setiap dokumen.

## Catatan kaki

Catatan kaki adalah blok teks yang dicetak di bagian bawah dokumen. Catatan kaki yang umum:

- Rincian rekening bank untuk pembayaran
- Syarat pembayaran dan kebijakan denda keterlambatan
- Ucapan terima kasih
- Teks hukum yang diwajibkan negara Anda pada faktur

### Membuat catatan kaki

1. Buka `Settings` → `Footers`.
2. Pilih jenis dokumen: faktur penjualan, penawaran penjualan, pesanan pembelian, slip gaji, dan seterusnya. Setiap jenis memiliki daftarnya sendiri.
3. Klik `New Footer`.
4. Isikan `Name` untuk acuan Anda sendiri dan `Content`.

`Content` dapat berupa teks biasa atau HTML. Formulirnya mencantumkan tag gabungan yang dapat Anda sisipkan: placeholder yang diganti dengan nilai dari dokumen saat dokumen dicetak.

Teks biasa mempertahankan ganti barisnya. HTML memberi Anda kendali atas tampilannya:

| Anda ingin | Isi |
|---|---|
| Syarat dalam huruf kecil berwarna abu-abu | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Kotak kosong untuk tanda tangan | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Gunakan catatan kaki untuk teks yang sama pada setiap dokumen, seperti rincian bank dan syarat. Gunakan [kolom kustom](/customize/custom-fields/) untuk sesuatu yang berubah dari satu dokumen ke dokumen berikutnya. Letakkan teks berformat di catatan kaki, bukan di deskripsi atau kolom kustom teks: keduanya dicetak sebagaimana diketik, sehingga HTML di sana tampil sebagai kode.

### Menggunakan catatan kaki

Pada dokumen, pilih catatan kaki itu di kolom isian `Footers`. Anda dapat memilih lebih dari satu: semuanya dicetak berurutan.


Agar catatan kaki ada pada setiap dokumen baru dari jenis itu, tetapkan di `Form Defaults` pada tabnya: buka `Sales Invoices`, klik `Form Defaults`, pilih catatan kakinya, klik `Update`.

### Gambar dalam catatan kaki

Untuk menyertakan gambar, seperti tanda tangan atau kode QR pembayaran, gambar itu harus disematkan dalam HTML catatan kaki sebagai tag `<img>` Base64.

## Judul

Setiap jenis dokumen memiliki kotak centang `Custom title`. Centang untuk mengganti judul default: “Faktur Pajak” sebagai pengganti “Faktur”, “Pro forma” untuk penawaran.

## Tema

Tema mengganti tata letak standar dokumen dengan desain Anda sendiri.

### Mendapatkan tema siap pakai

Buka `Extensions` pada bilah atas dan cari ekstensi tema. Ekstensi itu menawarkan desain yang dapat Anda pasang tanpa menulis apa pun. Lihat [Ekstensi](/customize/extensions/).

### Membuat tema sendiri

1. Buka `Settings` → `Themes` dan klik `New Theme`.
2. Beri `Name`.
3. `Template` memuat desainnya. Tema baru dimulai dengan kerangka yang sudah berfungsi.

Tema adalah halaman HTML lengkap dengan gaya dan skripnya sendiri. Saat sebuah dokumen ditampilkan, halaman itu memuat data dokumen dan menatanya. Komentar dalam kerangka menjelaskan datanya dan menyarankan agar kerangka itu diserahkan kepada asisten AI bersama deskripsi desain yang Anda inginkan, yang merupakan cara praktis untuk mendapatkan tema tanpa mempelajari HTML.

Tema dari versi lama, yang ditulis dalam bahasa templat Liquid (dikenali dari tag seperti `{{ business.name }}`), masih berfungsi, tetapi tema baru sebaiknya memakai format yang sekarang.

### Menerapkan tema

- Pada satu dokumen: centang `Custom theme` dan pilih temanya.
- Pada setiap dokumen baru dari suatu jenis: tetapkan di `Form Defaults` pada tab itu.

Tema tidak memiliki pratinjau sendiri. Biarkan sebuah dokumen yang memakai tema itu terbuka di tab kedua peramban dan muat ulang setelah setiap perubahan.

## Yang tampil pada dokumen

Banyak hal pada dokumen yang dicetak diatur oleh kotak centang pada dokumen itu sendiri, bukan oleh tema:

| Kotak centang | Efek |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Menampilkan kolom-kolom tersebut |
| `Show tax amount column` | Menampilkan pajak per baris |
| `Show item images` | Menampilkan gambar item pada setiap baris |
| `Hide` → `Due date`, `Balance due` | Tidak menampilkan keduanya |
| `Total amount in base currency` | Menambahkan total dalam mata uang Anda sendiri pada faktur bermata uang asing |
| `Hide item name on printed documents` (pada item) | Hanya mencetak kode item |

Tetapkan yang selalu Anda inginkan di `Form Defaults`.

Format tanggal dan angka berasal dari `Settings` → `Date & Number Format`.

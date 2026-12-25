---
title: "Mengenal tampilan Manager"
description: "Bagian-bagian layar, dan tombol-tombol yang cara kerjanya sama di setiap tabulasi."
---
Tampilan Manager sama di setiap layar. Begitu Anda memahami cara kerja satu tabulasi, Anda memahami semuanya.

## Layar Bisnis

Ini adalah layar pertama. Layar ini memuat daftar bisnis Anda. Klik sebuah nama untuk membukanya.

Di bagian atas:

| Item | Kegunaannya |
|---|---|
| `Businesses` | Kembali ke daftar bisnis |
| `Users` | Orang-orang yang dapat masuk (edisi server dan cloud) |
| `Extensions` | Pengaya, termasuk pengaturan pajak khusus tiap negara |
| `Support` | Tempat mencari bantuan |

Bilah atas juga memuat pemilih bahasa dan sakelar mode gelap. Di edisi server dan cloud, bilah ini menampilkan nama Anda dan `Logout`.

## Di dalam sebuah bisnis

| Bagian layar | Isinya |
|---|---|
| Kiri atas | Nama bisnis, dengan `Rename` |
| Kanan atas | `Backup`, `History`, `Emails`, serta `Attachments` setelah Anda memiliki lampiran |
| Sisi kiri | Tabulasi. Angka di samping sebuah tabulasi menunjukkan jumlah catatan di dalamnya |
| Di bawah tabulasi | `Customize`, untuk mengaktifkan dan menonaktifkan tabulasi |
| Sisi kanan | Tabulasi yang sedang Anda kerjakan |
| Bagian bawah setiap layar | Versi Manager yang Anda jalankan, berwarna abu-abu |

Ada dua ikon kecil pada baris di atas tabulasi yang sedang Anda kerjakan:

| Ikon | Fungsinya |
|---|---|
| Tiga garis | Menciutkan tabulasi di sebelah kiri menjadi ikon, agar ruang di layar kecil lebih lega. Arahkan penunjuk ke sebuah ikon untuk melihat nama tabulasinya. Klik lagi garis-garis itu untuk memunculkan kembali namanya |
| Topeng | Memburamkan angka di `Summary` dan di daftar, untuk saat orang lain dapat melihat layar Anda: pelanggan di depan kasir, tamu di meja Anda. Sebuah banner bertuliskan `Obscure mode is on. Financial figures are concealed.` Arahkan penunjuk ke sebuah angka untuk membaca angka itu saja. Formulir, tampilan dokumen dan laporan tidak diburamkan |

Kedua pilihan ini diingat oleh peramban Anda, bukan disimpan di dalam bisnis.

## Tabulasi adalah sebuah daftar

Klik sebuah tabulasi, misalnya `Customers`, dan Anda mendapatkan sebuah daftar. Semua daftar bekerja dengan cara yang sama.

| Kontrol | Letak | Fungsinya |
|---|---|---|
| `New Customer`, `New Receipt`, … | Kanan atas, biru | Membuka formulir kosong untuk menambahkan catatan |
| `Search` | Kanan atas | Menyembunyikan baris yang tidak memuat teks yang Anda ketik |
| `Edit` | Di awal setiap baris | Membuka formulir untuk mengubah catatan |
| `View` | Di awal setiap baris | Menampilkan dokumen jadi, siap dicetak atau dikirim lewat email |
| Judul kolom | Bagian atas daftar | Klik untuk mengurutkan |
| Angka berwarna biru | Di dalam daftar | Klik untuk melihat rinciannya |
| `Edit columns` | Kanan bawah | Memilih kolom mana yang ditampilkan daftar dan urutannya |
| `Form Defaults` | Kanan bawah | Menetapkan nilai awal untuk catatan baru |
| `Batch Operations` | Kanan bawah | Membuat, mengubah atau menghapus banyak catatan sekaligus |
| `Copy to clipboard` | Kanan bawah | Menyalin daftar agar dapat Anda tempel ke lembar kerja |

Empat yang terakhir dibahas dalam [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

## Formulir membuat atau mengubah catatan

Formulir terdiri atas kolom isian dari atas ke bawah dan tombol-tombol di bagian bawah.

| Tombol | Fungsinya |
|---|---|
| `Create` | Menyimpan catatan baru |
| `Create & add another` | Menyimpannya dan membuka formulir kosong untuk catatan berikutnya |
| `Update` | Menyimpan perubahan pada catatan yang sudah ada |
| `Delete` | Menghapus catatan. Manager lebih dulu bertanya `Are you sure?` |

Hal-hal yang perlu diketahui tentang formulir:

- **Kotak centang memunculkan kolom tambahan.** Banyak fitur opsional berbentuk kotak centang. Centang kotaknya dan kolom-kolom untuk fitur itu akan muncul. Jika Anda tidak menemukan kolom yang disebut dalam sebuah panduan, carilah kotak centang dengan nama itu.
- **Kolom hanya muncul bila dapat dipakai.** `Tax Code` baru tampil setelah Anda membuat kode pajak. `Currency` baru tampil setelah Anda menambahkan mata uang asing. `Division` baru tampil setelah Anda membuat divisi.
- **Baris.** Dokumen seperti faktur memiliki baris-baris. Klik `Add line` untuk menambah satu baris lagi.
- **Anda tidak dapat menghapus sesuatu yang sedang dipakai.** Jika Anda mencoba menghapus pelanggan yang memiliki faktur, Manager menolak dan menampilkan daftar fakturnya.

## Tampilan dokumen memperlihatkan dokumen jadi

Klik `View` pada sebuah baris untuk melihat dokumen seperti yang akan dilihat pelanggan Anda. Tombol-tombol di bagian atas:

| Tombol | Fungsinya |
|---|---|
| `Edit` | Kembali ke formulir |
| `Clone` | Memulai dokumen baru yang sejenis dengan isi yang sama |
| `Copy to` | Memulai dokumen jenis lain dari dokumen ini. Misalnya, penawaran penjualan menjadi pesanan penjualan, lalu faktur penjualan |
| `Print` | Mencetaknya |
| `PDF` | Mengunduhnya sebagai berkas PDF |
| `Email` | Mengirimkannya lewat email sebagai PDF. Tampil setelah Anda mengatur [email](/customize/email/) |

Manager menjaga dokumen tetap sesederhana data yang Anda masukkan. Kolom yang tidak dipakai oleh satu baris pun akan dihilangkan: faktur yang baris-barisnya tidak memiliki `Qty` dicetak tanpa kolom kuantitas dan harga satuan.

Anda dapat melampirkan berkas, misalnya hasil pindai tagihan pemasok, ke catatan apa pun dari layar tampilannya. Tombol kecil `History` di bagian bawah tampilan memuat daftar setiap perubahan yang dilakukan pada catatan itu. Lihat [Riwayat](/admin/history-and-updates/).

## Angka biru adalah tautan

Hampir semua total di Manager dapat diklik. Di tabulasi `Summary`, klik sebuah saldo untuk melihat transaksi di dalamnya. Di tabulasi `Customers`, klik angka `Accounts receivable` seorang pelanggan untuk melihat faktur dan pembayarannya. Cara ini disebut menelusuri rincian (drill down), dan inilah cara tercepat untuk menjawab "dari mana asal angka ini?".

## Pengaturan

Tabulasi `Settings` berisi sekumpulan ubin yang diurutkan menurut abjad. Ubin yang sudah Anda pakai berada di atas. Ubin yang belum Anda pakai tampil redup, di bawah sebuah garis. Sebagian ubin baru muncul setelah Anda mengaktifkan tabulasi yang terkait: `Inventory Kits`, misalnya, memerlukan tabulasi `Inventory Items`. Daftar lengkapnya ada di [Semua pengaturan](/reference/settings/).

## Mencari bantuan

- Telusuri panduan ini dengan kotak pencarian di bagian atas halaman ini.
- Bertanyalah di [forum](https://forum.manager.io).

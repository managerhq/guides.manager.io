---
title: "Cara Manager mengerjakan pembukuan untuk Anda"
navTitle: "Cara Manager mengerjakan pembukuan"
description: "Anda mencatat apa yang terjadi sebagai penerimaan, pembayaran atau faktur. Manager mengubahnya menjadi pembukuan berpasangan. Beginilah keduanya saling terhubung."
---
Sistem akuntansi lama, dan kebanyakan buku pelajaran, berangkat dari jurnal: Anda menulis sebuah entri, lalu mempostingnya ke buku besar. Manager bekerja sebaliknya. Anda mencatat **apa yang terjadi**, dengan jenis dokumen yang memang sudah dimiliki bisnis, dan Manager menurunkan entrinya.

## Anda mencatat dokumen

| Yang terjadi | Yang Anda masukkan di Manager | Tabulasi |
|---|---|---|
| Uang masuk ke akun bank atau kas | Penerimaan | `Receipts` |
| Uang keluar dari akun bank atau kas | Pembayaran | `Payments` |
| Anda memindahkan uang antara akun Anda sendiri | Transfer antar akun | `Inter Account Transfers` |
| Anda menagih pelanggan yang akan membayar belakangan | Faktur penjualan | `Sales Invoices` |
| Pemasok menagih Anda dan Anda akan membayar belakangan | Faktur pembelian | `Purchase Invoices` |
| Anda mengembalikan uang kepada pelanggan atau mengurangi utangnya | Nota kredit | `Credit Notes` |
| Pemasok mengurangi utang Anda | Nota debit | `Debit Notes` |
| Seseorang membayar biaya usaha dari kantong sendiri | Klaim pengeluaran | `Expense Claims` |
| Anda menghitung gaji seorang pegawai | Slip gaji | `Payslips` |
| Apa pun yang tidak cocok di tempat lain | Penjurnalan | `Journal Entries` |

Setiap tabulasi diaktifkan hanya saat Anda memerlukannya. Bisnis yang menjual secara tunai dan tidak mempunyai stok mungkin hanya memakai `Bank and Cash Accounts`, `Receipts` dan `Payments`, tanpa yang lain. Lihat [Memilih tabulasi](/start/tabs/).

## Manager membuat entrinya

Setiap dokumen mempunyai pola yang tetap. Beberapa contoh, masing-masing dengan jumlah 100 tanpa pajak:

**Pembayaran sewa dari rekening bank**

| Akun | Debit | Kredit |
|---|--:|--:|
| Biaya Sewa | 100.00 | |
| Kas & Setara Kas | | 100.00 |

**Faktur penjualan untuk jasa konsultasi**

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang | 100.00 | |
| Pendapatan konsultasi | | 100.00 |

**Penerimaan dari pelanggan tersebut, yang melunasi faktur itu**

| Akun | Debit | Kredit |
|---|--:|--:|
| Kas & Setara Kas | 100.00 | |
| Piutang | | 100.00 |

Pada dokumen-dokumen itu Anda hanya memilih "akun bank yang mana", "pelanggan yang mana" dan "akun pendapatan atau beban yang mana". Sisi lainnya sudah ditentukan oleh jenis dokumennya.

Daftar lengkapnya ada di [Jurnal yang dihasilkan setiap transaksi](/reference/postings/).

## Buku besar selalu mutakhir

Manager tidak menyimpan entri buku besar. Manager menghitungnya dari dokumen Anda setiap kali menampilkan sebuah angka. Ada tiga hal berguna yang timbul dari cara ini:

- **Tidak ada langkah "posting".** Sebuah dokumen memengaruhi laporan begitu Anda menyimpannya.
- **Menyunting memperbaiki semuanya.** Jika Anda mengubah jumlah, tanggal atau akun pada faktur lama, setiap laporan mencerminkan perubahan itu. Tidak ada yang perlu dibalik lalu dimasukkan ulang.
- **Menghapus benar-benar menghilangkannya.** Dokumen yang dihapus tidak meninggalkan jejak di akun.

Karena kebebasan itulah Manager juga mempunyai [tanggal penguncian](/accountants/lock-date/): begitu suatu periode sudah final, Anda menguncinya agar tidak ada yang mengubahnya tanpa sengaja.

## Melihat entri di balik angka mana pun

Di tabulasi `Summary`, setiap saldo adalah tautan. Klik angka di samping `Accounts receivable` dan Manager menampilkan siapa saja yang berutang. Klik saldo seorang pelanggan dan Manager menampilkan daftar faktur dan penerimaan yang membentuknya. Klik angka di samping sebuah akun beban dan Anda melihat setiap transaksi di dalamnya, dengan kolom `Debit` dan `Credit`.

Bila sebuah angka tampak salah, beginilah cara mencari sebabnya: klik angka itu, dan teruslah mengklik sampai Anda tiba di dokumennya.

## Akun yang tidak pernah perlu Anda buat

Sebagian akun muncul dengan sendirinya saat Anda mulai memakai suatu fitur:

| Saat Anda menambahkan | Manager menambahkan akun |
|---|---|
| Akun bank atau kas | `Cash & cash equivalents` |
| Pelanggan | `Accounts receivable` |
| Pemasok | `Accounts payable` |
| Barang persediaan | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Pegawai | `Employee clearing account` |
| Aset tetap | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Kode pajak | `Tax payable` |

Masing-masing adalah satu baris di neraca yang menjumlahkan banyak saldo yang lebih kecil. `Accounts receivable` adalah total utang semua pelanggan; jumlah untuk tiap pelanggan ada di tabulasi `Customers`. Akuntan menyebutnya **akun pengontrol**. Anda dapat mengubah namanya, dan Anda dapat memecahnya, tetapi Anda tidak dapat menghapusnya selama fiturnya masih dipakai. Selengkapnya di [Akun pengontrol](/accountants/control-accounts/).

Akun pendapatan dan beban sepenuhnya Anda rancang sendiri. Lihat [Bagan akun](/accountants/chart-of-accounts/).

## Bila Manager tidak tahu harus menempatkan sesuatu di mana

Jika Anda menyimpan sebuah baris tanpa memilih akun, jumlahnya masuk ke akun bernama `Suspense`. Akun ini muncul di tabulasi `Summary` hanya bila ada isinya. Perlakukan sebagai daftar pekerjaan: klik saldonya, buka setiap transaksi dan pilih akun yang benar. Pembukuan yang sudah rampung tidak mempunyai saldo `Suspense`. Lihat [Akun Sementara](/accountants/suspense/).

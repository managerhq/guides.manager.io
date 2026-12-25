---
title: "Transaksi pertama Anda"
description: "Panduan langkah demi langkah selama setengah jam. Tambahkan rekening bank, catat pembayaran dan penerimaan, buat faktur untuk pelanggan, terima pembayarannya, lalu baca hasilnya di tabulasi Ringkasan."
---
Panduan ini membawa sebuah bisnis baru yang masih kosong melewati hal-hal yang dikerjakan kebanyakan bisnis setiap minggu. Jika mau, pakailah bisnis percobaan: buat bisnis bernama "Latihan" dari layar `Businesses` dan hapus setelah selesai. Lihat [Berlatih di bisnis percobaan](/start/practice-business/).

## 1. Mengaktifkan tabulasi

Klik `Customize` dan centang `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` dan `Sales Invoices`. Klik `Update`.

## 2. Menambahkan rekening bank

1. Buka `Bank and Cash Accounts` dan klik `New Bank or Cash Account`.
2. Di `Name`, ketik sebutan Anda untuk rekening itu, misalnya "Rekening giro usaha".
3. Klik `Create`.

Akun ini dimulai dari nol. Jika rekening Anda yang sebenarnya sudah berisi uang, Anda memberitahukannya kepada Manager di `Settings` → `Starting Balances`. Lihat [Saldo awal](/accountants/starting-balances/). Untuk panduan ini, biarkan nol.

Sekarang lihat tabulasi `Summary`. Sebuah baris baru muncul di bawah `Assets`: `Cash & cash equivalents`. Manager menambahkan akun itu untuk Anda.

## 3. Mencatat uang yang disetor pemilik

Anda tidak dapat membelanjakan uang dari rekening yang kosong, jadi catat dulu uang dari pemilik.

1. Aktifkan tabulasi `Capital Accounts` dengan `Customize`, buka tabulasi itu, klik `New Capital Account`, isi nama pemilik dan klik `Create`.
2. Buka `Receipts` dan klik `New Receipt`.
3. Isi `Date`. Pilih rekening bank Anda di `Received in`.
4. Pada baris pertama, pilih `Capital Accounts` di `Account`, lalu pilih pemiliknya.
5. Isi 5,000 sebagai jumlahnya. Klik `Create`.

Di `Summary`, `Cash & cash equivalents` bernilai 5,000.00, begitu pula `Capital Accounts` di bawah `Equity`. Laba masih nol: uang pemilik bukan pendapatan.

## 4. Membuat akun beban dan membayar tagihan

Manager tidak menyediakan daftar akun pendapatan dan beban yang sudah jadi. Anda sendiri yang membuat akun yang diperlukan bisnis Anda.

1. Buka `Settings` → `Chart of Accounts`.
2. Di sisi `Profit and Loss Statement`, klik `New Account`.
3. Beri nama "Biaya Sewa" dan klik `Create`. Lakukan hal yang sama untuk "Penjualan" dan "Perlengkapan kantor".

Sekarang bayar sewanya:

1. Buka `Payments` dan klik `New Payment`.
2. Isi `Date` dan pilih rekening bank di `Paid from`.
3. Di `Payee`, pilih `Other` dan ketik nama pemilik tempat yang Anda sewa.
4. Pada barisnya, pilih `Rent` di `Account` dan isi 800.
5. Klik `Create`.

`Summary` sekarang menampilkan `Rent` 800.00 di bagian beban, rugi bersih 800.00, dan 4,200.00 di bank.

## 5. Membuat faktur untuk pelanggan

1. Buka `Customers`, klik `New Customer`, isi nama dan klik `Create`.
2. Buka `Sales Invoices` dan klik `New Sales Invoice`.
3. Isi `Issue date` dan pilih `Customer`.
4. Pada barisnya, ketik `Description`, pilih `Sales` di `Account`, isi `Qty` dengan 1 dan `Unit price` dengan 1,500.
5. Klik `Create`.

Anda sekarang melihat faktur itu seperti yang akan dilihat pelanggan. Gunakan `Print`, `PDF` atau `Email` untuk mengirimkannya.

Periksa `Summary`: `Accounts receivable` bernilai 1,500.00 dan `Sales` bernilai 1,500.00. Anda memperoleh laba 700.00 dan saldo bank tidak berubah. Penjualan dihitung sejak tanggal faktur, entah Anda sudah dibayar atau belum.

Di daftar `Sales Invoices`, faktur itu menampilkan `Balance due` sebesar 1,500.00.

## 6. Menerima pembayaran

1. Buka faktur itu dengan `View`.
2. Klik `Copy to`, lalu `New Receipt`.
3. Manager mengisi pelanggan, akun `Accounts receivable`, faktur, dan jumlah yang masih terutang. Pilih rekening bank di `Received in` dan isi `Date`.
4. Klik `Create`.

Status faktur sekarang `Paid in full`. Di `Summary`, `Accounts receivable` kembali nol dan bank berisi 5,700.00. Laba tetap 700.00, karena pembayaran itu hanya mengubah satu aset (tagihan Anda kepada pelanggan) menjadi aset lain (kas).

## 7. Membaca hasilnya

Tabulasi `Summary` Anda seharusnya menampilkan:

| Neraca | | Laba rugi | |
|---|--:|---|--:|
| Kas & Setara Kas | 5,700.00 | Penjualan | 1,500.00 |
| Akun Modal | 5,000.00 | Biaya Sewa | 800.00 |
| Laba ditahan | 700.00 | Laba (Rugi) Bersih | 700.00 |

`Retained earnings` adalah nama yang dipakai Manager untuk laba yang ditahan di dalam bisnis. Nilainya selalu sama dengan seluruh laba sampai saat ini, sehingga neraca seimbang: aset 5,700, terdiri atas 5,000 dari pemilik ditambah 700 hasil usaha.

Klik salah satu angka itu. Setiap angka membuka transaksi yang membentuknya.

## Yang sudah Anda pelajari

- Uang masuk adalah **penerimaan**. Uang keluar adalah **pembayaran**. Masing-masing memerlukan akun bank atau kas dan satu akun yang menjelaskan untuk apa uang itu.
- **Faktur penjualan** mencatat pendapatan pada hari Anda menagih, sekaligus utang pelanggan kepada Anda. **Penerimaan** ke `Accounts receivable` melunasi utang itu.
- Sebagian akun dibuat oleh Manager. Akun pendapatan dan beban dibuat oleh Anda.
- `Summary` selalu menampilkan posisi terkini. Tidak ada yang perlu diposting atau ditutup.

## Selanjutnya ke mana

- [Menyiapkan bisnis sungguhan](/start/setup-checklist/)
- [Akun bank dan kas](/banking/bank-accounts/)
- [Faktur penjualan](/sales/sales-invoices/)
- [Akuntansi dalam sepuluh menit](/concepts/the-big-picture/), jika istilah-istilah di atas masih baru bagi Anda

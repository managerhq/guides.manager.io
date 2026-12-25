---
title: "Akun bank dan kas"
description: "Tambahkan rekening bank, laci kas, dan kartu kredit Anda, serta pahami saldo yang ditampilkan Manager untuk masing-masing akun."
---
Akun bank atau kas di Manager adalah tempat mana pun bisnis menyimpan uang: rekening giro, rekening tabungan, laci kas, kas kecil, layanan pembayaran seperti PayPal, atau kartu kredit. Manager memperlakukan semuanya dengan cara yang sama.

Aktifkan tabulasi `Bank and Cash Accounts` melalui `Customize` jika Anda belum melakukannya.

## Menambahkan akun

1. Buka `Bank and Cash Accounts` lalu klik `New Bank or Cash Account`.
2. Isi formulirnya lalu klik `Create`.

| Kolom isian | Yang diisi |
|---|---|
| `Name` | Sebutan Anda untuk akun itu, misalnya "Rekening bisnis ANZ" atau "Kas toko" |
| `Code` | Kode singkat, opsional |
| `Currency` | Hanya muncul jika Anda memiliki mata uang asing. Kosongkan untuk mata uang dasar Anda |
| `Division` | Hanya muncul jika Anda menggunakan divisi |
| `Control account` | Hanya muncul jika Anda telah membuat akun pengontrol khusus untuk rekening bank. Gunakan untuk menampilkan kartu kredit sebagai kewajiban: lihat [Akun pengontrol](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Centang untuk mencatat IBAN |
| `Can have pending transactions` | Centang untuk akun yang pembayarannya dapat dicatat sebelum bank memprosesnya. Dijelaskan di bawah |
| `Credit limit` | Centang untuk mencatat batas cerukan atau batas kartu |
| `Inactive` | Menyembunyikan akun yang sudah ditutup dari daftar |

Akun baru bersaldo nol. Untuk memasukkan uang yang sudah ada di dalamnya, buka `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Lihat [Saldo awal](/accountants/starting-balances/).

::: note Tambahkan hanya akun milik bisnis
Jangan menambahkan rekening bank pribadi atau kartu pribadi yang hanya sesekali dipakai untuk keperluan bisnis. Catat apa yang dibeli dengannya sebagai [klaim pengeluaran](/purchases/expense-claims/).
:::

Saat Anda menambahkan akun pertama, dua akun dibuat di bagan akun Anda: `Cash & cash equivalents`, yang menjumlahkan semua akun bank dan kas Anda di neraca, dan `Inter Account Transfers`, yang dijelaskan di [Transfer antar akun](/banking/transfers/).

## Uang masuk, uang keluar

Tiga tabulasi mencatat pergerakan uang di akun bank atau kas:

| Tabulasi | Yang dicatat |
|---|---|
| `Receipts` | Uang yang diterima |
| `Payments` | Uang yang dibayarkan |
| `Inter Account Transfers` | Uang yang dipindahkan dari satu akun Anda ke akun Anda yang lain |

Lihat [Penerimaan dan pembayaran](/banking/receipts-and-payments/).

## Kolom-kolomnya

| Kolom | Arti |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transaksi hasil impor yang masih memerlukan akun. Klik angkanya untuk menanganinya |
| `Cleared balance` | Jumlah seluruh transaksi yang sudah diproses bank. Angka ini seharusnya sama dengan rekening koran Anda |
| `Pending deposits` | Uang yang sudah Anda catat sebagai diterima tetapi belum diproses bank |
| `Pending withdrawals` | Pembayaran yang sudah Anda catat tetapi belum diproses bank |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Isi akun setelah semua transaksi selesai diproses. Inilah saldo di pembukuan Anda |
| `Last Bank Reconciliation` | Tanggal rekonsiliasi terakhir untuk akun itu |

Gunakan `Edit columns` untuk memilih kolom yang ditampilkan.

## Tertunda dan sudah kliring

Sebagian transaksi memerlukan waktu. Anda menulis cek pada tanggal 28 dan pemasok mencairkannya pada tanggal 4. Anda menerima pembayaran kartu pada hari Jumat dan uangnya masuk ke rekening Anda pada hari Senin.

Jika `Can have pending transactions` dicentang pada akun, setiap penerimaan, pembayaran, dan transfer untuk akun itu memiliki kolom isian `Cleared`:

| Pilihan | Arti |
|---|---|
| `On the same date` | Bank memprosesnya pada tanggal transaksi |
| `On a later date` | Masukkan tanggal transaksi itu muncul di rekening koran. Kosongkan tanggalnya selama Anda masih menunggu: transaksi itu lalu berstatus `Pending` |

Di pembukuan Anda, transaksi dihitung sejak tanggal transaksinya sendiri. Untuk pencocokan dengan rekening koran, transaksi dihitung sejak tanggal kliringnya. Perbedaan itulah yang membuat [rekonsiliasi bank](/banking/reconciliation/) dapat berjalan.

Untuk laci kas, biarkan `Can have pending transactions` tidak dicentang. Uang tunai tidak pernah tertunda. Anda juga dapat membiarkannya tidak dicentang untuk rekening bank yang hanya Anda isi dengan mengimpor rekening koran: transaksi hasil impor selalu kliring pada tanggal transaksinya sendiri.

### Ketika transaksi tertunda sudah kliring

Di tabulasi `Bank and Cash Accounts`, klik angka di bawah `Pending deposits` atau `Pending withdrawals` untuk akun tersebut. Manager menampilkan daftar transaksi yang masih menunggu. Klik `Edit` pada transaksi yang sudah sampai di bank, lalu masukkan tanggal dari rekening koran.

## Akun kas

Buat satu akun kas untuk setiap tempat Anda menyimpan uang tunai: "Kas toko", "Kas kecil". Catat penjualan tunai sebagai penerimaan ke laci kas, dan penyetoran hasil penjualan ke bank sebagai transfer antar akun dari laci kas ke rekening bank.

Hitung uang tunai secara teratur dan bandingkan dengan saldo di Manager. Jika berbeda, catat pembayaran (kas kurang) atau penerimaan (kas lebih) ke akun seperti "Selisih kas".

## Kartu kredit

Kartu kredit milik bisnis adalah rekening bank dengan saldo negatif. Pembelian adalah pembayaran dari kartu, sehingga saldonya turun. Pengembalian dana dan pelunasan tagihan kartu menaikkannya kembali.

1. Tambahkan kartu sebagai rekening bank. Centang `Credit limit` untuk mencatat batas kartu.
2. Catat setiap pembelian sebagai pembayaran dari kartu.
3. Catat pelunasan tagihan kartu sebagai transfer antar akun dari rekening bank Anda ke kartu.

Jika Anda sudah memiliki utang di kartu itu saat mulai menggunakan Manager, masukkan saldo awalnya sebagai jumlah negatif.

Anda dapat menampilkan kartu di neraca dengan dua cara. Keduanya benar.

| Tempat kartu ditampilkan | Caranya | Cocok untuk |
|---|---|---|
| Di dalam `Cash & cash equivalents`, sebagai pengurang | Tidak perlu melakukan apa pun. Ini bawaannya | Melihat sekilas berapa uang yang tersisa setelah kartu dilunasi |
| Sebagai kewajiban | Buat akun pengontrol khusus untuk rekening bank di bawah kewajiban, misalnya dengan nama "Kartu kredit", lalu pilih akun itu di `Control account` pada kartu. Lihat [Akun pengontrol](/accountants/control-accounts/) | Melihat secara terpisah apa yang Anda miliki dan apa yang Anda utang. Lebih baik jika Anda tidak melunasi kartu setiap bulan |

Di tabulasi `Bank and Cash Accounts`, saldo kartu tetap negatif dengan cara mana pun. Di bawah kewajiban pada tabulasi `Summary`, saldo yang sama ditampilkan sebagai jumlah terutang yang positif.

## Mengimpor rekening koran alih-alih mengetik

Jika bank Anda menyediakan unduhan rekening koran, Anda dapat mengimpornya lalu mengategorikan baris-barisnya, alih-alih memasukkan setiap penerimaan dan pembayaran satu per satu. Lihat [Mengimpor rekening koran](/banking/import-bank-statements/).

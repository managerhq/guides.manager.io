---
title: "Rekonsiliasi bank"
description: "Buktikan bahwa catatan Anda sesuai dengan rekening koran, dan temukan selisihnya jika tidak sesuai."
sourceHash: "27eb22e19144"
---
Merekonsiliasi berarti memeriksa bahwa saldo di Manager sama dengan saldo di rekening koran Anda pada tanggal yang sama. Rekonsiliasi menangkap transaksi yang terlewat, duplikat, jumlah yang salah, dan transaksi di akun yang salah. Lakukan untuk setiap akun, setiap kali rekening koran datang.

## Gagasannya

Pembukuan Anda dan catatan bank menggambarkan rekening yang sama, dengan satu perbedaan: **waktu**. Anda mencatat pembayaran pada hari Anda melakukannya. Bank mencatatnya pada hari pembayaran itu diproses.

Manager menanganinya dengan tanggal kliring pada setiap transaksi (lihat [Akun bank dan kas](/banking/bank-accounts/)):

- **Saldo bersih pada suatu tanggal** = semua yang sudah diproses bank sampai tanggal itu. Inilah angka yang harus sama dengan rekening koran.
- Transaksi **tertunda** sudah ada di pembukuan Anda tetapi belum ada di rekening koran.

Berlatihlah dengan contoh di bawah. Contoh ini dimulai dengan satu kesalahan di pembukuan. Setelah Anda memperbaikinya, gunakan tombol “+ Tambah” di bagian atas untuk mencoba jumlah yang salah ketik, lalu cek yang belum diproses bank.

<div data-widget="reconciliation"></div>

## Merekonsiliasi akun

Aktifkan tab `Bank Reconciliations` melalui `Customize`.

1. Buka `Bank Reconciliations` lalu klik `New Bank Reconciliation`.
2. Masukkan:
   - `Date`: tanggal penutupan rekening koran.
   - `Bank account`: akunnya.
   - `Statement balance`: saldo akhir yang tercetak di rekening koran.
3. Klik `Create`.

Manager membandingkan saldo rekening koran dengan jumlah seluruh transaksi di akun itu yang sudah kliring pada atau sebelum tanggal tersebut.

| `Status` | Arti |
|---|---|
| `Reconciled` | Keduanya sama. Anda sudah selesai |
| `Not reconciled` | Keduanya berbeda. Kolom `Discrepancy` menunjukkan besar selisihnya |

Tidak ada pencentangan baris satu per satu. Jika totalnya sama pada tanggal rekening koran, akun itu terekonsiliasi.

Klik `View` pada sebuah rekonsiliasi untuk melihat perhitungannya, yang dapat Anda cetak sebagai arsip:

| Baris | Arti |
|---|---|
| `Closing balance as per bank statement` | Angka yang Anda masukkan |
| `Pending deposit`, `Pending withdrawal` | Satu baris untuk setiap transaksi yang sampai tanggal itu sudah ada di pembukuan Anda tetapi belum diproses bank |
| `Adjusted closing balance as per bank statement` | Saldo rekening koran setelah memperhitungkan transaksi tertunda itu |
| `Closing balance as per balance sheet` | Saldo akun di pembukuan Anda pada tanggal itu |
| `Discrepancy` | Selisih antara dua baris terakhir. Nol jika sudah terekonsiliasi |

## Mencari penyebab selisih

Klik jumlah pada `Discrepancy`. Manager memandu Anda melakukan pemeriksaan:

1. Manager menampilkan saldo akhir yang Anda masukkan, dan saldo akhir dari rekonsiliasi sebelumnya jika ada. Pastikan Anda mengetiknya dengan benar.
2. Manager menampilkan daftar transaksi yang masih tertunda. Periksa apakah ada yang sebenarnya sudah sampai di bank pada tanggal rekening koran. Jika ada, klik `Edit` dan masukkan tanggal kliringnya.
3. Manager menampilkan daftar transaksi yang kliring sejak rekonsiliasi sebelumnya, dengan tombol `New Receipt` dan `New Payment` untuk baris yang belum tercatat. Mutasi bersih transaksi-transaksi ini harus sama dengan selisih antara kedua saldo akhir.

Bandingkan daftar itu dengan rekening koran.

| Yang Anda temukan | Perbaikannya |
|---|---|
| Baris di rekening koran yang tidak ada di Manager | Masukkan penerimaan atau pembayaran yang terlewat. Biaya bank dan bunga adalah penyebab yang paling sering |
| Transaksi di Manager yang tidak ada di rekening koran | Jika belum sampai di bank, sunting transaksinya dan atur `Cleared` ke `On a later date` tanpa tanggal, sehingga berstatus tertunda. Jika seharusnya tidak ada, hapus |
| Transaksi yang sama tercatat dua kali | Hapus salah satunya |
| Jumlah yang berbeda | Perbaiki jumlahnya di Manager |
| Jumlah benar, akun salah | Sunting transaksinya dan pilih rekening bank yang benar |
| Tanggal kliring setelah tanggal rekening koran, atau sebelumnya, padahal rekening koran menyatakan lain | Perbaiki tanggal kliringnya |

Kiat yang berguna:

- **Selisihnya sama dengan jumlah satu transaksi:** transaksi itu terlewat atau tercatat ganda.
- **Selisihnya dua kali jumlah satu transaksi:** penerimaan dimasukkan sebagai pembayaran atau sebaliknya.
- **Selisihnya habis dibagi 9:** dua angka tertukar, misalnya 540 diketik sebagai 450.
- **Daftarnya panjang:** Manager menawarkan untuk mengambil saldo akhir pada suatu tanggal di tengah periode. Baca saldo hari itu dari rekening koran Anda lalu masukkan. Separuh yang cocok kini terekonsiliasi, dan Anda hanya perlu memeriksa separuh lainnya. Ulangi, dan tak lama kemudian Anda hanya memeriksa beberapa hari, bukan sebulan.
- **Selisihnya sudah ada sejak rekening koran sebelumnya:** rekonsiliasikan tanggal yang lebih awal dulu. Kerjakan maju dari tanggal terakhir yang terekonsiliasi.

Setelah Anda memperbaiki penyebabnya, statusnya berubah menjadi `Reconciled` dengan sendirinya. Anda tidak perlu menyunting rekonsiliasinya.

## Cek dan setoran dalam perjalanan

Cek yang ditulis pada 28 Juni dan diproses bank pada 3 Juli benar di kedua tempat:

- Di pembukuan Anda, uangnya keluar pada 28 Juni. Laporan laba rugi bulan Juni dan neraca per 30 Juni sudah mencakupnya.
- Di rekening koran per 30 Juni, cek itu tidak muncul. Tanggal kliringnya 3 Juli, sehingga rekonsiliasi per 30 Juni tidak menyertakannya.

Itulah sebabnya akun tersebut perlu dicentang pada `Can have pending transactions`: opsi itu memberi setiap transaksi tanggal kliring yang terpisah dari tanggal transaksinya sendiri.

## Seberapa sering

Sedikitnya sebulan sekali, untuk setiap rekening bank dan kartu kredit. Jika Anda mengimpor rekening koran setiap minggu, mencocokkan `Cleared balance` dengan saldo di bank hanya memerlukan beberapa detik setiap kali.

## Setelah merekonsiliasi

Tab `Bank and Cash Accounts` menampilkan tanggalnya di `Last Bank Reconciliation`. Ketika satu periode penuh sudah direkonsiliasi dan diperiksa, pertimbangkan untuk menetapkan [tanggal penguncian](/accountants/lock-date/).

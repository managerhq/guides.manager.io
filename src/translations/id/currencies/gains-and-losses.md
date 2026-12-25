---
title: "Keuntungan dan kerugian selisih kurs"
description: "Dari mana angka di Laba (Rugi) perbedaan kurs berasal, terealisasi versus belum terealisasi, dan cara memeriksanya."
sourceHash: "4ab156596423"
---
Jika Anda memiliki saldo valuta asing, laporan laba rugi Anda memiliki baris bernama `Foreign exchange gains (losses)`. Anda tidak pernah membukukan apa pun ke akun itu. Halaman ini menjelaskan bagaimana Manager memperoleh angkanya.

## Perhitungannya

Setiap kali sebuah laporan disusun untuk suatu tanggal, Manager melakukan hal berikut untuk setiap rekening bank, pelanggan, pemasok, pegawai, dan akun spesial yang bermata uang asing:

1. Menjumlahkan saldo dalam **mata uang asing** sampai dengan tanggal laporan.
2. Menjumlahkan nilai saldo itu sebagaimana tercatat dalam **mata uang dasar**, dengan kurs yang dipakai saat setiap transaksi dimasukkan.
3. Mengonversi saldo valuta asing dengan **kurs penutup**: kurs terakhir pada atau sebelum tanggal laporan.
4. Selisih antara 3 dan 2 adalah keuntungan atau kerugiannya.

Neraca menampilkan saldo itu pada nilai kurs penutup. Keuntungan atau kerugiannya masuk ke `Foreign exchange gains (losses)`.

Untuk suatu periode, laporan laba rugi menampilkan **perubahan** angka itu antara hari sebelum periode dimulai dan hari periode berakhir.

::: example
Sebuah rekening bank euro berisi 5,000 EUR. Euro itu masuk ketika kursnya 1.08, sehingga pembukuan mencatatnya sebesar 5,400 USD.

| Tanggal laporan | Kurs penutup | Nilai di neraca | Keuntungan (kerugian) sampai saat ini |
|---|--:|--:|--:|
| 31 Maret | 1.10 | 5,500 | 100 |
| 30 April | 1.07 | 5,350 | (50) |

Laporan laba rugi bulan April menampilkan kerugian 150: pergerakan dari +100 ke −50.
:::

## Terealisasi dan belum terealisasi

| | Arti |
|---|---|
| **Belum terealisasi** | Saldonya masih terbuka. Keuntungan itu ada di atas kertas dan akan berubah dengan kurs berikutnya |
| **Terealisasi** | Saldonya sudah dilunasi atau dikonversi. Keuntungan itu sudah final |

Laporan laba rugi **tidak** memisahkan keduanya. `Foreign exchange gains (losses)` adalah totalnya.

Untuk melihat bagian yang terealisasi, gunakan `Reports` → `Realized Currency Gains and Losses`. Laporan itu memuat daftar pelunasan beserta `Acquisition cost`, `Settlement amount`, dan `Realized Gain` masing-masing. Bagian yang belum terealisasi adalah angka di laporan laba rugi dikurangi total laporan ini.

::: accountant
Laporan realisasi menggabungkan semua saldo **per mata uang**, bukan per akun, dan menghitung biaya setiap pengurangan dari gabungan itu dengan kurs rata-rata gabungan tersebut. Karena itu, transfer antara dua akun dalam mata uang asing yang sama bukan merupakan realisasi. Jika peraturan pajak Anda mewajibkan metode lain, misalnya masuk pertama keluar pertama per faktur, hitunglah di luar Manager.
:::

## Kurs yang paling penting: kurs penutup

Nilai setiap saldo valuta asing di neraca bergantung pada kurs terakhir pada atau sebelum tanggal laporan. Jika kurs euro terakhir Anda berasal dari bulan Januari dan Anda menyusun neraca bulan Juni, euro dinilai dengan kurs Januari.

Sebelum menyusun laporan akhir periode, masukkan kurs untuk tanggal akhir periode. Lihat [Mengatur mata uang](/currencies/setup/).

Jika sama sekali tidak ada kurs, Manager beralih ke kurs saldo awal, dan jika itu pun tidak ada, ke 1.

## Mengapa angkanya berubah padahal saya tidak mengubah apa pun

Karena angka itu dihitung ulang setiap kali. Menambahkan kurs baru mengubah kurs penutup untuk setiap laporan yang bertanggal pada atau setelah tanggal kurs itu. Memang begitulah maksudnya: dengan cara itulah saldo tetap berada pada nilai kininya.

Laporan untuk periode lampau tidak berubah kecuali Anda menambahkan atau menyunting kurs yang bertanggal dalam atau sebelum periode itu, atau menyunting transaksi di dalamnya. Gunakan [tanggal penguncian](/accountants/lock-date/) untuk mencegahnya.

## Memeriksa saldo

1. Di `Summary`, klik akun pengontrolnya, misalnya `Accounts receivable`.
2. Klik saldo pelanggan asing itu.
3. Daftar transaksi menampilkan setiap jumlah dalam mata uang pelanggan dan dalam mata uang dasar, serta revaluasi sebagai baris tersendiri.

Saldo valuta asing nol dengan saldo mata uang dasar yang tidak nol adalah hal yang normal: jumlah dalam mata uang dasar itu adalah keuntungan atau kerugian terealisasi atas transaksi yang sudah dilunasi.

## Masalah yang umum

| Gejala | Kemungkinan penyebab |
|---|---|
| Keuntungan atau kerugian yang sangat besar | Tidak ada kurs untuk mata uang itu (sehingga dipakai 1), kurs dimasukkan terbalik, atau dokumen disimpan dengan kurs yang salah |
| Faktur yang sudah dibayar penuh masih menampilkan saldo kecil | Penerimaannya tidak memiliki jumlah mata uang, sehingga kurs dari tabel yang dipakai. Sunting penerimaan itu dan masukkan jumlah valuta asingnya |
| Saldo rekening bank valuta asing di Manager berbeda dari saldo di bank | Bandingkan dalam mata uang **asing**. Nilai dalam mata uang dasar tidak akan pernah cocok dengan apa pun yang ditampilkan bank |
| Keuntungan muncul pada akun yang menurut Anda bermata uang dasar | Kolom isian `Currency`-nya terisi. Periksa catatannya |

## Apakah saya perlu membukukan jurnal revaluasi?

Tidak. Dan jangan membukukannya “untuk berjaga-jaga”: Manager tetap akan menerapkan revaluasinya sendiri dan keuntungan itu akan terhitung dua kali.

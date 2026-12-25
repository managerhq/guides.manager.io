---
title: "Akun Sementara"
description: "Apa itu Akun Sementara, hal-hal yang membuat suatu jumlah masuk ke sana, dan cara mengosongkannya."
sourceHash: "a7119c5a9774"
---
`Suspense` adalah tempat Manager menaruh suatu jumlah ketika Manager tidak tahu ke mana jumlah itu seharusnya dicatat. Dengan begitu, Anda dapat menyimpan pekerjaan yang belum selesai tanpa membuat pembukuan menjadi tidak seimbang.

Akun ini muncul di tab `Summary`, di bawah `Equity`, hanya ketika memiliki saldo. **Pembukuan yang sudah selesai tidak memiliki baris Akun Sementara.**

Anda tidak dapat membuat, mengganti nama, memindahkan, atau menghapus `Suspense`, dan akun ini tidak tercantum di bagan akun. Setiap kali sebuah formulir menampilkan `Suspense` berwarna abu-abu di kolom isian akun yang kosong, ke situlah jumlahnya akan masuk sampai Anda memilih sesuatu.

## Apa yang membuat suatu jumlah masuk ke Akun Sementara

| Penyebab | Cara memperbaikinya |
|---|---|
| Sebuah baris pada penerimaan, pembayaran, atau faktur tidak memiliki `Account` maupun `Item` | Buka dokumennya dan pilih akunnya |
| Transaksi bank hasil impor yang belum dikategorikan | Kategorikan: lihat [Mengimpor rekening koran](/banking/import-bank-statements/) |
| Sebuah baris menggunakan akun pengontrol tetapi subakunnya belum diisi, misalnya `Accounts receivable` tanpa pelanggan atau `Fixed assets, at cost` tanpa aset | Pilih pelanggan, pemasok, aset, pegawai, atau subakun lainnya |
| Entri jurnal yang jumlah debit dan kreditnya berbeda | Perbaiki entri jurnalnya |
| Penerimaan atau pembayaran dengan `Fixed total` dicentang, sementara jumlah baris-barisnya tidak sama dengan totalnya | Perbaiki baris-barisnya atau totalnya |
| Penerimaan atau pembayaran tanpa rekening bank yang dipilih | Pilih rekeningnya |
| Item bukan persediaan yang akunnya belum diatur | Atur akunnya pada item tersebut di `Settings` → `Non-inventory Items` |
| Komponen slip gaji yang akunnya belum diatur | Atur akunnya di `Settings` → `Payslip Items` |
| Klaim pengeluaran tanpa pilihan apa pun di `Paid by` | Buka klaimnya dan pilih siapa yang membayar |

## Mengosongkannya

1. Di tab `Summary`, klik saldo `Suspense`.
2. Manager menampilkan daftar semua transaksi yang membentuk saldo itu.
3. Buka setiap transaksi dengan `Edit` dan lengkapi.

Setelah transaksi terakhir diperbaiki, baris itu menghilang.

::: warning Jangan mengosongkan Akun Sementara dengan entri jurnal
Entri jurnal yang memindahkan saldo itu ke tempat lain memang menghilangkan barisnya, tetapi membiarkan setiap transaksi yang bermasalah tetap seperti semula. Akibatnya, neraca dan laporan laba rugi sama-sama salah, dan masalahnya jauh lebih sulit ditemukan. Perbaikilah transaksinya sendiri.
:::

::: tip Banyak sekaligus
Jika puluhan transaksi berada di Akun Sementara karena alasan yang sama, misalnya ratusan baris bank hasil impor, jangan memperbaikinya satu per satu. Gunakan [aturan bank](/banking/bank-rules/) untuk baris hasil impor, atau `Batch Update` untuk yang lainnya. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).
:::

## Apakah saya boleh sengaja mencatat ke Akun Sementara?

Kadang-kadang, untuk sementara waktu. Jika ada uang masuk dan Anda belum tahu untuk apa, mencatatnya tanpa akun lebih baik daripada menebak: uang itu akan berada di `Suspense`, tempat Anda tidak mungkin melupakannya. Kembalilah dan perbaiki setelah Anda tahu.

Jangan menjadikannya tempat permanen untuk apa pun, dan kosongkan sebelum Anda membuat laporan untuk SPT atau untuk akuntan Anda.

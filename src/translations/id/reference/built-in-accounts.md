---
title: "Akun bawaan"
description: "Referensi: setiap akun yang dibuat sendiri oleh Manager, letaknya, apa yang memunculkannya, dan kegunaannya."
sourceHash: "1efad2ad0ded"
---
Manager menambahkan akun ke [bagan akun](/accountants/chart-of-accounts/) Anda begitu Anda mulai memakai suatu fitur. Anda dapat mengubah namanya, memberinya kode, dan memindahkannya ke kelompok lain. Anda tidak dapat menghapusnya selama fitur yang memerlukannya masih dipakai. Akun itu hilang sendiri ketika fiturnya tidak lagi dipakai.

## Neraca: aset

| Akun | Muncul ketika | Isinya |
|---|---|---|
| `Cash & cash equivalents` | Anda menambahkan akun bank atau kas | Total semua akun bank dan kas |
| `Accounts receivable` | Anda menambahkan pelanggan | Jumlah yang masih harus dibayar pelanggan kepada Anda |
| `Inventory on hand` | Anda menambahkan item persediaan | Biaya perolehan stok yang Anda miliki |
| `Negative inventory clearing` | Anda menambahkan item persediaan | Biaya yang melekat pada barang yang kuantitas dimilikinya nol atau negatif. Biasanya kosong |
| `Fixed assets, at cost` | Anda menambahkan aset tetap | Harga yang Anda bayar untuk aset tetap |
| `Fixed assets, accumulated depreciation` | Anda menambahkan aset tetap | Penyusutan yang sudah dibebankan sampai saat ini (jumlah negatif) |
| `Intangible assets, at cost` | Anda menambahkan aset tak berwujud | Harga yang Anda bayar untuk aset tak berwujud |
| `Intangible assets, accumulated amortization` | Anda menambahkan aset tak berwujud | Amortisasi yang sudah dibebankan sampai saat ini |
| `Investments` | Anda menambahkan investasi | Investasi menurut nilai pasar |
| `Special Accounts` | Anda menambahkan akun spesial | Total akun spesial yang berada di akun pengontrol bawaan |
| `Billable time` | Anda mencatat waktu yang dapat ditagihkan | Pekerjaan yang sudah dilakukan dan belum difakturkan |
| `Billable expenses` | Anda mengaktifkan beban yang dapat ditagihkan | Biaya yang akan dibebankan kembali kepada pelanggan |
| `Withholding tax receivable` | Anda mengaktifkannya di `Settings` → `Withholding tax` | Pajak yang dipotong pelanggan dan masih menunggu bukti potong |
| `Withholding tax` | Anda mencatat bukti potong pajak penghasilan | Potongan pajak yang sudah ada bukti potongnya dan dapat Anda kreditkan |

## Neraca: kewajiban

| Akun | Muncul ketika | Isinya |
|---|---|---|
| `Accounts payable` | Anda menambahkan pemasok | Jumlah yang masih harus Anda bayar kepada pemasok |
| `Tax payable` | Anda menambahkan kode pajak yang bertarif, pada akun bawaan | Pajak yang dipungut dikurangi pajak yang dibayar: jumlah yang harus Anda setor ke otoritas pajak |
| `Employee clearing account` | Anda menambahkan pegawai | Jumlah yang harus Anda bayar kepada pegawai, atau yang harus mereka bayar kepada Anda |
| `Expense claims` | Anda menambahkan pembayar klaim pengeluaran | Jumlah yang harus Anda ganti kepada orang yang membayar biaya usaha |
| `Withholding tax payable` | Anda mengaktifkannya di `Settings` → `Withholding tax` | Pajak yang Anda potong dari pemasok dan harus Anda setor ke otoritas pajak |
| `Interdivisional loan` | Anda menambahkan divisi | Utang piutang antardivisi. Untuk bisnis secara keseluruhan, saldonya nol |

## Neraca: ekuitas

| Akun | Muncul ketika | Isinya |
|---|---|---|
| `Retained earnings` | Selalu | Seluruh laba dan rugi sampai saat ini, ditambah akun lawan saldo awal dan posting langsung |
| `Capital Accounts` | Anda menambahkan akun modal | Bagian para pemilik |
| `Inter Account Transfers` | Anda menambahkan akun bank atau kas | Akun perantara untuk transfer yang dicatat sebagai pembayaran dan penerimaan terpisah. Seharusnya nol |
| `Suspense` | Selalu, tetapi hanya ditampilkan jika bersaldo | Jumlah yang tidak dapat ditempatkan oleh Manager. Seharusnya nol |

## Laba rugi: pendapatan

| Akun | Muncul ketika | Isinya |
|---|---|---|
| `Inventory - sales` | Anda menambahkan item persediaan | Penjualan item persediaan |
| `Billable time - invoiced` | Anda mencatat waktu yang dapat ditagihkan | Waktu yang sudah difakturkan |
| `Billable time - movement` | Anda mencatat waktu yang dapat ditagihkan | Waktu yang dicatat dikurangi waktu yang sudah difakturkan atau dihapuskan |
| `Billable expenses - invoiced` | Anda mengaktifkan beban yang dapat ditagihkan | Beban yang sudah ditagihkan kembali |
| `Late payment fees` | Anda mencatat denda keterlambatan pembayaran | Denda yang dikenakan kepada pelanggan |
| `Investment gains (losses)` | Anda menambahkan investasi | Perubahan nilai pasar investasi |

## Laba rugi: beban

| Akun | Muncul ketika | Isinya |
|---|---|---|
| `Inventory - cost` | Anda menambahkan item persediaan | Biaya pokok item persediaan yang terjual |
| Penghapusan persediaan | Anda mencatat penghapusan persediaan | Biaya perolehan stok yang dihapuskan |
| `Billable expenses - cost` | Anda mengaktifkan beban yang dapat ditagihkan | Biaya atas beban yang ditagihkan kembali |
| `Fixed assets - depreciation` | Anda menambahkan aset tetap | Penyusutan untuk periode berjalan |
| `Fixed assets - loss on disposal` | Anda melepas aset tetap | Nilai buku aset yang dilepas, dikurangi hasil penjualannya |
| `Intangible assets - amortization` | Anda menambahkan aset tak berwujud | Amortisasi untuk periode berjalan |
| `Intangible assets - loss on disposal` | Anda melepas aset tak berwujud | Nilai buku aset tak berwujud yang dilepas, dikurangi hasil penjualannya |
| `Foreign exchange gains (losses)` | Anda menambahkan valuta asing | Keuntungan dan kerugian selisih kurs, baik yang sudah maupun yang belum terealisasi |
| `Rounding expense` | Anda memakai `Rounding` pada faktur penjualan | Selisih pembulatan |

## Akun pengontrol dan versi kustomnya

Banyak akun neraca di atas adalah akun pengontrol: satu baris yang menjumlahkan sebuah buku besar pembantu. Anda dapat membuat akun pengontrol tambahan untuk setiap jenisnya di `Settings` → `Control Accounts` lalu menetapkan catatan ke akun tersebut. Begitu tidak ada lagi yang memakai akun bawaan, akun itu hilang. Lihat [Akun pengontrol](/accountants/control-accounts/).

## Akun yang Anda buat sendiri

Selebihnya: akun penjualan jasa Anda, setiap beban biasa, pinjaman, modal saham, akrual, dan pembayaran di muka. Lihat [Bagan akun](/accountants/chart-of-accounts/).

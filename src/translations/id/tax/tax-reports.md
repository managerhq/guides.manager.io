---
title: "Laporan pajak dan pembayaran pajak"
description: "Dapatkan angka untuk SPT Anda, periksa, dan catat pembayarannya kepada otoritas pajak."
navTitle: "Laporan pajak"
sourceHash: "b35b156167b0"
---
Pada akhir setiap masa pajak Anda memerlukan dua hal: angka untuk diisikan ke SPT, dan catatan atas pembayaran atau pengembaliannya.

## Laporannya

Laporan-laporan ini ada di tab `Reports` di bawah judul `Tax Codes`, setelah Anda memiliki kode pajak.

| Laporan | Menampilkan | Gunakan untuk |
|---|---|---|
| `Tax Summary` | Untuk setiap kode pajak: pajak yang dipungut atas penjualan, pajak yang dibayar atas pembelian, dan jumlah netonya | Angka utama untuk SPT |
| `Tax Audit` | Untuk setiap kode pajak: penjualan dan pembelian neto beserta pajaknya, dengan penelusuran sampai ke setiap transaksi | Memeriksa angka dan menjawab pertanyaan tentangnya |
| `Tax Totals` | Untuk setiap kode pajak dan komponen: total sebelum pajak, pajak, total termasuk pajak | SPT yang meminta omzet kena pajak |
| `Tax Transactions` | Setiap baris berpajak dalam periode itu | Daftar lengkap, untuk ditinjau atau diekspor |
| `Tax Reconciliation` | Akun-akun pajak: saldo awal, pajak yang timbul dari kode pajak, pembayaran dan pengembalian, saldo akhir | Membuktikan bahwa neraca sesuai dengan SPT Anda |
| `Taxable Sales per Customer` | Penjualan kena pajak yang dikelompokkan per pelanggan | SPT yang mencantumkan daftar pelanggan |
| `Taxable Purchases per Supplier` | Pembelian kena pajak yang dikelompokkan per pemasok | SPT yang mencantumkan daftar pemasok |

## Membuat laporan

1. Klik nama laporan, lalu `New Report`.
2. Isikan periodenya di `From` dan `To`.
3. Pilih `Accounting method`:
   - `Accrual basis`: pajak diperhitungkan pada tanggal faktur.
   - `Cash basis`: pajak diperhitungkan saat faktur dibayar, sebanding dengan jumlah yang dibayar.
4. Klik `Create`.

Laporan disimpan. Pada periode berikutnya, buka laporan periode lalu, klik `Clone`, dan ubah tanggalnya.

## Periksa sebelum melapor

1. **Kosongkan akun `Suspense`** dan kategorikan semua transaksi bank yang diimpor. Apa pun yang belum dikategorikan tidak memiliki kode pajak.
2. **Buka `Tax Audit`** dan telusuri transaksi setiap kode. Cari pembelian yang memakai kode berjenis penjualan, serta jumlah yang besar atau tidak dikenal.
3. **Cari kode yang terlewat.** Klik saldo sebuah akun pendapatan pada `Summary` dan periksa bahwa setiap baris yang seharusnya berpajak memang memiliki kode pajak.
4. **Rekonsiliasi.** Dalam `Tax Reconciliation`, saldo akhir `Tax payable` seharusnya sama dengan jumlah yang akan Anda bayar, ditambah apa pun yang belum dibayar dari periode sebelumnya.

## Mencatat pembayaran

Saat Anda membayar otoritas pajak:

1. `Payments` → `New Payment`.
2. `Paid from`: rekening bank Anda. `Payee`: `Other`, yaitu otoritas pajak.
3. Baris: `Account` `Tax payable`. Jumlah: yang Anda bayar. **Tanpa kode pajak.**

| Akun | Debit | Kredit |
|---|--:|--:|
| Utang Pajak | 1,850.00 | |
| Kas & Setara Kas | | 1,850.00 |

Pengembalian dari otoritas pajak adalah penerimaan ke `Tax payable` dengan cara yang sama.

Setelah pembayaran, `Tax payable` seharusnya hanya menunjukkan pajak yang timbul sejak akhir periode yang Anda bayar.

## Pembulatan dan penyesuaian

SPT sering dibulatkan ke satuan utuh. Jika Anda membayar 1,850 dan pembukuan menunjukkan 1,850.37, selisih 0.37 tetap berada di `Tax payable`. Bersihkan dengan entri jurnal kecil ke akun beban atau akun pendapatan.

Denda dan bunga yang dikenakan otoritas pajak bukanlah pajak: catat ke akun beban, bukan ke `Tax payable`.

## Mengunci periode

Setelah melapor, atur [tanggal penguncian](/accountants/lock-date/) ke hari terakhir periode itu, sehingga angka yang telah Anda laporkan tidak dapat berubah.

## SPT khusus negara tertentu

SPT sebagian negara memiliki kotak isian yang tidak berpadanan satu banding satu dengan kode pajak. Periksa `Extensions` pada bilah atas untuk negara Anda: beberapa di antaranya menyediakan kertas kerja atau SPT dalam tata letak resmi. Lihat [Ekstensi](/customize/extensions/).

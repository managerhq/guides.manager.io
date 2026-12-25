---
title: "Potongan pajak penghasilan"
description: "Ketika pelanggan harus menahan sebagian dari utangnya kepada Anda dan menyetorkannya kepada pemerintah, atau Anda harus melakukan hal yang sama terhadap pemasok."
---
Di beberapa negara, pihak yang membayar faktur harus memotong suatu persentase dan menyetorkannya kepada otoritas pajak atas nama pemasok. Pemasok menerima uang lebih sedikit dan memperoleh bukti potong untuk mengklaim pajak itu sebagai kredit.

Ini berbeda dari pajak penjualan, PPN, atau GST, yang ditangani dengan [kode pajak](/tax/tax-codes/). Jika potongan pajak penghasilan tidak berlaku di tempat Anda, lewati halaman ini.

Ini juga berbeda dari pajak yang dipotong dari gaji pegawai, yang merupakan potongan pada [slip gaji](/payroll/payslips/).

Manager menangani kedua arah.

| Arah | Siapa yang memotong | Pengaturan |
|---|---|---|
| Piutang | Pelanggan Anda memotong dari apa yang mereka bayarkan kepada Anda | `Withholding tax receivable` |
| Utang | Anda memotong dari apa yang Anda bayarkan kepada pemasok | `Withholding tax payable` |

## Mengaktifkannya

Buka `Settings` → `Withholding tax` dan centang salah satu atau keduanya. Masing-masing menambahkan akun neracanya dan kotak centang `Withholding tax` pada faktur.

Potongan pajak penghasilan hanya dicatat pada faktur. Penerimaan atau pembayaran tidak memiliki kotak centang semacam itu, sehingga penjualan yang melibatkan pemotongan harus dicatat sebagai faktur penjualan, meskipun dibayar saat itu juga.

## Ketika pelanggan memotong dari Anda

### Pada faktur

Pada faktur penjualan, centang `Withholding tax` dan isikan `Rate` dalam persen, atau `Amount`.

`Rate` diterapkan pada total faktur, termasuk pajak penjualan, PPN, atau GST di dalamnya. Jika aturan Anda berbeda, misalnya persentase dari jumlah sebelum pajak, atau tarif berbeda untuk baris yang berbeda, hitung sendiri angkanya dan isikan sebagai `Amount`.

Total faktur tidak berubah. Bagian yang dipotong dikeluarkan dari utang pelanggan kepada Anda dan dipindahkan ke saldo terpisah, juga per pelanggan: `Withholding tax receivable`.

::: example
Faktur senilai 1,000. Pelanggan harus memotong 10%.

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang (pelanggan) | 900.00 | |
| Piutang Potongan Pajak Penghasilan (pelanggan) | 100.00 | |
| Penjualan | | 1,000.00 |

Pelanggan membayar Anda 900 dan faktur itu lunas.
:::

Tabulasi `Customers` memiliki kolom `Withholding tax receivable` yang menunjukkan jumlah yang telah dipotong setiap pelanggan dan belum ada bukti potongnya.

[Nota kredit](/sales/credit-notes/) memiliki kotak centang `Withholding tax` yang sama. Gunakan saat Anda mengkreditkan faktur yang pajaknya dipotong, agar jumlah yang dipotong ikut berkurang.

### Ketika bukti potong tiba

Pelanggan memberi Anda bukti potong yang membuktikan bahwa mereka telah menyetorkan 100 itu kepada otoritas pajak.

Cara tercepat adalah dari tabulasi `Customers`: klik angka pelanggan itu di kolom `Withholding tax receivable`, lalu `New Receipt`. Pelanggannya sudah terisi. Isikan `Date`, `Amount`, dan `Description`, misalnya nomor bukti potong.

Atau aktifkan tabulasi `Withholding Tax Receipts` dengan `Customize` dan klik `New Withholding Tax Receipt`. Tabulasi itu mencantumkan semua bukti potong yang telah Anda catat.

| Akun | Debit | Kredit |
|---|--:|--:|
| Potongan Pajak Penghasilan | 100.00 | |
| Piutang Potongan Pajak Penghasilan (pelanggan) | | 100.00 |

`Withholding tax` adalah aset: pajak yang sudah dibayar atas nama Anda, yang dapat Anda perhitungkan dengan tagihan pajak Anda sendiri. Akun ini muncul setelah Anda mencatat bukti potong pajak penghasilan pertama Anda.

### Ketika Anda memakai kredit itu dalam SPT

Pengkreditan dilakukan dalam SPT, bukan di Manager. Setelah itu, hapus jumlah yang Anda kreditkan dengan [penjurnalan](/accountants/journal-entries/) yang mengkredit `Withholding tax`. Akun yang didebit bergantung pada pajak siapa yang dibayarnya:

| Pajak itu adalah | Debit |
|---|---|
| Pajak bisnis, seperti pajak penghasilan badan | Akun beban pajak atau akun kewajiban pajak yang dikuranginya |
| Pajak penghasilan pribadi pemilik, seperti pada usaha perseorangan atau persekutuan | Akun modal pemilik, sebagai pengambilan dana |

| Akun | Debit | Kredit |
|---|--:|--:|
| Beban pajak penghasilan | 100.00 | |
| Potongan Pajak Penghasilan | | 100.00 |

Akuntan Anda akan memberi tahu mana yang berlaku.

## Ketika Anda memotong dari pemasok

### Pada faktur pembelian

Catat faktur pembelian sebesar biaya penuhnya, dengan akun dan kode pajak yang biasa. Lalu centang `Withholding tax` dan isikan tarif atau jumlahnya. Pemotongan bukanlah beban Anda: bebannya tetap sebesar jumlah penuh, dan hanya utang Anda kepada pemasok yang berkurang.

::: example
Faktur pemasok senilai 2,000. Anda harus memotong 5%.

| Akun | Debit | Kredit |
|---|--:|--:|
| Jasa konsultasi | 2,000.00 | |
| Utang (pemasok) | | 1,900.00 |
| Pemotongan Pajak Penghasilan Terutang (pemasok) | | 100.00 |

Anda membayar pemasok 1,900.
:::

Tabulasi `Suppliers` memiliki kolom `Withholding tax payable`.

### Menyetorkannya kepada otoritas pajak

Pada tabulasi `Suppliers`, klik angka pemasok itu di kolom `Withholding tax payable`, lalu `New Payment`. Pembayaran terbuka dengan satu baris untuk `Withholding tax payable`, dengan pemasok dan jumlah terutang sudah terisi. Pilih rekening bank lalu simpan.

Anda juga dapat memulai dari `Payments`: pada baris, pilih akun `Withholding tax payable`, lalu pemasoknya.

| Akun | Debit | Kredit |
|---|--:|--:|
| Pemotongan Pajak Penghasilan Terutang (pemasok) | 100.00 | |
| Kas & Setara Kas | | 100.00 |

Ini tidak mengubah utang Anda kepada pemasok. Bayar sisa 1,900 kepada mereka seperti biasa.

Jika Anda harus memberi pemasok bukti potong, atau mencantumkan mereka dalam SPT, layar di balik setiap angka di kolom `Withholding tax payable` mencantumkan setiap jumlah yang dipotong dan disetorkan untuk pemasok itu.

## Hal-hal yang perlu diperiksa di tempat Anda

Tarif, pembayaran mana yang tercakup, apakah persentasenya diterapkan sebelum atau sesudah pajak penjualan, dan seperti apa bentuk bukti potong, semuanya bergantung pada negara Anda. Tanyakan kepada akuntan atau otoritas pajak Anda, dan isikan `Amount` sebagai pengganti `Rate` jika perhitungannya bukan persentase sederhana dari faktur.

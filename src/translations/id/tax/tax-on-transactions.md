---
title: "Pajak pada transaksi"
description: "Memasang kode pajak pada baris, jumlah termasuk pajak dan belum termasuk pajak, serta perbedaan kotak centangnya di tiap dokumen."
sourceHash: "faf4d62d41a2"
---
Begitu Anda memiliki setidaknya satu [kode pajak](/tax/tax-codes/), kolom `Tax Code` muncul pada baris-baris transaksi Anda. Pilih sebuah kode pada baris dan Manager menghitung pajak untuk baris itu.

## Termasuk atau belum termasuk pajak

Harga dapat dinyatakan **sebelum** pajak (“100 ditambah pajak”) atau **termasuk** pajak (“110 termasuk pajak”). Anda memberi tahu Manager jenis angka mana yang Anda ketik.

<div data-widget="tax"></div>

Perhitungannya, untuk jumlah 110 dengan tarif 10%:

| Anda mengetik | Arti | Pajak | Neto | Total |
|---|---|--:|--:|--:|
| 110, belum termasuk pajak | 110 sebelum pajak | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, termasuk pajak | 110 sudah termasuk pajak | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Pajak dihitung dan dibulatkan pada setiap baris.

## Kotak centangnya berbeda di dokumen yang berbeda

Hal ini sering mengecoh.

| Dokumen | Jumlah diperlakukan sebagai | Untuk mengubahnya, centang |
|---|---|---|
| Penawaran, pesanan, dan faktur penjualan; nota kredit | **Belum termasuk** pajak | `Amounts are tax inclusive` |
| Penawaran, pesanan, dan faktur pembelian; nota debit | **Belum termasuk** pajak | `Amounts are tax inclusive` |
| Klaim pengeluaran | **Belum termasuk** pajak | `Amounts are tax inclusive` |
| Penerimaan dan pembayaran | **Termasuk** pajak | `Amounts are tax exclusive` |
| Entri jurnal | **Termasuk** pajak, selalu | – |

Alasannya: faktur biasanya disusun dari harga sebelum pajak. Penerimaan atau pembayaran berangkat dari jumlah yang benar-benar berpindah di bank, yang sudah termasuk pajak.

Jika Anda selalu bekerja dengan satu cara, atur kotak centang itu di `Form Defaults` untuk tab tersebut.

::: warning Harga item tidak dikonversi
Harga jual atau harga beli yang tersimpan pada item persediaan atau item bukan persediaan diisikan apa adanya. Mencentang atau menghapus centang kotak itu tidak menghitungnya ulang. Putuskan apakah harga item Anda sudah termasuk pajak, lalu atur kotak centangnya agar sesuai.
:::

## Yang dibukukan

Jumlah neto masuk ke akun pada baris. Pajaknya masuk ke akun milik kode pajak, biasanya `Tax payable`.

Penjualan senilai 100 ditambah pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang | 110.00 | |
| Penjualan | | 100.00 |
| Utang Pajak | | 10.00 |

Pembelian senilai 100 ditambah pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Perbaikan | 100.00 | |
| Utang Pajak | 10.00 | |
| Utang | | 110.00 |

Setelah keduanya, `Tax payable` bersaldo nol: Anda memungut 10 dan membayar 10.

## Baris yang sebaiknya tidak diberi kode pajak

- **Pelunasan faktur.** Baris penerimaan atau pembayaran ke `Accounts receivable` atau `Accounts payable` tidak memiliki kode pajak. Pajaknya sudah ditangani pada faktur.
- **Uang yang bukan penjualan atau pembelian:** transfer, pinjaman, uang pemilik, upah.
- **Pembayaran kepada otoritas pajak.** Itu adalah pembayaran ke `Tax payable` tanpa kode pajak.
- **Pembelian yang pajaknya tidak dapat Anda kreditkan.** Isikan jumlah penuh tanpa kode pajak, sehingga pajaknya menjadi bagian dari biaya.

## Beban yang sebagian bersifat pribadi

Jika sebagian dari suatu pembelian adalah untuk keperluan pribadi pemilik, pajak atas bagian itu biasanya tidak dapat dikreditkan. Pecah pembelian menjadi dua baris: bagian bisnis dengan kode pajak, dan bagian pribadi, termasuk pajaknya, tanpa kode pajak dan dibukukan ke pemilik.

::: example Bahan bakar seharga 110 termasuk pajak 10%, separuhnya untuk pribadi
Dicatat pada pembayaran, yang jumlahnya sudah termasuk pajak:

| Baris | Akun | Jumlah | Kode pajak |
|---|---|--:|---|
| Bagian bisnis | Beban Kendaraan | 55.00 | GST 10% |
| Bagian pribadi | Akun modal pemilik, sebagai pengambilan dana | 55.00 | Tidak ada |

| Akun | Debit | Kredit |
|---|--:|--:|
| Beban Kendaraan | 50.00 | |
| Utang Pajak | 5.00 | |
| Akun Modal (pemilik) | 55.00 | |
| Kas & Setara Kas | | 110.00 |

Hanya 5 dari pajak 10 yang dikreditkan, dan laporan pajak menunjukkan pembelian senilai 50.
:::

Pemecahan yang sama berlaku pada faktur pembelian atau klaim pengeluaran. Tanyakan kepada akuntan Anda berapa bagian yang diperbolehkan.

## Pajak pada entri jurnal

Jika sebuah baris entri jurnal harus muncul dalam laporan pajak, beri baris itu kode pajak. Jumlahnya diperlakukan sudah termasuk pajak, dan Manager memisahkan pajaknya. Gunakan `For tax purposes, this is` untuk menyatakan apakah baris itu dihitung sebagai penjualan atau pembelian.

## Tarif campuran dalam satu dokumen

Setiap baris memiliki kode pajaknya sendiri, sehingga satu faktur dapat memuat baris bertarif standar, bertarif rendah, dan bertarif nol sekaligus.

## Kolom pajak pada dokumen yang dicetak

Centang `Show tax amount column` pada dokumen untuk mencetak pajak setiap baris. Total untuk setiap kode pajak dicetak di bagian bawah.

## Pajak berbasis kas

Jika Anda melaporkan pajak saat menerima pembayaran, bukan saat menerbitkan faktur, Anda tetap mencatat semuanya dengan cara yang sama. Pilih `Cash basis` sebagai `Accounting method` pada laporan pajak. Lihat [Laporan pajak](/tax/tax-reports/).

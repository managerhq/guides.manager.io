---
title: "Investasi"
description: "Catat saham dan surat berharga lain yang dimiliki bisnis, dan sajikan sebesar nilai pasarnya."
sourceHash: "7a347889c95d"
---
Tab `Investments` adalah untuk surat berharga yang dimiliki bisnis: saham, unit penyertaan reksa dana, obligasi. Manager memantau kuantitas masing-masing dan menyajikannya di neraca sebesar nilai pasarnya.

Tab ini bukan untuk deposito berjangka atau rekening tabungan, yang merupakan [rekening bank](/banking/bank-accounts/), dan bukan untuk peralatan milik bisnis sendiri, yang merupakan [aset tetap](/assets/fixed-assets/).

## Penyiapan

1. Aktifkan `Investments` melalui `Customize`.
2. Klik `New Investment`. Masukkan `Name` dan, jika mau, `Code`, misalnya kode saham.

Dua akun muncul: `Investments` (aset) dan `Investment gains (losses)` (pendapatan).

## Membeli

Catat pembayaran.

1. Aktifkan kolom kuantitas: centang `Column` → `Qty`.
2. Pada baris, pilih akun `Investments` lalu investasinya.
3. Masukkan `Qty` yang dibeli dan harganya.

## Menjual

Catat penerimaan dengan cara yang sama: akun `Investments`, investasinya, `Qty` yang dijual, dan harganya. Masukkan kuantitas sebagai angka positif. Pembayaran menambah unit ke kepemilikan Anda dan penerimaan mengeluarkannya.

## Komisi perantara dan biaya lain

Biaya atas penjualan mengurangi uang yang Anda terima. Tambahkan biaya itu ke penerimaan sebagai baris kedua, ke akun beban seperti “Komisi perantara”, dengan jumlah **negatif**.

::: example
Anda menjual 10 saham seharga 75.00 dan perantara menahan 15.00. Penerimaan itu berisi satu baris 10 saham seharga 75.00 ke `Investments`, dan satu baris −15.00 ke “Komisi perantara”. Totalnya, 735.00, adalah jumlah yang masuk ke rekening bank Anda.
:::

Biaya atas pembelian adalah baris kedua bernilai positif pada pembayaran. Apakah biaya itu masuk ke akun beban atau ditambahkan ke harga perolehan investasi, dengan mencatatnya ke `Investments` → investasi, bergantung pada aturan pajak dan akuntansi Anda. Tanyakan kepada akuntan Anda.

## Harga pasar

Buka `Settings` → `Investment Market Prices` dan klik `New Investment Market Price`. Masukkan `Date`, `Investment`, dan harga per unit. Jika harganya dinyatakan dalam mata uang asing, pilih mata uangnya.

Tambahkan harga setiap kali Anda ingin penilaiannya diperbarui: misalnya pada setiap akhir bulan atau akhir tahun.

## Cara investasi dinilai

Neraca menyajikan tiap investasi sebesar **kuantitas × harga pasar terakhir** pada atau sebelum tanggal laporan.

Selisih antara nilai itu dan jumlah yang Anda bayar masuk ke `Investment gains (losses)` pada laporan laba rugi. Seperti pada mata uang asing, Manager menghitungnya setiap kali laporan dijalankan. Anda tidak pernah perlu mencatat revaluasi.

Tab `Investments` menampilkan `Qty`, `Market price`, dan `Market value` untuk masing-masing investasi.

::: example
Anda membeli 100 saham seharga 20.00: harga perolehan 2,000. Pada akhir tahun harga pasarnya 23.00.

- Neraca: `Investments` 2,300.
- Laba rugi: `Investment gains (losses)` 300.

Tahun berikutnya Anda menjual seluruh 100 saham seharga 22.00 dan menerima 2,200. Tahun itu menunjukkan kerugian 100. Selama dua tahun keuntungannya 200, dan memang sebesar itulah yang benar-benar Anda peroleh.
:::

`Reports` → `Realized investment gains (losses)` menampilkan bagian keuntungan yang berasal dari penjualan yang sesungguhnya.

Selama belum ada harga pasar bertanggal pada atau sebelum tanggal laporan untuk suatu investasi, investasi itu disajikan sebesar jumlah yang Anda bayar.

## Dividen dan bunga

Catat penerimaan ke akun pendapatan seperti “Pendapatan dividen”. Penerimaan ini tidak mengubah kuantitas atau nilai investasi.

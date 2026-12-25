---
title: "Saldo awal"
description: "Cara memindahkan bisnis yang sudah berjalan ke Manager. Memilih tanggal mulai dan memasukkan apa yang Anda miliki dan apa yang menjadi utang Anda pada hari itu."
---
Bisnis yang benar-benar baru tidak memiliki apa pun untuk dipindahkan: lewati panduan ini. Bisnis yang sudah berjalan memiliki saldo bank, faktur yang belum lunas, stok, peralatan, dan utang pada hari bisnis itu mulai menggunakan Manager. Semua itu adalah saldo awalnya.

## Memilih tanggal mulai

Pilih hari yang sejak saat itu setiap transaksi akan dimasukkan ke Manager. Hari pertama tahun buku adalah yang paling mudah, karena Anda dapat mengambil angka-angkanya dari neraca penutup tahun lalu. Hari pertama bulan apa pun juga bisa.

Saldo awal Anda adalah saldo **pada akhir hari sebelumnya**.

Manager tidak memiliki kolom isian untuk tanggal mulai. Saldo awal semata-mata ditempatkan sebelum setiap transaksi yang bertanggal. Anda berpegang pada tanggal mulai dengan tidak memasukkan transaksi biasa yang bertanggal sebelum tanggal itu.

## Tempat memasukkan saldo awal

Buka `Settings` → `Starting Balances`. Layar ini menampilkan satu bagian untuk setiap jenis akun yang dapat memiliki saldo awal. Buka sebuah bagian dan klik `New Starting Balance`.

| Bagian | Apa yang Anda masukkan |
|---|---|
| `Bank and Cash Accounts` | Akunnya dan `Cleared balance`: saldo di rekening koran pada tanggal mulai |
| `Sales Invoices` | Untuk faktur yang sudah dibayar sebagian sebelum tanggal mulai: fakturnya dan `Partial payment` |
| `Purchase Invoices` | Sama, untuk faktur pemasok |
| `Inventory Items` | Kuantitas dan `Average cost` untuk setiap barang |
| `Fixed Assets` | `Acquisition cost` dan `Accumulated depreciation` untuk setiap aset |
| `Intangible Assets` | Biaya akuisisi dan akumulasi amortisasi |
| `Investments` | Kuantitas dan `Market price` |
| `Employees` | Apakah saldonya `Debit` atau `Credit`, dan jumlahnya |
| `Capital Accounts` | `Debit` atau `Credit`, dan jumlahnya |
| `Special Accounts` | `Debit` atau `Credit`, dan jumlahnya |
| `Balance Sheet Accounts` | Untuk akun yang Anda buat sendiri: `Debit` atau `Credit`, dan jumlahnya |
| `Exchange Rates` | Kurs setiap mata uang asing pada tanggal mulai |

Akun pemasukan dan beban tidak memiliki saldo awal. Akun-akun itu dimulai dari nol.

::: tip Debit atau kredit?
Aset bersaldo debit. Kewajiban dan ekuitas bersaldo kredit. Jadi, pinjaman yang menjadi utang Anda adalah kredit. Gaji yang masih harus Anda bayar kepada pegawai adalah kredit. Uang yang harus dibayar pegawai kepada Anda adalah debit.
:::

## Rekening bank

Masukkan saldo yang tertera di rekening koran pada akhir hari sebelum tanggal mulai Anda ke `Cleared balance`.

Jika ada cek yang sudah Anda tulis atau setoran yang sudah Anda lakukan tetapi belum muncul di rekening koran, masukkan masing-masing sebagai pembayaran atau penerimaan biasa, dengan tanggal saat cek atau setoran itu dibuat, dan biarkan berstatus tertunda. Lihat [Rekonsiliasi bank](/banking/reconciliation/).

Untuk memeriksanya, lihat tabulasi `Bank and Cash Accounts`. `Cleared balance` harus sama dengan rekening koran, dan `Actual balance` harus sama dengan saldo di pembukuan lama Anda, dengan `Pending deposits` dan `Pending withdrawals` sebagai selisihnya.

## Pelanggan dan pemasok

Tidak ada satu “saldo awal” tunggal untuk seorang pelanggan. Manager perlu mengetahui faktur mana saja yang belum lunas, agar pembayaran dapat dicocokkan dan agar laporan pelanggan serta laporan umur piutang benar.

1. Untuk setiap faktur yang belum lunas pada tanggal mulai, buat faktur itu di tabulasi `Sales Invoices` dengan tanggal terbit, tanggal jatuh tempo, dan referensi **aslinya**.
2. Jika sebuah faktur sudah dibayar sebagian, buka `Settings` → `Starting Balances` → `Sales Invoices`, klik `New Starting Balance`, pilih fakturnya, dan masukkan jumlah yang sudah diterima ke `Partial payment`.

Lakukan hal yang sama untuk pemasok dengan `Purchase Invoices`.

Pelanggan yang sudah membayar Anda di muka, atau yang berhak menerima pengembalian dana dari Anda, dimasukkan sebagai nota kredit.

::: warning Faktur lama dan laba tahun ini
Faktur yang bertanggal sebelum tanggal mulai Anda membawa pemasukannya pada tanggal yang lebih awal itu. Jika tabulasi `Summary` Anda menampilkan seluruh waktu, pemasukan itu ikut masuk ke angka laba. Atur periode Ringkasan ke tahun buku berjalan agar pemasukan itu tidak ikut terhitung: di tabulasi `Summary`, klik `Edit`, centang `Show balances for specified period`, dan atur tanggalnya. Lihat [Tabulasi Ringkasan](/reports/summary/).
:::

## Persediaan

Untuk setiap barang, di `Settings` → `Starting Balances` → `Inventory Items`:

1. Pilih `Inventory Item`.
2. Centang `Qty on hand` dan masukkan kuantitas di setiap lokasi.
3. Jika Anda sudah membeli barang yang belum tiba, centang `Qty to receive` dan masukkan per pemasok. Jika Anda sudah menjual barang yang belum Anda serahkan, centang `Qty to deliver` dan masukkan per pelanggan.
4. Masukkan `Average cost` per unit. Manager menampilkan `Qty owned` dan `Total cost`.

Setelah itu, tambahkan biaya per unit untuk barang itu agar penjualan pertama Anda memperoleh harga pokok: lihat [Penghitungan biaya persediaan](/inventory/costing/).

::: warning Faktur lama juga menggerakkan stok
Faktur belum lunas yang Anda masukkan dengan tanggal aslinya tetap menghitung persediaan barang di dalamnya. Faktur penjualan lama mengeluarkan unitnya dari stok, dan faktur pembelian lama memasukkan unitnya ke stok, di luar saldo awal. Jadi, kuantitas awal suatu barang adalah kuantitas **sebelum** faktur-faktur itu:

- tambahkan unit pada faktur penjualan lama yang belum lunas ke hasil hitungan Anda, dan
- jangan sertakan unit pada faktur pembelian lama yang belum lunas.

Jika barangnya sudah diserahkan atau diterima, centang `Also acts as delivery note` atau `Also acts as goods receipt` pada faktur lama itu. Kemudian periksa bahwa `Qty on hand` di tabulasi `Inventory Items` sama dengan yang benar-benar ada di rak pada tanggal mulai Anda.
:::

## Aset tetap

Buat dahulu setiap aset di tabulasi `Fixed Assets`. Kemudian, di `Starting Balances` → `Fixed Assets`, masukkan `Acquisition cost` aslinya dan `Accumulated depreciation` sampai dengan tanggal mulai. Selisihnya adalah nilai bukunya.

## Semua hal lain di neraca

Pinjaman, utang pajak, beban yang masih harus dibayar, pembayaran di muka: buat akunnya di bagan akun, lalu masukkan saldonya di `Balance Sheet Accounts`.

Untuk `Tax payable`, cara termudah adalah memasukkan jumlah yang terutang kepada otoritas pajak pada tanggal mulai sebagai kredit di akun itu.

## Bagaimana semuanya seimbang

Setiap saldo awal memposting sisi lawannya ke `Retained earnings` secara otomatis. Anda tidak pernah memasukkan angka penyeimbang dan tidak ada yang “tidak seimbang” selagi Anda baru menyelesaikan sebagian.

Setelah semuanya dimasukkan, `Retained earnings` sama dengan aset dikurangi kewajiban dikurangi modal pemilik pada tanggal mulai, dan memang demikianlah seharusnya.

## Memeriksa pekerjaan Anda

1. Buka `Reports` → `Balance Sheet`, buat laporan bertanggal sehari sebelum tanggal mulai Anda.
2. Bandingkan baris demi baris dengan neraca penutup dari sistem lama Anda.
3. Bandingkan jumlah `Accounts receivable` dengan daftar lama faktur pelanggan yang belum lunas, dan `Accounts payable` dengan faktur pemasok yang belum lunas.

Jika `Retained earnings` berbeda dari sistem lama, ada sesuatu yang terlewat atau dimasukkan di sisi yang salah, atau neraca lama itu sendiri tidak seimbang. Cari penyebabnya dan perbaiki saldo awal yang bersangkutan. Jangan memposting penyesuaian ke `Retained earnings` untuk memaksa angkanya cocok: itu menyembunyikan kesalahan dan membuat akun lain tetap salah.

## Jika sistem lama Anda dapat mengekspor neraca saldo

Gunakan sebagai daftar periksa Anda. Setiap baris neraca di dalamnya harus masuk ke Manager melalui salah satu bagian di atas. Baris laba rugi pada neraca saldo akhir tahun sudah berada di dalam laba ditahan dan tidak dimasukkan.

Jika Anda mulai di tengah tahun dan ingin pemasukan serta beban tahun ini sampai saat itu ada di Manager, masukkan transaksi-transaksinya sejak awal tahun, atau posting satu penjurnalan bertanggal sehari sebelum tanggal mulai Anda dengan jumlah tahun berjalan setiap akun pemasukan dan beban, yang diimbangi ke `Retained earnings`.

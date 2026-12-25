---
title: "Baki permulaan"
description: "Cara membawa perniagaan sedia ada ke dalam Manager. Memilih tarikh mula dan memasukkan apa yang anda miliki dan hutang pada hari itu."
sourceHash: "54928ee58f72"
---
Perniagaan yang baru ditubuhkan tidak mempunyai apa-apa untuk dibawa masuk: langkau panduan ini. Perniagaan yang sudah wujud mempunyai baki bank, invois belum dibayar, stok, peralatan dan hutang pada hari perniagaan itu mula menggunakan Manager. Itulah baki permulaannya.

## Pilih tarikh mula

Pilih hari yang mulai daripadanya setiap transaksi akan dimasukkan ke dalam Manager. Hari pertama tahun kewangan adalah yang paling mudah, kerana anda boleh mengambil angka daripada kunci kira-kira penutup tahun lepas. Hari pertama mana-mana bulan juga boleh digunakan.

Baki permulaan anda ialah baki **pada penghujung hari sebelumnya**.

Manager tidak mempunyai medan untuk tarikh mula. Baki permulaan hanya diletakkan sebelum setiap transaksi bertarikh. Anda mematuhi tarikh mula anda dengan tidak memasukkan transaksi biasa yang bertarikh sebelum tarikh itu.

## Tempat baki permulaan dimasukkan

Pergi ke `Settings` → `Starting Balances`. Skrin itu menyenaraikan satu bahagian bagi setiap jenis akaun yang boleh mempunyai baki permulaan. Buka satu bahagian dan klik `New Starting Balance`.

| Bahagian | Apa yang anda masukkan |
|---|---|
| `Bank and Cash Accounts` | Akaun itu dan `Cleared balance`: baki pada penyata bank pada permulaan |
| `Sales Invoices` | Bagi invois yang telah dibayar sebahagiannya sebelum permulaan: invois itu dan `Partial payment` |
| `Purchase Invoices` | Sama juga, bagi invois pembekal |
| `Inventory Items` | Kuantiti dan `Average cost` bagi setiap item |
| `Fixed Assets` | `Acquisition cost` dan `Accumulated depreciation` bagi setiap aset |
| `Intangible Assets` | Kos perolehan dan pelunasan terkumpul |
| `Investments` | Kuantiti dan `Market price` |
| `Employees` | Sama ada baki itu `Debit` atau `Credit`, dan amaunnya |
| `Capital Accounts` | `Debit` atau `Credit`, dan amaunnya |
| `Special Accounts` | `Debit` atau `Credit`, dan amaunnya |
| `Balance Sheet Accounts` | Bagi akaun yang anda cipta sendiri: `Debit` atau `Credit`, dan amaunnya |
| `Exchange Rates` | Kadar bagi setiap mata wang asing pada permulaan |

Akaun pendapatan dan perbelanjaan tidak mempunyai baki permulaan. Akaun-akaun itu bermula daripada sifar.

::: tip Debit atau kredit?
Aset ialah debit. Liabiliti dan ekuiti ialah kredit. Jadi pinjaman yang anda hutang ialah kredit. Gaji yang anda hutang kepada pekerja ialah kredit. Wang yang pekerja hutang kepada anda ialah debit.
:::

## Akaun bank

Masukkan baki yang ditunjukkan pada penyata bank pada penghujung hari sebelum tarikh mula anda, dalam `Cleared balance`.

Jika cek yang telah anda tulis atau deposit yang telah anda buat belum ada pada penyata, masukkan setiap satunya sebagai bayaran atau resit biasa, bertarikh pada hari cek itu ditulis atau deposit itu dibuat, dan biarkannya belum selesai. Lihat [Penyesuaian bank](/banking/reconciliation/).

Untuk menyemak, lihat tab `Bank and Cash Accounts`. `Cleared balance` sepatutnya sama dengan penyata, dan `Actual balance` sepatutnya sama dengan baki dalam buku lama anda, dengan `Pending deposits` dan `Pending withdrawals` sebagai perbezaannya.

## Pelanggan dan pembekal

Tiada satu “baki permulaan” tunggal bagi seseorang pelanggan. Manager perlu tahu invois mana yang belum dibayar, supaya bayaran dapat dipadankan dan penyata serta laporan pengumuran betul.

1. Bagi setiap invois yang belum dibayar pada permulaan, cipta invois itu dalam tab `Sales Invoices` dengan tarikh keluaran, tarikh akhir bayaran dan rujukan **asalnya**.
2. Jika sesuatu invois telah dibayar sebahagiannya, pergi ke `Settings` → `Starting Balances` → `Sales Invoices`, klik `New Starting Balance`, pilih invois itu dan masukkan amaun yang telah diterima dalam `Partial payment`.

Lakukan perkara yang sama bagi pembekal dengan `Purchase Invoices`.

Pelanggan yang telah membayar anda terlebih dahulu, atau yang anda hutang bayaran balik kepadanya, dimasukkan sebagai nota kredit.

::: warning Invois lama dan untung tahun ini
Invois yang bertarikh sebelum tarikh mula anda membawa pendapatannya pada tarikh yang lebih awal itu. Jika tab `Summary` anda memaparkan sepanjang masa, pendapatan itu termasuk dalam angka untung. Tetapkan tempoh Ringkasan kepada tahun kewangan semasa anda untuk mengecualikannya: pada tab `Summary` klik `Edit`, tandakan `Show balances for specified period` dan tetapkan tarikhnya. Lihat [Tab Ringkasan](/reports/summary/).
:::

## Inventori

Bagi setiap item, dalam `Settings` → `Starting Balances` → `Inventory Items`:

1. Pilih `Inventory Item`.
2. Tandakan `Qty on hand` dan masukkan kuantiti di setiap lokasi.
3. Jika anda telah membeli barang yang belum tiba, tandakan `Qty to receive` dan masukkannya mengikut pembekal. Jika anda telah menjual barang yang belum anda serahkan, tandakan `Qty to deliver` dan masukkannya mengikut pelanggan.
4. Masukkan `Average cost` seunit. Manager memaparkan `Qty owned` dan `Total cost`.

Kemudian tambah kos seunit bagi item itu supaya jualan pertama anda mempunyai kos: lihat [Pengekosan inventori](/inventory/costing/).

::: warning Invois lama turut menggerakkan stok
Invois belum dibayar yang anda masukkan dengan tarikh asalnya masih mengira item inventorinya. Invois jualan lama mengeluarkan unitnya daripada stok, dan invois belian lama memasukkan unitnya ke dalam stok, sebagai tambahan kepada baki permulaan. Jadi kuantiti permulaan bagi sesuatu item ialah kuantiti **sebelum** invois-invois itu:

- tambah unit pada invois jualan lama yang belum dibayar kepada jumlah yang anda kira, dan
- tinggalkan unit pada invois belian lama yang belum dibayar.

Jika barang itu telah diserahkan atau diterima, tandakan `Also acts as delivery note` atau `Also acts as goods receipt` pada invois lama itu. Kemudian pastikan `Qty on hand` pada tab `Inventory Items` sama dengan apa yang benar-benar ada di rak pada tarikh mula anda.
:::

## Aset tetap

Cipta setiap aset pada tab `Fixed Assets` terlebih dahulu. Kemudian di bawah `Starting Balances` → `Fixed Assets` masukkan `Acquisition cost` asalnya dan `Accumulated depreciation` sehingga tarikh mula. Perbezaannya ialah nilai bukunya.

## Semua yang lain pada kunci kira-kira

Pinjaman, cukai terhutang, perbelanjaan terakru, prabayar: cipta akaun itu dalam carta akaun, kemudian masukkan bakinya di bawah `Balance Sheet Accounts`.

Bagi `Tax payable`, cara yang paling mudah ialah memasukkan amaun yang anda hutang kepada pihak berkuasa cukai pada permulaan sebagai kredit pada akaun itu.

## Bagaimana baki ini seimbang

Setiap baki permulaan mengepos catatan lawannya ke `Retained earnings` secara automatik. Anda tidak perlu memasukkan angka pengimbang dan tiada apa-apa yang “tidak seimbang” semasa kerja anda baru separuh jalan.

Apabila anda telah memasukkan semuanya, `Retained earnings` sama dengan aset tolak liabiliti tolak modal pemilik pada permulaan, dan memang itulah yang sepatutnya.

## Semak kerja anda

1. Buka `Reports` → `Balance Sheet`, cipta laporan yang bertarikh sehari sebelum tarikh mula anda.
2. Bandingkannya baris demi baris dengan kunci kira-kira penutup daripada sistem lama anda.
3. Bandingkan jumlah `Accounts receivable` dengan senarai lama invois pelanggan yang belum dibayar, dan `Accounts payable` dengan invois pembekal yang belum dibayar.

Jika `Retained earnings` berbeza daripada sistem lama, ada sesuatu yang tertinggal atau dimasukkan di sebelah yang salah, atau kunci kira-kira lama itu tidak seimbang. Cari puncanya dan betulkan baki permulaan itu. Jangan mengepos pelarasan ke `Retained earnings` untuk memaksa angka itu sepadan: tindakan itu menyembunyikan kesilapan dan membiarkan akaun lain salah.

## Jika sistem lama anda boleh mengeksport imbangan duga

Gunakannya sebagai senarai semak anda. Setiap baris kunci kira-kira padanya mesti masuk ke dalam Manager melalui salah satu bahagian di atas. Baris untung rugi pada imbangan duga akhir tahun sudah terkandung dalam perdapatan terkumpul dan tidak dimasukkan.

Jika anda bermula di pertengahan tahun dan mahu pendapatan dan perbelanjaan tahun ini setakat ini ada dalam Manager, sama ada masukkan transaksi sejak tahun itu bermula, atau pos satu catatan jurnal yang bertarikh sehari sebelum tarikh mula anda dengan jumlah tahun setakat ini bagi setiap akaun pendapatan dan perbelanjaan, diimbangi dengan `Retained earnings`.

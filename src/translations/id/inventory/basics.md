---
title: "Dasar-dasar persediaan"
description: "Apa itu item persediaan, cara membuatnya, dan apa yang terjadi saat Anda membeli dan menjualnya."
sourceHash: "8b1343ea0c40"
---
Item persediaan adalah barang fisik yang Anda beli atau buat, simpan, lalu jual. Manager mencatat dua hal tentang barang itu: **berapa banyak** yang Anda miliki, dan **berapa biaya perolehannya**.

Gunakan item persediaan jika Anda perlu mengetahui kuantitas atau laba setiap produk. Jika Anda hanya menjual jasa, atau membeli barang dan langsung memakainya, Anda tidak memerlukannya. Untuk jasa dan biaya yang Anda tagihkan berulang kali, gunakan item bukan persediaan: lihat [Faktur penjualan](/sales/sales-invoices/).

## Intinya dalam satu paragraf

Membeli stok bukanlah beban. Pembelian menukar uang dengan barang, dan barang itu tercatat di neraca Anda pada akun `Inventory on hand`. Saat Anda menjual sebuah item, dua hal terjadi: harga jualnya menjadi pendapatan (`Inventory - sales`), dan biaya item itu berpindah dari `Inventory on hand` ke beban (`Inventory - cost`). Selisihnya adalah laba kotor Anda atas penjualan tersebut.

## Membuat item

Aktifkan `Inventory Items` melalui `Customize`. Buka tab itu dan klik `New Inventory Item`.

| Kolom isian | Fungsinya |
|---|---|
| `Item code` | Opsional. Kode stok atau SKU. Ditampilkan sebagai “kode - nama”. Jangan gunakan nomor seri: setiap unit akan menjadi item tersendiri |
| `Item name` | Nama item pada dokumen |
| `Unit Name` | Opsional: buah, dus, kg, meter. Dicetak setelah kuantitas. Satu item hanya memiliki satu satuan, jadi beli, jual, dan hitunglah dalam satuan itu |
| `Valuation method` | Label yang mencatat metode yang Anda gunakan. Lihat [Penetapan biaya persediaan](/inventory/costing/) untuk cara Manager menghitung biaya |
| `Division` | Jika Anda menggunakan divisi |
| `Control account` | Jika Anda membuat akun pengontrol kustom untuk persediaan |
| `Reorder point` | Centang untuk mengisi `Qty desired`: tingkat stok yang ingin Anda pertahankan. Manager lalu memberi tahu berapa banyak yang perlu dipesan |
| `Custom income account` | Centang untuk mencatat penjualan item ini ke akun selain `Inventory - sales` |
| `Custom expense account` | Centang untuk mencatat biaya pokok penjualannya ke akun selain `Inventory - cost` |
| `Autofill` → `Line description` | Teks yang diisikan ke baris saat item dipilih |
| `Autofill` → `Purchases` → `Unit price` | Harga beli Anda yang biasa |
| `Autofill` → `Sales` → `Unit price` | Harga jual Anda yang biasa |
| `Autofill` → `Tax Code` | Kode pajak yang diisikan ke baris |
| `Hide item name on printed documents` | Hanya kode yang dicetak |
| `Inactive` | Menyembunyikan item yang tidak lagi Anda jual |

Mengubah harga atau teks isi otomatis sebuah item di kemudian hari hanya berpengaruh pada dokumen baru. Dokumen yang sudah Anda masukkan tetap memakai angkanya semula.

Item baru belum memiliki kuantitas. Untuk stok yang sudah Anda miliki, masukkan saldo awal: lihat [Saldo awal](/accountants/starting-balances/).

Saat Anda menambahkan item pertama, empat akun muncul di bagan akun Anda:

| Akun | Jenis | Isinya |
|---|---|---|
| `Inventory on hand` | Aset | Biaya perolehan stok yang Anda miliki |
| `Inventory - sales` | Pendapatan | Penjualan item persediaan |
| `Inventory - cost` | Beban | Biaya perolehan item yang sudah Anda jual |
| `Negative inventory clearing` | Aset | Biasanya kosong. Lihat [Masalah persediaan](/inventory/troubleshooting/) |

## Membeli stok

Pilih item pada baris faktur pembelian (atau pembayaran, jika Anda membayar di tempat). Masukkan kuantitas dan harga yang Anda bayar.

Pembelian 10 unit seharga 5.00 per unit:

| Akun | Debit | Kredit |
|---|--:|--:|
| Persediaan Barang | 50.00 | |
| Utang | | 50.00 |

Belum ada beban.

## Menjual stok

Pilih item pada baris faktur penjualan (atau penerimaan, untuk penjualan tunai). Masukkan kuantitas dan harga jual.

Penjualan 4 unit seharga 12.00 per unit, yang biaya perolehannya 5.00 per unit:

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang | 48.00 | |
| Penjualan Barang Dagang | | 48.00 |
| Harga Pokok Persediaan | 20.00 | |
| Persediaan Barang | | 20.00 |

Laba kotor: 28.00. Anda tidak pernah mengetik pasangan baris yang kedua. Manager yang menambahkannya, dengan memakai biaya satuan item pada tanggal penjualan.

::: warning Dua hal yang harus Anda lakukan agar ini berjalan
**1. Beri tahu Manager kapan barang secara fisik datang dan keluar.** Faktur mengubah siapa pemilik barang. Faktur tidak memindahkan barang ke atau dari rak Anda, kecuali Anda mencentang `Also acts as goods receipt` (faktur pembelian) atau `Also acts as delivery note` (faktur penjualan), atau memasukkan penerimaan barang dan surat jalan secara terpisah. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

**2. Jaga agar biaya satuan selalu mutakhir.** Biaya suatu penjualan diambil dari biaya satuan item, dan biaya satuan diperbarui saat Anda menjalankan `Inventory Cost Correction`. Jika sebuah item tidak memiliki biaya satuan, penjualannya dicatat dengan biaya nol. Lihat [Penetapan biaya persediaan](/inventory/costing/).
:::

## Retur dan penukaran

Barang yang dikembalikan oleh pelanggan yang sudah Anda beri faktur dicatat dengan [nota kredit](/sales/credit-notes/). Barang yang Anda kembalikan kepada pemasok yang sudah memberi Anda faktur dicatat dengan [nota debit](/purchases/debit-notes/).

Jika tidak ada faktur, karena barang dibayar di tempat, Anda dapat mencatat penukaran dalam satu dokumen. Beri setiap item barisnya sendiri, dan masukkan kuantitas **negatif** untuk item yang dikembalikan.

| Siapa | Dokumen | Kuantitas positif | Kuantitas negatif |
|---|---|---|---|
| Pelanggan menukar item | Penerimaan | Item yang dibawa pulang pelanggan | Item yang dikembalikan pelanggan |
| Anda menukar item dengan pemasok | Pembayaran | Item yang Anda terima | Item yang Anda kembalikan |

Gunakan harga dan kode pajak yang sama untuk item yang dikembalikan seperti pada penjualan atau pembelian aslinya. Totalnya adalah selisih harga. Total negatif berarti uang mengalir ke arah sebaliknya: pada penerimaan, Anda mengembalikan uang kepada pelanggan.

::: example
Seorang pelanggan yang membayar tunai 195 untuk sebuah lampu mengembalikannya dan sebagai gantinya mengambil satu set lampu rakitan seharga 87. Masukkan penerimaan dengan dua baris: set lampu rakitan, kuantitas 1, harga 87, dan lampu, kuantitas −1, harga 195. Totalnya −108, yaitu jumlah yang Anda kembalikan. Lampu bertambah satu dan set lampu rakitan berkurang satu.
:::

Gunakan penerimaan untuk pelanggan dan pembayaran untuk pemasok, jangan sebaliknya. Penerimaan memperlakukan baris-barisnya sebagai penjualan, sehingga item yang dikembalikan membalik pendapatan dan biaya pokok penjualan. Pembayaran memperlakukan baris-barisnya sebagai pembelian, sehingga item yang dikembalikan keluar dari `Inventory on hand` sebesar harga yang Anda masukkan.

## Membaca tab Persediaan Barang

Daftarnya diawali dengan kolom-kolom berikut:

| Kolom | Arti |
|---|---|
| `Item name` | |
| `Qty owned` | Berapa banyak yang Anda miliki |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Biaya perolehan stok yang Anda miliki. Total kolom ini adalah saldo akun `Inventory on hand` Anda |

Masih ada banyak kolom kuantitas lainnya. Tambahkan dengan `Edit columns`. Semuanya dijelaskan di [Kuantitas yang dicatat Manager](/inventory/quantities/).

Klik angka mana pun untuk melihat transaksi di baliknya.

## Pengaturan sederhana yang terbukti berhasil

Untuk toko kecil atau pedagang yang tidak memerlukan surat jalan atau penerimaan barang:

1. Aktifkan `Inventory Items`, `Suppliers`, `Purchase Invoices`, serta `Customers` dan `Sales Invoices` jika Anda menjual secara kredit.
2. Di `Form Defaults` untuk faktur pembelian, centang `Also acts as goods receipt`. Di `Form Defaults` untuk faktur penjualan, centang `Also acts as delivery note`.
3. Buat item Anda beserta harga jualnya.
4. Masukkan pembelian dan penjualan begitu terjadi.
5. Sebulan sekali, atau sebelum Anda melihat laba, jalankan `Inventory Cost Correction`.
6. Hitung stok Anda sesekali, dan hapuskan selisihnya. Lihat [Lokasi, pemindahan, dan penghapusan](/inventory/locations-and-write-offs/).

## Laporan

| Laporan | Menampilkan |
|---|---|
| `Inventory Value Summary` | Untuk setiap item selama satu periode: nilai awal, pembelian, produksi, penyesuaian, biaya pokok penjualan, nilai akhir |
| `Inventory Quantity Summary` | Hal yang sama dalam unit |
| `Inventory Profit Margin` | Penjualan, biaya pokok penjualan, laba, dan margin setiap item |
| `Inventory Price List` | Harga jual Anda |
| `Inventory Quantity by Location` | Kuantitas yang tersedia di setiap lokasi |

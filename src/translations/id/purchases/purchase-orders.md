---
title: "Penawaran pembelian, pesanan pembelian, dan penerimaan barang"
navTitle: "Pesanan dan penerimaan barang"
description: "Minta harga dari pemasok, buat pesanan, dan catat kedatangan barang secara terpisah dari faktur."
sourceHash: "5aa6aea78fda"
---
Ketiga dokumen ini mengelilingi faktur pembelian. Tidak satu pun memengaruhi akun Anda.

| Dokumen | Menyatakan | Memengaruhi akun | Memengaruhi kuantitas stok |
|---|---|---|---|
| Penawaran pembelian | “Berapa harganya?” atau “Inilah yang ditawarkan pemasok” | Tidak | Tidak |
| Pesanan pembelian | “Kami memesan ini” | Tidak | `Qty on order` |
| Faktur pembelian | “Kami berutang kepada pemasok” | Ya | Ya |
| Penerimaan barang | “Barang sudah tiba” | Tidak | Ya |

Gunakan hanya yang Anda perlukan. Usaha yang membeli langsung di toko tidak memerlukan satu pun.

## Rangkaiannya

Masing-masing dapat disalin ke dokumen berikutnya dengan `Copy to`:

1. Penawaran pembelian → `New Purchase Order`
2. Pesanan pembelian → `New Goods Receipt` saat barang tiba
3. Pesanan pembelian → `New Purchase Invoice` saat tagihan tiba

Dokumen baru tertaut ke dokumen asalnya.

`Copy to` juga menyeberang dari penjualan ke pembelian. Jika Anda baru membeli barang setelah pelanggan memesannya, buka penawaran penjualan, pesanan penjualan, atau faktur penjualan, lalu gunakan `Copy to` → `New Purchase Order`. Baris-barisnya ikut tersalin dan Anda memilih pemasoknya. Jika baris-baris itu berasal dari beberapa pemasok, salin satu kali untuk tiap pemasok dan hapus baris yang tidak berlaku.

## Penawaran pembelian

Aktifkan `Purchase Quotes`. Gunakan untuk mencatat penawaran dari pemasok, atau untuk mengirim permintaan.

Centang `Request for quotation` untuk menghasilkan dokumen yang memuat apa yang Anda inginkan tanpa harga, untuk dikirim kepada pemasok.

Saat pemasok menjawab, Anda dapat menyunting permintaan itu, menghapus centang `Request for quotation`, dan mengisi harga mereka. Atau biarkan permintaan itu apa adanya dan masukkan penawaran mereka sebagai penawaran pembelian kedua. Cara kedua menyimpan catatan keduanya.

| Status | Kapan |
|---|---|
| `Active` | Masih terbuka |
| `Accepted` | Pesanan pembelian atau faktur pembelian sudah dibuat dari penawaran ini |
| `Cancelled` | Anda mencentang `Cancelled` |

## Pesanan pembelian

Aktifkan `Purchase Orders`. Klik `New Purchase Order`, masukkan pemasok dan baris-barisnya, lalu kirimkan kepada pemasok dengan `Email`, `PDF`, atau `Print`.

| Kolom | Arti |
|---|---|
| `Order Amount` | Nilai pesanan |
| `Invoice Amount` | Total faktur pembelian yang tertaut ke pesanan ini |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced`, atau `Invoiced` |
| `Qty on order` | Untuk item persediaan: yang belum difakturkan dan belum diterima |
| `Status` | `Pending`, `Completed`, atau `Cancelled` |

Pesanan pembelian untuk item persediaan menambah `Qty on order` item tersebut. Dengan begitu Anda tahu ada barang yang sedang dalam perjalanan sebelum keliru memesan ulang.

`Status` memberi tahu Anda apakah pesanan masih perlu diperhatikan:

- `Pending` selama masih ada item persediaan di dalamnya yang belum difakturkan dan belum diterima.
- `Completed` begitu setiap item persediaan di dalamnya sudah difakturkan atau diterima, mana pun yang lebih dulu.
- `Cancelled` jika Anda mencentang `Cancelled`.

Salah satu saja sudah cukup, karena sejak saat itu Manager mencatat barangnya untuk pemasok, bukan untuk pesanan. Barang yang sudah difakturkan tetapi belum diterima tampil di `Qty to receive`. Barang yang sudah diterima tetapi belum difakturkan tampil di `Qty awaiting invoice`. Keduanya adalah kolom pada tab `Suppliers` dan `Inventory Items`. Jadi, pesanan berstatus `Completed` masih bisa menunggu barang atau faktur, dan di sanalah tempat mencarinya. Untuk alasan di baliknya, lihat [Mengapa cara kerjanya seperti ini](/inventory/quantities/#why-it-works-this-way).

Pesanan tanpa item persediaan berstatus `Completed` begitu faktur-faktur yang tertaut berjumlah sebesar `Order Amount`. Jika pesanan memuat item persediaan dan juga baris lain, `Status` hanya mengikuti item persediaan, jadi periksa juga `Invoice Status`.

Baris pesanan pembelian dapat diberi `Project`. Tab [Proyek](/accountants/divisions-and-projects/) menampilkan pesanan pembelian yang belum difakturkan sebagai biaya yang sudah menjadi komitmen.

Centang `Cancelled` pada pesanan yang tidak akan dipenuhi.

## Penerimaan barang

Penerimaan barang mencatat bahwa barang secara fisik sudah tiba. Dokumen ini memuat kuantitas dan tidak memuat harga.

### Apakah saya memerlukan penerimaan barang?

| Situasi Anda | Gunakan penerimaan barang? |
|---|---|
| Anda tidak menyimpan persediaan | Tidak |
| Barang dan faktur tiba bersamaan, atau hampir bersamaan | Tidak. Centang `Also acts as goods receipt` pada faktur pembelian |
| Barang tiba sebelum atau sesudah faktur, dan Anda perlu tahu apa yang belum tiba | Ya |
| Anda memiliki beberapa lokasi dan perlu mencatat ke mana barang masuk | Ya |

::: warning Jika Anda membeli item persediaan, pilih salah satu dari dua cara ini
Faktur pembelian untuk item persediaan menjadikan barang itu milik Anda di Manager, tetapi tidak menaruhnya di rak Anda. Barang itu menunggu di `Qty to receive` sampai penerimaan barang dimasukkan, atau sampai `Also acts as goods receipt` dicentang pada fakturnya.

Jika Anda tidak ingin memakai penerimaan barang, centang `Also acts as goods receipt` di `Form Defaults` untuk faktur pembelian.
:::

### Membuat penerimaan barang

Aktifkan `Goods Receipts`. Salin dari pesanan pembelian atau faktur pembelian, atau klik `New Goods Receipt`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Kapan barang tiba |
| `Reference` | Nomor Anda sendiri, atau nomor surat jalan dari pemasok |
| `From` | Pemasok |
| `To` | Lokasi persediaan tempat barang masuk |
| Tautan pesanan dan faktur | Pesanan pembelian dan faktur pembelian |
| Baris | `Item`, `Qty` |

Dokumen ini menambah `Qty on hand`. Jika pemasok sudah memfakturkan barangnya, dokumen ini mengurangi `Qty to receive`. Jika belum, dokumen ini menambah `Qty awaiting invoice`, yang turun kembali ketika Anda memasukkan faktur pembeliannya. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Pengiriman yang kurang

Pemasok mengirim 80 dari 100 yang dipesan.

1. Penerimaan barang untuk 80. `Qty on hand` bertambah 80, dan `Qty awaiting invoice` menunjukkan 80 sampai fakturnya dimasukkan.
2. Jika mereka memfakturkan seluruh 100, `Qty to receive` menunjukkan 20 sampai sisanya tiba.
3. Jika mereka hanya memfakturkan 80, pesanan menampilkan `Partially Invoiced` dan `Qty on order` menunjukkan 20.

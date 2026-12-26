---
title: "Faktur pembelian"
description: "Masukkan tagihan yang dikirim pemasok agar beban tercatat pada tanggal yang tepat dan Anda tahu berapa utang Anda."
sourceHash: "508da6b0f6c5"
---
Faktur pembelian adalah tagihan dari pemasok yang akan Anda bayar nanti. Bukan Anda yang membuatnya, melainkan pemasok. Anda memasukkannya ke Manager agar pembukuan Anda menunjukkan beban dan utangnya.

::: note Dibayar di tempat? Anda tidak memerlukan faktur pembelian
Jika Anda membayar pada saat membeli, tidak ada utang yang perlu dicatat. Masukkan pembayaran sebagai gantinya dan pilih akun beban atau item pada barisnya: lihat [Memilih akun](/banking/receipts-and-payments/#choosing-the-account). Pengecualiannya adalah pembelian dengan potongan pajak penghasilan, yang harus berupa faktur meskipun langsung dibayar.
:::

Aktifkan `Suppliers` dan `Purchase Invoices` melalui `Customize`.

## Memasukkan faktur pembelian

Buka `Purchase Invoices` dan klik `New Purchase Invoice`.

| Kolom isian | Yang diisi |
|---|---|
| `Issue date` | Tanggal yang tercetak pada faktur pemasok |
| `Due date` | `Immediate`, `Net` dengan jumlah hari, atau `By` dengan tanggal |
| `Reference` | Nomor faktur dari pemasok |
| `Supplier` | Pemasok yang mengirimkannya |
| `Purchase Quote`, `Purchase Order` | Tautan opsional |
| `Description` | Opsional |

Baris-barisnya:

| Kolom | Yang diisi |
|---|---|
| `Item` | Item persediaan atau item bukan persediaan, jika Anda menggunakannya. Item bukan persediaan juga berguna untuk pembelian: untuk sesuatu yang rutin Anda beli, beri item itu akun pembelian dan harga di `Settings` → `Non-inventory Items`, dan barisnya akan terisi begitu item itu dipilih |
| `Account` | Jenis pembeliannya: akun beban, atau aset seperti `Fixed assets, at cost` |
| `Description` | Rincian opsional |
| `Qty`, `Unit price` | Kuantitas dan harga per satuan |
| `Discount` | Jika kolom diskon diaktifkan |
| `Tax Code` | Pajak atas baris itu, jika dapat Anda kreditkan |
| `Project`, `Division` | Jika Anda menggunakannya |

Opsi di bawah baris:

| Opsi | Fungsinya |
|---|---|
| `Amounts are tax inclusive` | Harga yang Anda ketik sudah termasuk pajak |
| `Freight-in` | Menambahkan ongkos kirim dan biaya sejenis ke harga perolehan item persediaan pada faktur. Lihat [Penetapan biaya persediaan](/inventory/costing/). Jika ongkos kirim ditagih oleh pihak selain pemasok barang, lihat [Ongkos kirim yang ditagih pihak lain](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Jika Anda wajib memotong pajak saat membayar pemasok ini |
| `Also acts as goods receipt` | Untuk item persediaan: barang tiba bersama faktur ini. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/) |
| `Closed invoice` | Menyembunyikan faktur dari daftar tempat Anda memilih faktur |

Klik `Create`.

::: warning Nomor dari pemasok atau nomor Anda sendiri, jangan keduanya
`Reference` dapat diisi nomor faktur dari pemasok, atau Anda dapat mencentang `Automatic reference` dan membiarkan Manager menomori faktur. Penomoran otomatis mengambil nomor tertinggi yang sudah dipakai lalu menambahkan satu, sehingga satu nomor faktur pemasok saja, misalnya 884213, membuat nomor otomatis berikutnya menjadi 884214. Pilih satu cara dan gunakan terus.
:::

Untuk tagihan yang mirip dengan yang pernah Anda masukkan, buka faktur sebelumnya dan klik `Clone`. Jika Anda membuat pesanan pembelian, buka pesanan itu dan gunakan `Copy to` → `New Purchase Invoice`. Lihat [Penawaran pembelian, pesanan pembelian, dan penerimaan barang](/purchases/purchase-orders/).

::: tip Lampirkan dokumen aslinya
Setelah menyimpan, lampirkan hasil pindai atau foto faktur pemasok dari layar tampilan. Anda akan selalu dapat menemukannya, dan akuntan Anda dapat melihatnya tanpa perlu bertanya.
:::

## Pengaruhnya pada akun Anda

Tagihan perbaikan sebesar 500 ditambah pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Biaya Perbaikan dan Pemeliharaan | 500.00 | |
| Utang Pajak | 50.00 | |
| Utang (pemasok) | | 550.00 |

Pajak yang Anda bayar mengurangi utang Anda kepada otoritas pajak. Itulah sebabnya pajak itu didebit ke `Tax payable`.

Jika suatu baris berisi item persediaan, jumlahnya masuk ke `Inventory on hand`, bukan ke akun beban. Jumlah itu menjadi beban saat barangnya terjual.

## Akun mana yang dipilih

| Tagihan untuk | Akun |
|---|---|
| Biaya rutin: sewa, listrik, telepon, perbaikan | Akun beban |
| Barang untuk dijual kembali yang Anda pantau sebagai persediaan | Pilih item persediaan pada baris |
| Peralatan, kendaraan, perabot | `Fixed assets, at cost`, lalu asetnya. Buat asetnya terlebih dahulu di tab `Fixed Assets` |
| Sesuatu yang akan Anda tagihkan lagi kepada pelanggan | `Billable expenses`, lalu pelanggannya. Lihat [Waktu dan beban yang dapat ditagihkan](/sales/billable-time/) |
| Biaya untuk bulan-bulan mendatang, seperti asuransi tahunan | Akun aset “Beban dibayar di muka”, yang dibebankan bulan demi bulan dengan [entri jurnal](/accountants/journal-entries/) |

## Status

Sama seperti pada faktur penjualan, dilihat dari sisi Anda:

| Status | Arti |
|---|---|
| `Coming due` | Belum dibayar, belum jatuh tempo |
| `Overdue` | Belum dibayar, sudah lewat tanggal jatuh tempo |
| `Paid in full` | Tidak ada lagi yang harus dibayar |
| `Overpaid` | Anda membayar lebih dari total faktur |

Pembayaran dibahas di [Membayar pemasok](/purchases/paying-suppliers/).

### Faktur yang menampilkan Lebih Bayar

`Overpaid` pada sebuah faktur berarti jumlah yang diperhitungkan ke faktur itu melebihi totalnya. Klik `Balance due` faktur tersebut untuk melihat setiap transaksi yang diperhitungkan ke faktur itu. Penyebabnya biasanya salah satu dari berikut ini:

| Penyebab | Cara memperbaiki |
|---|---|
| Jumlah pembayaran salah ketik | Sunting pembayarannya |
| Pembayaran diperhitungkan ke faktur yang salah | Sunting pembayarannya dan pilih faktur yang benar |
| Anda memang membayar terlalu banyak | Sunting pembayarannya dan pecah menjadi dua baris: satu untuk total faktur dengan faktur itu dipilih, satu lagi untuk kelebihannya dengan `Invoice` dibiarkan pada `Automatic`. Kelebihan itu dialokasikan ke faktur lain dari pemasok tersebut yang belum dibayar, mulai dari tanggal jatuh tempo paling lama, atau menunggu sebagai kredit untuk faktur berikutnya |
| Nota debit datang setelah faktur dibayar | Minta pengembalian dana dan catat penerimaannya ke faktur itu, atau sunting nota debit dan kosongkan kolom isian `Purchase Invoice` agar kreditnya disimpan untuk faktur berikutnya |

Beri tahu pemasok mana yang Anda inginkan: pengembalian dana, atau kredit yang tetap disimpan di akun Anda.

## Ketika total Anda berbeda satu sen dari total pemasok

Manager menghitung diskon dan pajak baris demi baris dan membulatkan tiap baris. Sebagian pemasok menjumlahkan semua baris dahulu, baru menerapkan diskon atau pajak satu kali. Hasil kedua cara itu bisa berbeda satu atau dua sen.

::: example
Dua baris senilai 11.55 dan 24.59 dengan diskon 3%.

- Baris demi baris: 11.20 + 23.85 = **35.05**
- Atas total: 36.14 × 0.97 = 35.0558, dibulatkan menjadi **35.06**
:::

Faktur Anda harus sama dengan faktur pemasok. Kalau tidak, laporan dari mereka dan `Accounts payable` Anda tidak akan pernah cocok. Jangan gunakan diskon persentase dalam kasus ini. Pilih salah satu:

- ketik harga setelah diskon di `Unit price` dan tambahkan sen yang kurang ke salah satunya, atau
- ubah kolom `Discount` menjadi `Exact amount` dan masukkan diskon yang jumlahnya sama dengan angka pemasok.

Baris mana yang mendapat tambahan sen itu tidak penting.

Jika selisihnya berasal dari pajak, centang `Amounts are tax inclusive` dan masukkan harga termasuk pajak dari faktur pemasok.

## Tagihan yang berulang

Sewa, langganan, dan sewa guna usaha dapat diatur sebagai faktur pembelian berulang di `Settings` → `Recurring Transactions`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Memasukkan banyak tagihan dengan cepat

`Batch Create` di tab `Purchase Invoices` memungkinkan Anda menempelkan baris-baris dari spreadsheet. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

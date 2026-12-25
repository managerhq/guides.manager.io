---
title: "Kuantitas yang dicatat Manager"
navTitle: "Jenis kuantitas"
description: "Kuantitas yang tersedia, yang dimiliki, yang akan dikirim, yang akan diterima, yang sudah dipesan, dan lainnya. Arti masing-masing, apa yang mengubahnya, dan simulator untuk mencobanya."
sourceHash: "7a78d14c9cc2"
---
Kebanyakan sistem stok menyimpan satu angka per item: berapa banyak yang ada. Manager menyimpan beberapa angka, karena pertanyaan “berapa banyak yang kita punya?” memiliki lebih dari satu jawaban yang jujur.

Misalkan kemarin Anda menerbitkan faktur kepada pelanggan untuk 10 kursi, dan kursi-kursi itu masih ada di gudang Anda menunggu kurir. Berapa kursi yang Anda punya? Sepuluh kursi ada di sana. Tidak satu pun milik Anda. Manager menampilkan kedua fakta itu.

## Dua pertanyaan

**Siapa pemiliknya?** Kepemilikan berubah karena **faktur**. Faktur pembelian menjadikan barang milik Anda. Faktur penjualan menjadikannya milik pelanggan. Kepemilikanlah yang penting bagi pembukuan Anda: nilai stok di neraca adalah nilai barang yang Anda miliki.

**Di mana barangnya?** Lokasi berubah karena **penerimaan barang dan surat jalan**. Penerimaan barang menaruh barang di rak Anda. Surat jalan mengeluarkannya. Dokumen-dokumen ini tidak memuat nilai uang dan tidak pernah menyentuh akun Anda.

Selisih antara kedua pertanyaan itu menghasilkan dua angka lagi: barang milik Anda yang belum datang, dan barang di rak Anda yang sudah bukan milik Anda.

## Kolom-kolom kuantitas

Pada tab `Inventory Items`, klik `Edit columns` untuk menampilkannya.

| Kolom | Arti | Cara menghitungnya |
|---|---|---|
| `Qty on hand` | Secara fisik ada di tangan Anda | Barang yang diterima dikurangi barang yang dikirim |
| `Qty to receive` | Anda sudah menerima faktur, tetapi barangnya belum datang | Faktur pembelian dikurangi penerimaan barang |
| `Qty to deliver` | Anda sudah menerbitkan faktur, tetapi belum menyerahkan barangnya | Faktur penjualan dikurangi surat jalan |
| `Qty owned` | Yang menjadi milik Anda | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Dijanjikan pada pesanan penjualan yang belum difakturkan atau dikirim | Dari pesanan penjualan |
| `Qty available` | Yang masih dapat Anda janjikan kepada pelanggan baru | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Ada pada pesanan pembelian yang belum difakturkan atau diterima | Dari pesanan pembelian |
| `Qty to be available` | Yang akan dapat Anda jual setelah semua barang dalam perjalanan tiba | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Tingkat stok yang ingin Anda pertahankan | Titik pemesanan ulang yang diatur pada item |
| `Qty to order` | Berapa banyak yang perlu dibeli agar kembali ke tingkat yang diinginkan | `Qty desired` − `Qty to be available`, jika hasilnya lebih dari nol |

Yang perlu diingat:

**Kuantitas yang dimiliki = Kuantitas yang tersedia + Kuantitas yang akan diterima − Kuantitas yang akan dikirim**

## Cobalah

Catat dokumen untuk satu item dan perhatikan angka-angkanya.

Contoh ini dimulai dengan empat dokumen dan empat kuantitas yang paling penting. Klik faktur pembelian, penerimaan barang, faktur penjualan, dan surat jalan, lalu cobalah dengan urutan yang tidak biasa: kirim sebelum membuat faktur, atau buat faktur sebelum barang datang.

Setelah itu jelas, gunakan tombol “+ Tambah” di bagian atas contoh untuk memunculkan faktur yang memindahkan stok dalam satu langkah, lalu pesanan, lalu pemesanan ulang.

<div data-widget="inventory-qty"></div>

## Apa yang diubah setiap dokumen

`q` adalah kuantitas pada baris. Tanda pisah berarti tidak ada perubahan.

| Dokumen | Dimiliki | Tersedia | Akan diterima | Akan dikirim | Sudah dipesan | Sesuai pesanan |
|---|---|---|---|---|---|---|
| Pesanan pembelian | – | – | – | – | – | +q |
| Faktur pembelian | +q | – | +q | – | – | −q jika ditautkan ke pesanan |
| Faktur pembelian dengan `Also acts as goods receipt` | +q | +q | – | – | – | −q jika ditautkan |
| Penerimaan barang | – | +q | −q | – | – | −q jika ditautkan dan belum difakturkan |
| Nota debit (retur ke pemasok) | −q | – | −q | – | – | – |
| Nota debit dengan `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Pesanan penjualan | – | – | – | – | +q | – |
| Faktur penjualan | −q | – | – | +q | −q jika ditautkan ke pesanan | – |
| Faktur penjualan dengan `Also acts as delivery note` | −q | −q | – | – | −q jika ditautkan | – |
| Surat jalan | – | −q | – | −q | −q jika ditautkan dan belum difakturkan | – |
| Nota kredit (retur dari pelanggan) | +q | – | – | −q | – | – |
| Nota kredit dengan `Also acts as delivery note` | +q | +q | – | – | – | – |
| Penerimaan yang memuat item pada baris (penjualan tunai) | −q | −q | – | – | – | – |
| Pembayaran atau klaim pengeluaran yang memuat item (pembelian tunai) | +q | +q | – | – | – | – |
| Penghapusan persediaan | −q | −q | – | – | – | – |
| Pemindahan persediaan | – | −q di satu lokasi, +q di lokasi lain | – | – | – | – |
| Pesanan produksi | Barang jadi +, bahan − | Sama | – | – | – | – |

Penjualan tunai dan pembelian tunai langsung memindahkan barang: tidak ada tahap “akan dikirim” ketika pelanggan pulang membawa barangnya.

### Cara pesanan dilepaskan

Sebuah baris pesanan berhenti dihitung sebagai sudah dipesan, atau sesuai pesanan, begitu baris itu difakturkan **atau** dikirim, mana pun yang lebih dulu. Sejak saat itu kuantitasnya dicatat di `Qty to deliver` atau `Qty to receive`, atau memang sudah tidak ada lagi.

Agar ini berjalan, faktur atau surat jalan harus ditautkan ke pesanannya. Keduanya tertaut jika Anda membuatnya dengan `Copy to` dari pesanan, atau memilih pesanan itu pada formulirnya.

## Kotak centang yang menentukan segalanya

Pada faktur penjualan: `Also acts as delivery note`.
Pada faktur pembelian: `Also acts as goods receipt`.

| | Kotak dicentang | Kotak tidak dicentang |
|---|---|---|
| Faktur penjualan | Barang langsung keluar dari `Qty on hand` | Barang tetap tersedia dan muncul di `Qty to deliver` sampai Anda memasukkan surat jalan |
| Faktur pembelian | Barang langsung ditambahkan ke `Qty on hand` | Barang muncul di `Qty to receive` sampai Anda memasukkan penerimaan barang |

Ini adalah pilihan pada setiap dokumen, bukan pengaturan untuk bisnis atau item. Manager tidak melihat apakah tab `Delivery Notes` atau `Goods Receipts` diaktifkan.

::: warning Kesalahan persediaan yang paling umum
Jika Anda tidak pernah mencentang kotak itu dan tidak pernah memasukkan surat jalan atau penerimaan barang, `Qty on hand` tidak beranjak dari angka awalnya, sedangkan `Qty to deliver` dan `Qty to receive` terus membesar tanpa batas. `Qty owned` tetap benar.

Tentukan cara kerja Anda, lalu atur di `Form Defaults`:

- **Barang berpindah bersama faktur:** centang kedua kotak di `Form Defaults` untuk faktur penjualan dan faktur pembelian.
- **Barang berpindah secara terpisah:** biarkan kotak-kotak itu tidak dicentang dan gunakan tab `Delivery Notes` dan `Goods Receipts`.
:::

## Contoh lengkap

Anda menjual kursi. Tidak ada stok.

| Langkah | Dokumen | Tersedia | Akan diterima | Akan dikirim | Dimiliki | Sudah dipesan | Sesuai pesanan |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Pesanan pembelian untuk 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Faktur pembelian untuk 20, ditautkan ke pesanan | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Penerimaan barang untuk 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Pesanan penjualan untuk 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Faktur penjualan untuk 8, ditautkan ke pesanan | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Surat jalan untuk 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Setelah langkah 4, `Qty available` adalah 12: dua puluh di rak, delapan sudah dijanjikan. Setelah langkah 5, angkanya masih 12: dua puluh di rak, delapan milik pelanggan.

## Menelusuri rincian

Setiap kuantitas adalah tautan.

| Klik | Untuk melihat |
|---|---|
| `Qty on hand` | Kuantitas di setiap lokasi persediaan, lalu transaksinya |
| `Qty owned` | Setiap transaksi item tersebut, dengan total berjalan |
| `Qty to deliver` | Pelanggan mana yang sedang menunggu |
| `Qty to receive` | Pemasok mana yang belum mengirim |
| `Qty reserved` | Pesanan penjualannya |
| `Qty on order` | Pesanan pembeliannya |

## Pemesanan ulang

Centang `Reorder point` pada sebuah item dan masukkan `Qty desired`. Tambahkan kolom `Qty to order` ke daftar. Urutkan menurut kolom itu, dan Anda mendapatkan daftar belanja yang sudah memperhitungkan stok dalam perjalanan dan stok yang sudah dijanjikan.

## Kuantitas yang tersedia bernilai negatif

Manager mengizinkan `Qty on hand` turun di bawah nol dan menampilkannya dengan warna merah. Artinya, menurut data yang Anda masukkan, barang yang keluar lebih banyak daripada yang masuk. Penyebab yang lazim: penerimaan barang yang belum dimasukkan, pembelian yang dimasukkan setelah penjualan, atau faktur pembelian tanpa `Also acts as goods receipt`. Lihat [Masalah persediaan](/inventory/troubleshooting/).

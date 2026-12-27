---
title: "Penawaran penjualan dan pesanan penjualan"
navTitle: "Penawaran dan pesanan"
description: "Kirim penawaran, ubah menjadi pesanan lalu menjadi faktur. Kegunaan setiap dokumen dan arti statusnya."
sourceHash: "543675053929"
---
Penawaran dan pesanan mendahului faktur. Keduanya tidak memengaruhi pembukuan Anda: yang dicatat adalah niat, bukan penjualan.

| Dokumen | Menyatakan | Memengaruhi akun | Memengaruhi kuantitas stok |
|---|---|---|---|
| Penawaran penjualan | “Sekian biayanya” | Tidak | Tidak |
| Pesanan penjualan | “Pelanggan sudah setuju membeli” | Tidak | Mencadangkan stok |
| Faktur penjualan | “Pelanggan berutang kepada kita” | Ya | Ya |
| Surat jalan | “Barang sudah diserahkan” | Tidak | Ya |

Pakai hanya yang Anda perlukan. Banyak usaha langsung membuat faktur.

## Rangkaiannya

Setiap dokumen dapat diubah menjadi dokumen berikutnya dengan `Copy to` pada layar tampilannya. Manager menyalin pelanggan dan baris-barisnya, serta menautkan dokumen baru ke dokumen lama.

1. Buat penawaran. Kirimkan.
2. Pelanggan menerima: buka penawarannya, `Copy to` → `New Sales Order`.
3. Anda siap menagih: buka pesanannya, `Copy to` → `New Sales Invoice`.
4. Anda mengirim barang: buka faktur atau pesanannya, `Copy to` → `New Delivery Note`.

Tanggal dan nomor referensi tidak disalin, sehingga setiap dokumen mendapat tanggal dan nomornya sendiri. Anda juga dapat melewati langkah: penawaran dapat langsung disalin menjadi faktur.

## Penawaran penjualan

Aktifkan `Sales Quotes`. Klik `New Sales Quote`.

Formulirnya mirip faktur, dengan perbedaan berikut:

| Kolom isian | Arti |
|---|---|
| `Valid for` … `Days` | Berapa lama tawaran itu berlaku. Setelah itu penawaran ditampilkan sebagai kedaluwarsa |
| `Cancelled` | Centang untuk menandai penawaran yang ditolak pelanggan atau yang Anda tarik |
| `Hide total amount` | Untuk penawaran yang mencantumkan harga per satuan tanpa total keseluruhan |

Kegunaan selain sebagai penawaran harga biasa:

- **Penawaran untuk pihak yang belum menjadi pelanggan.** Kosongkan `Customer` dan ketik nama serta alamatnya di `Billing address`. Keduanya dicetak di tempat yang biasa. Jika penawaran itu berbuah transaksi, barulah buat pelanggannya. Selama belum dibuat, nama itu tidak terbawa saat Anda menyalin penawaran menjadi pesanan atau faktur.
- **Beberapa pilihan.** Cantumkan setiap pilihan pada barisnya sendiri dan centang `Hide total amount`, agar penawaran tidak menjumlahkan alternatif yang hanya akan dipilih salah satunya oleh pelanggan.
- **Faktur pro forma, proposal, atau daftar harga.** Centang `Custom title` dan ketik nama yang harus tertera pada dokumen.
- **Harga terbaru untuk pesanan ulang.** Buka faktur yang lama, lalu `Copy to` → `New Sales Quote`.

### Status penawaran

Manager yang menentukan statusnya. Anda tidak mengaturnya sendiri.

| Status | Kapan |
|---|---|
| `Active` | Penawaran masih terbuka dan masih dalam masa berlakunya |
| `Accepted` | Pesanan penjualan atau faktur penjualan sudah dibuat darinya |
| `Expired` | Masa berlakunya sudah lewat tanpa ada pesanan atau faktur |
| `Cancelled` | Anda mencentang `Cancelled` |

Penawaran menjadi `Accepted` hanya melalui tautannya ke pesanan atau faktur. `Copy to` membuat tautan itu. Jika Anda mengetik sendiri pesanan atau fakturnya, pilih penawarannya di kolom isian `Sales Quote`.

Penawaran berstatus `Active` dan `Expired` adalah yang masih menunggu keputusan. Jaga agar daftarnya mencerminkan keadaan sebenarnya: ketika pelanggan menolak, centang `Cancelled` alih-alih menghapus penawarannya, sehingga catatan tentang apa yang Anda tawarkan tetap tersimpan.

## Pesanan penjualan

Aktifkan `Sales Orders`. Klik `New Sales Order`, atau salin dari penawaran.

Pesanan penjualan mencatat bahwa pelanggan sudah berkomitmen. Dokumen ini paling berguna ketika ada jeda antara pesanan dan faktur: barang harus dibuat atau dibeli dulu, atau pengiriman dilakukan bertahap.

### Kolom pesanan

| Kolom | Arti |
|---|---|
| `Order Amount` | Nilai pesanan |
| `Invoice Amount` | Total faktur yang ditautkan ke pesanan itu |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced`, atau `Invoiced` |
| `Qty reserved` | Untuk item persediaan: yang belum difakturkan dan belum dikirim |
| `Status` | `Pending`, `Completed`, atau `Cancelled` |

`Status` memberi tahu Anda apakah pesanan masih perlu diperhatikan:

- `Pending` selama masih ada item persediaan di dalamnya yang belum difakturkan dan belum dikirim.
- `Completed` begitu setiap item persediaan di dalamnya sudah difakturkan atau dikirim, mana pun yang lebih dulu.
- `Cancelled` jika Anda mencentang `Cancelled`.

Salah satu saja sudah cukup, karena sejak saat itu Manager mencatat barangnya untuk pelanggan, bukan untuk pesanan. Barang yang sudah difakturkan tetapi belum dikirim tampil di `Qty to deliver`. Barang yang sudah dikirim tetapi belum difakturkan tampil di `Qty to invoice`. Keduanya adalah kolom pada tab `Customers` dan `Inventory Items`. Jadi, pesanan berstatus `Completed` masih bisa menunggu pengiriman atau faktur, dan di sanalah tempat mencarinya. Untuk alasan di baliknya, lihat [Mengapa cara kerjanya seperti ini](/inventory/quantities/#why-it-works-this-way).

Pesanan tanpa item persediaan berstatus `Completed` begitu faktur-faktur yang tertaut berjumlah sebesar `Order Amount`. Jika pesanan memuat item persediaan dan juga baris lain, `Status` hanya mengikuti item persediaan, jadi periksa juga `Invoice Status`.

Status pesanan tidak mengatakan apa pun tentang pembayaran: pembayaran dipantau pada faktur.

Centang `Cancelled` pada pesanan yang tidak jadi dilanjutkan.

### Pesanan dan stok

Pesanan penjualan untuk item persediaan mencadangkan barang tersebut. `Qty reserved` item itu bertambah dan `Qty available` berkurang, sehingga Anda dapat melihat bahwa stok di rak sudah dijanjikan. Ketika Anda membuat faktur atau mengirim barang atas pesanan itu, pencadangannya dilepas, dan barangnya pindah ke `Qty to deliver` atau `Qty to invoice`. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

### Membuat faktur untuk sebagian pesanan

Salin pesanan menjadi faktur, lalu hapus atau kurangi baris yang belum Anda tagihkan. Pesanan menampilkan `Partially Invoiced`. Ulangi untuk sisanya nanti. Setiap faktur harus tetap tertaut ke pesanannya: kolom isian `Sales Order` pada faktur.

`Invoice Status` membandingkan jumlah, bukan baris. Pesanan berstatus `Invoiced` begitu faktur-faktur yang tertaut berjumlah sekurang-kurangnya sebesar `Order Amount`. Jika pada akhirnya Anda menagihkan kurang dari nilai pesanan, misalnya setelah perubahan harga, pesanan tetap `Partially Invoiced` sampai Anda menyunting pesanannya agar sesuai. Faktur yang diketik dari awal dan tidak ditautkan ke pesanan tidak dihitung sama sekali.

### Mengirim bertahap

Salin pesanan menjadi surat jalan untuk barang yang Anda kirim sekarang. Nanti salin setiap surat jalan menjadi faktur, atau buat faktur untuk seluruh pesanan di akhir. Sampai saat itu, yang sudah Anda kirim tampil di `Qty to invoice` pelanggan tersebut.

## Kiat

- Beri penawaran, pesanan, dan faktur urutan nomornya masing-masing. Aktifkan `Automatic reference` di `Form Defaults` pada setiap tab.
- Penawaran yang ingin Anda revisi: gunakan `Clone`, ubah salinannya, lalu centang `Cancelled` pada yang asli.
- Penawaran dan pesanan dapat dibuat berulang. Lihat [Transaksi berulang](/customize/recurring-transactions/).

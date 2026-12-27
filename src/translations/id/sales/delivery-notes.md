---
title: "Surat jalan"
description: "Catat barang yang keluar dari tempat usaha Anda secara terpisah dari pembuatan fakturnya."
sourceHash: "e7ca13e9f2eb"
---
Surat jalan memuat daftar barang yang diserahkan kepada pelanggan. Isinya kuantitas, tanpa harga. Surat jalan menyertai barang, dan pelanggan menandatanganinya.

Di Manager, surat jalan hanya mengubah kuantitas stok. Surat jalan tidak pernah menyentuh pembukuan Anda.

## Apakah saya perlu surat jalan?

| Situasi Anda | Pakai surat jalan? |
|---|---|
| Anda menjual jasa | Tidak |
| Barang keluar saat Anda membuat faktur, atau hampir bersamaan | Tidak. Sebagai gantinya, centang `Also acts as delivery note` pada faktur Anda |
| Anda mengirim barang sebelum atau sesudah membuat faktur, dan perlu tahu apa yang masih harus dikirim | Ya |
| Anda mempunyai beberapa gudang dan perlu mencatat dari gudang mana barang keluar | Ya |

::: warning Jika Anda menjual item persediaan, pilih salah satu dari dua cara ini
Di Manager, faktur untuk item persediaan tidak dengan sendirinya mengeluarkan barang dari rak Anda. Faktur mencatat bahwa Anda berutang barang kepada pelanggan (`Qty to deliver`). Barang baru keluar dari `Qty on hand` ketika Anda memasukkan surat jalan, atau ketika `Also acts as delivery note` dicentang pada fakturnya.

Jika Anda tidak melakukan keduanya, `Qty on hand` tidak pernah berkurang. Jika Anda tidak ingin memakai surat jalan, centang `Also acts as delivery note` di `Form Defaults` untuk faktur penjualan agar opsi itu aktif pada setiap faktur baru.
:::

## Membuat surat jalan

Aktifkan `Delivery Notes`. Cara yang lazim adalah dari faktur atau pesanan penjualan: buka dokumennya, lalu `Copy to` → `New Delivery Note`.

| Kolom isian | Yang diisi |
|---|---|
| `Delivery date` | Kapan barang keluar |
| `Reference` | Nomor surat jalan |
| `From` | Lokasi persediaan tempat barang keluar |
| `To` | Pelanggan |
| `Order number`, `Invoice number` | Tautan ke pesanan penjualan dan faktur penjualan |
| `Delivery address` | Dari catatan pelanggan |
| Baris | `Item`, `Description`, `Qty` |

Yang perlu diketahui tentang formulir ini:

- `Delivery address` hanya terisi jika pelanggan mempunyai `Delivery address` pada catatannya. Manager tidak beralih memakai alamat penagihan, jadi ketik alamatnya jika kolom isian itu kosong.
- Satu surat jalan mengambil barang dari satu lokasi persediaan. Barang yang keluar dari dua lokasi memerlukan dua surat jalan.
- Tautan ke pesanan penjualan itulah yang memungkinkan Manager melepaskan `Qty reserved` pesanan tersebut dan menentukan `Status`-nya. `Copy to` mengisikan tautan-tautan itu untuk Anda. Jika Anda mengetik surat jalan dari awal, pilih sendiri pesanan dan fakturnya.
- `Custom title` mengganti nama dokumen, misalnya menjadi “Packing List”.
- Barang yang kembali dari pelanggan: masukkan surat jalan dengan `Qty` negatif untuk menyertai [nota kredit](/sales/credit-notes/), kecuali jika `Also acts as delivery note` dicentang pada nota kreditnya.

## Pengaruhnya

Untuk setiap item persediaan pada surat jalan:

- `Qty on hand` berkurang.
- `Qty to deliver` berkurang, jika pelanggan sudah difakturkan untuk barang itu.
- `Qty to invoice` bertambah, jika belum. Angka ini berkurang lagi ketika Anda membuat fakturnya.

`Qty owned` tidak berubah: kepemilikan berpindah kepada pelanggan bersama faktur, bukan bersama pengiriman. Hal ini dijelaskan dengan contoh yang dapat Anda coba sendiri di [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Melihat apa yang masih harus dikirim

- Tab `Customers`, kolom `Qty to deliver`: klik sebuah angka untuk melihat itemnya.
- Tab `Inventory Items`, kolom `Qty to deliver`: klik sebuah angka untuk melihat pelanggannya.
- Tab `Sales Orders`, kolom `Qty reserved`: barang pada pesanan yang belum difakturkan dan belum dikirim.

## Melihat apa yang masih harus difakturkan

Barang yang Anda kirim sebelum membuat faktur mudah terlupa. Manager membuatnya tetap terlihat:

- Tab `Customers`, kolom `Qty to invoice`: klik sebuah angka untuk melihat itemnya.
- Tab `Inventory Items`, kolom `Qty to invoice`: klik sebuah angka untuk melihat pelanggannya.

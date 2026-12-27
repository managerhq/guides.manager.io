---
title: "Nota serahan"
description: "Rekodkan barang yang keluar dari premis anda secara berasingan daripada pengeluaran invois."
sourceHash: "e7ca13e9f2eb"
---
Nota serahan menyenaraikan barang yang diserahkan kepada pelanggan. Nota ini mengandungi kuantiti tanpa harga. Nota ini dihantar bersama barang, dan pelanggan menandatanganinya.

Dalam Manager, nota serahan hanya mengubah kuantiti stok. Nota serahan tidak pernah menyentuh akaun anda.

## Adakah saya memerlukan nota serahan?

| Situasi anda | Gunakan nota serahan? |
|---|---|
| Anda menjual perkhidmatan | Tidak |
| Barang keluar semasa anda mengeluarkan invois, atau hampir pada masa yang sama | Tidak. Sebaliknya, tandakan `Also acts as delivery note` pada invois anda |
| Anda menghantar barang sebelum atau selepas mengeluarkan invois, dan perlu tahu apa yang masih belum diserahkan | Ya |
| Anda mempunyai beberapa gudang dan perlu merekodkan dari gudang mana barang itu keluar | Ya |

::: warning Jika anda menjual item inventori, pilih satu daripada dua cara ini
Dalam Manager, invois untuk item inventori tidak dengan sendirinya mengeluarkan barang dari rak anda. Invois itu merekodkan bahawa anda berhutang barang kepada pelanggan (`Qty to deliver`). Barang itu keluar daripada `Qty on hand` apabila anda memasukkan nota serahan, atau apabila `Also acts as delivery note` ditandakan pada invois itu.

Jika anda tidak melakukan kedua-duanya, `Qty on hand` tidak akan berkurang. Jika anda tidak mahu menggunakan nota serahan, tandakan `Also acts as delivery note` dalam `Form Defaults` untuk invois jualan supaya pilihan itu aktif pada setiap invois baharu.
:::

## Cipta nota serahan

Hidupkan `Delivery Notes`. Cara biasa ialah daripada invois atau pesanan jualan: buka dokumen itu dan pilih `Copy to` → `New Delivery Note`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Delivery date` | Bila barang itu keluar |
| `Reference` | Nombor nota serahan |
| `From` | Lokasi inventori tempat barang itu keluar |
| `To` | Pelanggan |
| `Order number`, `Invoice number` | Pautan kepada pesanan jualan dan invois jualan |
| `Delivery address` | Daripada rekod pelanggan |
| Baris | `Item`, `Description`, `Qty` |

Perkara yang perlu diketahui tentang borang ini:

- `Delivery address` diisi hanya jika pelanggan mempunyai `Delivery address` dalam rekodnya. Manager tidak menggunakan alamat bil sebagai ganti, jadi taip alamat itu jika medan tersebut kosong.
- Satu nota serahan mengambil barang dari satu lokasi inventori. Barang yang keluar dari dua lokasi memerlukan dua nota serahan.
- Pautan kepada pesanan jualan itulah yang membolehkan Manager melepaskan `Qty reserved` pesanan tersebut dan menentukan `Status` pesanan itu. `Copy to` mengisi pautan itu untuk anda. Jika anda menaip nota serahan dari awal, pilih sendiri pesanan dan invoisnya.
- `Custom title` menamakan semula dokumen itu, contohnya kepada “Senarai Pembungkusan”.
- Barang yang dipulangkan oleh pelanggan: masukkan nota serahan dengan `Qty` negatif untuk mengiringi [nota kredit](/sales/credit-notes/), melainkan `Also acts as delivery note` ditandakan pada nota kredit itu.

## Kesannya

Bagi setiap item inventori pada nota itu:

- `Qty on hand` berkurang.
- `Qty to deliver` berkurang, jika pelanggan sudah diinvoiskan untuk barang itu.
- `Qty to invoice` bertambah, jika belum. Kuantiti ini berkurang semula apabila anda menginvoiskan pelanggan itu.

`Qty owned` tidak berubah: pemilikan berpindah kepada pelanggan bersama invois, bukan bersama serahan. Perkara ini diterangkan dengan contoh yang boleh anda cuba sendiri dalam [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

## Lihat apa yang masih belum diserahkan

- Tab `Customers`, lajur `Qty to deliver`: klik angka untuk melihat itemnya.
- Tab `Inventory Items`, lajur `Qty to deliver`: klik angka untuk melihat pelanggannya.
- Tab `Sales Orders`, lajur `Qty reserved`: barang pada pesanan yang belum diinvoiskan dan belum juga diserahkan.

## Lihat apa yang masih belum diinvoiskan

Barang yang anda serahkan sebelum menginvois mudah dilupakan. Manager memastikan barang itu sentiasa kelihatan:

- Tab `Customers`, lajur `Qty to invoice`: klik angka untuk melihat itemnya.
- Tab `Inventory Items`, lajur `Qty to invoice`: klik angka untuk melihat pelanggannya.

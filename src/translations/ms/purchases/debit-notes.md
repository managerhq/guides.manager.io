---
title: "Nota debit"
description: "Rekodkan pengurangan jumlah yang anda hutang kepada pembekal, untuk pemulangan barang, caj berlebihan dan rebat."
sourceHash: "c7f8e7cf32bd"
---
Nota debit ialah pasangan nota kredit di bahagian belian. Nota ini mengurangkan jumlah yang anda hutang kepada pembekal dan mengurangkan perbelanjaan atau stok yang telah anda rekodkan.

Pembekal biasanya menamakan dokumen yang mereka hantar kepada anda sebagai “nota kredit”, kerana dari pihak mereka memang itulah dokumennya. Dalam Manager, anda memasukkannya sebagai nota debit.

Gunakan nota debit apabila:

- anda memulangkan barang kepada pembekal,
- pembekal mengenakan caj berlebihan lalu membetulkannya, atau
- pembekal memberi anda rebat selepas invois dikeluarkan.

Hidupkan `Debit Notes` melalui `Customize`.

## Cipta nota debit

Daripada invois belian: `Copy to` → `New Debit Note`. Buang baris yang tidak terlibat dan laraskan baris yang selebihnya.

Atau klik `New Debit Note`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Issue date` | Tarikh pada nota kredit pembekal |
| `Reference` | Nombor dokumen pembekal |
| `Supplier` | Pembekal yang mengeluarkannya |
| `Purchase Invoice` | Invois yang berkaitan, atau biarkan pada `Automatic` |
| Baris | Item atau akaun yang sama seperti pada invois, dengan kuantiti dan harga yang dibalikkan |
| `Also acts as goods receipt` | Untuk item inventori yang dipulangkan: barang keluar daripada stok anda melalui nota debit ini |

Masukkan nombor positif.

Jika anda menggunakan resit barangan dan barang yang dipulangkan itu dahulunya diterima melalui resit barangan, anda boleh membiarkan `Also acts as goods receipt` tidak bertanda dan merekodkan barang keluar dengan resit barangan yang kuantitinya negatif.

Nota debit adalah untuk rekod anda sendiri. Biasanya anda tidak menghantarnya kepada pembekal.

## Kesannya

Nota debit bernilai 100 ditambah cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum bayar (pembekal) | 110.00 | |
| Akaun perbelanjaan, atau Inventori di tangan | | 100.00 |
| Cukai berbayar | | 10.00 |

- Jika invois belum dibayar, bakinya berkurang.
- Jika anda sudah membayarnya, pembekal berhutang kepada anda. Status pembekal menjadi `Overpaid`. Kredit itu digunakan oleh invois mereka yang seterusnya.

Jika anda memilih invois yang sudah dibayar dalam `Purchase Invoice`, kredit itu kekal pada invois tersebut dan invois itu sendiri menunjukkan `Overpaid`. Biarkan medan itu pada `Automatic` jika anda mahu kredit tersebut pergi ke invois seterusnya. Lihat [Invois belian](/purchases/purchase-invoices/).

::: note Jika belian itu bukan melalui invois
Nota debit mengurangkan `Accounts payable`. Jika anda membeli dengan bayaran biasa, tiada apa-apa yang melalui `Accounts payable`, jadi jangan gunakan nota debit. Apabila wang itu dikembalikan, rekodkan resit ke akaun perbelanjaan atau item yang sama seperti belian itu.
:::

## Mendapatkan wang kembali

Jika pembekal memulangkan wang kepada anda dan tidak meninggalkan kredit:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, kemudian pilih pembekal itu.
3. Baris: `Accounts payable` → pembekal itu. Jumlah: amaun bayaran balik.

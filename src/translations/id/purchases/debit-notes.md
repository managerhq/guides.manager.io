---
title: "Nota debit"
description: "Catat pengurangan utang Anda kepada pemasok karena retur, kelebihan tagihan, dan potongan harga."
sourceHash: "c7f8e7cf32bd"
---
Nota debit adalah kembaran nota kredit di sisi pembelian. Nota debit mengurangi utang Anda kepada pemasok dan mengurangi beban atau persediaan yang sudah Anda catat.

Pemasok biasanya menyebut dokumen yang mereka kirimkan kepada Anda sebagai “nota kredit”, karena dari sisi mereka memang demikian. Di Manager, Anda memasukkannya sebagai nota debit.

Gunakan nota debit ketika:

- Anda mengembalikan barang kepada pemasok,
- pemasok menagih terlalu tinggi lalu mengoreksinya, atau
- pemasok memberi Anda potongan harga setelah faktur diterbitkan.

Aktifkan `Debit Notes` melalui `Customize`.

## Membuat nota debit

Dari faktur pembelian: `Copy to` → `New Debit Note`. Hapus baris yang tidak terpengaruh dan sesuaikan sisanya.

Atau klik `New Debit Note`.

| Kolom isian | Yang diisi |
|---|---|
| `Issue date` | Tanggal pada nota kredit dari pemasok |
| `Reference` | Nomor dokumen dari pemasok |
| `Supplier` | Pemasok yang mengirimkannya |
| `Purchase Invoice` | Faktur yang terkait, atau biarkan pada `Automatic` |
| Baris | Item atau akun yang sama dengan di faktur, dengan kuantitas dan harga yang dibatalkan |
| `Also acts as goods receipt` | Untuk item persediaan yang diretur: barang keluar dari stok Anda melalui nota debit ini |

Masukkan angka positif.

Jika Anda menggunakan penerimaan barang dan barang yang diretur dahulu diterima dengan dokumen tersebut, Anda juga dapat membiarkan `Also acts as goods receipt` tidak dicentang dan mencatat keluarnya barang dengan penerimaan barang yang kuantitasnya negatif.

Nota debit adalah catatan untuk Anda sendiri. Biasanya nota ini tidak dikirimkan kepada pemasok.

## Pengaruhnya

Nota debit sebesar 100 ditambah pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Utang (pemasok) | 110.00 | |
| Akun beban, atau Persediaan Barang | | 100.00 |
| Utang Pajak | | 10.00 |

- Jika faktur belum dibayar, saldonya berkurang.
- Jika Anda sudah membayarnya, pemasoklah yang berutang kepada Anda. Status pemasok menjadi `Overpaid`. Kredit tersebut dipakai oleh faktur mereka berikutnya.

Jika Anda memilih faktur yang sudah lunas di `Purchase Invoice`, kredit tetap berada di faktur itu dan faktur itu sendiri menampilkan `Overpaid`. Biarkan kolom tersebut pada `Automatic` jika Anda ingin kredit itu dipakai oleh faktur berikutnya. Lihat [Faktur pembelian](/purchases/purchase-invoices/).

::: note Jika pembeliannya bukan melalui faktur
Nota debit mengurangi `Accounts payable`. Jika Anda membeli dengan pembayaran biasa, tidak ada yang tercatat di `Accounts payable`, jadi jangan gunakan nota debit. Saat uangnya kembali, catat penerimaan ke akun beban atau item yang sama dengan pembeliannya.
:::

## Menerima uang kembali

Jika pemasok mengembalikan uang Anda dan tidak membiarkannya sebagai kredit:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, lalu pilih pemasoknya.
3. Baris: `Accounts payable` → pemasok. Jumlah: nilai pengembalian dana.

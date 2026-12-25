---
title: "Pembayaran yang ditolak dan dibatalkan"
description: "Yang perlu dilakukan ketika cek pelanggan dikembalikan tanpa dibayar atau bank menarik kembali setoran yang sudah Anda catat."
navTitle: "Pembayaran yang ditolak"
sourceHash: "15e4fd83a520"
---
Anda sudah mencatat penerimaan dari pelanggan. Lalu ceknya dikembalikan tanpa dibayar, atau bank membatalkan setorannya. Pelanggan masih berutang kepada Anda, dan pembukuan Anda harus menunjukkan hal itu.

Mana dari tiga cara perbaikan yang dipakai bergantung pada satu pertanyaan: **apakah uang itu pernah muncul di rekening koran Anda?**

| Yang terjadi di bank | Yang dilakukan di Manager |
|---|---|
| Belum ada apa-apa. Cek akan diajukan lagi | Biarkan penerimaan tertunda |
| Tidak ada apa-apa. Cek tidak bernilai dan tidak pernah sampai ke rekening koran Anda | Hapus penerimaan |
| Setoran muncul di rekening koran lalu ditarik kembali | Catat pembatalannya sebagai pembayaran |

## Membiarkannya tertunda

Gunakan cara ini jika masalahnya sementara dan bank akan menerima cek itu lagi.

Sunting penerimaannya, atur `Cleared` ke `On a later date`, dan kosongkan tanggalnya. Penerimaan itu kini berstatus `Pending`. Ketika cek akhirnya berhasil dicairkan, masukkan tanggalnya.

Cara ini hanya berfungsi untuk rekening bank yang opsi `Can have pending transactions`-nya dicentang. Lihat [Akun bank dan kas](/banking/bank-accounts/).

## Menghapus penerimaan

Cek yang tidak pernah dicairkan sama saja dengan tidak ada pembayaran sama sekali. Jika cek itu tidak pernah muncul di rekening koran Anda, hapus penerimaannya. Fakturnya kembali berstatus belum dibayar.

::: warning Bukan untuk penjualan tunai
Jika penerimaan itu adalah penjualan tunai, tanpa faktur penjualan di baliknya, penerimaan itu adalah satu-satunya catatan atas penjualan tersebut dan atas persediaan yang keluar. Menghapusnya berarti menghapus penjualan itu. Sebagai gantinya, batalkan penerimaan itu seperti dijelaskan di bawah.
:::

## Mencatat pembatalan

Jika bank sudah mencatat setoran lalu menariknya kembali, rekening koran Anda menampilkan dua baris: uang masuk dan uang keluar. Pembukuan Anda memerlukan keduanya, kalau tidak akun itu tidak akan [terekonsiliasi](/banking/reconciliation/).

Pertahankan penerimaan aslinya. Catat pembayaran untuk uang yang keluar:

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Tanggal bank membatalkan setoran |
| `Paid from` | Rekening bank |
| `Payee` | `Customer`, lalu pilih pelanggannya |
| `Account` | `Accounts receivable`, lalu pelanggannya, lalu faktur yang sama dengan yang dilunasi penerimaan itu |
| Jumlah | Jumlah cek |
| `Description` | Misalnya “Cek 1234 dikembalikan tanpa dibayar” |

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang (pelanggan) | 550.00 | |
| Kas & Setara Kas (rekening bank) | | 550.00 |

Faktur itu kembali berstatus belum dibayar dan ditampilkan sebagai lewat jatuh tempo jika tanggal jatuh temponya sudah lewat.

Jika Anda mengimpor rekening koran, pembatalan itu datang dengan sendirinya sebagai pembayaran tak terkategori. Kategorikan dengan cara yang sama.

### Jika tidak ada faktur

Untuk penjualan tunai, tidak ada faktur yang dapat dibuka kembali dan mungkin juga tidak ada catatan pelanggan. Buat pelanggannya, lalu catat pembayaran ke `Accounts receivable` dan pelanggan itu, tanpa faktur. Penjualan dan pergerakan persediaannya tetap seperti semula, dan pelanggan itu kini berutang uang tersebut kepada Anda.

Ketika pelanggan membayar dengan benar, catat penerimaan ke `Accounts receivable` dan pelanggan itu. Jika ia tidak pernah membayar, hapus bukukan saldonya sebagai piutang tak tertagih: lihat [Entri jurnal](/accountants/journal-entries/#write-off-a-bad-debt).

## Biaya dari bank

Biaya yang dikenakan bank kepada Anda atas cek yang dikembalikan adalah pembayaran tersendiri: `Payee` diisi bank, akunnya akun beban biaya bank Anda.

Jika Anda membebankan biaya itu kepada pelanggan, terbitkan faktur penjualan tersendiri untuk biaya tersebut. Jangan menambahkannya ke pembatalan.

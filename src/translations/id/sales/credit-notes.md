---
title: "Nota kredit dan pengembalian dana"
description: "Kurangi utang pelanggan karena retur, kesalahan, atau diskon, dan kembalikan uangnya."
sourceHash: "d6652e82c708"
---
Nota kredit adalah kebalikan dari faktur. Nota kredit mengurangi utang pelanggan kepada Anda dan mengurangi pendapatan Anda sebesar jumlah yang sama. Gunakan nota kredit ketika:

- pelanggan mengembalikan barang,
- Anda menagih terlalu tinggi,
- Anda menyetujui diskon setelah faktur dibuat, atau
- sebuah faktur seharusnya tidak diterbitkan dan pelanggan sudah menerimanya.

Aktifkan `Credit Notes` melalui `Customize`.

## Membuat nota kredit

Cara tercepat adalah dari fakturnya: buka faktur itu, `Copy to` → `New Credit Note`. Manager menyalin pelanggan dan baris-barisnya serta menautkan nota kredit ke faktur tersebut. Hapus baris yang tidak dikreditkan, lalu sesuaikan kuantitas atau harganya.

Atau klik `New Credit Note` pada tab `Credit Notes`.

| Kolom isian | Yang diisi |
|---|---|
| `Issue date` | Tanggal kredit diberikan |
| `Reference` | Nomor nota kredit |
| `Customer` | Pihak yang dikreditkan |
| `Sales Invoice` | Faktur yang terkait. Biarkan tetap menampilkan `Automatic` agar Manager menerapkan kredit itu ke faktur-faktur tertua pelanggan |
| Baris | Apa yang dikreditkan: item atau akun, kuantitas, dan harga yang sama seperti pada faktur |
| `Amounts are tax inclusive` | Sama seperti pada faktur |
| `Also acts as delivery note` | Untuk item persediaan yang dikembalikan: barang masuk kembali ke stok dengan nota kredit ini |

Masukkan kuantitas dan jumlah sebagai angka positif. Nota kredit sudah berarti “minus”.

::: tip Pengurangan harga tanpa ada barang yang kembali
Jika Anda memberikan potongan harga atas suatu item persediaan dan pelanggan tetap menyimpan barangnya, kosongkan `Qty` pada baris itu dan masukkan jumlah potongannya sebagai `Unit price`. Tanpa kuantitas, nota kredit mengurangi pendapatan dan tidak mengubah stok.
:::

Jika Anda memakai surat jalan dan tidak mencentang `Also acts as delivery note`, catat barang yang kembali dengan [surat jalan](/sales/delivery-notes/) yang `Qty`-nya negatif.

## Pengaruhnya

Nota kredit sebesar 200 ditambah pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Penjualan | 200.00 | |
| Utang Pajak | 20.00 | |
| Piutang (pelanggan) | | 220.00 |

- Jika fakturnya belum dibayar, sisa tagihannya turun sebesar 220.
- Jika fakturnya sudah dibayar, pelanggan kini mempunyai kredit sebesar 220 di akunnya. Statusnya menjadi `Overpaid`.

Untuk item persediaan, barang yang dikembalikan masuk lagi ke `Inventory on hand` dan biaya pokok penjualannya dibalik.

## Mengembalikan uang

Jika pelanggan mempunyai kredit dan menginginkan pengembalian dana alih-alih menyimpannya untuk transaksi berikutnya, catat sebuah pembayaran:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, lalu pilih pelanggannya.
3. Baris: `Account` `Accounts receivable`, lalu pelanggannya. Jumlah: nilai pengembalian dana.
4. `Create`.

Saldo pelanggan kembali menjadi nol. Masukkan jumlahnya sebagai angka positif. Jika pengembalian dana itu terkait dengan satu faktur, pilih faktur tersebut di `Invoice`; jika tidak, biarkan tetap `Automatic`.

::: warning Pembayaran hanya memindahkan uang
Pembayaran pengembalian dana ke `Accounts receivable` tidak mengurangi pendapatan Anda, tidak mengurangi pajak Anda, dan tidak mengembalikan barang ke stok. Nota kreditlah yang melakukannya. Jika pelanggan berhak atas pengembalian dana karena retur atau karena ditagih terlalu tinggi, terbitkan nota kredit lebih dulu, lalu bayarkan kredit yang ditimbulkannya.
:::

## Pengembalian dana atas penjualan tunai

Penjualan yang dicatat dengan penerimaan tanpa faktur tidak pernah melewati `Accounts receivable`, sehingga tidak ada yang dapat dikurangi oleh nota kredit. Balik penjualan itu dengan cara yang sama seperti saat dicatat: dengan penerimaan, memakai angka negatif.

1. Buka penerimaan aslinya dan klik `Clone`, atau mulai dengan `New Receipt`.
2. Pertahankan satu baris untuk setiap hal yang dikembalikan dananya, dengan `Item` atau `Account` yang sama dan `Tax Code` yang sama seperti pada penjualannya.
3. Buat `Qty` menjadi negatif untuk barang yang kembali. Jika tidak ada kolom `Qty`, centang `Column` → `Qty`. Untuk potongan harga tanpa barang yang dikembalikan, kosongkan `Qty` dan masukkan jumlahnya sebagai angka negatif.
4. `Create`. Total penerimaan itu negatif: uang keluar dari rekening bank, dan pendapatan serta pajak berkurang.

::: warning Jangan mengembalikan dana penjualan item dengan pembayaran
Pada sebuah pembayaran, item persediaan berarti Anda membelinya. Pengembalian dana yang dimasukkan dengan cara itu diperlakukan sebagai pembelian: penjualan dan biayanya tidak dibalik, dan biaya rata-rata item itu berubah. Penerimaan dengan kuantitas negatif diperlakukan sebagai penjualan yang dibalik. Barangnya kembali ke `Inventory on hand` dan biaya pokok penjualannya ditarik kembali.
:::

Jika pembeli tunai itu juga terdaftar sebagai pelanggan dan lebih suka mempunyai kredit di akunnya daripada menerima uangnya kembali, Anda dapat menerbitkan nota kredit sebagai gantinya.

## Mana yang dipakai

| Situasi | Yang dilakukan |
|---|---|
| Faktur mengandung kesalahan dan belum dikirim | Sunting fakturnya |
| Faktur sudah dikirim dan sebagian harus dibalik | Nota kredit untuk bagian itu |
| Faktur sudah dikirim dan seluruhnya salah | Nota kredit untuk seluruh jumlahnya, lalu faktur baru yang benar |
| Penjualan tunai tanpa faktur dikembalikan dananya | Penerimaan negatif. Lihat [Pengembalian dana atas penjualan tunai](#refunding-a-cash-sale) |
| Pelanggan tidak sengaja membayar terlalu banyak | Tanpa nota kredit. Kelebihan bayar itu sudah menjadi kredit. Kembalikan dengan pembayaran, atau biarkan untuk faktur berikutnya |
| Pelanggan tidak akan pernah membayar | Nota kredit jika peraturan pajak Anda mengizinkan Anda meminta kembali pajaknya; jika tidak, [entri jurnal](/accountants/journal-entries/) piutang tak tertagih |

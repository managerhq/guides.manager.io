---
title: "Transaksi berulang"
description: "Sediakan invois, bil, penyata gaji dan catatan jurnal yang berulang, dan cipta semuanya setiap tempoh dengan beberapa klik."
sourceHash: "1a0ba54e5fab"
---
Sesetengah transaksi sama setiap bulan: sewa, invois yuran tetap, gaji, bayaran balik pinjaman. Transaksi berulang ialah templat yang mempunyai jadual. Apabila tiba masanya, Manager mengingatkan anda dan mencipta dokumen itu untuk anda.

## Apa yang boleh berulang

Sebut harga jualan, pesanan jualan, invois jualan, pesanan belian, invois belian, resit, bayaran, pemindahan antara akaun, penyata gaji dan catatan jurnal. Setiap satu tersedia setelah tabnya dihidupkan.

## Cipta transaksi berulang

**Daripada dokumen sedia ada** (paling mudah): buka dokumen dengan `View`, klik `Copy to`, dan pilih `New Recurring Sales Invoice` atau yang setara dengannya. Manager menyalin kandungannya; anda menambah jadualnya.

**Dari awal:** pergi ke `Settings` → `Recurring Transactions`, pilih jenisnya, dan klik butang `New Recurring …`.

### Jadual

| Medan | Maksud |
|---|---|
| Tarikh Pengeluaran Seterusnya | Tarikh yang patut diberikan kepada dokumen seterusnya |
| `Every` | Kekerapan: bilangan bulan, minggu atau hari. Untuk tahunan, gunakan 12 bulan |
| Hari dalam bulan | Untuk jadual bulanan: hari yang sama setiap bulan, atau hari terakhir |
| Tamat | `Until further notice`, atau pada tarikh tertentu |

Bahagian lain borang itu sama seperti dokumen biasa: pelanggan atau pembekal, baris, amaun, kod cukai. Invois jualan berulang juga mempunyai terma bayaran dalam hari.

## Cara transaksi dicipta

Transaksi berulang **tidak dicipta secara senyap**. Manager menunggu pengesahan anda, supaya tiada apa-apa yang dicatat ke dalam buku anda atau dihantar kepada pelanggan tanpa pengetahuan anda.

1. Apabila tarikh seterusnya sesuatu templat tiba, satu kiraan muncul di sebelah tab yang berkenaan, dan tab itu memaparkan notis bahawa ada transaksi berulang yang belum selesai.
2. Klik notis itu untuk melihat senarai yang belum selesai.
3. Tandakan yang hendak dicipta dan klik `Batch Create`.

Setiap dokumen:

- diberi tarikh mengikut tarikh yang dijadualkan,
- diberi nombor rujukan automatik yang seterusnya, dan
- menjadi dokumen biasa sejak itu. Menyuntingnya tidak mengubah templat.

Tarikh seterusnya templat itu kemudian bergerak ke hadapan sebanyak satu selang.

::: tip Mengejar yang tertinggal
Jika anda tidak membuka Manager selama tiga bulan, templat bulanan ketinggalan tiga tempoh. Setiap `Batch Create` mencipta satu tempoh, jadi ulanginya sehingga tiada lagi yang belum selesai.
:::

## Mengubah atau menghentikan

Pergi ke `Settings` → `Recurring Transactions`, buka templat itu dan suntingnya. Perubahan terpakai pada dokumen yang dicipta selepas itu. Untuk menghentikannya, tetapkan tarikh tamat atau padam templat itu. Dokumen yang sudah dicipta tidak terjejas.

Untuk melangkau satu tempoh, contohnya apabila pelanggan menangguhkan langganan selama sebulan, sunting templat itu dan anjakkan tarikh pengeluaran seterusnya ke tarikh berikutnya yang anda memang mahukan dokumen.

Untuk mengubah satu dokumen sahaja, cipta dokumen itu dahulu dan kemudian suntingnya.

## Perkara yang berubah sedikit

Jika amaunnya berubah setiap kali, seperti bil elektrik, transaksi berulang masih menjimatkan kerja: cipta transaksi itu daripada senarai yang belum selesai, kemudian sunting amaun pada dokumen.

## Idea

| Berulang | Untuk |
|---|---|
| Invois jualan | Sewa yang dikenakan kepada penyewa, yuran tetap, langganan, kontrak penyelenggaraan |
| Invois belian | Sewa, pajakan, ansuran insurans, langganan perisian |
| Bayaran | Bayaran balik pinjaman, arahan tetap |
| Penyata gaji | Kakitangan bergaji tetap |
| Catatan jurnal | Memindahkan bayaran prabayar ke perbelanjaan bulan demi bulan, akruan bulanan |
| Pemindahan antara akaun | Pemindahan tetap ke akaun simpanan atau akaun rizab cukai |

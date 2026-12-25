---
title: "Transaksi berulang"
description: "Siapkan faktur, tagihan, slip gaji, dan entri jurnal yang berulang, lalu buat setiap periode dengan beberapa klik."
sourceHash: "1a0ba54e5fab"
---
Sebagian transaksi sama setiap bulan: sewa, faktur jasa langganan tetap, gaji, angsuran pinjaman. Transaksi berulang adalah templat yang memiliki jadwal. Saat sebuah templat jatuh tempo, Manager mengingatkan Anda dan membuatkan dokumennya.

## Yang dapat berulang

Penawaran penjualan, pesanan penjualan, faktur penjualan, pesanan pembelian, faktur pembelian, penerimaan, pembayaran, transfer antar akun, slip gaji, dan entri jurnal. Masing-masing tersedia setelah tabnya diaktifkan.

## Membuat transaksi berulang

**Dari dokumen yang sudah ada** (paling mudah): buka dokumen dengan `View`, klik `Copy to`, lalu pilih `New Recurring Sales Invoice` atau padanannya. Manager menyalin isinya; Anda menambahkan jadwalnya.

**Dari awal:** buka `Settings` → `Recurring Transactions`, pilih jenisnya, lalu klik tombol `New Recurring …`.

### Jadwal

| Kolom isian | Arti |
|---|---|
| Tanggal terbit berikutnya | Tanggal yang akan tercantum pada dokumen berikutnya |
| `Every` | Seberapa sering: sejumlah bulan, minggu, atau hari. Untuk tahunan, gunakan 12 bulan |
| Hari dalam bulan | Untuk jadwal bulanan: hari yang sama setiap bulan, atau hari terakhir |
| Berakhir | `Until further notice`, atau pada suatu tanggal |

Bagian formulir selebihnya sama dengan dokumen biasa: pelanggan atau pemasok, baris, jumlah, kode pajak. Faktur penjualan berulang juga memuat termin pembayaran dalam hari.

## Cara pembuatannya

Transaksi berulang **tidak dibuat secara diam-diam**. Manager menunggu konfirmasi Anda, sehingga tidak ada yang dibukukan atau dikirim ke pelanggan tanpa sepengetahuan Anda.

1. Saat tanggal berikutnya sebuah templat tiba, sebuah angka muncul di samping tab terkait, dan tab itu menampilkan pemberitahuan bahwa ada transaksi berulang yang tertunda.
2. Klik pemberitahuan itu untuk melihat daftar yang tertunda.
3. Centang yang ingin dibuat lalu klik `Batch Create`.

Setiap dokumen:

- diberi tanggal sesuai jadwalnya,
- diberi nomor referensi otomatis berikutnya, dan
- menjadi dokumen biasa sejak saat itu. Menyuntingnya tidak mengubah templat.

Tanggal berikutnya pada templat kemudian maju satu interval.

::: tip Mengejar ketertinggalan
Jika Anda tidak membuka Manager selama tiga bulan, templat bulanan tertinggal tiga periode. Setiap `Batch Create` membuat satu periode, jadi ulangi sampai tidak ada lagi yang tertunda.
:::

## Mengubah atau menghentikan

Buka `Settings` → `Recurring Transactions`, buka templatnya, lalu sunting. Perubahan berlaku untuk dokumen yang dibuat sejak saat itu. Untuk menghentikannya, tetapkan tanggal berakhir atau hapus templatnya. Dokumen yang sudah dibuat tidak terpengaruh.

Untuk melewati satu periode, misalnya saat pelanggan menjeda langganan selama sebulan, sunting templat dan majukan tanggal terbit berikutnya ke tanggal berikutnya yang memang Anda inginkan dokumennya.

Untuk mengubah satu dokumen saja, buat dulu dokumennya lalu sunting dokumen itu.

## Hal-hal yang sedikit berubah-ubah

Jika jumlahnya berubah setiap kali, seperti tagihan listrik, transaksi berulang tetap menghemat pekerjaan: buat dari daftar yang tertunda, lalu sunting jumlah pada dokumennya.

## Gagasan

| Berulang | Untuk |
|---|---|
| Faktur penjualan | Sewa yang ditagihkan kepada penyewa, jasa langganan tetap, langganan, kontrak pemeliharaan |
| Faktur pembelian | Sewa, sewa guna usaha, angsuran asuransi, langganan perangkat lunak |
| Pembayaran | Angsuran pinjaman, perintah pembayaran rutin |
| Slip gaji | Pegawai bergaji tetap |
| Entri jurnal | Mengakui biaya dibayar di muka bulan demi bulan, akrual bulanan |
| Transfer antar akun | Transfer rutin ke rekening tabungan atau rekening cadangan pajak |

---
title: "Tanggal penguncian"
description: "Mencegah transaksi di periode yang sudah selesai ditambah, diubah, atau dihapus."
sourceHash: "39a4e0c0ca23"
---
Karena Manager menyusun laporan dari dokumen-dokumen Anda, mengubah dokumen lama berarti mengubah laporan lama. Hal itu membantu selama periodenya masih terbuka dan berbahaya setelah periodenya dilaporkan. Tanggal penguncian melindungi periode yang sudah selesai.

## Mengaturnya

1. Buka `Settings` → `Lock Date`.
2. Centang `Lock accounting periods`.
3. Masukkan hari terakhir periode yang ingin Anda lindungi di `Until`.
4. Klik `Update`.

Selama tanggal penguncian diatur, sebuah gembok muncul di bagian atas bisnis. Arahkan kursor ke gembok itu untuk melihat tanggalnya. Klik gembok itu untuk langsung membuka formulir `Lock Date`.

## Apa saja yang dicegah

Transaksi yang bertanggal **pada atau sebelum** tanggal penguncian tidak dapat:

- dibuat,
- dihapus, atau
- disunting dengan cara yang akan mengubah pembukuan.

Pada transaksi yang terkunci, Anda masih dapat memperbaiki hal-hal yang tidak memengaruhi angka, seperti deskripsi.

Tanggal penguncian juga mencegah:

- kurs dan biaya per unit persediaan yang bertanggal di periode terkunci,
- `Batch Delete` atas transaksi yang terkunci,
- baris rekening koran impor yang bertanggal pada atau sebelum tanggal penguncian, yang akan dilewati.

`Inventory Cost Correction` hanya menghitung ulang tanggal-tanggal setelah tanggal penguncian.

## Kapan memajukannya

| Kapan | Atur tanggal penguncian ke |
|---|---|
| Anda sudah menyampaikan SPT untuk suatu periode | Hari terakhir periode itu |
| Akuntan Anda sudah menyelesaikan laporan keuangan tahunan | Tanggal akhir tahun buku |
| Anda sudah menyelesaikan dan memeriksa satu bulan | Hari terakhir bulan itu, jika Anda menginginkan pengendalian bulan demi bulan |

## Mengubah periode yang terkunci

Jika Anda harus memperbaiki sesuatu di periode yang terkunci:

1. Buka `Settings` → `Lock Date` dan mundurkan tanggalnya, atau hapus centang pada kotaknya.
2. Lakukan perubahannya.
3. Atur kembali tanggal penguncian.

Selama penguncian dimatikan, gembok ditampilkan terbuka sebagai pengingat untuk menyalakannya kembali.

Tanggal penguncian adalah pengaman terhadap ketidaksengajaan, bukan penghalang keamanan: siapa pun yang dapat membuka pengaturan `Lock Date` dapat mengubahnya. Pada edisi server dan cloud, berikan izin itu hanya kepada orang yang memang berhak. Lihat [Pengguna dan izin](/admin/users-and-permissions/).

::: warning Pertimbangkan dulu sebelum membuka kunci
Jika angka-angka periode itu sudah disampaikan kepada otoritas pajak, bank, atau pemegang saham, perubahan berarti pembukuan tidak lagi cocok dengan apa yang dilaporkan. Sering kali lebih baik melakukan koreksi di periode berjalan dan mencatat alasannya.
:::

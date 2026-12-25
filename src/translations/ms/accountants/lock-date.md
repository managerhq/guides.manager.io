---
title: "Tarikh kunci"
description: "Halang transaksi dalam tempoh yang telah selesai daripada ditambah, diubah atau dipadam."
sourceHash: "39a4e0c0ca23"
---
Oleh sebab Manager menghasilkan laporannya daripada dokumen anda, mengubah dokumen lama akan mengubah laporan lama. Perkara itu berguna selagi sesuatu tempoh masih terbuka dan berbahaya sebaik sahaja tempoh itu telah dilaporkan. Tarikh kunci melindungi tempoh yang telah selesai.

## Tetapkannya

1. Pergi ke `Settings` → `Lock Date`.
2. Tandakan `Lock accounting periods`.
3. Masukkan hari terakhir tempoh yang ingin anda lindungi dalam `Until`.
4. Klik `Update`.

Ikon mangga muncul di bahagian atas perniagaan selagi tarikh kunci ditetapkan. Halakan penuding padanya untuk melihat tarikh itu. Klik ikon itu untuk terus ke borang `Lock Date`.

## Apa yang disekat

Transaksi yang bertarikh **pada atau sebelum** tarikh kunci tidak boleh:

- dicipta,
- dipadam, atau
- disunting dengan cara yang akan mengubah akaun.

Anda masih boleh membetulkan perkara yang tidak menjejaskan angka, seperti keterangan, pada transaksi yang dikunci.

Tarikh kunci juga menyekat:

- kadar tukaran dan kos seunit inventori yang bertarikh dalam tempoh yang dikunci,
- `Batch Delete` bagi transaksi yang dikunci,
- baris penyata bank yang diimport dan bertarikh pada atau sebelum tarikh kunci, yang akan dilangkau.

`Inventory Cost Correction` hanya mengira semula tarikh selepas tarikh kunci.

## Bila perlu menganjakkannya

| Bila | Tetapkan tarikh kunci kepada |
|---|---|
| Anda telah mengemukakan penyata cukai bagi sesuatu tempoh | Hari terakhir tempoh itu |
| Akauntan anda telah menyiapkan akaun tahun itu | Tarikh akhir tahun |
| Anda telah menyiapkan dan menyemak sesuatu bulan | Hari terakhir bulan itu, jika anda mahukan kawalan bulan demi bulan |

## Mengubah tempoh yang dikunci

Jika anda mesti membetulkan sesuatu dalam tempoh yang dikunci:

1. Pergi ke `Settings` → `Lock Date` dan undurkan tarikh itu, atau buang tanda pada kotak itu.
2. Buat perubahan itu.
3. Tetapkan semula tarikh kunci.

Selagi kunci dimatikan, mangga itu dipaparkan terbuka, sebagai peringatan untuk menghidupkannya semula.

Tarikh kunci ialah perlindungan daripada kesilapan tidak sengaja, bukan benteng keselamatan: sesiapa yang boleh membuka tetapan `Lock Date` boleh mengubahnya. Pada edisi pelayan dan edisi awan, berikan kebenaran itu hanya kepada orang yang sepatutnya memilikinya. Lihat [Pengguna dan kebenaran](/admin/users-and-permissions/).

::: warning Fikir dahulu sebelum membuka kunci
Jika angka bagi tempoh itu sudah dihantar kepada pihak berkuasa cukai, bank atau pemegang saham, sebarang perubahan bermakna buku tidak lagi sepadan dengan apa yang telah dilaporkan. Selalunya lebih baik membuat pembetulan dalam tempoh semasa dan mencatatkan sebabnya.
:::

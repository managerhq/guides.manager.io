---
title: "Cukai pada transaksi"
description: "Meletakkan kod cukai pada baris, amaun termasuk cukai dan tidak termasuk cukai, dan bagaimana kotak semaknya berbeza antara dokumen."
sourceHash: "faf4d62d41a2"
---
Setelah anda mempunyai sekurang-kurangnya satu [kod cukai](/tax/tax-codes/), lajur `Tax Code` muncul pada baris transaksi anda. Pilih kod pada sesuatu baris dan Manager mengira cukai bagi baris itu.

## Termasuk atau tidak termasuk cukai

Harga boleh dinyatakan **sebelum** cukai (“100 campur cukai”) atau **termasuk** cukai (“110 termasuk cukai”). Anda memberitahu Manager jenis nombor yang anda taip.

<div data-widget="tax"></div>

Pengiraannya, bagi amaun 110 pada kadar 10%:

| Anda taip | Maksud | Cukai | Bersih | Jumlah |
|---|---|--:|--:|--:|
| 110, tidak termasuk cukai | 110 sebelum cukai | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, termasuk cukai | 110 termasuk cukai | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Cukai dikira dan dibundarkan pada setiap baris.

## Kotak semaknya berbeza pada dokumen yang berbeza

Perkara ini sering mengelirukan orang.

| Dokumen | Amaun dianggap | Untuk mengubahnya, tandakan |
|---|---|---|
| Sebut harga jualan, pesanan jualan dan invois jualan; nota kredit | **Tidak termasuk** cukai | `Amounts are tax inclusive` |
| Sebut harga belian, pesanan belian dan invois belian; nota debit | **Tidak termasuk** cukai | `Amounts are tax inclusive` |
| Tuntutan perbelanjaan | **Tidak termasuk** cukai | `Amounts are tax inclusive` |
| Resit dan bayaran | **Termasuk** cukai | `Amounts are tax exclusive` |
| Catatan jurnal | **Termasuk** cukai, sentiasa | – |

Sebabnya: invois biasanya disusun daripada harga sebelum cukai. Resit atau bayaran pula bermula daripada amaun yang benar-benar bergerak di bank, yang sudah termasuk cukai.

Jika anda sentiasa bekerja dengan satu cara, tetapkan kotak semak itu dalam `Form Defaults` untuk tab tersebut.

::: warning Harga item tidak ditukar
Harga jualan atau harga belian yang disimpan pada item inventori atau item bukan inventori diisi seadanya. Menandakan atau mengosongkan kotak semak itu tidak mengiranya semula. Tentukan sama ada harga item anda termasuk cukai, dan tetapkan kotak semak supaya sepadan.
:::

## Apa yang dicatat

Amaun bersih masuk ke akaun pada baris itu. Cukainya masuk ke akaun kod cukai, biasanya `Tax payable`.

Jualan 100 campur cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima | 110.00 | |
| Jualan | | 100.00 |
| Cukai berbayar | | 10.00 |

Belian 100 campur cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Pembaikan | 100.00 | |
| Cukai berbayar | 10.00 | |
| Akaun belum bayar | | 110.00 |

Selepas kedua-duanya, `Tax payable` bernilai sifar: anda mengutip 10 dan membayar 10.

## Baris yang tidak patut diberi kod cukai

- **Membayar invois.** Baris resit atau bayaran ke `Accounts receivable` atau `Accounts payable` tiada kod cukai. Cukainya sudah diuruskan pada invois.
- **Wang yang bukan jualan atau belian:** pemindahan, pinjaman, wang pemilik, upah.
- **Membayar pihak berkuasa cukai.** Itu ialah bayaran ke `Tax payable` tanpa kod cukai.
- **Belian yang cukainya tidak boleh anda tuntut.** Masukkan amaun penuh tanpa kod cukai, supaya cukai itu menjadi sebahagian daripada kos.

## Perbelanjaan yang sebahagiannya peribadi

Apabila sebahagian daripada sesuatu belian adalah untuk kegunaan peribadi pemilik, cukai atas bahagian itu biasanya tidak boleh dituntut. Pecahkan belian itu kepada dua baris: bahagian perniagaan dengan kod cukai, dan bahagian peribadi, termasuk cukainya, tanpa kod cukai dan dicatat kepada pemilik.

::: example Bahan api 110 termasuk cukai 10%, separuh daripadanya peribadi
Dimasukkan pada bayaran, yang amaunnya termasuk cukai:

| Baris | Akaun | Jumlah | Kod cukai |
|---|---|--:|---|
| Bahagian perniagaan | Perbelanjaan kenderaan bermotor | 55.00 | GST 10% |
| Bahagian peribadi | Akaun modal pemilik, sebagai ambilan | 55.00 | Tiada |

| Akaun | Debit | Kredit |
|---|--:|--:|
| Perbelanjaan kenderaan bermotor | 50.00 | |
| Cukai berbayar | 5.00 | |
| Akaun modal (pemilik) | 55.00 | |
| Baki & baki setara | | 110.00 |

Hanya 5 daripada cukai 10 itu dituntut, dan laporan cukai menunjukkan belian sebanyak 50.
:::

Pecahan yang sama boleh digunakan pada invois belian atau tuntutan perbelanjaan. Tanya akauntan anda bahagian yang dibenarkan.

## Cukai pada catatan jurnal

Jika sesuatu baris catatan jurnal patut dipaparkan dalam laporan cukai, berikan kod cukai kepadanya. Amaunnya dianggap termasuk cukai, dan Manager mengasingkan cukainya. Gunakan `For tax purposes, this is` untuk menyatakan sama ada baris itu dikira sebagai jualan atau belian.

## Kadar bercampur pada satu dokumen

Setiap baris mempunyai kod cukainya sendiri, jadi satu invois boleh mencampurkan baris berkadar standard, berkadar dikurangkan dan berkadar sifar.

## Lajur cukai pada dokumen bercetak

Tandakan `Show tax amount column` pada dokumen untuk mencetak cukai bagi setiap baris. Jumlah bagi setiap kod cukai dicetak di bahagian bawah.

## Cukai asas tunai

Jika anda melaporkan cukai apabila anda dibayar, bukan apabila anda mengeluarkan invois, anda tetap memasukkan semuanya dengan cara yang sama. Pilih `Cash basis` sebagai `Accounting method` pada laporan cukai. Lihat [Laporan cukai](/tax/tax-reports/).

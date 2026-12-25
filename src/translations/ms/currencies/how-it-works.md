---
title: "Cara pelbagai mata wang berfungsi"
description: "Idea di sebalik mata wang asing dalam Manager, dengan invois dalam euro yang boleh anda cuba sendiri."
sourceHash: "e65e509fb28f"
---
Jika anda hanya berurusan dalam satu mata wang, langkau bahagian ini. Jika anda mempunyai akaun bank dalam mata wang lain, atau pelanggan atau pembekal yang menginvois dan membayar dalam mata wang lain, teruskan membaca.

## Tiga idea

### 1. Satu mata wang asas

Buku anda disimpan dalam satu mata wang, iaitu **mata wang asas** anda. Setiap laporan menggunakannya. Apa-apa amaun dalam mata wang lain ditukar kepada mata wang asas untuk buku.

### 2. Baki yang wujud dalam mata wang asing

Sesetengah perkara mempunyai baki yang sebenarnya dalam mata wang lain: akaun bank euro menyimpan euro, dan pelanggan yang anda invois dalam euro berhutang euro kepada anda. Manager menyimpan **amaun asing** dan **nilainya dalam mata wang asas** secara bersebelahan.

Yang berikut boleh menggunakan mata wang asing:

- akaun bank dan tunai
- pelanggan
- pembekal
- pekerja
- akaun khas

Yang lain sentiasa dalam mata wang asas: akaun pendapatan dan perbelanjaan anda, inventori, aset tetap, akaun modal dan akaun kunci kira-kira yang lain.

### 3. Kadar tukaran berubah, maka nilai pun berubah

Satu euro yang terhutang kepada anda bernilai bilangan dolar yang berbeza setiap hari. Maka:

- Apabila sesuatu transaksi berlaku, transaksi itu ditukar pada **kadar hari itu** dan nilai asasnya ditetapkan.
- Apabila anda melihat laporan, apa-apa baki asing yang masih terbuka ditunjukkan pada **kadar terkini pada atau sebelum tarikh laporan**.
- Perbezaannya ialah **keuntungan atau kerugian tukaran asing**.

Manager melakukan penilaian semula itu dengan sendirinya, setiap kali laporan dibuka. Anda tidak perlu mencatatkannya.

## Cuba sendiri

Buku anda dalam dolar AS. Anda menginvois seorang pelanggan sebanyak 1,000 euro. Contoh ini bermula dengan dua kadar tukaran: pada hari anda menginvois dan pada hari anda dibayar. Ubah kadar-kadar itu.

Kemudian gunakan butang “+ Tambah” di bahagian atas contoh untuk menambah laporan akhir bulan di antaranya, dan selepas itu invois yang kekal belum dibayar.

<div data-widget="currency"></div>

Perkara yang boleh dicuba:

- Tetapkan kedua-dua kadar supaya sama. Tiada keuntungan atau kerugian.
- Naikkan kadar pada hari bayaran. Euro itu bertukar menjadi lebih banyak dolar daripada yang anda rekodkan sebagai jualan: keuntungan.
- Dengan laporan akhir bulan ditambah, naikkan kadar akhir Januari. Hutang itu bernilai lebih banyak dolar: keuntungan muncul pada bulan Januari, walaupun belum ada apa-apa yang dibayar. Itulah keuntungan **belum terealisasi**.
- Ubah kadar pada hari bayaran sekali lagi. Sebaik sahaja pelanggan membayar, keuntungan itu ditetapkan oleh amaun yang benar-benar diterima. Itulah keuntungan **terealisasi**.
- Dengan invois belum dibayar ditambah, buang tanda pada `The customer pays in February`. Hutang itu kekal terbuka dan terus dinilai semula.

## Contoh yang sama dalam angka

| Tarikh | Peristiwa | Kadar (1 EUR =) | Dalam buku |
|---|---|--:|---|
| 10 Jan | Invois 1,000 EUR | 1.10 USD | Akaun belum terima dan jualan sebanyak 1,100 USD |
| 31 Jan | Akhir bulan | 1.12 USD | Akaun belum terima ditunjukkan pada 1,120 USD. Keuntungan Januari: 20 |
| 15 Feb | Pelanggan membayar; bank anda menukarnya kepada 1,150 USD | 1.15 USD | Bank bertambah 1,150 USD. Akaun belum terima dilangsaikan. Keuntungan Februari: 30 |

Jumlah keuntungan: 50, iaitu 1,150 yang diterima tolak 1,100 yang direkodkan sebagai jualan.

## Siapa yang menentukan mata wang dokumen

Pada kebanyakan dokumen, anda tidak memilih mata wang. Mata wangnya mengikut untuk siapa atau untuk apa dokumen itu dibuat.

| Dokumen | Mata wangnya ialah mata wang |
|---|---|
| Sebut harga, pesanan dan invois jualan; nota kredit | Pelanggan |
| Sebut harga, pesanan dan invois belian; nota debit | Pembekal |
| Resit, bayaran | Akaun bank atau tunai |
| Penyata gaji | Pekerja |
| Catatan jurnal, tuntutan perbelanjaan | Anda memilihnya pada borang |

Jadi untuk menginvois seseorang dalam euro, jadikan dia pelanggan euro.

## Ke mana perginya keuntungan dan kerugian

Ke satu akaun dalam penyata untung rugi: `Foreign exchange gains (losses)`. Manager menambahnya apabila anda mencipta mata wang asing yang pertama.

## Apa yang perlu anda lakukan

1. Tetapkan mata wang asas anda dan tambah mata wang asing. Lihat [Sediakan mata wang](/currencies/setup/).
2. Masukkan kadar tukaran dengan kerap: sekurang-kurangnya pada setiap akhir bulan dan akhir tahun.
3. Tetapkan mata wang pada akaun bank, pelanggan dan pembekal.
4. Masukkan transaksi seperti biasa. Lihat [Transaksi mata wang asing](/currencies/transactions/).

Cara memahami angka keuntungan dan kerugian diterangkan dalam [Keuntungan dan kerugian mata wang](/currencies/gains-and-losses/).

---
title: "Cara kerja multi-mata uang"
description: "Gagasan di balik valuta asing di Manager, dengan faktur dalam euro yang dapat Anda coba-coba."
sourceHash: "e65e509fb28f"
---
Jika Anda hanya bertransaksi dalam satu mata uang, lewati bagian ini. Jika Anda memiliki rekening bank dalam mata uang lain, atau pelanggan atau pemasok yang menagih dan membayar dalam mata uang lain, lanjutkan membaca.

## Tiga gagasan

### 1. Satu mata uang dasar

Pembukuan Anda diselenggarakan dalam satu mata uang, yaitu **mata uang dasar** Anda. Setiap laporan disajikan dalam mata uang itu. Setiap jumlah dalam mata uang lain dikonversi ke mata uang dasar untuk pembukuan.

### 2. Saldo yang hidup dalam mata uang asing

Sebagian hal memiliki saldo yang sebenarnya dalam mata uang lain: rekening bank euro berisi euro, dan pelanggan yang Anda tagih dalam euro berutang euro kepada Anda. Manager menyimpan **jumlah valuta asing** dan **nilainya dalam mata uang dasar** secara berdampingan.

Yang dapat bermata uang asing:

- akun bank dan kas
- pelanggan
- pemasok
- pegawai
- akun spesial

Selebihnya selalu dalam mata uang dasar: akun pendapatan dan beban Anda, persediaan, aset tetap, akun modal, dan akun neraca lainnya.

### 3. Kurs berubah, maka nilai pun berubah

Satu euro yang menjadi piutang Anda bernilai jumlah dolar yang berbeda setiap hari. Maka:

- Ketika transaksi terjadi, transaksi itu dikonversi dengan **kurs hari itu** dan nilainya dalam mata uang dasar ditetapkan.
- Ketika Anda melihat laporan, setiap saldo valuta asing yang masih terbuka ditampilkan dengan **kurs terakhir pada atau sebelum tanggal laporan**.
- Selisihnya adalah **keuntungan atau kerugian selisih kurs**.

Manager melakukan revaluasi itu dengan sendirinya, setiap kali laporan dibuka. Anda tidak pernah membukukannya.

## Cobalah

Pembukuan Anda dalam dolar AS. Anda menagih seorang pelanggan 1,000 euro. Contoh ini dimulai dengan dua kurs: pada hari Anda menerbitkan faktur dan pada hari Anda dibayar. Geserlah keduanya.

Kemudian gunakan tombol “+ Tambah” di bagian atas contoh untuk menambahkan laporan akhir bulan di antaranya, dan setelah itu faktur yang tetap belum dibayar.

<div data-widget="currency"></div>

Hal-hal yang dapat dicoba:

- Samakan kedua kurs. Tidak ada keuntungan atau kerugian.
- Naikkan kurs pembayaran. Euro itu berubah menjadi lebih banyak dolar daripada yang Anda catat sebagai penjualan: keuntungan.
- Dengan laporan akhir bulan ditambahkan, naikkan kurs akhir Januari. Piutang itu bernilai lebih banyak dolar: keuntungan muncul di bulan Januari, padahal belum ada yang dibayar. Itulah keuntungan yang **belum terealisasi**.
- Ubah lagi kurs pembayaran. Begitu pelanggan membayar, keuntungan ditetapkan oleh jumlah yang benar-benar masuk. Itulah keuntungan yang **terealisasi**.
- Dengan faktur yang belum dibayar ditambahkan, hapus centang `The customer pays in February`. Piutang itu tetap terbuka dan terus direvaluasi.

## Contoh yang sama dalam angka

| Tanggal | Kejadian | Kurs (1 EUR =) | Di pembukuan |
|---|---|--:|---|
| 10 Jan | Faktur 1,000 EUR | 1.10 USD | Piutang dan penjualan sebesar 1,100 USD |
| 31 Jan | Akhir bulan | 1.12 USD | Piutang ditampilkan sebesar 1,120 USD. Keuntungan Januari: 20 |
| 15 Feb | Pelanggan membayar; bank Anda mengonversinya menjadi 1,150 USD | 1.15 USD | Bank naik 1,150 USD. Piutang lunas. Keuntungan Februari: 30 |

Total keuntungan: 50, yaitu 1,150 yang diterima dikurangi 1,100 yang dicatat sebagai penjualan.

## Siapa yang menentukan mata uang dokumen

Pada sebagian besar dokumen Anda tidak memilih mata uang. Mata uangnya mengikuti untuk siapa atau untuk apa dokumen itu dibuat.

| Dokumen | Mata uangnya adalah mata uang |
|---|---|
| Penawaran, pesanan, dan faktur penjualan; nota kredit | Pelanggan |
| Penawaran, pesanan, dan faktur pembelian; nota debit | Pemasok |
| Penerimaan, pembayaran | Akun bank atau kas |
| Slip gaji | Pegawai |
| Entri jurnal, klaim pengeluaran | Anda memilihnya di formulir |

Jadi, untuk menagih seseorang dalam euro, jadikan ia pelanggan bermata uang euro.

## Ke mana keuntungan dan kerugian dicatat

Ke satu akun di laporan laba rugi: `Foreign exchange gains (losses)`. Manager menambahkannya saat Anda membuat mata uang asing pertama Anda.

## Yang perlu Anda lakukan

1. Tetapkan mata uang dasar Anda dan tambahkan mata uang asing. Lihat [Mengatur mata uang](/currencies/setup/).
2. Masukkan kurs secara teratur: sedikitnya pada setiap akhir bulan dan akhir tahun.
3. Tandai rekening bank, pelanggan, dan pemasok dengan mata uangnya.
4. Masukkan transaksi seperti biasa. Lihat [Transaksi valuta asing](/currencies/transactions/).

Cara memahami angka keuntungan dan kerugian dibahas di [Keuntungan dan kerugian selisih kurs](/currencies/gains-and-losses/).

---
title: "Mengatur mata uang"
description: "Tetapkan mata uang dasar, tambahkan mata uang asing, dan masukkan kurs."
sourceHash: "679d68fe80f9"
---
Pengaturan mata uang ada di `Settings` → `Currencies`. Ada tiga bagian: `Base Currency`, `Foreign Currencies`, dan `Exchange Rates`.

## Mata uang dasar

Mata uang yang dipakai untuk pembukuan dan laporan Anda. Biasanya mata uang negara tempat Anda beroperasi dan membayar pajak.

Buka `Base Currency` lalu isi:

| Kolom isian | Contoh |
|---|---|
| `Code` | USD |
| `Name` | Dolar AS |
| Simbol sebelum jumlah | $ |
| Simbol setelah jumlah | (kosong) |
| Angka desimal | 2 |

::: warning Tetapkan satu kali saja
Pilih mata uang dasar sebelum Anda memasukkan transaksi dan jangan mengubahnya setelah itu. Mengubah kode atau jumlah angka desimal di kemudian hari tidak mengonversi jumlah apa pun.
:::

## Mata uang asing

Buka `Foreign Currencies` lalu klik `New Foreign Currency` untuk setiap mata uang yang Anda pakai bertransaksi. Kolom isiannya sama dengan mata uang dasar.

Tandai mata uang sebagai `Inactive` saat Anda berhenti memakainya.

Menambahkan mata uang asing pertama membuat akun `Foreign exchange gains (losses)` dan memunculkan kolom isian mata uang pada rekening bank, pelanggan, pemasok, pegawai, dan akun spesial.

## Kurs

Buka `Exchange Rates` lalu klik `New Exchange Rate`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Tanggal mulai berlakunya kurs |
| `Currency` | Mata uang asingnya |
| `Exchange rate` | Berapa unit mata uang dasar nilai satu unit mata uang asing itu |

Formulirnya berbunyi, misalnya, `1 EUR = [ ] USD`. Jika kurs yang Anda miliki arahnya terbalik, gunakan tombol di samping kolom isian untuk membaliknya, sehingga berbunyi `1 USD = [ ] EUR`.

### Bagaimana kurs digunakan

- Kurs berlaku **sejak tanggalnya sampai kurs berikutnya** yang Anda masukkan untuk mata uang itu. Anda tidak memerlukan kurs untuk setiap hari.
- Ketika sebuah dokumen memerlukan kurs, Manager mengambil kurs terbaru pada atau sebelum tanggal dokumen.
- Ketika sebuah laporan menilai saldo valuta asing, laporan itu mengambil kurs terbaru pada atau sebelum tanggal laporan.

### Seberapa sering memasukkan kurs

| Situasi Anda | Masukkan kurs |
|---|---|
| Segelintir transaksi valuta asing dalam setahun | Pada tanggal setiap transaksi, dan pada akhir tahun |
| Perdagangan luar negeri yang rutin | Sedikitnya sebulan sekali, pada akhir bulan |
| Saldo bank valuta asing yang berpengaruh pada hasil usaha Anda | Setiap kali Anda menyusun laporan |

Selalu masukkan kurs untuk **tanggal akhir tahun** Anda, agar neraca menilai saldo valuta asing dengan kurs penutup.

::: warning Kurs yang tidak ada berarti 1
Jika Manager sama sekali tidak menemukan kurs untuk suatu mata uang, Manager memakai 1: satu euro dihitung sebagai satu dolar. Tidak ada peringatan apa pun. Jika suatu saldo valuta asing tampak sangat keliru, periksa apakah mata uang itu memiliki kurs.
:::

### Mengambil kurs secara otomatis

Buka `Settings` → `Web Services` lalu aktifkan layanan kurs. Tombol muat ulang kemudian muncul di samping kolom isian kurs, yang mengambil kurs untuk tanggal tersebut.

### Memeriksa kurs pada dokumen

Setiap dokumen menyimpan kurs yang dipakai saat dokumen itu disimpan. Daftar `Exchange Rates` memiliki kolom `Transactions` yang menunjukkan berapa transaksi yang jatuh dalam periode setiap kurs. Klik angka itu untuk membandingkan kurs setiap transaksi dengan kurs di tabel, dan untuk memperbaruinya sekaligus jika Anda terlambat memasukkan kurs.

## Menandai siapa dan apa yang bermata uang asing

Pada masing-masing catatan berikut, pilih mata uangnya di kolom isian `Currency`:

- [Akun bank dan kas](/banking/bank-accounts/)
- [Pelanggan](/sales/customers/)
- [Pemasok](/purchases/suppliers/)
- [Pegawai](/payroll/employees/)
- [Akun spesial](/assets/special-accounts/)

Kosongkan untuk mata uang dasar.

::: warning Pilih mata uang sebelum transaksi pertama
Tetapkan mata uang pelanggan, pemasok, atau rekening bank saat Anda membuatnya. Mengubahnya di kemudian hari membuat setiap jumlah yang sudah ada pada catatan itu ditafsirkan ulang sebagai jumlah dalam mata uang yang baru.
:::

Pelanggan yang ditagih dalam dua mata uang memerlukan dua catatan pelanggan, satu untuk setiap mata uang.

## Saldo awal

Jika Anda memulai dengan saldo valuta asing, masukkan kurs untuk setiap mata uang di `Settings` → `Starting Balances` → `Exchange Rates`. Kurs itu mengonversi saldo awal valuta asing dan menjadi kurs yang dipakai sampai Anda memasukkan kurs bertanggal. Lihat [Saldo awal](/accountants/starting-balances/).

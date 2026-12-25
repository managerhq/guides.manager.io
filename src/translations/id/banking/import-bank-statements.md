---
title: "Mengimpor rekening koran"
description: "Unduh berkas rekening koran dari bank Anda, impor, lalu ubah baris-barisnya menjadi penerimaan dan pembayaran yang terkategori."
---
Alih-alih mengetik setiap penerimaan dan pembayaran, Anda dapat mengunduh berkas dari bank dan membiarkan Manager membuatnya. Setelah itu Anda memberi tahu Manager untuk apa masing-masing transaksi itu.

## 1. Mengunduh berkas dari bank

Di layanan perbankan daring Anda, cari "ekspor" atau "unduh transaksi". Pilih salah satu format berikut jika tersedia:

| Format | Ekstensi berkas | Catatan |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Andal |
| QIF | `.qif` | Andal |
| MT940 | `.sta`, `.swi`, `.940` | Andal |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Andal |
| IIF | `.iif` | Andal |
| CSV | `.csv` | Berfungsi jika berkas memiliki baris judul. Lihat di bawah |

Rekening koran berformat PDF tidak dapat diimpor.

### Jika Anda memakai CSV

Berkas CSV adalah tabel sederhana, dan setiap bank menyusunnya secara berbeda. Manager memerlukan:

- Baris pertama yang berisi judul kolom.
- Kolom tanggal, dengan judul misalnya ``Date`` atau ``Transaction Date``.
- Kolom jumlah, dengan judul misalnya ``Amount``. Atau dua kolom, ``Debit`` dan ``Credit``.
- Secara opsional ``Description``, ``Payee``, dan ``Reference``.

Jika berkas dari bank Anda memiliki judul kolom yang berbeda, buka berkas itu di aplikasi lembar kerja, ganti nama judul kolomnya, lalu simpan kembali sebagai CSV.

Berkas CSV tidak menyebutkan apakah 03/04 berarti 3 April atau 4 Maret. Manager menyimpulkannya dari semua tanggal di dalam berkas. Berkas yang hanya mencakup dua belas hari pertama suatu bulan tidak memberinya petunjuk apa pun, jadi periksa tanggal-tanggalnya setelah mengimpor berkas seperti itu. Gunakan CSV hanya jika bank Anda tidak menyediakan format lain.

## 2. Mengimpor

1. Buka `Bank and Cash Accounts`.
2. Klik `Import bank statement`.
3. Pilih rekening bank dan berkasnya. Klik `Next`.
4. Manager menampilkan ringkasan: saldo sebelum dan sesudah, berapa transaksi yang akan diimpor, dan berapa yang dikenalinya sebagai sudah pernah diimpor.
5. Klik `Import`.

Anda juga dapat memulainya dari dalam sebuah akun: klik `Cleared balance` akun itu, lalu `Import bank statement`. Akunnya sudah langsung terpilih.

Uang masuk menjadi penerimaan. Uang keluar menjadi pembayaran. Masing-masing dibuat tanpa akun, sehingga berstatus **tak terkategori**.

Setiap transaksi membawa tanggal, keterangan, dan referensi dari rekening koran, dan dianggap kliring pada tanggal transaksinya sendiri. Siapa yang membayar, atau siapa yang dibayar, dibiarkan kosong, karena rekening koran tidak menyebutkan apakah sebuah nama adalah pelanggan, pemasok, atau bukan keduanya. Isi `Paid by` atau `Payee` dengan aturan bank, atau dengan menyunting transaksinya.

### Rekening koran yang tumpang-tindih tetap aman

Jika sebuah baris di dalam berkas memiliki tanggal dan jumlah yang sama dengan transaksi yang sudah kliring di rekening bank itu, Manager menganggapnya sudah pernah diimpor dan melewatinya. Jadi Anda dapat mengunduh "30 hari terakhir" setiap minggu tanpa menimbulkan duplikat.

Pengujian yang sama, meskipun jarang, dapat melewati baris yang bukan duplikat. Jika dua transaksi berbeda dengan jumlah yang sama kliring pada hari yang sama dan salah satunya sudah Anda masukkan sendiri, Manager tidak dapat mengetahui yang mana dari keduanya yang dimaksud oleh baris-baris di berkas. Periksa jumlah transaksi yang dikenali sebagai sudah pernah diimpor sebelum Anda mengeklik `Import`, lalu bandingkan `Cleared balance` dengan rekening koran sesudahnya.

### Tanggal penguncian

Baris yang bertanggal pada atau sebelum [tanggal penguncian](/accountants/lock-date/) dilewati.

## 3. Mengategorikan

Setelah impor, tabulasi `Bank and Cash Accounts` menampilkan jumlah transaksi di bawah `Uncategorized Receipts` dan `Uncategorized Payments`. Sampai Anda menanganinya, nilainya berada di akun `Suspense`.

Klik salah satu angka itu. Manager menampilkan daftar transaksi tak terkategori untuk akun tersebut.

Untuk setiap baris ada tiga kemungkinan:

| Situasi | Yang dilakukan |
|---|---|
| Ada aturan bank yang cocok | Manager menampilkan akun yang disarankan aturan itu. Centang barisnya |
| Tidak ada aturan yang cocok dan transaksi sejenis akan datang lagi | Buat aturan dari baris itu. Aturan langsung terisi dengan keterangan baris tersebut. Lihat [Aturan bank](/banking/bank-rules/) |
| Transaksi sekali saja | Buka transaksinya dengan `Edit` lalu pilih akunnya |

Setelah Anda mencentang baris-baris yang sarannya benar, klik `Batch Update`. Manager menerapkan akun yang disarankan ke semuanya sekaligus.

Ulangi untuk pembayaran.

## 4. Menangani baris khusus

Sebagian baris bukan pendapatan atau beban biasa.

| Baris di rekening koran | Cara mengategorikannya |
|---|---|
| Pelanggan membayar faktur | `Accounts receivable` → pelanggannya. Biarkan fakturnya pada pilihan otomatis, atau pilih sendiri |
| Anda membayar faktur pemasok | `Accounts payable` → pemasoknya |
| Transfer ke atau dari akun Anda yang lain | `Inter Account Transfers`. Lihat [Transfer antar akun](/banking/transfers/) |
| Gaji yang dibayarkan | `Employee clearing account` → pegawainya |
| Prive atau setoran modal pemilik | `Capital Accounts` → pemiliknya |
| Satu setoran yang mencakup beberapa faktur | Sunting penerimaannya dan tambahkan satu baris untuk setiap faktur |

::: warning Jangan mencatatnya dua kali
Jika Anda sudah memasukkan sendiri penerimaan untuk pembayaran pelanggan, lalu pembayaran yang sama datang lewat impor dengan tanggal yang berbeda, pembayaran itu akan tercatat dua kali. Untuk satu akun, pilih salah satu: memasukkan pembayaran sendiri atau mengandalkan impor. Jika Anda melakukan keduanya, pastikan tanggal kliring dan jumlah transaksi yang Anda masukkan sendiri sama dengan rekening koran, sehingga Manager mengenali barisnya sebagai sudah pernah diimpor.
:::

::: tip Impor menghemat pengetikan, bukan pemeriksaan
Baca kembali apa yang diimpor dan bagaimana semuanya dikategorikan. Sebuah aturan dapat cocok dengan transaksi yang tidak terpikirkan oleh Anda saat menulisnya.
:::

## 5. Memeriksa saldo

Setelah mengategorikan, bandingkan `Cleared balance` akun itu dengan saldo akhir di rekening koran Anda. Keduanya seharusnya sama. Kemudian catat secara resmi dengan [rekonsiliasi bank](/banking/reconciliation/).

## Membatalkan impor

Jika Anda mengimpor berkas yang salah atau ke akun yang salah, buka `History` di kanan atas bisnis dan batalkan impor dari sana. Atau gunakan `Batch Delete` di tabulasi `Receipts` dan `Payments` untuk menghapus transaksi yang dibuatnya.

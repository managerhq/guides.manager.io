---
title: "Transfer antar akun"
description: "Pindahkan uang di antara akun bank dan kas Anda sendiri tanpa membuatnya tampak seperti pendapatan atau beban."
sourceHash: "5e8de1d3eefe"
---
Memindahkan uang dari satu akun Anda ke akun Anda yang lain tidak membuat bisnis lebih kaya atau lebih miskin. Perpindahan itu tidak boleh muncul sebagai pendapatan di satu akun dan beban di akun lainnya. Manager memiliki dokumen untuk itu: transfer antar akun.

Transfer yang umum:

- Menyetorkan uang tunai dari laci kas ke bank
- Mengisi kembali kas kecil
- Memindahkan uang ke rekening tabungan
- Melunasi kartu kredit
- Memindahkan dana antara rekening valuta asing dan rekening utama Anda

## Mencatat transfer

Aktifkan `Inter Account Transfers` melalui `Customize`. Buka tab itu lalu klik `New Inter Account Transfer`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Hari uang berpindah |
| `Reference` | Opsional |
| `Description` | Opsional |
| `Paid from` | Akun asal uang |
| `Amount` | Berapa besarnya |
| `Received in` | Akun tujuan uang |

Jika salah satu akun dapat memiliki transaksi tertunda, setiap sisi memiliki kolom isian `Cleared` sendiri, karena uang bisa saja keluar dari satu bank pada hari Senin dan baru sampai di bank lainnya pada hari Rabu.

Klik `Create`. Satu akun turun dan akun lainnya naik sebesar jumlah yang sama.

Transfer tidak muncul di tab `Receipts` atau `Payments`. Anda melihatnya di tab `Inter Account Transfers` dan di daftar transaksi masing-masing dari kedua akun itu.

Mencatat transfer tidak memindahkan uang apa pun. Anda tetap harus melakukan transfernya di bank, atau membawa uang tunainya.

## Transfer antar mata uang

Jika kedua akun memiliki mata uang yang berbeda, `Amount` kedua muncul di samping `Received in`. Masukkan jumlah yang keluar dari akun pertama dan jumlah yang masuk ke akun kedua. Kurs yang diberikan bank kepada Anda tersirat dari kedua jumlah itu.

Jika kedua akun bermata uang asing dan berbeda satu sama lain, kolom isian `Exchange rate` juga muncul agar Manager dapat menilai transfer itu dalam mata uang dasar Anda. Lihat [Transaksi valuta asing](/currencies/transactions/).

## Transfer dan rekening koran yang diimpor

Ketika Anda mengimpor rekening koran untuk kedua akun, sebuah transfer muncul dua kali: sebagai pembayaran di rekening koran akun yang satu dan sebagai penerimaan di rekening koran akun lainnya. Jika Anda mengategorikan yang satu sebagai beban dan yang lain sebagai pendapatan, keduanya salah.

Kategorikan keduanya ke akun `Inter Account Transfers` dan, pada masing-masing, pilih rekening bank yang satunya:

| Baris hasil impor | Akun | Lalu pilih |
|---|---|---|
| Pembayaran 2,000 dari rekening utama | `Inter Account Transfers` | Rekening tabungan |
| Penerimaan 2,000 ke rekening tabungan | `Inter Account Transfers` | Rekening utama |

Keduanya saling menghapus. `Inter Account Transfers` adalah akun perantara: uang hanya melewatinya dan saldonya seharusnya berakhir di nol.

Jika Anda hanya mengimpor rekening koran untuk salah satu dari kedua akun itu, catat transfernya sendiri sebagai transfer antar akun dan lewati baris hasil impornya. Kalau tidak, akun yang lain tidak akan pernah menerima sisinya.

::: warning Ada saldo di Transfer Antar Akun
Jika `Inter Account Transfers` menampilkan saldo di tab `Summary`, satu sisi dari suatu transfer belum ada: sebuah pembayaran dikategorikan ke sana tetapi penerimaan pasangannya tidak, atau jumlahnya berbeda. Klik saldonya untuk melihat transaksi-transaksinya dan menemukan yang tidak berpasangan.
:::

Sebuah [aturan bank](/banking/bank-rules/) dapat melakukannya untuk Anda. Misalnya: keterangan memuat `TRANSFER TO SAVINGS`, akun `Inter Account Transfers`.

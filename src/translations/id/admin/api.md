---
title: "API dan token akses"
navTitle: "API"
description: "Izinkan perangkat lunak lain membaca dan menulis data Manager Anda. Apa yang dapat dilakukan API, cara mendapatkan token akses, dan di mana referensinya."
sourceHash: "c3dd9efe36f1"
---
Manager memiliki antarmuka pemrograman, yaitu API, yang memungkinkan perangkat lunak lain bekerja dengan data Anda: toko online yang membuat faktur, skrip yang mengimpor transaksi, alat pelaporan yang membaca saldo.

Anda memerlukan API hanya jika Anda, atau pengembang yang bekerja untuk Anda, menghubungkan Manager dengan sistem lain. API paling berguna pada edisi server dan edisi cloud, karena keduanya dapat dijangkau perangkat lunak lain melalui jaringan.

## Apa yang dapat dilakukannya

Hampir semua yang dapat dilakukan melalui formulir:

- **Membaca** daftar dan catatan tunggal: pelanggan, faktur, penerimaan, item persediaan, pengaturan.
- **Membuat, memperbarui, dan menghapus** catatan tersebut.
- **Membaca laporan** dan tampilan.
- **Mengunggah lampiran.**

API mengikuti aturan yang sama dengan layar. API mematuhi tanggal penguncian dan izin pengguna, dan catatan yang akan ditolak di layar juga ditolak melalui API.

## Token akses

Sebuah program memperkenalkan dirinya dengan token akses: sebuah rahasia yang menggantikan nama pengguna dan kata sandi.

1. Buka bisnis, lalu masuk ke `Settings` → `Access Tokens`.
2. Klik `New Access Token` dan beri nama yang menjelaskan kegunaannya, misalnya “Toko web”.
3. Buka token tersebut. Layar menampilkan alamat tujuan permintaan dan rahasianya. Rahasia hanya ditampilkan satu kali: salin sekarang dan simpan di tempat yang aman.

Beri setiap program tokennya sendiri, agar Anda dapat mencabut salah satunya tanpa memengaruhi yang lain. Untuk mencabut akses, hapus tokennya.

::: warning Perlakukan token seperti kata sandi
Siapa pun yang memegang rahasia itu dapat membaca dan mengubah pembukuan Anda. Jangan mengirimkannya lewat email, jangan menaruhnya di halaman web, dan jangan memasukkannya ke repositori kode.
:::

## Referensi

Di layar `Access Tokens`, tombol `API` membuka referensi untuk instalasi Anda sendiri. Referensi itu memuat setiap operasi beserta kolom yang dimiliki tiap catatan, dalam format OpenAPI yang dapat dibaca sebagian besar alat pengembang.

Spesifikasinya juga dipublikasikan di [www.manager.io](https://www.manager.io/extend/).

## Seperti apa bentuk permintaan

Permintaan berupa permintaan HTTPS biasa yang mengirim dan menerima JSON. Rahasia token akses dikirim bersama setiap permintaan dalam header `X-API-KEY`. Catatan dikenali dengan sebuah kunci, dan kolom yang merujuk ke catatan lain, misalnya pelanggan pada faktur, berisi kunci catatan tersebut.

Garis besarnya:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Gunakan referensi untuk mengetahui path dan nama kolom yang tepat pada versi Anda: semuanya dihasilkan dari perangkat lunak itu sendiri sehingga selalu mutakhir.

Jika Anda mengirim permintaan lebih cepat daripada yang mau diterima server, server menjawab dengan status 429 dan meminta Anda mencoba lagi setelah satu detik.

## Kiat untuk pengembang

- **Kembangkan dengan salinan.** Impor sebuah cadangan sebagai bisnis kedua dan arahkan program Anda ke bisnis itu selama pengembangan.
- **Lihat catatan nyata terlebih dahulu.** Buat satu catatan di layar, baca melalui API, lalu gunakan hasilnya sebagai pola untuk data yang Anda kirim.
- **Nama dan kode.** Isi `Code` pada pelanggan, barang, dan akun jika Anda memerlukan pengenal tetap milik Anda sendiri untuk mencarinya.
- **Jangan memposting entri buku besar.** Buatlah dokumen: faktur penjualan, penerimaan. Manager menurunkan pencatatan akuntansinya dari dokumen itu, persis seperti untuk dokumen yang dimasukkan secara manual. Lihat [Apa yang diposting setiap transaksi](/reference/postings/).
- **Impor massal tanpa kode.** Jika pekerjaannya hanya impor satu kali, `Batch Create` dari spreadsheet mungkin sudah cukup: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

## Ekstensi memakai API yang sama

[Ekstensi](/customize/extensions/) adalah halaman web yang ditampilkan di dalam Manager dan memanggil API ini sebagai pengguna yang sedang masuk. Jika yang Anda inginkan adalah alat bagi orang yang memakai Manager, bukan sambungan ke sistem lain, tulislah ekstensi.

## Panduan ini tersedia bagi agen AI

Setiap panduan di situs ini juga dipublikasikan sebagai Markdown polos, dengan indeks di [/llms.txt](/llms.txt) dan seluruh isinya dalam satu file di [/llms-full.txt](/llms-full.txt). Asisten AI yang membantu Anda menggunakan Manager, atau yang menulis integrasi, dapat membacanya.

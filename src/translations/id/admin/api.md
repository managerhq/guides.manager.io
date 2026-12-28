---
title: "API dan token akses"
navTitle: "API"
description: "Izinkan perangkat lunak lain membaca dan menulis data Manager Anda. Apa yang dapat dilakukan API, cara sebuah program masuk, dan di mana referensinya."
sourceHash: "71ce3c43e84a"
---
Manager memiliki antarmuka pemrograman, yaitu API, yang memungkinkan perangkat lunak lain bekerja dengan data Anda: toko online yang membuat faktur, skrip yang mengimpor transaksi, alat pelaporan yang membaca saldo.

Anda memerlukan API hanya jika Anda, atau pengembang yang bekerja untuk Anda, menghubungkan Manager dengan sistem lain. API paling berguna pada edisi server dan edisi cloud, karena keduanya dapat dijangkau perangkat lunak lain melalui jaringan.

## Apa yang dapat dilakukannya

Hampir semua yang dapat dilakukan melalui formulir:

- **Membaca** daftar dan catatan tunggal: pelanggan, faktur, penerimaan, item persediaan, pengaturan.
- **Membuat, memperbarui, dan menghapus** catatan tersebut.
- **Membaca laporan** dan tampilan.
- **Mengunggah lampiran.**

Program yang masuk sebagai pengguna dapat melakukan apa yang diizinkan bagi pengguna itu: pengguna yang tidak dapat menghapus penerimaan di layar juga tidak dapat menghapusnya melalui API.

Tanggal penguncian berbeda. Tanggal ini diperiksa oleh formulir di layar, bukan oleh API, sehingga program tetap dapat menulis ke periode yang terkunci. Masukkan pemeriksaan itu ke dalam program Anda jika hal ini penting bagi Anda.

## Seperti apa bentuk permintaan

Permintaan berupa permintaan HTTPS biasa yang mengirim dan menerima JSON. Catatan dikenali dengan sebuah kunci, dan kolom yang merujuk ke catatan lain, misalnya pelanggan pada faktur, berisi kunci catatan tersebut.

Garis besarnya:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Masuk.** Pada edisi server dan edisi cloud, kirimkan nama pengguna dan kata sandi seorang pengguna Manager bersama setiap permintaan, dengan autentikasi HTTP Basic. Buat pengguna untuk program itu dan berikan hanya akses yang diperlukannya. Edisi desktop tidak memiliki pengguna dan tidak memerlukan login.
- **Memilih bisnis.** Berikan nama bisnis dalam parameter kueri ``business`` atau dalam header ``Manager-Business``. ``GET /api4/businesses`` menampilkan daftar bisnis dan tidak memerlukan nama bisnis.

Jika Anda mengirim permintaan lebih cepat daripada yang mau diterima server, server menjawab dengan status 429 dan meminta Anda mencoba lagi setelah satu detik.

## Referensi

Setiap operasi memiliki spesifikasinya sendiri, yang memuat kolom yang dimiliki tiap catatan, dalam format OpenAPI yang dapat dibaca sebagian besar alat pengembang. Spesifikasinya dipublikasikan di [www.manager.io](https://www.manager.io/extend/).

Instalasi Anda sendiri menyediakan spesifikasi yang sama untuk versi yang Anda jalankan, di ``/openapi/<operation>.json``. Gunakan spesifikasi itu untuk mengetahui path dan nama kolom yang tepat: semuanya dihasilkan dari perangkat lunak itu sendiri sehingga selalu mutakhir.

## Token akses

Token akses adalah cara lama bagi sebuah program untuk masuk: sebuah rahasia yang dimiliki satu bisnis dan menggantikan nama pengguna dan kata sandi. API saat ini, di ``/api4``, tidak menerima token akses. Gunakan nama pengguna dan kata sandi untuk pekerjaan baru.

Jika Anda memiliki program yang sudah memakai token:

1. Buka bisnis, lalu masuk ke `Settings` → `Access Tokens`.
2. Klik `New Access Token` dan beri nama yang menjelaskan kegunaannya, misalnya “Toko web”.
3. Buka token tersebut. Layar menampilkan alamat tujuan permintaan dan rahasianya. Rahasia hanya ditampilkan satu kali: salin sekarang dan simpan di tempat yang aman.

Beri setiap program tokennya sendiri, agar Anda dapat mencabut salah satunya tanpa memengaruhi yang lain. Untuk mencabut akses, hapus tokennya.

::: warning Perlakukan token seperti kata sandi
Siapa pun yang memegang rahasia itu dapat membaca dan mengubah pembukuan Anda. Jangan mengirimkannya lewat email, jangan menaruhnya di halaman web, dan jangan memasukkannya ke repositori kode. Hal yang sama berlaku untuk kata sandi pengguna yang Anda buat untuk sebuah program.
:::

## Kiat untuk pengembang

- **Kembangkan dengan salinan.** Impor sebuah cadangan sebagai bisnis kedua dan arahkan program Anda ke bisnis itu selama pengembangan.
- **Lihat catatan nyata terlebih dahulu.** Buat satu catatan di layar, baca melalui API, lalu gunakan hasilnya sebagai pola untuk data yang Anda kirim.
- **Nama dan kode.** Isi `Code` pada pelanggan, barang, dan akun jika Anda memerlukan pengenal tetap milik Anda sendiri untuk mencarinya.
- **Jangan memposting entri buku besar.** Buatlah dokumen: faktur penjualan, penerimaan. Manager menurunkan pencatatan akuntansinya dari dokumen itu, persis seperti untuk dokumen yang dimasukkan secara manual. Lihat [Apa yang diposting setiap transaksi](/reference/postings/).
- **Impor massal tanpa kode.** Jika pekerjaannya hanya impor satu kali, `Batch Create` dari spreadsheet mungkin sudah cukup: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

## Ekstensi memakai API yang sama

[Ekstensi](/customize/extensions/) adalah halaman web yang ditampilkan di dalam Manager dan memanggil API ``/api4`` sebagai pengguna yang sedang masuk. Jika yang Anda inginkan adalah alat bagi orang yang memakai Manager, bukan sambungan ke sistem lain, tulislah ekstensi.

## Panduan ini tersedia bagi agen AI

Setiap panduan di situs ini juga dipublikasikan sebagai Markdown polos, dengan indeks di [/llms.txt](/llms.txt) dan seluruh isinya dalam satu file di [/llms-full.txt](/llms-full.txt). Asisten AI yang membantu Anda menggunakan Manager, atau yang menulis integrasi, dapat membacanya.

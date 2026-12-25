---
title: "Ekstensi"
description: "Pengaya yang menyiapkan pajak negara Anda, menyusun bagan akun, menyediakan tema dokumen, dan lain-lain."
sourceHash: "388f8d754fd8"
---
Ekstensi menambahkan hal-hal ke Manager yang tidak disertakan secara bawaan untuk semua orang: penyiapan pajak dan SPT khusus negara tertentu, bagan akun siap pakai, desain dokumen, dan alat untuk pekerjaan tertentu.

## Menemukan dan membuka ekstensi

Klik `Extensions` pada bilah atas. Direktorinya mencantumkan ekstensi yang tersedia, dikelompokkan menurut wilayah dan disesuaikan dengan bahasa Anda.

Yang akan Anda temukan antara lain:

| Jenis | Contoh |
|---|---|
| Alat penyiapan | Penyusun bagan akun; alat yang menyalin penyiapan dari satu bisnis ke bisnis lain |
| Tampilan | Tema dokumen |
| Paket negara | Kode pajak, SPT, dan alat bantu penggajian untuk negara tertentu, di antaranya Australia, Britania Raya, Irlandia, Selandia Baru, Belanda, Afrika Selatan, Uni Emirat Arab, Arab Saudi, Bahrain, Oman, dan Ghana |
| Komunitas | Ekstensi yang ditulis oleh pengguna lain |

Klik sebuah ekstensi untuk membukanya. Ekstensi terbuka dalam panel di samping pekerjaan Anda.

::: tip Mulailah dari sini saat penyiapan
Jika tersedia paket untuk negara Anda, jalankan paket itu sebelum membuat kode pajak secara manual. Cara ini menghemat waktu dan memastikan kategori laporannya benar.
:::

## Yang dapat dilakukan ekstensi

Ekstensi adalah halaman web kecil yang bekerja dengan data bisnis Anda melalui antarmuka pemrograman Manager. Ekstensi bertindak sebagai **Anda**: ia hanya dapat melihat dan mengubah apa yang diizinkan bagi pengguna Anda sendiri. Ia tidak dapat memberi dirinya akses lebih.

Artinya, ekstensi juga dapat mengubah data Anda. Sebelum menjalankan ekstensi yang membuat perubahan, buatlah [cadangan](/admin/backup/).

## Tombol kustom

Tombol kustom menempatkan sebuah ekstensi pada layar tertentu, sehingga dapat dijangkau dengan satu klik di tempat Anda membutuhkannya.

Buka `Settings` → `Custom Buttons` dan klik `New Custom Button`.

| Kolom isian | Yang diisi |
|---|---|
| `Name` | Label pada tombol |
| Sumber | Alamat web eksternal yang diawali https, atau HTML halaman itu sendiri |
| `Placement` | Layar tempat tombol muncul, misalnya tampilan faktur penjualan |

## Menulis ekstensi sendiri

Jika Anda dapat menulis halaman web, Anda dapat menulis ekstensi. Ekstensi berkomunikasi dengan Manager melalui antarmuka yang sama dengan yang dijelaskan di [API](/admin/api/). Dokumentasi pengembang tersedia di [www.manager.io](https://www.manager.io/extend/).

## Ekstensi skrip lama

Bisnis yang pernah memakai jenis ekstensi terdahulu dapat menemukannya di `Settings` → `Obsolete Features`. Ekstensi itu dipertahankan agar file lama tetap berfungsi, dan sebaiknya tidak digunakan untuk hal baru.

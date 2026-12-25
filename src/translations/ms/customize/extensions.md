---
title: "Sambungan"
description: "Tambahan yang menyediakan cukai negara anda, membina carta akaun, membekalkan tema dokumen, dan banyak lagi."
sourceHash: "388f8d754fd8"
---
Sambungan menambah perkara yang tidak terbina dalam Manager untuk semua orang: persediaan cukai dan penyata cukai khusus negara, carta akaun siap pakai, reka bentuk dokumen, dan alat untuk tugas tertentu.

## Cari dan buka sambungan

Klik `Extensions` pada bar atas. Direktori itu menyenaraikan sambungan yang tersedia, dikumpulkan mengikut rantau dan dipadankan dengan bahasa anda.

Antara yang anda akan temui:

| Jenis | Contoh |
|---|---|
| Alat persediaan | Pembina carta akaun; alat yang menyalin persediaan daripada satu perniagaan kepada perniagaan lain |
| Rupa | Tema dokumen |
| Pakej negara | Kod cukai, penyata cukai dan alat bantu gaji untuk negara tertentu, antaranya Australia, United Kingdom, Ireland, New Zealand, Belanda, Afrika Selatan, Emiriah Arab Bersatu, Arab Saudi, Bahrain, Oman dan Ghana |
| Komuniti | Sambungan yang ditulis oleh pengguna lain |

Klik sesuatu sambungan untuk membukanya. Sambungan itu dibuka dalam panel di sebelah kerja anda.

::: tip Mulakan di sini semasa membuat persediaan
Jika ada pakej untuk negara anda, jalankannya sebelum anda mencipta kod cukai secara manual. Ini menjimatkan masa dan memastikan kategori pelaporan betul.
:::

## Apa yang boleh dilakukan oleh sambungan

Sambungan ialah laman web kecil yang bekerja dengan data perniagaan anda melalui antara muka pengaturcaraan Manager. Sambungan bertindak sebagai **anda**: sambungan hanya boleh melihat dan mengubah apa yang dibenarkan kepada pengguna anda sendiri. Sambungan tidak boleh memberi dirinya akses yang lebih luas.

Ini juga bermakna sambungan boleh mengubah data anda. Sebelum menjalankan sambungan yang membuat perubahan, buat [salinan sandaran](/admin/backup/).

## Butang tersuai

Butang tersuai meletakkan sambungan pada skrin tertentu, supaya sambungan itu hanya satu klik jauhnya di tempat anda memerlukannya.

Pergi ke `Settings` → `Custom Buttons` dan klik `New Custom Button`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Name` | Label pada butang |
| Sumber | Sama ada alamat web luaran yang bermula dengan https, atau HTML halaman itu sendiri |
| `Placement` | Skrin yang memaparkan butang itu, contohnya paparan invois jualan |

## Menulis sambungan sendiri

Jika anda boleh menulis laman web, anda boleh menulis sambungan. Sambungan berhubung dengan Manager melalui antara muka yang sama seperti yang diterangkan dalam [API](/admin/api/). Dokumentasi pembangun terdapat di [www.manager.io](https://www.manager.io/extend/).

## Sambungan skrip lama

Perniagaan yang pernah menggunakan jenis sambungan terdahulu akan menemuinya di bawah `Settings` → `Obsolete Features`. Sambungan itu dikekalkan supaya fail lama terus berfungsi, dan tidak patut digunakan untuk apa-apa yang baharu.

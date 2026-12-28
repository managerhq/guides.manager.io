---
title: "API dan token akses"
navTitle: "API"
description: "Benarkan perisian lain membaca dan menulis data Manager anda. Apa yang boleh dilakukan oleh API, cara sesebuah program log masuk, dan di mana rujukannya."
sourceHash: "71ce3c43e84a"
---
Manager mempunyai antara muka pengaturcaraan, iaitu API, yang membolehkan perisian lain bekerja dengan data anda: kedai dalam talian yang mencipta invois, skrip yang mengimport transaksi, alat pelaporan yang membaca baki.

Anda memerlukan API hanya jika anda, atau pembangun yang bekerja untuk anda, ingin menyambungkan Manager dengan sistem lain. API paling berguna pada edisi pelayan dan edisi awan, kerana perisian lain boleh mencapainya melalui rangkaian.

## Apa yang boleh dilakukannya

Hampir semua yang boleh dilakukan melalui borang:

- **Membaca** senarai dan rekod tunggal: pelanggan, invois, resit, item inventori, tetapan.
- **Mencipta, mengemas kini dan memadam** rekod tersebut.
- **Membaca laporan** dan paparan.
- **Memuat naik lampiran.**

Program yang log masuk sebagai pengguna boleh melakukan apa yang dibenarkan bagi pengguna itu: pengguna yang tidak boleh memadam resit pada skrin tidak boleh memadamnya melalui API juga.

Tarikh kunci pula berbeza. Tarikh ini disemak oleh borang pada skrin, bukan oleh API, jadi sesebuah program masih boleh menulis ke dalam tempoh yang dikunci. Masukkan semakan itu ke dalam program anda jika perkara ini penting bagi anda.

## Rupa permintaan

Permintaan ialah permintaan HTTPS biasa yang menghantar dan menerima JSON. Rekod dikenal pasti dengan satu kunci, dan medan yang merujuk rekod lain, seperti pelanggan pada invois, menyimpan kunci rekod tersebut.

Secara ringkas:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Log masuk.** Pada edisi pelayan dan edisi awan, hantar nama pengguna dan kata laluan seorang pengguna Manager bersama setiap permintaan, menggunakan pengesahan HTTP Basic. Cipta seorang pengguna untuk program itu dan berikan hanya akses yang diperlukannya. Edisi desktop tidak mempunyai pengguna dan tidak memerlukan log masuk.
- **Memilih perniagaan.** Berikan nama perniagaan dalam parameter pertanyaan ``business`` atau dalam pengepala ``Manager-Business``. ``GET /api4/businesses`` menyenaraikan perniagaan dan tidak memerlukan nama perniagaan.

Jika anda menghantar permintaan lebih laju daripada yang diterima oleh pelayan, pelayan menjawab dengan status 429 dan meminta anda mencuba semula selepas satu saat.

## Rujukan

Setiap operasi mempunyai spesifikasinya sendiri, yang menyenaraikan medan yang ada pada setiap rekod, dalam format OpenAPI yang boleh dibaca oleh kebanyakan alat pembangun. Spesifikasi itu diterbitkan di [www.manager.io](https://www.manager.io/extend/).

Pemasangan anda sendiri menyediakan spesifikasi yang sama bagi versi yang anda gunakan, di ``/openapi/<operation>.json``. Gunakannya untuk mendapatkan laluan dan nama medan yang tepat: semuanya dijana daripada perisian itu sendiri dan sentiasa terkini.

## Token akses

Token akses ialah cara lama untuk sesebuah program log masuk: satu rahsia yang dimiliki oleh satu perniagaan dan menggantikan nama pengguna dan kata laluan. API semasa, di ``/api4``, tidak menerima token akses. Gunakan nama pengguna dan kata laluan untuk kerja baharu.

Jika anda mempunyai program yang sudah menggunakan token:

1. Buka perniagaan dan pergi ke `Settings` → `Access Tokens`.
2. Klik `New Access Token` dan beri nama yang menerangkan kegunaannya, contohnya “Kedai web”.
3. Buka token itu. Skrin memaparkan alamat untuk menghantar permintaan dan rahsianya. Rahsia itu dipaparkan sekali sahaja: salin sekarang dan simpan di tempat yang selamat.

Beri setiap program tokennya sendiri, supaya anda boleh menarik balik satu token tanpa menjejaskan yang lain. Untuk menarik balik akses, padam token itu.

::: warning Jaga token seperti kata laluan
Sesiapa yang memiliki rahsia itu boleh membaca dan mengubah buku akaun anda. Jangan hantar melalui e-mel, jangan letakkan dalam halaman web, dan jangan masukkan ke dalam repositori kod. Perkara yang sama terpakai bagi kata laluan pengguna yang anda cipta untuk sesebuah program.
:::

## Petua untuk pembangun

- **Bangunkan dengan satu salinan.** Import sandaran sebagai perniagaan kedua dan halakan program anda ke situ semasa pembangunan.
- **Lihat rekod sebenar dahulu.** Cipta satu rekod pada skrin, baca melalui API, dan gunakan hasilnya sebagai templat bagi apa yang anda hantar.
- **Nama dan kod.** Isi `Code` pada pelanggan, item dan akaun jika anda memerlukan pengecam sendiri yang stabil untuk mencarinya.
- **Jangan cipta catatan lejar.** Cipta dokumen: invois jualan, resit. Manager menerbitkan catatan perakaunan daripadanya, sama seperti dokumen yang dimasukkan dengan tangan. Lihat [Apa yang dipos oleh setiap transaksi](/reference/postings/).
- **Import berkelompok tanpa kod.** Jika tugasnya hanya import sekali sahaja, `Batch Create` daripada hamparan mungkin sudah memadai: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

## Sambungan menggunakan API yang sama

[Sambungan](/customize/extensions/) ialah halaman web yang dipaparkan di dalam Manager dan memanggil API ``/api4`` sebagai pengguna yang sedang log masuk. Jika yang anda mahukan ialah alat untuk orang yang menggunakan Manager, dan bukan penghubung ke sistem lain, tulislah sebuah sambungan.

## Panduan ini tersedia untuk ejen AI

Setiap panduan di laman ini juga diterbitkan sebagai Markdown biasa, dengan indeks di [/llms.txt](/llms.txt) dan semuanya dalam satu fail di [/llms-full.txt](/llms-full.txt). Pembantu AI yang membantu anda menggunakan Manager, atau yang menulis integrasi, boleh membacanya.

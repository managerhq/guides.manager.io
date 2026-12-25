---
title: "API dan token akses"
navTitle: "API"
description: "Benarkan perisian lain membaca dan menulis data Manager anda. Apa yang boleh dilakukan oleh API, cara mendapatkan token akses, dan di mana rujukannya."
sourceHash: "c3dd9efe36f1"
---
Manager mempunyai antara muka pengaturcaraan, iaitu API, yang membolehkan perisian lain bekerja dengan data anda: kedai dalam talian yang mencipta invois, skrip yang mengimport transaksi, alat pelaporan yang membaca baki.

Anda memerlukan API hanya jika anda, atau pembangun yang bekerja untuk anda, ingin menyambungkan Manager dengan sistem lain. API paling berguna pada edisi pelayan dan edisi awan, kerana perisian lain boleh mencapainya melalui rangkaian.

## Apa yang boleh dilakukannya

Hampir semua yang boleh dilakukan melalui borang:

- **Membaca** senarai dan rekod tunggal: pelanggan, invois, resit, item inventori, tetapan.
- **Mencipta, mengemas kini dan memadam** rekod tersebut.
- **Membaca laporan** dan paparan.
- **Memuat naik lampiran.**

API mematuhi peraturan yang sama seperti skrin. Ia menghormati tarikh kunci dan kebenaran pengguna, dan rekod yang ditolak pada skrin akan ditolak juga melalui API.

## Token akses

Sesebuah program memperkenalkan dirinya dengan token akses: satu rahsia yang menggantikan nama pengguna dan kata laluan.

1. Buka perniagaan dan pergi ke `Settings` → `Access Tokens`.
2. Klik `New Access Token` dan beri nama yang menerangkan kegunaannya, contohnya “Kedai web”.
3. Buka token itu. Skrin memaparkan alamat untuk menghantar permintaan dan rahsianya. Rahsia itu dipaparkan sekali sahaja: salin sekarang dan simpan di tempat yang selamat.

Beri setiap program tokennya sendiri, supaya anda boleh menarik balik satu token tanpa menjejaskan yang lain. Untuk menarik balik akses, padam token itu.

::: warning Jaga token seperti kata laluan
Sesiapa yang memiliki rahsia itu boleh membaca dan mengubah buku akaun anda. Jangan hantar melalui e-mel, jangan letakkan dalam halaman web, dan jangan masukkan ke dalam repositori kod.
:::

## Rujukan

Pada skrin `Access Tokens`, butang `API` membuka rujukan bagi pemasangan anda sendiri. Rujukan itu menyenaraikan setiap operasi, berserta medan yang ada pada setiap rekod, dalam format OpenAPI yang boleh dibaca oleh kebanyakan alat pembangun.

Spesifikasi itu juga diterbitkan di [www.manager.io](https://www.manager.io/extend/).

## Rupa permintaan

Permintaan ialah permintaan HTTPS biasa yang menghantar dan menerima JSON. Rahsia token akses dihantar bersama setiap permintaan dalam pengepala `X-API-KEY`. Rekod dikenal pasti dengan satu kunci, dan medan yang merujuk rekod lain, seperti pelanggan pada invois, menyimpan kunci rekod tersebut.

Secara ringkas:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Gunakan rujukan untuk mendapatkan laluan dan nama medan yang tepat bagi versi anda: semuanya dijana daripada perisian itu sendiri dan sentiasa terkini.

Jika anda menghantar permintaan lebih laju daripada yang diterima oleh pelayan, pelayan menjawab dengan status 429 dan meminta anda mencuba semula selepas satu saat.

## Petua untuk pembangun

- **Bangunkan dengan satu salinan.** Import sandaran sebagai perniagaan kedua dan halakan program anda ke situ semasa pembangunan.
- **Lihat rekod sebenar dahulu.** Cipta satu rekod pada skrin, baca melalui API, dan gunakan hasilnya sebagai templat bagi apa yang anda hantar.
- **Nama dan kod.** Isi `Code` pada pelanggan, item dan akaun jika anda memerlukan pengecam sendiri yang stabil untuk mencarinya.
- **Jangan cipta catatan lejar.** Cipta dokumen: invois jualan, resit. Manager menerbitkan catatan perakaunan daripadanya, sama seperti dokumen yang dimasukkan dengan tangan. Lihat [Apa yang dipos oleh setiap transaksi](/reference/postings/).
- **Import berkelompok tanpa kod.** Jika tugasnya hanya import sekali sahaja, `Batch Create` daripada hamparan mungkin sudah memadai: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

## Sambungan menggunakan API yang sama

[Sambungan](/customize/extensions/) ialah halaman web yang dipaparkan di dalam Manager dan memanggil API ini sebagai pengguna yang sedang log masuk. Jika yang anda mahukan ialah alat untuk orang yang menggunakan Manager, dan bukan penghubung ke sistem lain, tulislah sebuah sambungan.

## Panduan ini tersedia untuk ejen AI

Setiap panduan di laman ini juga diterbitkan sebagai Markdown biasa, dengan indeks di [/llms.txt](/llms.txt) dan semuanya dalam satu fail di [/llms-full.txt](/llms-full.txt). Pembantu AI yang membantu anda menggunakan Manager, atau yang menulis integrasi, boleh membacanya.

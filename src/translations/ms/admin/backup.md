---
title: "Sandaran dan pemulihan"
description: "Buat salinan perniagaan yang boleh dipulihkan selepas kesilapan, komputer rosak atau kecurian. Berapa kerap, di mana hendak disimpan, dan cara mendapatkannya semula."
sourceHash: "2274e2bbb696"
---
Sandaran ialah salinan satu perniagaan dalam satu fail. Dengan sandaran, anda boleh mendapatkan semula buku akaun anda selepas cakera rosak, komputer riba dicuri, atau kesilapan yang tidak dapat dibatalkan. Tanpa sandaran, anda mungkin kehilangan semuanya.

Pada edisi desktop dan edisi pelayan, **sandaran ialah tanggungjawab anda**. Tiada apa-apa yang membuatnya untuk anda.

## Buat sandaran

1. Buka perniagaan.
2. Klik `Backup` di bahagian atas sebelah kanan.
3. Pilih pilihan:

| Pilihan | Fungsinya |
|---|---|
| `Timestamp` | Menambah tarikh hari ini pada nama fail, contohnya `Northwind (2026-03-31).manager`. Tandakan pilihan ini, supaya sandaran tidak menimpa satu sama lain |
| `Attachments` | Menyertakan fail yang anda lampirkan pada rekod. Sandaran itu kemudian menjadi fail `.tar` yang mengandungi perniagaan dan lampirannya |

4. Simpan fail itu.

Satu sandaran mengandungi satu perniagaan. Jika anda menyimpan beberapa perniagaan, buat sandaran bagi setiap satu.

::: warning Lampiran adalah berasingan
Fail `.manager` mengandungi semua data perakaunan anda: transaksi, tetapan, sejarah dan log e-mel yang dihantar. Fail itu **tidak** mengandungi fail yang dilampirkan seperti bil yang diimbas. Jika anda menggunakan lampiran, tandakan `Attachments`, kalau tidak lampiran itu tiada dalam sandaran anda.
:::

## Di mana hendak menyimpan sandaran

Sandaran pada cakera yang sama dengan fail asal melindungi anda daripada kesilapan, tetapi tidak daripada kehilangan komputer. Simpan salinan di tempat lain:

- pemacu luaran yang anda cabut selepas itu,
- perkhidmatan storan awan,
- komputer lain.

Simpan lebih daripada satu. Jika sesuatu tersilap tiga minggu lalu dan anda baru menyedarinya hari ini, sandaran semalam mempunyai masalah yang sama.

## Berapa kerap

Ujiannya mudah: buat sandaran cukup kerap sehingga anda sanggup, dan mampu, memasukkan semula semua yang direkodkan sejak sandaran terakhir.

| Aktiviti | Buat sandaran |
|---|---|
| Penggunaan harian | Setiap hari anda memasukkan data, atau sekurang-kurangnya setiap minggu |
| Sebelum operasi kelompok atau import bank | Setiap kali |
| Sebelum mengemas kini Manager | Setiap kali |
| Selepas menyelesaikan satu bulan atau satu tahun | Simpan sandaran itu selama-lamanya |

Rutin yang mudah: tandakan `Timestamp`, dan buat sandaran pada akhir setiap hari bekerja ke dalam folder yang diselaraskan oleh perkhidmatan storan awan anda.

## Pulihkan sandaran

Memulihkan bermaksud mengimport sandaran sebagai sebuah perniagaan.

1. Pergi ke skrin `Businesses`.
2. Klik `Add Business` → `Import Business`.
3. Pilih fail sandaran: fail `.manager`, atau fail `.tar` jika ia mengandungi lampiran.
4. Klik `Import Business`.

Import **tidak sekali-kali menimpa** perniagaan yang sedia ada. Jika perniagaan dengan nama yang sama sudah wujud, perniagaan yang diimport ditambah dengan nombor selepas namanya, seperti “Northwind(1)”. Semak bahawa itulah yang anda mahukan, kemudian padam yang lama dan namakan semula yang baharu.

Perniagaan yang diimport dinamakan mengikut nama fail. Oleh itu, sandaran yang dibuat dengan `Timestamp` tiba dengan tarikh pada namanya, seperti “Northwind (2026-03-31)”, dan ini memberitahu anda salinan mana yang sedang anda lihat. Untuk membuang tarikh itu, namakan semula fail sebelum mengimportnya, atau gunakan `Rename` selepas itu. Nama yang dicetak pada dokumen anda tidak terjejas: nama itu ialah `Business Name` di bawah `Settings` → `Business Details`.

Buka perniagaan yang diimport dan lihat `Summary` sebelum anda bergantung padanya. Kemudian pastikan hanya satu salinan yang digunakan. Dua perniagaan dengan nama yang hampir sama mengundang catatan dalam perniagaan yang salah.

Cuba lakukan pemulihan sekali, sebelum anda benar-benar memerlukannya.

Sandaran yang dibuat oleh versi Manager yang lebih baharu tidak boleh dibuka oleh versi yang lebih lama. Kemas kini Manager dahulu.

## Batalkan tanpa sandaran

Untuk satu kesilapan sahaja, anda mungkin tidak memerlukan sandaran langsung:

- **Sunting atau padam** transaksi yang salah. Laporan membetulkan dirinya sendiri.
- **Sejarah**, di bahagian atas sebelah kanan perniagaan, menyenaraikan setiap perubahan berserta siapa yang membuatnya dan bila, serta menunjukkan rupa sesuatu rekod sebelum itu. Lihat [Sejarah, kemas kini dan penyelenggaraan](/admin/history-and-updates/).
- **Perniagaan yang dibuang** tidak dipadam. Ia masuk ke tong sampah, dan dari situ anda boleh memulihkannya.

## Membuang perniagaan

Pada skrin `Businesses`, klik `Remove Business`, pilih perniagaan dan sahkan. Perniagaan itu berpindah ke tong sampah.

Klik ikon tong sampah untuk melihat perniagaan yang telah dibuang. Dari situ anda boleh memilih `Restore Business`. Pemadaman kekal hanya boleh dilakukan setelah sesebuah perniagaan berada di dalam tong sampah lebih daripada 30 hari.

## Edisi awan

Pada edisi awan, perkhidmatan itu menyimpan sandaran untuk anda. Anda masih boleh memuat turun sandaran anda sendiri dengan `Backup`, dan eloklah berbuat demikian pada setiap akhir tahun.

## Desktop: salinan automatik di luar premis

Edisi desktop menyimpan semua perniagaan dalam satu folder data. Jika anda memindahkan folder itu ke dalam folder yang diselaraskan oleh perkhidmatan storan awan, setiap perubahan disalin keluar dari komputer anda secara automatik: lihat [Pindahkan perniagaan](/admin/moving-data/). Ini tambahan yang berguna, bukan pengganti sandaran bertarikh, kerana kesilapan juga turut diselaraskan.

---
title: "Keuntungan dan kerugian mata wang"
description: "Dari mana datangnya angka dalam Keuntungan (kerugian) tukaran asing, terealisasi berbanding belum terealisasi, dan cara menyemaknya."
sourceHash: "4ab156596423"
---
Jika anda memegang baki asing, penyata untung rugi anda mempunyai satu baris bernama `Foreign exchange gains (losses)`. Anda tidak pernah mencatat ke akaun itu. Halaman ini menerangkan cara Manager memperoleh angkanya.

## Pengiraannya

Setiap kali laporan dihasilkan bagi sesuatu tarikh, Manager melakukan yang berikut bagi setiap akaun bank, pelanggan, pembekal, pekerja dan akaun khas dalam mata wang asing:

1. Menjumlahkan baki dalam **mata wang asing** sehingga tarikh laporan.
2. Menjumlahkan nilai baki itu seperti yang direkodkan dalam **mata wang asas**, menggunakan kadar semasa setiap transaksi dimasukkan.
3. Menukar baki asing itu pada **kadar penutup**: kadar tukaran terkini pada atau sebelum tarikh laporan.
4. Perbezaan antara 3 dan 2 ialah keuntungan atau kerugian.

Kunci kira-kira menunjukkan baki itu pada nilai kadar penutup. Keuntungan atau kerugian masuk ke `Foreign exchange gains (losses)`.

Bagi sesuatu tempoh, penyata untung rugi menunjukkan **perubahan** angka itu antara hari sebelum tempoh bermula dan hari tempoh berakhir.

::: example
Akaun bank euro mempunyai 5,000 EUR. Euro itu masuk semasa kadarnya 1.08, maka buku membawanya pada 5,400 USD.

| Tarikh laporan | Kadar penutup | Nilai dalam kunci kira-kira | Keuntungan (kerugian) setakat ini |
|---|--:|--:|--:|
| 31 Mac | 1.10 | 5,500 | 100 |
| 30 April | 1.07 | 5,350 | (50) |

Penyata untung rugi bagi bulan April menunjukkan kerugian 150: pergerakan dari +100 ke −50.
:::

## Terealisasi dan belum terealisasi

| | Maksud |
|---|---|
| **Belum terealisasi** | Baki itu masih terbuka. Keuntungan itu wujud di atas kertas dan akan berubah dengan kadar yang seterusnya |
| **Terealisasi** | Baki itu telah diselesaikan atau ditukar. Keuntungan itu muktamad |

Penyata untung rugi **tidak** mengasingkan kedua-duanya. `Foreign exchange gains (losses)` ialah jumlah keseluruhannya.

Untuk melihat bahagian yang terealisasi, gunakan `Reports` → `Realized Currency Gains and Losses`. Laporan itu menyenaraikan penyelesaian berserta `Acquisition cost`, `Settlement amount` dan `Realized Gain` masing-masing. Bahagian yang belum terealisasi ialah angka dalam penyata untung rugi tolak amaun laporan ini.

::: accountant
Laporan keuntungan terealisasi mengumpulkan semua baki **mengikut mata wang**, bukan mengikut akaun, dan mengekoskan setiap pengurangan kumpulan itu pada kadar purata kumpulan. Oleh itu, pemindahan antara dua akaun dalam mata wang asing yang sama bukanlah suatu realisasi. Jika peraturan cukai anda memerlukan kaedah lain, seperti masuk dahulu, keluar dahulu mengikut invois, buat pengiraannya di luar Manager.
:::

## Kadar yang paling penting: kadar penutup

Nilai setiap baki asing dalam kunci kira-kira bergantung pada kadar tukaran terkini pada atau sebelum tarikh laporan. Jika kadar euro terakhir anda adalah dari bulan Januari dan anda menghasilkan kunci kira-kira bulan Jun, euro dinilai pada kadar bulan Januari.

Sebelum menghasilkan laporan akhir tempoh, masukkan kadar bagi tarikh akhir tempoh itu. Lihat [Sediakan mata wang](/currencies/setup/).

Jika tiada kadar langsung, Manager menggunakan kadar tukaran permulaan, dan jika itu pun tiada, Manager menggunakan 1.

## Mengapa angka itu berubah sedangkan saya tidak mengubah apa-apa

Kerana angka itu dikira semula setiap kali. Menambah kadar tukaran baharu mengubah kadar penutup bagi setiap laporan yang bertarikh pada atau selepas tarikh kadar itu. Itu memang disengajakan: begitulah baki kekal pada nilai semasa.

Laporan bagi tempoh yang lalu tidak berubah melainkan anda menambah atau menyunting kadar yang bertarikh dalam atau sebelum tempoh itu, atau menyunting transaksi dalam tempoh itu. Gunakan [tarikh kunci](/accountants/lock-date/) untuk mengelakkannya.

## Menyemak baki

1. Pada `Summary`, klik akaun kawalan, contohnya `Accounts receivable`.
2. Klik baki pelanggan asing itu.
3. Senarai transaksi menunjukkan setiap amaun dalam mata wang pelanggan dan dalam mata wang asas, dan penilaian semula sebagai baris tersendiri.

Baki asing sifar dengan baki asas yang bukan sifar adalah perkara biasa: amaun asas itu ialah keuntungan atau kerugian terealisasi atas transaksi yang telah diselesaikan.

## Masalah yang biasa

| Gejala | Punca yang mungkin |
|---|---|
| Keuntungan atau kerugian yang sangat besar | Tiada kadar tukaran bagi mata wang itu (maka 1 digunakan), kadar dimasukkan secara terbalik, atau dokumen disimpan dengan kadar yang salah |
| Invois yang telah dibayar sepenuhnya masih menunjukkan baki kecil | Resit itu tiada amaun mata wang, maka kadar jadual digunakan. Sunting resit itu dan masukkan amaun asing |
| Baki akaun bank asing dalam Manager berbeza daripada baki bank | Bandingkan dalam mata wang **asing**. Nilai asas tidak akan sepadan dengan apa-apa yang ditunjukkan oleh bank |
| Keuntungan muncul pada akaun yang anda sangka dalam mata wang asas | Medan `Currency` akaun itu telah ditetapkan. Semak rekodnya |

## Adakah saya perlu mencatat jurnal penilaian semula?

Tidak. Dan jangan catatkannya “sebagai langkah berjaga-jaga”: Manager tetap akan menggunakan penilaian semulanya sendiri dan keuntungan itu akan dikira dua kali.

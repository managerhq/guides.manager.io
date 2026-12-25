---
title: "Denda keterlambatan dan diskon pembayaran awal"
description: "Kenakan denda kepada pelanggan yang terlambat membayar, dan beri imbalan kepada yang membayar lebih awal."
sourceHash: "6f0ed76f5a3a"
---
## Denda keterlambatan pembayaran

Denda keterlambatan pembayaran adalah tagihan tambahan atas faktur yang sudah lewat jatuh tempo. Di Manager, denda ini berupa dokumen kecil tersendiri yang menambah utang pelanggan atas faktur tersebut.

### Menyiapkannya

1. Aktifkan tab `Late Payment Fees` melalui `Customize`.
2. Pada setiap faktur yang perlu dikenai denda, centang `Late payment fees` dan masukkan persentase bulanannya. Agar berlaku pada setiap faktur baru, atur di `Form Defaults` untuk faktur penjualan.

### Mengenakan denda

Manager tidak menambahkan denda secara diam-diam. Manager menghitung denda mana yang sudah waktunya dikenakan, lalu menanyakannya kepada Anda.

1. Buka tab `Late Payment Fees`. Jika ada denda yang sudah waktunya dikenakan, Manager menampilkan pemberitahuan berisi jumlah denda yang menunggu.
2. Buka daftar yang menunggu itu. Setiap barisnya adalah faktur yang lewat jatuh tempo beserta denda yang sudah dihitung Manager.
3. Centang yang ingin Anda kenakan, lalu klik `New Late Payment Fee`.

Cara denda dihitung:

- Denda pertama dikenakan sehari setelah tanggal jatuh tempo faktur.
- Setiap denda berikutnya dikenakan satu bulan setelah denda sebelumnya.
- Jumlahnya adalah sisa tagihan faktur pada saat itu dikalikan persentase bulanan.

::: example Denda berbunga majemuk
Sebuah faktur sebesar 100.00 mengenakan denda 1.5% per bulan. Sehari setelah jatuh tempo, Manager mengusulkan denda 1.50 dan sisa tagihannya menjadi 101.50. Sebulan kemudian faktur itu masih belum dibayar, sehingga denda berikutnya adalah 1.5% dari 101.50, yaitu 1.52. Setiap denda dihitung atas jumlah yang terutang termasuk denda-denda sebelumnya.
:::

Rincian yang perlu diketahui:

- **Satu denda per faktur setiap kali.** Jika sebuah faktur sudah terlambat beberapa bulan, daftar yang menunggu hanya menampilkan denda berikutnya. Buat denda itu, lalu daftar menampilkan denda yang selanjutnya. Ulangi sampai tidak ada lagi yang menunggu. Ini diperlukan karena setiap denda bergantung pada denda sebelumnya.
- **Bulan yang pendek.** “Satu bulan kemudian” mengikuti kalender. Denda bertanggal 31 Oktober diikuti 30 November, lalu 30 Desember.
- **Hitungan waktu dimulai dari denda terakhir pada faktur itu**, termasuk denda yang Anda masukkan secara manual. Denda manual bertanggal hari ini menggeser denda otomatis berikutnya menjadi sebulan dari hari ini.
- **Faktur yang sudah lunas tidak dikenai denda lagi.** Denda berhenti ketika sisa tagihannya mencapai nol.
- Faktur yang ditandai `Closed invoice` tidak lagi menghasilkan denda.

::: tip Berdamai dengan jumlah yang lebih kecil
Jika Anda menyepakati denda yang lebih kecil agar sebuah faktur lama dibayar, hapus denda yang sudah dikenakan pada tab `Late Payment Fees`, masukkan jumlah yang disepakati sebagai satu denda secara manual, dan hapus centang `Late payment fees` pada fakturnya agar tidak ada denda lagi yang diusulkan.
:::

Anda juga dapat memasukkan denda secara manual: `New Late Payment Fee`, lalu `Date`, `Customer`, `Sales Invoice`, dan `Amount`.

### Pengaruhnya

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang (pelanggan, pada faktur itu) | 15.00 | |
| Denda keterlambatan pembayaran (pendapatan) | | 15.00 |

Sisa tagihan faktur bertambah sebesar denda itu. Akun pendapatan `Late payment fees` ditambahkan Manager ke bagan akun Anda. Anda dapat mengganti namanya atau memindahkannya ke kelompok lain di `Settings` → `Chart of Accounts`.

## Diskon pembayaran awal

Diskon pembayaran awal adalah sebuah tawaran: bayar dalam sekian hari dan bayar lebih sedikit.

### Menawarkannya

Pada faktur, centang `Early payment discount`. Masukkan diskonnya sebagai persentase atau jumlah, dan jumlah harinya di `If paid within`.

Tawaran itu dicetak pada faktur. Pembukuan Anda belum berubah sama sekali, karena Anda belum tahu apakah pelanggan akan memanfaatkannya.

Hari dihitung sejak tanggal terbit faktur. Persentase dihitung dari total faktur, termasuk pajak.

Ini tidak sama dengan kolom `Discount` pada baris faktur. Diskon baris menurunkan harga bagi siapa saja, seketika. Diskon pembayaran awal bersyarat dan berlaku atas seluruh faktur.

### Ketika pelanggan memanfaatkannya

Pelanggan membayar jumlah yang sudah dikurangi itu tepat waktu. Catat penerimaan sebesar yang benar-benar Anda terima.

Faktur itu kini menyisakan saldo kecil: diskonnya. Manager mengetahui bahwa faktur itu dibayar dalam masa diskon dan menampilkannya sebagai diskon yang menunggu pada tab `Credit Notes`. Buka daftar yang menunggu, centang fakturnya, lalu klik `New Credit Note`. Nota kredit itu menghapus sisa saldonya dan mengurangi pendapatan Anda sebesar diskon tersebut.

Agar memenuhi syarat, pelanggan harus sudah membayar semuanya kecuali diskon itu sebelum batas waktunya. Pembayaran sebagian yang lebih kecil tidak berhak atas diskon.

::: example
Sebuah faktur sebesar 300.00 ditambah pajak 10% bertotal 330.00 dan menawarkan diskon 5% jika dibayar dalam 10 hari. Diskonnya 16.50.

Pelanggan membayar 313.50 pada hari ke-8. Anda mencatat penerimaan sebesar 313.50 atas faktur itu, sehingga tersisa tagihan 16.50. Manager menampilkan faktur itu sebagai diskon yang menunggu. `New Credit Note` membuat ini:

| Akun | Debit | Kredit |
|---|--:|--:|
| Penjualan | 15.00 | |
| Utang Pajak | 1.50 | |
| Piutang (pelanggan, pada faktur itu) | | 16.50 |

Faktur itu kini berstatus `Paid in full`.
:::

Nota kredit itu bertanggal hari Anda membuatnya. Nota kredit memakai akun dan kode pajak yang sama dengan baris-baris faktur dan membagi diskonnya ke baris-baris itu secara proporsional, sehingga pendapatan dan pajak sama-sama berkurang.

::: warning Pajak atas diskon
Di kebanyakan tempat, diskon pembayaran awal mengurangi harga kena pajak, dan itulah yang dilakukan nota kredit. Di beberapa tempat, pajak tetap terutang atas harga penuh. Jika itu berlaku bagi Anda, sunting nota kreditnya dan hapus kode pajak dari baris-barisnya, sehingga seluruh diskon mengurangi pendapatan. Tanyakan kepada akuntan Anda aturan mana yang berlaku.
:::

### Ketika pelanggan terlambat membayar

Pelanggan berutang jumlah penuh. Jika pelanggan tetap membayar jumlah yang sudah dikurangi, faktur itu tetap belum lunas sebagian. Tagih selisihnya atau terbitkan nota kredit untuk selisih itu secara manual.

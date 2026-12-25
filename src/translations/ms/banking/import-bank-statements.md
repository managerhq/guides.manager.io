---
title: "Import penyata bank"
description: "Muat turun fail penyata daripada bank anda, import fail itu, dan jadikan baris-barisnya resit dan bayaran yang berkategori."
sourceHash: "620e975c6a2b"
---
Tanpa perlu menaip setiap resit dan bayaran, anda boleh memuat turun fail daripada bank anda dan membiarkan Manager menciptanya. Selepas itu, anda memberitahu Manager tujuan setiap satunya.

## 1. Muat turun fail daripada bank anda

Dalam perbankan dalam talian anda, cari “eksport” atau “muat turun transaksi”. Pilih salah satu format ini jika ditawarkan:

| Format | Sambungan fail | Catatan |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Boleh dipercayai |
| QIF | `.qif` | Boleh dipercayai |
| MT940 | `.sta`, `.swi`, `.940` | Boleh dipercayai |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Boleh dipercayai |
| IIF | `.iif` | Boleh dipercayai |
| CSV | `.csv` | Berfungsi jika fail mempunyai baris tajuk. Lihat di bawah |

Penyata PDF tidak boleh diimport.

### Jika anda menggunakan CSV

Fail CSV ialah jadual biasa, dan setiap bank menyusun failnya dengan cara yang berbeza. Manager memerlukan:

- Baris pertama yang mengandungi tajuk lajur.
- Lajur tarikh, dengan tajuk seperti ``Date`` atau ``Transaction Date``.
- Lajur amaun, dengan tajuk seperti ``Amount``. Atau dua lajur, ``Debit`` dan ``Credit``.
- Jika mahu, ``Description``, ``Payee`` dan ``Reference``.

Jika fail bank anda mempunyai tajuk yang berbeza, buka fail itu dalam hamparan, namakan semula tajuknya, dan simpan semula sebagai CSV.

Fail CSV tidak menyatakan sama ada 03/04 bermaksud 3 April atau 4 Mac. Manager menentukannya berdasarkan semua tarikh dalam fail. Fail yang hanya meliputi dua belas hari pertama sesuatu bulan tidak memberikan apa-apa petunjuk, jadi semak tarikhnya selepas mengimport fail sebegitu. Gunakan CSV hanya jika bank anda tidak menawarkan format lain.

## 2. Import

1. Buka `Bank and Cash Accounts`.
2. Klik `Import bank statement`.
3. Pilih akaun bank dan fail. Klik `Next`.
4. Manager memaparkan ringkasan: baki sebelum dan selepas, bilangan transaksi yang akan diimport, dan bilangan yang dikenal pasti sebagai sudah diimport.
5. Klik `Import`.

Anda juga boleh bermula dari dalam akaun: klik `Cleared balance` akaun itu, kemudian `Import bank statement`. Akaun itu sudah siap dipilih.

Wang masuk menjadi resit. Wang keluar menjadi bayaran. Setiap satunya dicipta tanpa akaun, maka statusnya **tidak berkategori**.

Setiap satunya membawa tarikh, keterangan dan rujukan daripada penyata, dan dijelaskan pada tarikhnya sendiri. Siapa yang membayar, atau siapa yang dibayar, dibiarkan kosong, kerana penyata tidak menyatakan sama ada sesuatu nama itu pelanggan, pembekal atau bukan kedua-duanya. Tetapkan `Paid by` atau `Payee` dengan peraturan bank, atau dengan menyunting transaksi itu.

### Penyata yang bertindih tidak menjadi masalah

Jika sesuatu baris dalam fail mempunyai tarikh dan amaun yang sama dengan transaksi yang telah dijelaskan dalam akaun bank itu, Manager menganggapnya sudah diimport dan melangkaunya. Jadi anda boleh memuat turun “30 hari terakhir” setiap minggu tanpa menghasilkan pendua.

Ujian yang sama, walaupun jarang, boleh melangkau baris yang bukan pendua. Jika dua transaksi berbeza dengan amaun yang sama dijelaskan pada hari yang sama dan anda telah memasukkan salah satunya secara manual, Manager tidak dapat menentukan yang mana satu antara kedua-duanya diwakili oleh baris dalam fail. Semak bilangan transaksi yang dikenal pasti sebagai sudah diimport sebelum anda klik `Import`, dan bandingkan `Cleared balance` dengan penyata selepas itu.

### Tarikh kunci

Baris yang bertarikh pada atau sebelum [tarikh kunci](/accountants/lock-date/) dilangkau.

## 3. Kategorikan

Selepas import, tab `Bank and Cash Accounts` menunjukkan bilangan di bawah `Uncategorized Receipts` dan `Uncategorized Payments`. Selagi anda belum menguruskannya, amaunnya berada dalam akaun `Suspense`.

Klik salah satu bilangan itu. Manager menyenaraikan transaksi tidak berkategori bagi akaun tersebut.

Bagi setiap baris terdapat tiga kemungkinan:

| Situasi | Apa yang perlu dilakukan |
|---|---|
| Ada peraturan bank yang sepadan | Manager menunjukkan akaun yang dicadangkan oleh peraturan itu. Tandakan baris tersebut |
| Tiada peraturan yang sepadan dan transaksi jenis ini akan berulang | Cipta peraturan daripada baris itu. Peraturan itu diisi dengan keterangan baris tersebut untuk anda. Lihat [Peraturan bank](/banking/bank-rules/) |
| Transaksi sekali sahaja | Buka transaksi itu dengan `Edit` dan pilih akaunnya |

Setelah anda menandakan baris yang cadangannya betul, klik `Batch Update`. Manager menggunakan akaun yang dicadangkan pada kesemuanya sekali gus.

Ulang untuk bayaran.

## 4. Uruskan baris khas

Sesetengah baris bukan sekadar pendapatan atau perbelanjaan biasa.

| Baris dalam penyata | Cara mengkategorikannya |
|---|---|
| Pelanggan membayar invois | `Accounts receivable` → pelanggan itu. Biarkan invois pada automatik, atau pilih invoisnya |
| Anda membayar invois pembekal | `Accounts payable` → pembekal itu |
| Pemindahan ke atau dari akaun anda yang lain | `Inter Account Transfers`. Lihat [Pemindahan antara akaun](/banking/transfers/) |
| Gaji yang dibayar | `Employee clearing account` → pekerja itu |
| Ambilan atau sumbangan modal pemilik | `Capital Accounts` → pemilik itu |
| Satu deposit yang meliputi beberapa invois | Sunting resit itu dan tambah satu baris bagi setiap invois |

::: warning Jangan rekodkan dua kali
Jika anda sudah memasukkan resit secara manual bagi bayaran pelanggan, dan bayaran yang sama kemudiannya tiba melalui import dengan tarikh yang berbeza, bayaran itu akan direkodkan dua kali. Bagi sesuatu akaun, pilih sama ada memasukkan bayaran secara manual atau bergantung pada import. Jika anda melakukan kedua-duanya, pastikan tarikh penjelasan dan amaun transaksi yang dimasukkan secara manual sama dengan penyata, supaya Manager mengenal pasti baris itu sebagai sudah diimport.
:::

::: tip Import menjimatkan kerja menaip, bukan kerja menyemak
Baca dengan teliti apa yang telah diimport dan cara ia dikategorikan. Sesuatu peraturan boleh sepadan dengan transaksi yang tidak anda fikirkan semasa menulisnya.
:::

## 5. Semak baki

Selepas mengkategorikan, bandingkan `Cleared balance` akaun itu dengan baki penutup dalam penyata bank anda. Kedua-duanya sepatutnya sama. Kemudian rekodkannya secara rasmi dengan [penyesuaian bank](/banking/reconciliation/).

## Buat asal import

Jika anda mengimport fail yang salah atau ke dalam akaun yang salah, buka `History` di bahagian atas sebelah kanan perniagaan dan buat asal import itu dari situ. Atau gunakan `Batch Delete` pada tab `Receipts` dan `Payments` untuk membuang transaksi yang diciptanya.

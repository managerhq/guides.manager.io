---
title: "Penyesuaian bank"
description: "Buktikan bahawa rekod anda sepadan dengan penyata bank, dan cari perbezaannya apabila tidak sepadan."
sourceHash: "27eb22e19144"
---
Penyesuaian bermaksud menyemak bahawa baki dalam Manager sama dengan baki dalam penyata bank anda pada tarikh yang sama. Penyesuaian mengesan transaksi yang tertinggal, pendua, amaun yang salah dan transaksi dalam akaun yang salah. Lakukannya bagi setiap akaun, setiap kali penyata tiba.

## Ideanya

Buku anda dan rekod bank menggambarkan akaun yang sama, dengan satu perbezaan: **masa**. Anda merekodkan bayaran pada hari anda membuatnya. Bank merekodkannya pada hari bayaran itu diproses.

Manager menangani hal ini dengan tarikh penjelasan pada setiap transaksi (lihat [Akaun bank dan tunai](/banking/bank-accounts/)):

- **Baki dijelaskan pada sesuatu tarikh** = semua yang telah diproses oleh bank sehingga tarikh itu. Inilah angka yang mesti sama dengan penyata.
- Transaksi yang **belum selesai** ada dalam buku anda tetapi belum ada dalam penyata.

Berlatihlah dengan contoh di bawah. Contoh ini bermula dengan satu kesilapan dalam buku. Setelah anda membetulkannya, gunakan butang “+ Tambah” di bahagian atas untuk mencuba amaun yang tersalah taip, dan kemudian cek yang belum diproses oleh bank.

<div data-widget="reconciliation"></div>

## Buat penyesuaian bagi akaun

Hidupkan tab `Bank Reconciliations` melalui `Customize`. Itulah nama penyesuaian bank pada skrin Manager.

1. Buka `Bank Reconciliations` dan klik `New Bank Reconciliation`.
2. Masukkan:
   - `Date`: tarikh tutup penyata bank.
   - `Bank account`: akaun itu.
   - `Statement balance`: baki penutup yang tercetak pada penyata.
3. Klik `Create`.

Manager membandingkan baki penyata dengan jumlah semua transaksi dalam akaun itu yang telah dijelaskan pada atau sebelum tarikh tersebut.

| `Status` | Maksud |
|---|---|
| `Reconciled` | Kedua-duanya sama. Kerja anda selesai |
| `Not reconciled` | Kedua-duanya berbeza. Lajur `Discrepancy` menunjukkan amaun perbezaannya |

Tiada penandaan baris demi baris. Jika jumlahnya sama pada tarikh penyata, akaun itu telah disesuaikan.

Klik `View` pada sesuatu penyesuaian untuk melihat pengiraannya, yang boleh anda cetak untuk simpanan:

| Baris | Maksud |
|---|---|
| `Closing balance as per bank statement` | Angka yang anda masukkan |
| `Pending deposit`, `Pending withdrawal` | Satu baris bagi setiap transaksi dalam buku anda sehingga tarikh itu yang belum diproses oleh bank |
| `Adjusted closing balance as per bank statement` | Baki penyata selepas mengambil kira butiran yang belum selesai itu |
| `Closing balance as per balance sheet` | Baki akaun itu dalam buku anda pada tarikh tersebut |
| `Discrepancy` | Perbezaan antara dua angka terakhir. Sifar apabila telah disesuaikan |

## Cari punca percanggahan

Klik amaun `Discrepancy`. Manager membimbing anda melalui semakan:

1. Manager menunjukkan baki penutup yang anda masukkan, dan baki penutup daripada penyesuaian sebelumnya jika ada. Pastikan anda menaipnya dengan betul.
2. Manager menyenaraikan transaksi yang masih belum selesai. Semak sama ada mana-mana daripadanya sebenarnya telah sampai ke bank pada tarikh penyata. Jika ya, klik `Edit` dan masukkan tarikh penjelasannya.
3. Manager menyenaraikan transaksi yang dijelaskan sejak penyesuaian sebelumnya, dengan butang `New Receipt` dan `New Payment` untuk baris yang tertinggal. Pergerakan bersih transaksi ini mesti sama dengan perbezaan antara dua baki penutup itu.

Bandingkan senarai itu dengan penyata.

| Apa yang anda temui | Pembetulan |
|---|---|
| Baris dalam penyata yang tiada dalam Manager | Masukkan resit atau bayaran yang tertinggal. Caj bank dan faedah ialah punca yang lazim |
| Transaksi dalam Manager yang tiada dalam penyata | Jika transaksi itu belum sampai ke bank, sunting dan tetapkan `Cleared` kepada `On a later date` tanpa tarikh, supaya statusnya belum selesai. Jika transaksi itu tidak sepatutnya wujud, padamkannya |
| Transaksi yang sama dua kali | Padam salah satunya |
| Amaun yang berbeza | Betulkan amaun itu dalam Manager |
| Amaun betul, akaun salah | Sunting transaksi itu dan pilih akaun bank yang betul |
| Tarikh penjelasan selepas tarikh penyata, atau sebelumnya, sedangkan penyata menunjukkan sebaliknya | Betulkan tarikh penjelasannya |

Petua berguna:

- **Percanggahan sama dengan amaun satu transaksi:** transaksi itu tertinggal atau berganda.
- **Percanggahan dua kali ganda amaun satu transaksi:** resit telah dimasukkan sebagai bayaran atau sebaliknya.
- **Percanggahan boleh dibahagi dengan 9:** dua digit telah tertukar tempat, contohnya 540 ditaip sebagai 450.
- **Senarainya panjang:** Manager menawarkan untuk menerima baki penutup bagi suatu tarikh di pertengahan tempoh. Baca baki hari itu daripada penyata anda dan masukkannya. Separuh yang sama kini telah disesuaikan, dan anda hanya perlu menyemak separuh lagi. Ulang, dan tidak lama kemudian anda hanya perlu meneliti beberapa hari, bukan sebulan.
- **Percanggahan itu sudah wujud sejak penyata yang lebih awal:** buat penyesuaian bagi tarikh yang lebih awal itu dahulu. Teruskan ke hadapan dari tarikh terakhir yang berjaya disesuaikan.

Setelah anda membetulkan puncanya, status bertukar kepada `Reconciled` dengan sendirinya. Anda tidak perlu menyunting penyesuaian itu.

## Cek dan deposit dalam perjalanan

Cek yang ditulis pada 28 Jun dan diproses oleh bank pada 3 Julai adalah betul di kedua-dua tempat:

- Dalam buku anda, wang itu keluar pada 28 Jun. Penyata untung rugi bulan Jun dan kunci kira-kira pada 30 Jun mengambil kiranya.
- Dalam penyata 30 Jun, cek itu tidak muncul. Tarikh penjelasannya ialah 3 Julai, maka penyesuaian 30 Jun tidak mengambil kiranya.

Itulah sebabnya `Can have pending transactions` perlu ditandakan pada akaun itu: setiap transaksi mendapat tarikh penjelasan yang berasingan daripada tarikhnya sendiri.

## Berapa kerap

Sekurang-kurangnya sebulan sekali, bagi setiap akaun bank dan kad kredit. Jika anda mengimport penyata setiap minggu, menyemak `Cleared balance` dengan baki bank hanya mengambil masa beberapa saat setiap kali.

## Selepas penyesuaian

Tab `Bank and Cash Accounts` menunjukkan tarikhnya dalam `Last Bank Reconciliation`. Apabila keseluruhan sesuatu tempoh telah disesuaikan dan disemak, pertimbangkan untuk menetapkan [tarikh kunci](/accountants/lock-date/).

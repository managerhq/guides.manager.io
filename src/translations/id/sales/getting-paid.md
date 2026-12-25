---
title: "Menerima pembayaran"
description: "Catat pembayaran pelanggan atas sebuah faktur. Pembayaran sebagian, satu pembayaran untuk beberapa faktur, uang muka, dan cara Manager mencocokkan pembayaran dengan sendirinya."
sourceHash: "1d26f8855b38"
---
Ketika pelanggan membayar faktur, Anda mencatat sebuah penerimaan. Penerimaan itu masuk ke `Accounts receivable`, bukan ke akun penjualan: penjualannya sudah dihitung ketika Anda menerbitkan faktur. Mencatatnya lagi sebagai penjualan berarti menghitungnya dua kali.

## Cara cepat

1. Buka fakturnya dengan `View`.
2. Klik `Copy to` → `New Receipt`.
3. Manager mengisikan pelanggan, akun, faktur, dan sisa tagihannya. Atur `Date`, pilih akunnya di `Received in`, dan ubah jumlahnya jika itu pembayaran sebagian.
4. Klik `Create`.

## Cara panjang

Pada penerimaan baru:

1. `Paid by`: `Customer`, lalu pilih pelanggannya.
2. Pada baris, `Account`: `Accounts receivable`.
3. Dua kolom isian lagi muncul. `Customer`: pilih pelanggannya. `Invoice`: pilih fakturnya, atau biarkan tetap menampilkan `Automatic`.
4. Masukkan jumlahnya.

## Pengaruhnya pada pembukuan Anda

| Akun | Debit | Kredit |
|---|--:|--:|
| Kas & Setara Kas (rekening bank) | 1,100.00 | |
| Piutang (pelanggan) | | 1,100.00 |

Laba tidak terpengaruh.

## Pembayaran sebagian

Masukkan jumlah yang benar-benar diterima. Faktur tetap berstatus `Coming due` atau `Overdue` dengan `Balance due` yang lebih kecil. Catat pembayaran berikutnya dengan cara yang sama.

## Satu pembayaran untuk beberapa faktur

Pilih salah satu:

- tambahkan satu baris untuk setiap faktur, masing-masing dengan `Accounts receivable`, pelanggan, faktur, dan jumlah untuk faktur itu; atau
- pakai satu baris, biarkan `Invoice` tetap `Automatic`, dan biarkan Manager membagi uangnya.

Dari laporan `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` membuat penerimaan dengan satu baris untuk setiap faktur yang belum dibayar.

## Pencocokan otomatis

Ketika uang dikreditkan ke pelanggan tanpa menyebut faktur, Manager menerapkannya untuk Anda:

1. Manager mengambil faktur-faktur pelanggan yang belum dibayar menurut urutan **tanggal jatuh tempo**, yang paling awal lebih dulu. Faktur yang jatuh tempo pada hari yang sama diurutkan menurut referensinya.
2. Manager melunasi faktur pertama, lalu membawa sisanya ke faktur berikutnya.
3. Apa pun yang tersisa setelah semua faktur lunas tetap berada di akun pelanggan sebagai kredit, dan dipakai oleh faktur berikutnya untuk pelanggan itu.

Menyebut faktur pada baris mengesampingkan aturan ini untuk jumlah tersebut.

Cobalah. Pelanggan di bawah ini mempunyai tiga faktur yang belum dibayar. Masukkan jumlah yang diterima dan lihat ke mana perginya. Lalu gunakan tombol “+ Tambah” di bagian atas untuk menyebut sebuah faktur pada baris penerimaan.

<div data-widget="allocation"></div>

Pencocokan yang sama berlaku untuk nota kredit yang fakturnya tidak dipilih, dan di sisi pembelian untuk pembayaran yang Anda lakukan kepada pemasok.

::: tip Kapan perlu menyebut fakturnya
Biarkan otomatis ketika pelanggan sekadar membayar utangnya, yang tertua lebih dulu. Sebutkan fakturnya ketika pelanggan memberi tahu Anda faktur mana yang dibayarnya, terutama jika pelanggan sedang mempersoalkan faktur yang lebih lama.
:::

## Uang muka dan pembayaran di muka

Pelanggan membayar sebelum Anda membuat faktur.

1. Catat penerimaan ke `Accounts receivable` → pelanggannya. Tidak ada faktur yang dapat dipilih.
2. `Status` pelanggan menjadi `Overpaid` dan saldonya negatif: Anda berutang barang kepadanya atau harus mengembalikan uangnya.
3. Ketika Anda menerbitkan faktur, uang muka itu diterapkan ke faktur tersebut secara otomatis.

Sampai saat itu uang tersebut bukan pendapatan. Uangnya ada di rekening bank Anda, tetapi Anda berutang kepada pelanggan atas uang itu.

Hal yang perlu diperhatikan:

- **Jangan memilih `Item`** pada baris uang muka, meskipun uang muka itu untuk barang. Sebuah item akan mencatat penjualan. Penjualannya dicatat nanti, oleh faktur.
- **Pajak.** Uang muka biasanya tidak memakai `Tax Code`, karena belum ada yang diserahkan. Sebagian otoritas pajak memang mengenakan pajak atas uang muka saat diterima. Periksa aturan yang berlaku di tempat Anda.
- **Orang lain yang membayar uang muka.** Atur `Paid by` menjadi `Other` dan ketik nama pembayarnya. Pada baris `Accounts receivable` Anda lalu dapat memilih pelanggan mana pun.
- **Uang muka hanya dipakai oleh faktur.** Jika nantinya Anda mencatat penjualan itu sebagai penerimaan biasa ke akun pendapatan, uang muka tetap berada di akun pelanggan tanpa tersentuh. Terbitkan faktur untuk penjualan itu, dan catat penerimaan atas faktur tersebut untuk bagian yang tidak tertutup uang muka.
- **Pelanggan mempunyai faktur lama yang belum dibayar.** Uang muka yang dicatat dengan cara ini diterapkan lebih dulu ke faktur-faktur tersebut, mulai dari tanggal jatuh tempo yang paling lama, dan itu mungkin tidak sesuai dengan kesepakatan Anda. Untuk mencegahnya, simpan uang muka di luar `Accounts receivable` seperti dijelaskan berikut ini.

### Memisahkan uang muka

Jika uang muka tidak boleh terserap oleh faktur lain, atau Anda ingin uang muka tampil sebagai angka tersendiri di neraca, simpan uang muka itu di sebuah [akun spesial](/assets/special-accounts/).

1. Buat akun spesial untuk uang muka pelanggan itu, dalam akun pengontrol di bawah kewajiban, misalnya “Uang muka pelanggan”.
2. Catat penerimaan ke akun spesial itu, bukan ke `Accounts receivable`. Faktur-faktur pelanggan tetap belum dibayar dan akun spesial menampilkan jumlah yang Anda pegang.
3. Ketika Anda membuat faktur untuk pekerjaan itu, tambahkan satu baris pada faktur untuk akun spesial yang sama dengan uang muka sebagai jumlah negatif. Total faktur adalah jumlah yang masih harus dibayar pelanggan, dan akun spesial kembali menjadi nol.

::: example
Seorang pelanggan dengan dua faktur yang belum dibayar membayar 5,000 sebagai uang muka atas pesanan baru. Jika dicatat ke `Accounts receivable`, 5,000 itu akan melunasi kedua faktur lama. Jika dicatat ke akun spesial, faktur-faktur lama tetap terutang. Pesanan itu kemudian difakturkan sebesar 12,000 dengan baris kedua sebesar −5,000 ke akun spesial, sehingga faktur menagih 7,000.
:::

Cara ini opsional. Bagi kebanyakan usaha, cara sederhana di atas sudah cukup.

## Kelebihan bayar

Jika pelanggan membayar lebih dari utangnya, catat jumlah yang Anda terima. Kelebihannya tetap menjadi kredit di akunnya. Biarkan untuk faktur berikutnya atau [kembalikan dananya](/sales/credit-notes/).

## Ketika hasil pencocokan tidak terduga

### Faktur baru sudah terbayar sebagian

Anda membuat faktur dan `Balance due`-nya langsung lebih rendah daripada totalnya. Pelanggan mempunyai kredit di akunnya, dan Manager memakainya. Biasanya itu benar: Anda tidak semestinya meminta pelanggan membayar uang yang sudah Anda pegang.

Jika Anda tidak menduga adanya kredit, cari dari mana asalnya:

1. Klik `Balance due` faktur itu. Daftarnya menampilkan penerimaan atau nota kredit mana yang diterapkan.
2. Untuk gambaran lengkapnya, klik angka `Accounts receivable` pelanggan pada tab `Customers`, atau buat laporan `Customer Statements (Transactions)` untuk pelanggan itu.

Penyebab yang lazim:

| Penyebab | Perbaikan |
|---|---|
| Pelanggan memang membayar lebih atau membayar di muka | Tidak ada. Ini sudah benar |
| Penerimaan dicatat atas pelanggan yang salah | Sunting penerimaannya dan pilih pelanggan yang benar |
| Penerimaan atau nota kredit yang dimaksudkan untuk satu faktur dibiarkan `Automatic`, padahal faktur itu bukan yang tertua | Sunting dan pilih fakturnya |

### Faktur menampilkan `Overpaid`

Jumlah yang diterapkan ke faktur itu melebihi totalnya, sehingga `Balance due`-nya negatif. Klik `Balance due` untuk melihat semua yang diterapkan padanya, lalu sunting transaksi yang salah.

| Penyebab | Perbaikan |
|---|---|
| Pelanggan membayar lebih dari nilai faktur | Sunting penerimaannya dan pecah menjadi dua baris: jumlah faktur dengan fakturnya dipilih, dan sisanya dengan `Invoice` dibiarkan `Automatic`. Sisanya masuk ke faktur lain yang belum dibayar atau tetap sebagai kredit |
| Penerimaan menyebut faktur yang salah | Sunting penerimaannya dan pilih faktur yang benar |
| Nota kredit menyebut faktur yang sudah dibayar | Tidak ada yang salah dengan saldo pelanggan. Agar kredit itu dapat berpindah ke faktur lain, sunting nota kreditnya dan kosongkan `Sales Invoice` |
| Anda menyebut satu faktur pada sebuah penerimaan padahal yang dimaksud pelanggan faktur lain | Lihat contoh |

::: example Menyebut faktur yang salah
Seorang pelanggan mempunyai dua faktur yang belum dibayar: yang lebih lama sebesar 5,000 dan yang lebih baru sebesar 150.

1. Pelanggan membayar 150 tanpa mengatakan untuk apa. Anda mencatatnya atas faktur yang lebih lama, yang kini menampilkan sisa tagihan 4,850.
2. Pelanggan membayar 5,000 dan mengatakan itu untuk faktur yang lebih lama. Anda mencatatnya demikian.

Faktur yang lebih lama kini `Overpaid` sebesar 150 dan faktur yang lebih baru masih menampilkan sisa tagihan 150, padahal pelanggan tidak berutang apa pun. Penerimaan pertamalah yang keliru. Sunting penerimaan itu dan kosongkan kolom isian `Invoice`. Manager memindahkan 150 itu ke faktur yang masih memerlukannya, dan keduanya menampilkan `Paid in full`.
:::

Faktur berstatus `Overpaid` tidak berarti total pelanggan itu salah. `Accounts receivable` pelanggan sama saja dalam kedua keadaan. Artinya, uang itu tercatat pada dokumen yang salah. Bereskan hal seperti ini sebelum Anda mengirim laporan pelanggan.

## Pembayaran dengan sesuatu selain uang

| Situasi | Cara mencatatnya |
|---|---|
| Pelanggan mengembalikan barang atau Anda menyetujui pengurangan | [Nota kredit](/sales/credit-notes/) |
| Pelanggan memotong pajak dari pembayarannya | [Potongan pajak penghasilan](/tax/withholding-tax/) |
| Anda berutang kepada pihak yang sama sebagai pemasok dan sepakat untuk saling mengompensasikan | Entri jurnal: debit `Accounts payable` → pemasok, kredit `Accounts receivable` → pelanggan |
| Utang itu tidak akan pernah dibayar | Hapus bukukan: lihat [Entri jurnal](/accountants/journal-entries/) |
| Bank memotong biaya dari pembayaran itu | Dua baris pada penerimaan: `Accounts receivable` sebesar jumlah faktur penuh, dan satu baris negatif ke akun beban administrasi bank sebesar biayanya |

## Pembayaran yang masuk lewat impor bank

Ketika Anda mengimpor rekening koran, pembayaran pelanggan masuk sebagai penerimaan tak terkategori. Kategorikan ke `Accounts receivable` → pelanggannya. Sebuah [aturan bank](/banking/bank-rules/) dapat melakukannya untuk pelanggan yang membayar secara rutin.

## Memeriksa siapa yang sudah membayar

- Tab `Sales Invoices`: urutkan menurut `Status` atau `Days overdue`.
- Tab `Customers`: kolom `Accounts receivable`.
- `Reports` → `Aged Receivables`.

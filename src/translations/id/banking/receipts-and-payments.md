---
title: "Penerimaan dan pembayaran"
description: "Catat uang yang masuk dan keluar. Setiap kolom isian pada formulir, beserta pembahasan kasus-kasus yang umum."
sourceHash: "1afc8d0c0824"
---
**Penerimaan** mencatat uang yang masuk ke akun bank atau kas. **Pembayaran** mencatat uang yang keluar dari akun tersebut. Keduanya mencakup sebagian besar hal yang dicatat oleh usaha kecil.

Kedua formulir itu saling mencerminkan, jadi panduan ini menjelaskan penerimaan dan menyebutkan di mana pembayaran berbeda.

## Mencatat penerimaan

Buka `Receipts` lalu klik `New Receipt`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Hari uang diterima |
| `Reference` | Opsional: nomor penerimaan, atau referensi dari rekening koran |
| `Paid by` | Siapa yang membayar: `Customer`, `Supplier`, atau `Other`. Dengan `Other` Anda dapat mengetik nama apa saja |
| `Received in` | Akun bank atau kas tempat uang masuk |
| `Cleared` | Hanya untuk akun yang dapat memiliki transaksi tertunda. Lihat [Akun bank dan kas](/banking/bank-accounts/) |
| `Description` | Ringkasan opsional untuk seluruh penerimaan |

Berikutnya baris-barisnya. Setiap baris menyatakan untuk apa sebagian dari uang itu.

| Kolom | Yang diisi |
|---|---|
| `Item` | Opsional. Item persediaan atau item bukan persediaan. Mengisi sisa baris secara otomatis |
| `Account` | Untuk apa uang itu |
| `Description` | Rincian opsional |
| `Qty`, `Unit price` | Muncul jika Anda mengaktifkan kolom-kolom itu. Jika tidak, hanya ada satu kolom `Amount` |
| `Tax Code` | Muncul setelah Anda memiliki kode pajak |
| `Project`, `Division` | Muncul jika Anda menggunakannya dan akunnya mengizinkan |

Klik `Add line` untuk membagi satu penerimaan ke beberapa akun. Klik `Create` setelah selesai.

Pada **pembayaran**, `Paid by` menjadi `Payee` dan `Received in` menjadi `Paid from`. Selebihnya sama.

## Memilih akun

Akun menjawab pertanyaan “untuk apa uang ini?”.

| Situasi | Akun yang dipilih |
|---|---|
| Penjualan tunai | Akun pendapatan penjualan Anda, atau pilih item persediaannya |
| Pelanggan membayar faktur | `Accounts receivable`, lalu pelanggannya, lalu fakturnya |
| Membayar faktur pemasok | `Accounts payable`, lalu pemasoknya, lalu fakturnya |
| Membayar tagihan yang tidak pernah Anda masukkan sebagai faktur | Akun bebannya: sewa, listrik, bahan bakar |
| Pemilik menyetor atau mengambil uang | `Capital Accounts`, lalu pemiliknya |
| Membayar gaji pegawai | `Employee clearing account`, lalu pegawainya |
| Membeli peralatan | `Fixed assets, at cost`, lalu asetnya |
| Membayar pajak kepada pemerintah | `Tax payable` |
| Pinjaman yang diterima atau dilunasi | Akun pinjamannya |
| Bunga bank yang diterima, biaya bank yang dibayar | Akun pendapatan, akun beban |

Jika Anda tidak yakin apakah sesuatu itu pendapatan atau beban, baca [Hal-hal yang bukan pendapatan atau beban](/concepts/not-income-not-expense/).

Jika Anda mengosongkan `Account`, jumlahnya masuk ke `Suspense` sampai Anda kembali dan memilih akun.

## Pajak pada penerimaan dan pembayaran

Jumlah pada penerimaan dan pembayaran dianggap **sudah termasuk** pajak kecuali Anda menyatakan sebaliknya. Jika Anda menerima 110 dan kode pajaknya 10%, masukkan 110 dan Manager menghitung bahwa 100 adalah pendapatan dan 10 adalah pajak.

Centang `Amounts are tax exclusive` jika jumlah yang Anda ketik adalah jumlah sebelum pajak.

Ini kebalikan dari faktur, yang jumlahnya belum termasuk pajak kecuali Anda mencentang `Amounts are tax inclusive`. Lihat [Pajak pada transaksi](/tax/tax-on-transactions/).

## Opsi di bawah baris

| Opsi | Fungsinya |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Menambahkan kolom-kolom itu ke baris |
| `Amounts are tax exclusive` | Pajak ditambahkan di atas jumlah |
| `Fixed total` | Anda memasukkan total yang benar-benar bergerak di bank. Jika jumlah baris-barisnya berbeda, selisihnya masuk ke `Suspense`. Berguna saat Anda tahu totalnya tetapi belum menentukan pembagiannya |
| `Custom title` | Mengubah judul pada dokumen cetak |
| `Footers` | Menambahkan teks di bagian bawah dokumen cetak |

## Contoh kasus

### Penjualan tunai

Seorang pelanggan membeli barang seharga 55.00 termasuk pajak 10% dan membayar tunai.

- `Received in`: Kas toko. `Paid by`: `Other`.
- Baris: `Account` Penjualan, `Tax Code` 10%, jumlah 55.00.

Manager mencatat penjualan 50.00 dan pajak terutang 5.00.

Penjualan tunai tidak harus dibayar dengan uang kertas dan koin. Penjualan tunai adalah penjualan apa pun yang dibayar pelanggan di tempat, sehingga tidak diperlukan faktur. Toko dengan banyak penjualan kecil dapat memasukkan satu penerimaan untuk seluruh hasil penjualan sehari, bukan satu penerimaan per penjualan.

::: note Yang tidak tercakup oleh penjualan tunai
Penerimaan yang langsung masuk ke akun pendapatan atau ke suatu barang tidak pernah menyentuh `Accounts receivable`. Jadi penerimaan itu tidak memakai saldo kredit yang dimiliki pelanggan pada Anda, dan tidak muncul di laporan tagihan pelanggan, meskipun Anda memilih pelanggan itu di `Paid by`. Jika Anda memerlukan salah satunya, terbitkan faktur penjualan lalu catat penerimaan atas faktur itu. Hal yang sama berlaku untuk pembelian dari pemasok dengan pembayaran biasa.
:::

### Pelanggan membayar faktur

Cara cepatnya: buka fakturnya, klik `Copy to` → `New Receipt`, pilih rekening bank, klik `Create`. Lihat [Menerima pembayaran](/sales/getting-paid/).

### Satu pembayaran untuk beberapa hal

Anda membayar 1,340 ke toko bangunan: 900 untuk bahan suatu pekerjaan, 240 untuk perkakas, dan 200 untuk perlengkapan kebersihan.

- Tiga baris, masing-masing dengan akun dan jumlahnya sendiri.

Rekening koran menampilkan satu penarikan sebesar 1,340, begitu pula Manager, sementara beban Anda terbagi dengan benar.

### Pengembalian dana dari pemasok

- `Paid by`: `Supplier`, pilih pemasoknya.
- Baris: akun beban yang sama dengan pembelian aslinya. Pengembalian dana mengurangi beban itu.

Jika pembelian aslinya berupa faktur pembelian dengan nota debit, gunakan `Accounts payable` dan pemasoknya. Lihat [Nota debit](/purchases/debit-notes/).

### Pembayaran yang ditolak

Cek pelanggan dikembalikan tanpa dibayar, atau bank menarik kembali suatu setoran. Lihat [Pembayaran yang ditolak dan dibatalkan](/banking/bounced-payments/).

## Daftar

Daftar `Receipts` dan `Payments` menampilkan tanggal, kapan transaksi kliring, referensi, siapa yang membayar atau dibayar, rekening bank, keterangan, akun yang dipakai, dan jumlahnya. Gunakan `Search` untuk mencari transaksi berdasarkan jumlah, nama, atau referensi.

Transfer antar akun tidak ada di daftar ini. Transfer memiliki tabnya sendiri. Ketiga jenis transaksi itu muncul bersama saat Anda mengeklik saldo suatu akun di tab `Bank and Cash Accounts`.

## Memindahkan banyak baris ke akun lain

`Find & recode`, di bagian bawah tab `Receipts` dan `Payments`, mengubah akun atau kode pajak pada banyak baris sekaligus.

1. Klik `Find & recode`. Manager menampilkan daftar baris penerimaan (atau baris pembayaran), satu baris daftar untuk setiap baris transaksi, sehingga satu baris dari transaksi yang dipecah dapat diubah tanpa mengubah baris lainnya.
2. Ketik di kotak pencarian untuk mempersempit daftar. Pencarian mencakup tanggal, rekening bank, keterangan, akun, dan kode pajak.
3. Centang baris yang akan diubah.
4. Di bagian bawah, pilih `Account` yang baru, kode pajak yang baru, atau keduanya. Yang Anda kosongkan tetap seperti semula.
5. Klik `Bulk Update`.

Baris yang memiliki barang tidak ditampilkan, karena barang itulah yang menentukan akunnya.

::: example Memecah satu akun pendapatan menjadi tiga
Seorang pengusaha katering mencatat setiap penjualan ke satu akun “Penjualan”. Kini ia ingin melihat pernikahan dan acara pribadi secara terpisah. Ia mengganti nama “Penjualan” menjadi “Katering perusahaan”, menambahkan dua akun pendapatan, mencari penerimaan pernikahan di `Find & recode`, mencentangnya, lalu memindahkannya ke “Pernikahan”. Kemudian ia melakukan hal yang sama untuk acara pribadi.
:::

Ini juga cara perbaikan yang cepat ketika sebuah [aturan bank](/banking/bank-rules/) mengirim baris hasil impor ke akun yang salah, atau ketika akuntan Anda memutuskan pada akhir tahun bahwa sekelompok pembayaran seharusnya masuk ke akun beban yang lain.

## Penerimaan dan pembayaran yang tidak Anda ketik

- **Rekening koran yang diimpor** membuat penerimaan dan pembayaran untuk Anda. Lihat [Mengimpor rekening koran](/banking/import-bank-statements/).
- Penerimaan dan pembayaran **berulang**, seperti sewa, dapat diatur satu kali saja. Lihat [Transaksi berulang](/customize/recurring-transactions/).
- **Salin ke** dari sebuah faktur mengisi penerimaan atau pembayaran untuk faktur itu.

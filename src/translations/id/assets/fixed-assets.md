---
title: "Aset tetap dan penyusutan"
description: "Catat peralatan, kendaraan, dan bangunan, sebarkan harga perolehannya selama tahun-tahun pemakaian, dan tangani penjualan atau pembuangannya."
sourceHash: "60f9b8881bfa"
---
Aset tetap adalah sesuatu yang dibeli bisnis untuk dipakai selama beberapa tahun: kendaraan, mesin, komputer, perabot, bangunan. Harga perolehannya bukan beban pada tahun pembelian. Harga itu disebarkan selama masa manfaatnya. Bagian yang dibebankan setiap tahun disebut **penyusutan**.

::: owner
Anda membeli mobil van seharga 20,000 dan memperkirakan akan memakainya selama lima tahun. Jika seluruh 20,000 itu membebani laba tahun ini, tahun ini akan tampak sangat buruk dan empat tahun berikutnya tampak terlalu bagus, padahal van itu bekerja sama kerasnya setiap tahun. Penyusutan membebankan satu bagian ke tiap tahun.
:::

## Tiga akun

| Akun | Jenis | Isinya |
|---|---|---|
| `Fixed assets, at cost` | Aset | Jumlah yang Anda bayar untuk aset-aset itu |
| `Fixed assets, accumulated depreciation` | Aset (negatif) | Seluruh penyusutan yang sudah dibebankan sampai saat ini |
| `Fixed assets - depreciation` | Beban | Penyusutan yang dibebankan dalam periode berjalan |

**Nilai buku** = harga perolehan − akumulasi penyusutan. Sebesar itulah aset disajikan di neraca.

## 1. Membuat aset

Aktifkan `Fixed Assets` melalui `Customize`. Klik `New Fixed Asset`.

| Kolom isian | Yang diisi |
|---|---|
| `Item code` | Opsional: nomor aset |
| `Item name` | Misalnya “Van pengiriman, ABC-123” |
| `Description` | Opsional: nomor seri, lokasi |
| `Depreciation rate` | Persen per tahun. Dipakai oleh kertas kerja penyusutan |
| `Division` | Jika Anda menggunakan divisi |
| Akun pengontrol | Jika Anda membuat akun pengontrol kustom, untuk harga perolehan dan untuk akumulasi penyusutan |
| `Custom depreciation expense account` | Untuk membebankan penyusutan aset ini ke akun beban lain |

Tidak ada kolom harga perolehan. Harga perolehan berasal dari transaksi pembeliannya.

## 2. Mencatat pembelian

Pada pembayaran atau faktur pembelian untuk aset tersebut:

1. Pada baris, pilih akun `Fixed assets, at cost`.
2. Pilih asetnya di kolom isian `Fixed asset` yang muncul.
3. Masukkan jumlahnya.

| Akun | Debit | Kredit |
|---|--:|--:|
| Aset tetap, dalam biaya (Van pengiriman) | 20,000.00 | |
| Kas & Setara Kas | | 20,000.00 |

`Acquisition cost` aset itu sekarang tampil di tab `Fixed Assets`.

Membuat aset tidak mencatat apa pun di akun Anda. Sampai Anda memasukkan pembeliannya, aset itu berada di tab `Fixed Assets` tanpa harga perolehan. Dokumen mana yang Anda gunakan bergantung pada cara Anda membayar:

| Cara Anda membelinya | Catat |
|---|---|
| Dibayar langsung dari rekening bank atau kas | Pembayaran |
| Secara kredit dari pemasok | [Faktur pembelian](/purchases/purchase-invoices/) |
| Seseorang membayar dari kantong sendiri | [Klaim pengeluaran](/purchases/expense-claims/) |
| Dengan pinjaman yang dibayarkan langsung kepada penjual | [Entri jurnal](/accountants/journal-entries/): debit `Fixed assets, at cost` → aset, kredit akun pinjaman |

::: note Angsuran pinjaman bukan bagian dari aset
Jika sebuah aset dibiayai dengan pinjaman, buat dahulu akun kewajiban untuk pinjaman itu. Angsuran masuk ke akun pinjaman tersebut, dan bunganya ke akun beban. Keduanya tidak mengubah harga perolehan, penyusutan, atau nilai buku aset.
:::

Biaya di kemudian hari yang meningkatkan aset, seperti mesin baru untuk kendaraan, ditambahkan dengan cara yang sama. Perbaikan dan servis adalah beban biasa.

Jika Anda sudah memiliki aset itu sebelum mulai memakai Manager, masukkan harga perolehan dan penyusutannya sampai saat itu di `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Mencatat penyusutan

Manager tidak menyusutkan secara otomatis. Anda yang memasukkan penyusutan, biasanya setahun sekali atau sebulan sekali.

Aktifkan `Depreciation Entries`. Klik `New Depreciation Entry`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Hari terakhir periode |
| `Reference`, `Description` | Opsional |
| Baris | `Fixed asset` dan `Amount` untuk tiap aset |

| Akun | Debit | Kredit |
|---|--:|--:|
| Penyusutan Aset Tetap | 4,000.00 | |
| Akumulasi Penyusutan Aset Tetap (Van pengiriman) | | 4,000.00 |

Manager menjumlahkan apa yang Anda masukkan. Di tab `Fixed Assets`, klik angka `Depreciation` suatu aset untuk melihat setiap entri yang dibuat untuknya.

::: example Garis lurus, bulanan
Sebuah mesin pengemas berharga 10,500 dan diperkirakan bertahan 10 tahun, yaitu 120 bulan. Setiap bulan Anda memasukkan 10,500 ÷ 120 = 87.50.
:::

### Biarkan Manager yang menghitung

`Reports` → `Depreciation Calculation Worksheet` menghitungkan jumlahnya untuk Anda.

1. Klik `New Report` dan masukkan periodenya.
2. Untuk tiap aset, laporan ini menampilkan penyusutan hasil perhitungannya, penyusutan yang sudah Anda masukkan untuk periode itu, dan selisihnya.
3. Klik `New Depreciation Entry` pada laporan. Manager mengisi entri penyusutan dengan selisih-selisih tersebut, bertanggal hari terakhir periode. Periksa angkanya, ubah yang perlu diubah, dan klik `Create`.

Kertas kerja ini memakai metode **saldo menurun**: setiap periode, `Depreciation rate` aset diterapkan pada nilai buku di awal periode, sebanding dengan jumlah harinya. Aset yang dibeli di tengah periode disusutkan sejak hari pembeliannya.

Dua hal yang perlu diketahui:

- **Kerjakan menurut urutan tanggal.** Kertas kerja berangkat dari nilai buku tiap aset pada hari pertama periode. Jika penyusutan periode sebelumnya belum dimasukkan, nilai buku itu terlalu tinggi, begitu pula hasilnya. Masukkan periode-periode sebelumnya terlebih dahulu.
- **Tarifnya per 365 hari.** Penyusutan sehari adalah tarif tahunan ÷ 365, sehingga hasil untuk tahun kabisat sedikit lebih tinggi daripada tahun biasa.

### Perbandingan dua metode

| Metode | Beban tiap tahun | Pola |
|---|---|---|
| Garis lurus | Harga perolehan × tarif | Sama setiap tahun, sampai nol |
| Saldo menurun | Nilai buku × tarif | Lebih besar di awal, lebih kecil kemudian, tidak pernah benar-benar nol |

<div data-widget="depreciation"></div>

Jika Anda memakai garis lurus, atau metode apa pun yang ditetapkan aturan pajak Anda, hitung sendiri jumlahnya dan ketikkan ke entri penyusutan. Kertas kerja itu hanyalah kemudahan, bukan keharusan.

## Membaca tab Aset Tetap

| Kolom | Arti |
|---|---|
| `Acquisition cost` | Total yang Anda bayar |
| `Depreciation` | Akumulasi penyusutan |
| `Book value` | Harga perolehan dikurangi penyusutan |
| `Status` | `Active` atau `Disposed` |

`Reports` → `Fixed Asset Summary` menampilkan harga perolehan, penyusutan, dan nilai buku untuk suatu periode: sebuah daftar aset tetap.

## 4. Menjual atau membuang aset

Saat sebuah aset dijual, dibuang, hilang, atau dihibahkan, keluarkan aset itu dari neraca. Kalau tidak, harga perolehan dan akumulasi penyusutan terus membengkak oleh aset yang sudah tidak Anda miliki.

Lakukan dalam urutan ini:

1. **Bebankan penyusutan** sampai tanggal pelepasan, jika begitu kebijakan Anda.
2. **Jika Anda menjualnya, catat penjualannya terlebih dahulu.** Masukkan penerimaan (atau faktur penjualan, jika pembeli membayar belakangan) bertanggal pada atau sebelum tanggal pelepasan. Pada baris, pilih akun `Fixed assets, at cost` lalu asetnya, dan masukkan harga jualnya. Ini mengurangi nilai tercatat aset itu dalam pembukuan Anda.
3. **Tandai sebagai dilepas.** Sunting asetnya, centang `Disposed fixed asset`, masukkan `Date of disposal`, dan klik `Update`.

Pada tanggal pelepasan, Manager mengeluarkan apa pun yang tersisa untuk aset itu di `Fixed assets, at cost` dan di `Fixed assets, accumulated depreciation`, lalu memasukkan selisihnya ke akun beban `Fixed assets - loss on disposal`. Untuk memakai akun lain, pilih akun itu di kolom isian `Account` yang muncul di sebelah tanggal.

Karena harga jual sudah dikurangkan dari aset, jumlah yang sampai ke `Fixed assets - loss on disposal` adalah nilai buku dikurangi harga jual: kerugian Anda atas penjualan itu. Jika Anda menjual di atas nilai buku, jumlahnya menjadi beban negatif, yang berarti keuntungan. Jika Anda membuang aset itu dan tidak mendapat apa-apa, jumlahnya adalah seluruh nilai buku.

::: example
Van itu berharga perolehan 20,000 dan memiliki akumulasi penyusutan 12,000, jadi nilai bukunya 8,000. Anda menjualnya seharga 9,500.

Penerimaannya:

| Akun | Debit | Kredit |
|---|--:|--:|
| Kas & Setara Kas | 9,500.00 | |
| Aset tetap, dalam biaya (Van pengiriman) | | 9,500.00 |

Pelepasannya, yang dibuat oleh Manager:

| Akun | Debit | Kredit |
|---|--:|--:|
| Akumulasi Penyusutan Aset Tetap (Van pengiriman) | 12,000.00 | |
| Aset tetap, dalam biaya (Van pengiriman) | | 10,500.00 |
| Kerugian Penghapusan Aset Tetap | | 1,500.00 |

Kredit sebesar 1,500 di akun beban: keuntungan atas penjualan sebesar 1,500.
:::

::: warning Catat penjualannya sebelum mencentang kotak itu
Aset yang sudah dilepas tidak dapat lagi dipilih pada transaksi baru, dan hanya jumlah yang bertanggal pada atau sebelum tanggal pelepasan yang ikut dalam pelepasan. Jika aset itu sudah telanjur Anda tandai dilepas, Anda dapat menghilangkan centang pada kotak itu, memasukkan penjualannya, lalu mencentangnya lagi. Atau catat penerimaannya langsung ke `Fixed assets - loss on disposal`. Angka labanya sama saja dengan kedua cara itu.
:::

`Reports` → `Fixed Asset Summary` menampilkan seluruh ceritanya untuk suatu periode. Untuk tiap aset, pembelian muncul di bawah `Acquisition cost`, penjualan yang dicatat seperti di atas muncul di bawah `Consideration received`, dan jumlah yang dikeluarkan saat pelepasan muncul di bawah `Profit (loss)`. Penjualan yang dicatat langsung ke `Fixed assets - loss on disposal` tidak muncul di laporan ini, karena tidak dicatat ke asetnya.

Aset yang sudah dilepas tetap berada di tab `Fixed Assets` dengan status `Disposed`, dan riwayatnya tetap tersimpan.

## Membebankan seluruh harga perolehan pada tahun pertama

Sebagian aturan pajak mengizinkan Anda mengurangkan seluruh harga perolehan aset pada tahun pembeliannya. Tetap buat asetnya dan catat pembeliannya seperti di atas. Lalu masukkan entri penyusutan sebesar seluruh harga perolehan. Aset itu tetap ada dalam daftar Anda dengan nilai buku nol, dan memang itulah yang Anda inginkan: Anda masih memilikinya, dan jika nanti Anda menjualnya, harga jualnya menjadi keuntungan.

Jika aturan semacam itu mengharuskan aset tetap dipakai selama sejumlah tahun, pantau dengan [kolom kustom](/customize/custom-fields/) pada aset tetap, misalnya tanggal aset mulai dipakai, metode yang digunakan, dan tanggal berakhirnya jangka waktu itu. Bila ditampilkan sebagai kolom, kolom kustom itu mengubah tab `Fixed Assets` menjadi daftar yang dapat Anda periksa sebelum melepas aset apa pun.

## Barang bernilai kecil

Kebanyakan usaha menetapkan batas nilai, dan pembelian di bawah batas itu langsung menjadi beban meskipun barangnya bertahan bertahun-tahun: stapler, kursi. Aturan pajak Anda mungkin sudah menetapkan batas ini untuk Anda.

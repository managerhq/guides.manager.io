---
title: "Entri jurnal"
description: "Kapan menggunakan entri jurnal, kapan tidak, cara mengisi formulirnya, dan penyesuaian yang umum disertai contoh."
sourceHash: "f523927e0799"
---
Entri jurnal (di Manager: “Penjurnalan”) adalah satu-satunya tempat di Manager di mana Anda mengetikkan sendiri debit dan kredit. Entri jurnal digunakan untuk penyesuaian yang tidak tercakup oleh dokumen lain mana pun.

## Kapan menggunakannya, dan kapan tidak

Gunakan tab yang memang dibuat untuk keperluannya setiap kali tab itu ada. Tab tersebut memberi Anda penomoran, status, laporan untuk pelanggan dan pemasok, serta laporan lain yang tidak diberikan oleh entri jurnal.

| Jangan gunakan entri jurnal untuk | Gunakan ini |
|---|---|
| Uang yang diterima atau dibayarkan | `Receipts`, `Payments` |
| Memindahkan uang antarakun Anda | `Inter Account Transfers` |
| Penjualan dan pembelian secara kredit | `Sales Invoices`, `Purchase Invoices` |
| Gaji | `Payslips` |
| Penyusutan | `Depreciation Entries` |
| Kehilangan stok | `Inventory Write-offs` |
| Saldo awal | `Settings` → `Starting Balances` |

Gunakan entri jurnal untuk:

- Akrual dan pembayaran di muka pada akhir periode
- Memperbaiki jumlah yang tercatat di akun yang salah, ketika Anda tidak dapat menyunting dokumen aslinya
- Mengalokasikan laba ke akun modal para sekutu
- Mengumumkan dividen
- Mencatat bunga yang ditambahkan ke pinjaman
- Menghapus piutang tak tertagih
- Reklasifikasi antarakun neraca

## Mengisi formulir

Buka `Journal Entries` dan klik `New Journal Entry`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Tanggal berlakunya penyesuaian |
| `Reference` | Sebuah nomor. Centang `Automatic reference` agar Manager menomori entri jurnal untuk Anda |
| `Narration` | Alasan entri jurnal ini dibuat. Tulislah untuk orang yang akan membacanya dua tahun lagi |
| `Currency` | Hanya jika entri jurnal ini dalam mata uang asing |

Setiap baris memiliki:

| Kolom | Yang diisi |
|---|---|
| `Account` | Akunnya. Akun pengontrol meminta pelanggan, pemasok, pegawai, aset, dan sebagainya |
| `Description` | Rincian opsional untuk baris itu |
| `Debit` atau `Credit` | Jumlahnya, hanya di satu sisi |
| `Tax Code` | Hanya jika baris itu harus muncul di laporan pajak. Lihat [Baris dengan kode pajak](#lines-with-a-tax-code) |
| `Project`, `Division` | Jika Anda menggunakannya dan akunnya mengizinkan |

Klik `Add line` untuk menambah baris. Sebuah entri jurnal memerlukan sedikitnya dua baris.

**Jumlah debit harus sama dengan jumlah kredit.** Selama Anda bekerja, Manager menampilkan selisihnya sebagai `Out of balance`. Di daftar, kolom `Status` menampilkan `Balanced` atau `Unbalanced`. Setiap selisih pada entri jurnal yang tidak seimbang dicatat ke `Suspense` agar pembukuan secara keseluruhan tetap seimbang.

Opsi di bawah baris-baris:

- `Column` → `Item`, `Description`, `Qty`: kolom tambahan, untuk entri jurnal yang menggerakkan item persediaan, seperti [mencatat stok yang Anda temukan](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: apakah baris dengan kode pajak terhitung sebagai penjualan atau pembelian di laporan pajak.
- `Cash transaction for cash flow statement purposes`: centang jika entri jurnal ini mewakili pergerakan kas.

### Baris dengan kode pajak

Pada entri jurnal, jumlah yang diberi kode pajak selalu merupakan jumlah **termasuk** pajak. Manager memecahnya: bagian netonya masuk ke akun di baris itu dan bagian pajaknya masuk ke akun pajak, di sisi yang sama. Baris tanpa kode pajak dicatat seutuhnya.

Ketika ada baris yang memiliki kode pajak, `For tax purposes, this is` muncul. Pilih `sale or sale adjustment` atau `purchase or purchase adjustment` agar pajaknya jatuh di sisi yang benar pada laporan pajak Anda.

::: example Memindahkan beban yang dikenai pajak ke aset tetap
Sebuah rak untuk truk baru berharga 100.00 termasuk pajak 10% dan dicatat sebagai beban kendaraan bermotor dengan pajaknya dikreditkan. Akuntan Anda memutuskan bahwa seluruh 100.00 itu, termasuk pajaknya, merupakan bagian dari harga perolehan truk dan pajaknya tidak dapat dikreditkan.

| Akun | Kode Pajak | Debit | Kredit |
|---|---|--:|--:|
| Aset tetap, dalam biaya → truk | | 100.00 | |
| Beban kendaraan bermotor | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Harga perolehan truk naik 100.00. Bebannya turun 90.91, yaitu jumlah yang semula dicatat ke akun itu, dan pajak 9.09 yang telah dikreditkan dibatalkan.
:::

## Contoh penerapan

Jumlah-jumlah berikut hanyalah contoh. Nama akun selain akun bawaan Manager adalah akun yang Anda buat sendiri.

### Mengakui beban yang masih harus dibayar

Listrik yang dipakai pada bulan Desember, 400, baru akan ditagih pada bulan Januari.

| Akun | Debit | Kredit |
|---|--:|--:|
| Biaya Listrik | 400.00 | |
| Beban yang masih harus dibayar | | 400.00 |

Bertanggal 31 Desember. Ketika tagihannya datang pada bulan Januari, masukkan faktur pembeliannya ke “Beban yang masih harus dibayar”, bukan ke `Electricity`.

### Mencatat pembayaran di muka

Pada 1 Oktober Anda membayar 1,200 untuk asuransi setahun dan mencatat pembayaran itu ke “Beban dibayar di muka”. Per 31 Desember, tiga bulan sudah terpakai.

| Akun | Debit | Kredit |
|---|--:|--:|
| Asuransi | 300.00 | |
| Beban dibayar di muka | | 300.00 |

### Menghapus piutang tak tertagih

Seorang pelanggan tidak akan pernah membayar faktur 1042 senilai 950.

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang tak tertagih | 950.00 | |
| Piutang → pelanggan → faktur 1042 | | 950.00 |

Faktur itu kemudian tampil sebagai lunas. Pendapatannya tetap berada di tempat pertama kali dicatat, sehingga angka penjualan Anda tetap menunjukkan penjualan itu, dan beban di “Piutang tak tertagih” mengimbanginya.

Penghapusan piutang adalah untuk uang yang tidak dapat Anda tagih. Barang yang dikembalikan, potongan harga, dan pengembalian dana garansi merupakan [nota kredit](/sales/credit-notes/), bukan piutang tak tertagih.

**Jika fakturnya memuat pajak**, entri jurnalnya bergantung pada aturan pajak Anda. Tanyakan kepada akuntan Anda mana yang berlaku. Ambil contoh faktur senilai 350.00 ditambah pajak 10%, seluruhnya 385.00.

*Pajaknya tetap terutang meskipun Anda tidak pernah dibayar.* Hapus seluruh 385.00 tanpa kode pajak. Pajak sebesar 35.00 menjadi bagian dari kerugian Anda.

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang tak tertagih | 385.00 | |
| Piutang → pelanggan → faktur | | 385.00 |

*Pajaknya dapat diminta kembali.* Masukkan jumlah yang sama, isikan kode pajak faktur itu di baris “Piutang tak tertagih”, dan atur `For tax purposes, this is` ke `sale or sale adjustment`. Manager mencatat 350.00 ke “Piutang tak tertagih” dan mengurangi `Tax payable` sebesar 35.00.

| Akun | Kode Pajak | Debit | Kredit |
|---|---|--:|--:|
| Piutang tak tertagih | 10% | 385.00 | |
| Piutang → pelanggan → faktur | | | 385.00 |

**Jika ternyata pelanggan itu akhirnya membayar**, jangan hapus entri jurnal penghapusannya. Buat entri jurnal kebalikannya pada hari Anda mengetahuinya: debit `Accounts receivable` untuk pelanggan dan faktur itu, kredit “Piutang tak tertagih”, dengan kode pajak yang sama jika sebelumnya Anda memakainya. Faktur itu kembali belum lunas dan Anda mencatat penerimaannya ke faktur itu seperti biasa.

### Mengompensasikan utang pelanggan kepada Anda dengan utang Anda kepada mereka

Sebuah bisnis adalah pelanggan sekaligus pemasok Anda. Mereka berutang 1,000 kepada Anda atas sebuah faktur penjualan dan Anda berutang 200 kepada mereka atas sebuah faktur pembelian. Anda sepakat untuk memperhitungkan yang satu dengan yang lain.

| Akun | Debit | Kredit |
|---|--:|--:|
| Utang → pemasok → faktur pembelian | 200.00 | |
| Piutang → pelanggan → faktur penjualan | | 200.00 |

Jumlahnya adalah yang lebih kecil di antara kedua saldo. Faktur pembelian tampil sebagai lunas dan faktur penjualan masih menyisakan 800 untuk ditagih.

Jika menyangkut beberapa faktur, biarkan `Invoice` pada `Automatic` di kedua baris. Manager menerapkan jumlah itu lebih dahulu ke faktur dengan tanggal jatuh tempo paling awal.

Entri jurnal adalah catatan internal tanpa sesuatu pun yang dikirimkan kepada pihak lain, jadi sepakati kompensasi itu dengan mereka secara tertulis. Jika Anda lebih suka saling bertukar dokumen, terbitkan [nota kredit](/sales/credit-notes/) untuk mereka sebagai pelanggan dan masukkan [nota debit](/purchases/debit-notes/) untuk mereka sebagai pemasok, masing-masing sebesar jumlah yang dikompensasikan.

### Menambahkan bunga ke pinjaman

Bank menambahkan bunga sebesar 85 ke saldo pinjaman Anda.

| Akun | Debit | Kredit |
|---|--:|--:|
| Beban bunga | 85.00 | |
| Pinjaman bank | | 85.00 |

### Membagi laba di antara para sekutu

Laba tahun ini sebesar 60,000 dibagi sama rata di antara dua sekutu.

| Akun | Debit | Kredit |
|---|--:|--:|
| Laba ditahan | 60,000.00 | |
| Akun Modal → Sekutu A → Bagian laba | | 30,000.00 |
| Akun Modal → Sekutu B → Bagian laba | | 30,000.00 |

Lihat [Akun modal](/assets/capital-accounts/).

### Mengumumkan dividen

| Akun | Debit | Kredit |
|---|--:|--:|
| Laba ditahan | 10,000.00 | |
| Utang dividen | | 10,000.00 |

Membayarnya di kemudian hari adalah pembayaran ke “Utang dividen”.

## Entri jurnal berulang

Untuk entri jurnal yang Anda buat setiap bulan, seperti membebankan pembayaran di muka, siapkan entri jurnal berulang di `Settings` → `Recurring Transactions`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Membalik entri jurnal

Manager tidak memiliki tombol “balik”. Untuk membalik akrual pada periode berikutnya, buka entri jurnalnya dengan `View`, klik `Clone`, ubah tanggalnya, dan tukar jumlah debit dan kreditnya.

---
title: "Waktu yang dapat ditagihkan dan beban yang dapat ditagihkan"
navTitle: "Waktu dan beban yang dapat ditagihkan"
description: "Catat jam kerja dan biaya yang Anda bayarkan atas nama pelanggan seiring berjalannya pekerjaan, lalu buat fakturnya nanti dalam satu langkah."
sourceHash: "ae06c467bf8b"
---
Jika Anda mengenakan tarif per jam, atau membayar biaya untuk klien lalu menagihkannya kembali, Anda memerlukan tempat untuk mengumpulkan jumlah-jumlah itu sampai Anda membuat faktur. Manager menyediakan satu tempat untuk masing-masing.

## Waktu yang dapat ditagihkan

### Menyiapkannya

Aktifkan `Billable Time` melalui `Customize`. Jika seorang pelanggan mempunyai tarif per jam yang biasa, masukkan pada catatan pelanggan di bawah `Autofill` → `Billable Time` → `Hourly rate`.

### Mencatat waktu

Buka `Billable Time` dan klik `New Billable Time`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Hari pekerjaan dilakukan |
| `Customer` | Untuk siapa pekerjaan itu |
| `Description` | Apa yang dikerjakan. Ini menjadi teks pada baris faktur |
| `Hourly rate` | Terisi dari catatan pelanggan |
| `Hours`, `Minutes` | Waktu yang dihabiskan |
| `Status` | Awalnya `Uninvoiced`. Biarkan saja: pembuatan faktur akan mengubahnya untuk Anda |

Waktu yang dapat ditagihkan adalah catatan pekerjaan yang akan ditagihkan. Ini bukan mesin absensi: tidak ada jam mulai dan jam selesai, dan datanya tidak mengalir ke slip gaji.

Untuk mencatat siapa yang mengerjakan atau jenis pekerjaannya, tambahkan [kolom kustom](/customize/custom-fields/) pada waktu yang dapat ditagihkan, misalnya nama anggota staf atau daftar jenis layanan. Kolom kustom itu dapat ditampilkan sebagai kolom pada tab, tempat Anda dapat mencari dan mengurutkan berdasarkan kolom tersebut.

### Membuat fakturnya

1. Buka tab `Customers`. Kolom `Uninvoiced` menampilkan nilai waktu yang belum ditagihkan untuk setiap pelanggan.
2. Klik jumlahnya. Manager menampilkan daftar entrinya.
3. Centang entri yang akan ditagihkan dan klik `New Sales Invoice`.

Manager membuat faktur dengan satu baris untuk setiap entri dan mengubah entri-entri itu menjadi `Invoiced`. Setiap entri kini menampilkan faktur yang memuatnya.

Faktur itu adalah faktur biasa. Gunakan `Edit` untuk menambah baris lain, mengubah harga, atau memberi diskon sebelum Anda mengirimnya. Mulailah dari daftar `Uninvoiced` dan tambahkan baris lainnya sesudahnya: pada faktur tidak ada tombol untuk menarik waktu ke dalamnya.

### Menagih kurang dari yang Anda catat

| Kapan | Yang dilakukan |
|---|---|
| Sebelum membuat faktur, Anda tidak akan pernah menagihkannya | Sunting entrinya dan atur `Status` menjadi `Written-off` |
| Sebelum membuat faktur, Anda akan menagihkan sebagian | Sunting entrinya dan kurangi waktu atau tarifnya |
| Saat membuat faktur | Sunting faktur baru itu dan turunkan harganya atau masukkan `Discount` pada barisnya |
| Setelah membuat faktur | [Nota kredit](/sales/credit-notes/) dengan satu baris ke `Billable time - invoiced`, dengan fakturnya dipilih. Jika pelanggan memang tidak mampu membayar, hapus bukukan piutangnya: lihat [Entri jurnal](/accountants/journal-entries/) |

### Status

| Status | Arti |
|---|---|
| `Uninvoiced` | Sudah dicatat dan menunggu ditagihkan |
| `Invoiced` | Sudah masuk ke sebuah faktur penjualan |
| `Written-off` | Tidak akan ditagihkan. Sunting entrinya, atur statusnya dan tanggal Anda memutuskan untuk tidak menagihkannya |

### Pengaruhnya pada pembukuan Anda

::: accountant
Waktu yang dapat ditagihkan diakui sebagai pendapatan ketika pekerjaan dilakukan, bukan ketika difakturkan.

Ketika sebuah entri sebesar 300 dicatat:

| Akun | Debit | Kredit |
|---|--:|--:|
| Waktu yang Dapat Ditagihkan (aset) | 300.00 | |
| Waktu yang Dapat Ditagihkan - Mutasi (pendapatan) | | 300.00 |

Ketika difakturkan, entri itu dibalik pada tanggal faktur dan baris faktur mengkredit `Billable time - invoiced`:

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang | 300.00 | |
| Waktu yang Dapat Ditagihkan - Terfaktur (pendapatan) | | 300.00 |
| Waktu yang Dapat Ditagihkan - Mutasi (pendapatan) | 300.00 | |
| Waktu yang Dapat Ditagihkan (aset) | | 300.00 |

Pendapatan bersih dari kedua langkah itu adalah 300, diakui ketika pekerjaan dilakukan. `Billable time` pada neraca adalah pekerjaan dalam proses yang belum Anda tagihkan. Penghapusan membalik entri pertama pada tanggal penghapusan.

Jika Anda mengubah harga pada faktur, hanya baris `Billable time - invoiced` yang berubah. Pembalikannya selalu sebesar 300 yang dicatat. Jika waktu itu difakturkan sebesar 250, pendapatan akhirnya menjadi 250: 300 yang diakui sebelumnya, dikurangi 300 yang dibalik, ditambah 250 yang difakturkan.
:::

Singkatnya: waktu yang belum ditagihkan tampil sebagai aset pada tab `Summary` Anda dan sudah dihitung sebagai pendapatan.

`Reports` → `Billable Time Summary` memberikan total per pelanggan.

## Beban yang dapat ditagihkan

Beban yang dapat ditagihkan adalah biaya yang Anda bayar untuk pelanggan dan akan Anda tagihkan kembali kepadanya: kurir, biaya pendaftaran dokumen, bahan untuk pekerjaannya.

### Menyiapkannya

Buka `Settings` → `Billable Expenses` dan centang `Enabled`. Manager menambahkan akun `Billable expenses`.

### Mencatatnya

Ketika Anda mencatat pembayaran, faktur pembelian, atau klaim pengeluaran untuk biaya itu, pilih `Billable expenses` sebagai akun pada barisnya, lalu pilih `Customer`.

Pada titik ini biaya itu bukan beban Anda. Biaya itu berada di neraca sebagai sesuatu yang akan ditagih kembali.

Anda dapat melakukan hal yang sama pada baris entri jurnal. [Nota debit](/purchases/debit-notes/) dari pemasok atas biaya yang sebelumnya Anda jadikan dapat ditagihkan juga dicatat ke `Billable expenses` dan pelanggan yang sama. Nota itu tampil sebagai jumlah negatif untuk diteruskan.

::: note Pajak atas biaya
- **Pajak yang dapat Anda kreditkan** (PPN atau GST atas pembelian Anda): gunakan kode pajak pada baris pembelian seperti biasa. Pajaknya masuk ke akun pajak Anda dan hanya biaya bersihnya yang menjadi dapat ditagihkan.
- **Pajak yang tidak dapat Anda kreditkan**: jangan gunakan kode pajak dan masukkan harga penuhnya. Pajak itu menjadi bagian dari biaya yang Anda teruskan.
:::

### Membuat fakturnya

Beban itu muncul di kolom `Uninvoiced` yang sama pada tab `Customers`, berdampingan dengan waktu yang dapat ditagihkan. Klik jumlahnya, centang bebannya, lalu klik `New Sales Invoice`.

::: accountant
Saat difakturkan, baris faktur mengkredit `Billable expenses - invoiced` (pendapatan) dan biaya aslinya dilepas dari aset `Billable expenses` ke `Billable expenses - cost` (beban). Laporan laba rugi lalu menampilkan penagihan kembali dan biayanya pada baris terpisah.
:::

Jika daftar itu memuat jumlah negatif dari sebuah nota debit, centang jumlah itu bersama biaya yang terkait dengannya. Jika tidak, Anda menagih pelanggan sebesar biaya penuh dan menyimpan kredit dari pemasok.

### Menaikkan dan menurunkan harga

Baris faktur dimulai sebesar biayanya. Ubah harga pada faktur jika Anda menambahkan margin atau memutuskan untuk menanggung sebagian biayanya. Hanya jumlah yang masuk ke `Billable expenses - invoiced` yang berubah. Jumlah yang dilepas ke `Billable expenses - cost` selalu sebesar yang Anda bayar, sehingga selisih antara kedua akun itu adalah laba atau rugi Anda dari penagihan kembali.

::: example
Anda membayar 350 untuk bahan bagi seorang pelanggan dan memfakturkannya sebesar 400. `Billable expenses - invoiced` menampilkan 400, `Billable expenses - cost` menampilkan 350, dan labanya 50.
:::

### Biaya yang tidak akan Anda tagih kembali

| Kapan | Yang dilakukan |
|---|---|
| Sebelum membuat faktur | Sunting pembayaran atau faktur pembeliannya dan ubah akun pada barisnya dari `Billable expenses` menjadi akun beban biasa. Biaya itu menjadi beban Anda sendiri |
| Saat membuat faktur | Turunkan harganya atau masukkan `Discount` pada baris faktur. Diskon 100% berarti biaya itu Anda tanggung seluruhnya |
| Setelah membuat faktur | [Nota kredit](/sales/credit-notes/) dengan satu baris ke `Billable expenses - invoiced`. Ini mengurangi utang pelanggan dan membiarkan biayanya seperti semula. Anda tidak dapat memilih `Billable expenses` itu sendiri pada nota kredit |

### Memasukkan biaya ke faktur secara manual

Daftar `Uninvoiced` adalah jalur yang aman. Jika Anda mengetik sendiri penagihan kembali itu pada faktur, pilih `Billable expenses - invoiced` sebagai akun pada barisnya. Lalu beri tahu Manager biaya mana yang dimaksud:

- **Biayanya sudah dicatat.** Sunting pembayaran atau faktur pembeliannya. Pada baris `Billable expenses`, ubah `Invoice` dari `Uninvoiced` menjadi faktur penjualan tersebut.
- **Biayanya menyusul.** Ketika mencatatnya, pilih `Billable expenses`, pelanggannya, dan faktur penjualan tersebut di `Invoice`.

::: warning
Jika Anda melewatkan langkah ini, biaya itu tetap berada di `Billable expenses` seolah-olah masih harus ditagihkan. Aset dan laba Anda sama-sama tercatat terlalu tinggi sampai Anda menautkannya.
:::

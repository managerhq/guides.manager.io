---
title: "Faktur penjualan"
description: "Buat faktur, pahami setiap opsi pada formulirnya, dan baca status faktur."
sourceHash: "dc61139d94e2"
---
Faktur penjualan memberi tahu pelanggan berapa utangnya kepada Anda dan kapan harus dibayar. Dalam pembukuan Anda, faktur melakukan dua hal pada tanggal terbitnya: mencatat pendapatan, dan mencatat bahwa pelanggan berutang kepada Anda.

::: note Dibayar di tempat? Anda tidak memerlukan faktur
Faktur adalah untuk pelanggan yang membayar nanti. Jika pelanggan membayar pada saat penjualan, catat penerimaan sebagai gantinya dan pilih akun penjualan Anda atau item pada barisnya: lihat [Penjualan tunai](/banking/receipts-and-payments/#a-cash-sale). Pengecualiannya adalah penjualan dengan potongan pajak penghasilan, yang harus berupa faktur meskipun langsung dibayar.
:::

Aktifkan `Customers` dan `Sales Invoices` melalui `Customize`.

## Membuat faktur

Buka `Sales Invoices` dan klik `New Sales Invoice`.

### Bagian atas formulir

| Kolom isian | Yang diisi |
|---|---|
| `Issue date` | Tanggal faktur. Pendapatan dihitung sejak tanggal ini |
| `Due date` | `Immediate`, `Net` sekian hari setelah tanggal terbit, atau `By` tanggal tertentu |
| `Reference` | Nomor faktur. Centang `Automatic reference` dan Manager memakai nomor berikutnya setelah nomor tertinggi yang sudah dipakai. Hanya angka pada referensi yang ada yang dibaca, jadi hindari awalan seperti INV- pada penomoran otomatis: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Pihak yang Anda buatkan faktur. Syarat pembayaran dan alamat penagihannya terisi |
| `Sales Quote`, `Sales Order` | Tautan opsional ke penawaran atau pesanan asal faktur ini. Ditampilkan setelah Anda memilih pelanggan |
| `Billing address` | Dari catatan pelanggan. Anda dapat mengubahnya untuk faktur ini |
| `Exchange rate` | Hanya untuk pelanggan dengan mata uang asing |
| `Description` | Judul opsional untuk seluruh faktur |

### Baris-barisnya

| Kolom | Yang diisi |
|---|---|
| `Item` | Item persediaan, item bukan persediaan, atau kit persediaan. Memilih salah satunya mengisikan deskripsi, harga, akun, dan kode pajak |
| `Account` | Akun pendapatan untuk baris itu. Terisi jika Anda memilih item |
| `Description` | Apa yang Anda tagihkan |
| `Qty` | Kuantitas |
| `Unit price` | Harga per satuan |
| `Discount` | Ditampilkan jika Anda mengaktifkan kolom diskon. Berupa persentase atau jumlah |
| `Tax Code` | Ditampilkan setelah Anda mempunyai kode pajak |
| `Project`, `Division` | Ditampilkan jika Anda memakainya |

Total baris = `Qty` × `Unit price` − `Discount`. Klik `Add line` untuk menambah baris.

Diskon yang dimasukkan di kolom `Discount` tidak dibukukan ke akun tersendiri. Diskon itu memperkecil nilai baris, sehingga pendapatan yang dicatat lebih sedikit, persis seolah-olah Anda mengetik harga yang lebih rendah. Jika Anda ingin melihat diskon yang diberikan sebagai angka tersendiri dalam pembukuan, tambahkan baris terpisah: pilih akun seperti “Diskon yang diberikan”, jelaskan diskonnya, dan masukkan sebagai `Unit price` negatif.

Anda tidak wajib memakai item. Untuk usaha sederhana, ketik deskripsi, pilih akun penjualan Anda, dan masukkan harga. Item menghemat pengetikan ketika Anda berulang kali menjual hal yang sama: lihat [Item bukan persediaan](#non-inventory-items) di bawah.

### Opsi-opsinya

Di bawah baris-baris terdapat daftar kotak centang. Masing-masing mengaktifkan satu fitur untuk faktur ini.

| Opsi | Fungsinya |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Menampilkan kolom-kolom tersebut |
| `Amounts are tax inclusive` | Harga yang Anda ketik sudah termasuk pajak. Jika tidak dicentang, pajak ditambahkan di atasnya |
| `Rounding` | Membulatkan total faktur. Selisihnya masuk ke `Rounding expense` |
| `Withholding tax` | Untuk pelanggan yang wajib memotong pajak saat membayar Anda. Lihat [Potongan pajak penghasilan](/tax/withholding-tax/) |
| `Early payment discount` | Menawarkan diskon jika dibayar dalam sekian hari |
| `Late payment fees` | Mengenakan persentase bulanan jika terlambat dibayar. Lihat [Denda keterlambatan dan diskon pembayaran awal](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Untuk faktur bermata uang asing, mencetak juga totalnya dalam mata uang Anda sendiri |
| `Custom title` | Mengganti kata “Faktur” di bagian atas, misalnya dengan “Faktur Pajak” |
| `Custom theme` | Memakai tata letak yang berbeda. Lihat [Tema dan catatan kaki](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Tidak mencantumkannya pada faktur cetak |
| `Show item images`, `Show tax amount column` | Menambahkannya pada faktur cetak |
| `Also acts as delivery note` | Untuk faktur berisi item persediaan: barang keluar dari stok Anda dengan faktur ini. Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/) |
| `Footers` | Teks di bagian bawah, misalnya rincian rekening bank |
| `Closed invoice` | Pada faktur yang sudah ada. Menyembunyikan faktur dari daftar tempat Anda memilih faktur |

Klik `Create`. Anda melihat faktur yang sudah jadi.

::: tip Atur sekali saja
Jika Anda mencentang opsi yang sama pada setiap faktur, jadikan opsi itu sebagai default. Pada daftar `Sales Invoices` klik `Form Defaults`, isi formulirnya sebagaimana faktur baru seharusnya dimulai, lalu klik `Update`. Yang lazim diatur adalah penomoran otomatis, syarat pembayaran, dan catatan kaki. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).
:::

## Mulai dari dokumen yang sudah ada

Anda jarang perlu mengetik faktur dari awal.

| Titik awal | Caranya |
|---|---|
| Faktur sebelumnya untuk hal yang sama | Buka faktur itu dan klik `Clone` |
| Penawaran, pesanan, atau surat jalan | Buka dokumennya, `Copy to` → `New Sales Invoice`. Lihat [Penawaran dan pesanan](/sales/quotes-and-orders/) |
| Faktur pembelian untuk barang yang Anda jual kembali | Buka faktur itu, `Copy to` → `New Sales Invoice`. Baris-barisnya tersalin dengan harga jual Anda. Pilih pelanggannya |
| Waktu dan beban yang dapat ditagihkan | Dari kolom `Uninvoiced` pada tab `Customers`. Lihat [Waktu dan beban yang dapat ditagihkan](/sales/billable-time/) |

::: tip Memperbarui harga lama
Faktur hasil duplikasi atau salinan membawa harga dari dokumen asalnya. Jika sejak itu Anda sudah mengubah harga suatu item, kosongkan kolom isian `Item` pada barisnya dan pilih lagi item yang sama. Manager mengisikan harga item yang berlaku saat ini, beserta deskripsi, kuantitas, dan kode pajak yang biasa, jadi periksa semuanya sesudahnya. Cara ini berlaku pada setiap formulir yang memuat item.
:::

## Mengirimnya

Dari layar tampilan faktur:

- `Print` mencetaknya.
- `PDF` mengunduhnya.
- `Email` mengirimnya sebagai lampiran PDF, setelah [email](/customize/email/) disiapkan.

## Pengaruh faktur pada pembukuan Anda

Faktur sebesar 1,000 ditambah pajak 10%:

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang (pelanggan) | 1,100.00 | |
| Penjualan | | 1,000.00 |
| Utang Pajak | | 100.00 |

Jika baris-barisnya memuat item persediaan, biaya barang tersebut berpindah dari `Inventory on hand` ke `Inventory - cost` pada tanggal yang sama. Lihat [Penetapan biaya persediaan](/inventory/costing/).

## Status

Kolom `Status` memberi tahu Anda posisi setiap faktur.

| Status | Arti |
|---|---|
| `Coming due` | Belum dibayar, dan tanggal jatuh temponya belum lewat |
| `Overdue` | Belum dibayar, dan tanggal jatuh temponya sudah lewat |
| `Paid in full` | Tidak ada lagi yang harus dibayar |
| `Overpaid` | Jumlah yang diterima atas faktur itu melebihi totalnya |

`Balance due` menampilkan jumlah yang masih belum dibayar. Klik untuk melihat pembayaran dan kredit yang diterapkan pada faktur itu. `Days to Due Date` dan `Days overdue` membantu Anda mengurutkan menurut tingkat kemendesakan.

Pencatatan pembayaran dibahas di [Menerima pembayaran](/sales/getting-paid/).

## Mengubah atau membatalkan faktur

- **Ada kesalahan, sebelum pelanggan menindaklanjutinya:** gunakan `Edit` pada faktur itu dan perbaiki.
- **Pelanggan sudah menerimanya:** biarkan fakturnya dan terbitkan [nota kredit](/sales/credit-notes/), sehingga catatan Anda dan catatan pelanggan menampilkan dokumen yang sama.
- **Tidak sengaja dibuat:** `Edit`, lalu `Delete`. Faktur yang sudah mempunyai pembayaran tidak dapat dihapus sebelum pembayarannya diubah.

Jika faktur itu bertanggal dalam periode yang dikunci, lihat [Tanggal penguncian](/accountants/lock-date/).

## Item bukan persediaan

Jika Anda berulang kali menagihkan jasa yang sama, buat jasa itu satu kali di `Settings` → `Non-inventory Items`. Masing-masing mempunyai nama, deskripsi default, harga jual, akun pendapatan, dan kode pajak. Memilih item itu pada sebuah baris mengisikan semuanya.

Item bukan persediaan tidak mempunyai kuantitas stok dan tidak mempunyai biaya. Untuk barang yang Anda simpan sebagai stok, gunakan [item persediaan](/inventory/basics/).

## Faktur yang berulang

Untuk pelanggan yang Anda tagih dengan jumlah yang sama setiap bulan, siapkan faktur penjualan berulang di `Settings` → `Recurring Transactions`, atau buka faktur yang sudah ada dan gunakan `Copy to` → `New Recurring Sales Invoice`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Laporan yang berguna

| Laporan | Menampilkan |
|---|---|
| `Aged Receivables` | Faktur yang belum dibayar menurut umurnya |
| `Sales Invoice Totals by Customer` | Kepada siapa Anda paling banyak menjual dalam suatu periode |
| `Sales Invoice Totals by Item` | Apa yang paling banyak Anda jual |
| `Sales Invoice Totals by Custom Field` | Penjualan yang dikelompokkan menurut kolom buatan Anda sendiri, misalnya tenaga penjual |

Ketiga laporan total itu hanya menghitung faktur penjualan. Penjualan yang dicatat sebagai penerimaan tanpa faktur tidak termasuk di dalamnya, sehingga totalnya bisa lebih rendah daripada akun penjualan Anda.

`Sales Invoice Totals by Custom Field` dapat mengelompokkan menurut kolom kustom pada faktur, pada baris faktur, pada pelanggan, pada item persediaan, atau pada item bukan persediaan. Itu menjawab sebagian besar pertanyaan: penjualan per tenaga penjual (kolom pada faktur), per negara (kolom pada pelanggan), per merek (kolom pada item). Penjualan yang kolomnya kosong tidak dimasukkan ke laporan. Lihat [Kolom kustom](/customize/custom-fields/).

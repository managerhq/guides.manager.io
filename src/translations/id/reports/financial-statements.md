---
title: "Laporan keuangan"
description: "Buat laporan laba rugi, neraca, laporan arus kas, dan laporan perubahan ekuitas, lengkap dengan kolom perbandingan."
sourceHash: "3a6493047119"
---
Laporan keuangan adalah laporan yang Anda serahkan kepada pemilik, bank, dan otoritas pajak. Laporan ini ada di tab `Reports` di bawah `Financial Statements`.

## Cara kerja laporan di Manager

Laporan disimpan, seperti halnya dokumen.

1. Klik nama sebuah laporan. Anda akan melihat laporan sejenis yang pernah Anda buat.
2. Klik `New Report`.
3. Isi formulirnya lalu klik `Create`.

Laporan dihitung ulang setiap kali Anda membukanya, sehingga selalu mencerminkan data terkini. Untuk membuat versi tahun ini, buka laporan tahun lalu, klik `Clone`, lalu ubah tanggalnya.

Yang disimpan Manager adalah definisi laporan: tanggal, judul, kolom, dan opsinya. Angka-angkanya tidak disimpan. Ada dua akibatnya:

- Menghapus laporan tersimpan tidak menghilangkan apa pun. Anda dapat membuatnya lagi dan mendapatkan angka yang sama, karena transaksinya tidak tersentuh.
- Anda dapat menyiapkan laporan untuk setahun penuh pada hari pertama tahun itu. Setiap kali dibuka, laporan menampilkan tahun tersebut sampai hari itu.

Setiap angka dalam laporan dapat diklik untuk melihat transaksi di baliknya. Dari sebuah laporan Anda dapat memilih `Print`, membuat `PDF`, mengirimnya lewat `Email`, atau memilih `Copy to clipboard` untuk menempelkannya ke spreadsheet.

## Opsi yang ada di sebagian besar laporan

| Opsi | Fungsinya |
|---|---|
| `Title`, `Description` | Judul pada laporan |
| Kolom | Satu periode atau lebih. Lihat di bawah |
| `Accounting method` | `Accrual basis` atau `Cash basis`. Lihat [Laba bukan kas](/concepts/profit-vs-cash/) |
| `Rounding` | Membulatkan angka, misalnya ke satuan penuh atau ribuan |
| `Groups to collapse` | Menampilkan sekelompok akun sebagai satu baris |
| `Show account codes` | Menampilkan kode di samping nama akun |
| `Exclude zero balances` | Tidak menyertakan akun yang kosong |
| `Footer` | Teks di bagian bawah |

## Kolom perbandingan

Sebuah laporan dapat memiliki beberapa kolom. Setiap kolom mempunyai tanggalnya sendiri dan, pada beberapa laporan, divisinya sendiri.

Klik `Add comparative column` untuk menambahkannya. Kegunaannya:

| Yang Anda inginkan | Kolom |
|---|---|
| Tahun ini dibandingkan tahun lalu | Dua kolom dengan tanggal masing-masing tahun |
| Bulan demi bulan | Dua belas kolom, satu untuk setiap bulan |
| Cabang demi cabang | Satu kolom per [divisi](/accountants/divisions-and-projects/), dengan tanggal yang sama |
| Aktual dan kumulatif | Satu kolom untuk bulan itu, satu kolom untuk tahun berjalan sampai saat ini |

## Laporan Laba Rugi

Pendapatan dikurangi beban untuk suatu periode. Setiap kolom mempunyai tanggal `From` dan `To`, nama opsional, dan divisi opsional.

Tata letaknya, termasuk subtotal seperti laba kotor, berasal dari sisi laba rugi [bagan akun](/accountants/chart-of-accounts/) Anda.

Cara membacanya:

| Baris | Pertanyaan yang dijawabnya |
|---|---|
| Penjualan dikurangi biaya pokok penjualan = laba kotor | Apakah Anda menjual di atas biaya perolehan barangnya? |
| Laba kotor dikurangi beban operasional | Apakah margin itu menutup biaya menjalankan bisnis? |
| `Net profit (loss)` | Yang tersisa |

`Profit and Loss Statement by Group` menampilkan rincian satu kelompok, berguna ketika kelompok itu diciutkan di laporan utama.

## Neraca

Aset, kewajiban, dan ekuitas pada suatu tanggal. Setiap kolom mempunyai satu `Date`.

`Layout` mengatur susunannya:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` mencakup seluruh laba sampai tanggal laporan. Tidak ada baris “laba tahun berjalan” yang terpisah: untuk rincian itu, gunakan Laporan Perubahan Ekuitas.

`Balance Sheet by Group` menampilkan rincian satu kelompok.

## Laporan Arus Kas

Menjelaskan mengapa saldo bank berubah selama suatu periode, dalam tiga bagian:

| Bagian | Isi yang lazim |
|---|---|
| Aktivitas operasi | Uang dari pelanggan, uang untuk pemasok dan pegawai, pajak |
| Aktivitas investasi | Pembelian dan penjualan peralatan serta investasi |
| Aktivitas pendanaan | Pinjaman yang diterima dan dilunasi, setoran dan pengambilan dana pemilik |

Laporan ini tersedia dalam dua bentuk: `Direct method`, yang mencantumkan kas yang diterima dan dibayarkan, dan `Indirect method`, yang berangkat dari laba lalu menyesuaikannya dengan pos-pos nonkas.

Ke bagian mana mutasi sebuah akun masuk diatur pada akun itu, di kolom isian `Cash Flow Statement`. Kelompok untuk laporan ini dibuat di `Settings` → `Cash Flow Statement Groups`.

## Laporan Perubahan Ekuitas

Untuk setiap akun ekuitas selama suatu periode: saldo awal, mutasi, saldo akhir. Untuk `Retained earnings`, laporan ini menampilkan laba atau rugi periode tersebut sebagai baris tersendiri. Di sinilah Anda melihat laba tahun itu terpisah dari laba tahun-tahun sebelumnya.

## Neraca Saldo dan buku besar

Di bawah `General Ledger`:

| Laporan | Menampilkan |
|---|---|
| `Trial Balance` | Setiap akun dengan saldo debit atau kreditnya. Total debit sama dengan total kredit |
| `General Ledger Summary` | Untuk setiap akun: saldo awal, debit, kredit, saldo akhir |
| `General Ledger Transactions` | Setiap posting, untuk semua akun atau satu akun |

Inilah yang akan diminta oleh akuntan atau auditor.

## Laporan dari angka yang sudah Anda miliki

Kadang-kadang Anda memerlukan laporan untuk periode yang tidak pernah dimasukkan ke Manager: bank meminta laporan laba rugi tahun lalu, atau Anda menginginkan tahun-tahun sebelumnya sebagai kolom perbandingan. Jika Anda mengetahui totalnya, misalnya dari spreadsheet, Anda tidak perlu memasukkan setiap transaksi.

1. Buat satu entri jurnal bertanggal hari terakhir periode tersebut.
2. Kredit setiap akun pendapatan sebesar totalnya untuk periode itu dan debit setiap akun beban sebesar totalnya.
3. Seimbangkan jurnal itu dengan `Retained earnings`: di sisi debit jika periode itu menghasilkan laba.
4. Buat `Profit and Loss Statement` untuk periode itu. Ulangi untuk setiap periode sebelumnya dan tambahkan semuanya sebagai kolom perbandingan.

Neraca tidak terpengaruh, karena laba memang sudah menjadi bagian dari `Retained earnings`. Lihat [Entri jurnal](/accountants/journal-entries/).

## Anggaran dan perkiraan

Di bawah `Forecasts` pada tab `Reports` ada dua laporan. Cara kerja keduanya berbeda.

### Anggaran

Anggaran adalah rencana untuk satu periode yang Anda bandingkan dengan apa yang benar-benar terjadi. Anggaran diketik langsung di dalam laporannya.

1. Klik `Profit and Loss Statement (Actual vs Budget)`, lalu `New Report`.
2. Isi `From` dan `To`, pilih `Accounting method`, dan pilih `Division` jika anggaran itu untuk satu divisi.
3. Tambahkan satu baris untuk setiap akun pendapatan dan beban yang Anda anggarkan, dengan `Amount` untuk periode itu. Masukkan pendapatan sebagai angka positif dan beban sebagai angka negatif.
4. Bila perlu, centang `Exclude zero balances` dan `Round decimals`. Klik `Create`.

Laporan menampilkan angka aktual dan angka anggaran secara berdampingan untuk periode itu. Satu laporan memuat satu anggaran. Untuk anggaran per bulan, buat yang pertama, lalu gunakan `Clone` untuk setiap bulan berikutnya dan ubah tanggal serta jumlahnya.

Susun dahulu [bagan akun](/accountants/chart-of-accounts/) Anda: Anda hanya dapat menganggarkan akun yang sudah ada.

### Perkiraan

Perkiraan memproyeksikan pendapatan dan beban ke masa depan berdasarkan jumlah awal dan tingkat pertumbuhan.

1. Buka `Settings` → `Forecasts` lalu klik `New Forecast`.
2. Isi `Date` untuk jumlah perkiraan yang pertama dan pilih seberapa sering jumlah itu berulang di `Repeat`, dari `Every day` sampai `Every year`, atau `Never` untuk jumlah yang hanya sekali.
3. Jika berulang, isi `Growth`: persentase kenaikan setiap jumlah dibandingkan jumlah sebelumnya. Gunakan angka negatif untuk penurunan.
4. Tambahkan satu baris untuk setiap akun dengan `Amount` awalnya. Pendapatan bernilai positif, beban bernilai negatif.
5. Buka `Reports` → `Forecast Profit & Loss Statement` → `New Report` lalu tambahkan satu kolom untuk setiap periode yang ingin Anda lihat. Laporan ini muncul setelah Anda memiliki perkiraan.

::: example
Perkiraan bertanggal 1 April, `Every month`, `Growth` 5%, dengan penjualan 10,000, menghasilkan 10,000 di bulan April, 10,500 di bulan Mei, dan 11,025 di bulan Juni.
:::

Hal yang perlu diketahui:

- **Setiap perkiraan ikut dihitung di setiap laporan perkiraan.** Anda tidak dapat memilih perkiraan mana yang dipakai sebuah laporan. Centang `Inactive` pada sebuah perkiraan agar tidak disertakan.
- Anda dapat memanfaatkan hal itu. Buat satu perkiraan untuk pendapatan yang tumbuh 5% dan satu lagi untuk beban yang tumbuh 2%, lalu laporan akan menggabungkan keduanya.
- Sesuaikan `Repeat` dengan kolom yang akan Anda laporkan. Untuk kolom bulanan, masukkan jumlah bulanan yang berulang `Every month`.

Setelah Anda puas dengan sebuah perkiraan, ketikkan angka-angkanya ke laporan anggaran untuk memantau hasil aktual terhadapnya.

## Membagikan laporan

Beri laporan judul yang jelas dan cantumkan periodenya. Jika Anda mengirim paket laporan yang sama setiap bulan, simpan satu laporan tersimpan untuk setiap jenis dan duplikasi setiap bulan.

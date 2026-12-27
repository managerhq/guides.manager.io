---
title: "Pelanggan"
description: "Tambahkan orang dan badan usaha yang membeli dari Anda secara kredit, baca berapa utang masing-masing, dan kirimkan laporan pelanggan."
sourceHash: "810b109ce1fd"
---
Pelanggan di Manager adalah pihak yang Anda kirimi faktur dan yang membayar belakangan. Anda tidak perlu membuat catatan pelanggan untuk orang yang membayar di tempat: catat sebuah [penerimaan](/banking/receipts-and-payments/) dan ketik namanya.

Aktifkan tab `Customers` melalui `Customize`.

## Menambah pelanggan

Buka `Customers`, klik `New Customer`, isi formulirnya, lalu klik `Create`.

| Kolom isian | Fungsinya |
|---|---|
| `Name` | Nama pelanggan, yang dicetak pada dokumen |
| `Code` | Opsional. Saat memilih pelanggan, Anda dapat mengetik kodenya sebagai pengganti nama |
| `Credit limit` | Jumlah tertinggi piutang yang bersedia Anda tanggung. Manager menampilkan sisa kredit yang masih tersedia. Manager tidak mencegah Anda membuat faktur yang melampauinya |
| `Currency` | Ditampilkan jika Anda memakai mata uang asing. Setiap penawaran, pesanan, faktur, dan nota kredit untuk pelanggan ini lalu memakai mata uang tersebut |
| `Billing address` | Diisikan secara otomatis pada penawaran, pesanan, faktur, dan nota kredit |
| `Delivery address` | Diisikan pada surat jalan. Ditampilkan jika Anda memakai tab `Delivery Notes` |
| `Email` | Dipakai saat Anda mengirim dokumen kepada pelanggan lewat email |
| `Division` | Ditampilkan jika Anda memakai divisi |
| `Control account` | Ditampilkan jika Anda membuat akun pengontrol kustom untuk pelanggan |
| `Autofill` → `Sales Invoice` → `Due date` | Syarat pembayaran Anda untuk pelanggan ini, misalnya `Net` 30 `Days`. Faktur baru untuk pelanggan ini langsung memakai syarat tersebut |
| `Autofill` → `Billable Time` → `Hourly rate` | Ditampilkan jika Anda memakai waktu yang dapat ditagihkan |
| `Inactive` | Menyembunyikan pelanggan dari daftar. Riwayatnya tetap disimpan |

::: tip Kegunaan kode
`Code` membedakan dua pelanggan yang namanya sama. Dengan kode, Anda juga dapat mendaftarkan setiap departemen atau cabang dari satu pelanggan besar sebagai pelanggan tersendiri, masing-masing dengan faktur dan saldonya sendiri.
:::

Untuk hal lain yang ingin Anda simpan tentang pelanggan, misalnya rute pengiriman atau wilayah penjualan, tambahkan [kolom kustom](/customize/custom-fields/).

Pelanggan baru tidak mempunyai utang apa pun. Jika seorang pelanggan sudah berutang kepada Anda ketika Anda mulai memakai Manager, masukkan faktur-fakturnya yang belum dibayar: lihat [Saldo awal](/accountants/starting-balances/).

## Menghapus pelanggan

Anda hanya dapat menghapus pelanggan selama belum ada yang merujuk kepadanya: `Edit`, lalu `Delete`. Begitu pelanggan mempunyai faktur atau transaksi lain, Manager menolak dan menampilkan daftar hal yang merujuk kepadanya. Sebagai gantinya, centang `Inactive`. Hapus centangnya jika pelanggan itu kembali.

## Membaca daftar

Gunakan `Edit columns` untuk memilih kolom. Yang paling berguna:

| Kolom | Arti |
|---|---|
| `Accounts receivable` | Utang pelanggan kepada Anda saat ini, dalam mata uang pelanggan. Klik untuk melihat transaksi di baliknya |
| `Status` | `Paid` jika saldonya nol, `Unpaid` jika pelanggan berutang kepada Anda, `Overpaid` jika Anda yang berutang kepada pelanggan |
| `Available credit` | `Credit limit` dikurangi `Accounts receivable`. Kosong jika tidak ada batas yang ditetapkan |
| `Uninvoiced` | Waktu yang dapat ditagihkan dan beban yang dapat ditagihkan untuk pelanggan yang belum Anda buatkan faktur. Klik untuk membuat fakturnya |
| `Qty to deliver` | Barang yang sudah Anda fakturkan kepada pelanggan tetapi belum dikirim |
| `Qty to invoice` | Barang yang sudah Anda kirim kepada pelanggan tetapi belum difakturkan |
| `Withholding tax receivable` | Pajak yang dipotong pelanggan dari pembayarannya, yang bukti potongnya masih Anda tunggu |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Jumlah tiap jenis dokumen yang dimiliki pelanggan. Klik angkanya untuk melihat dokumennya |

Total kolom `Accounts receivable` sama dengan baris `Accounts receivable` pada neraca Anda.

## Pelanggan dengan saldo kredit

`Overpaid` dan `Accounts receivable` yang negatif berarti Anda berutang kepada pelanggan. Ini terjadi ketika:

- pelanggan membayar uang muka sebelum Anda membuat faktur,
- pelanggan membayar dua kali atau membayar terlalu banyak, atau
- Anda menerbitkan nota kredit setelah pelanggan membayar.

Kredit itu terpakai secara otomatis oleh faktur berikutnya untuk pelanggan tersebut. Jika Anda ingin mengembalikan uangnya, lihat [Nota kredit dan pengembalian dana](/sales/credit-notes/).

## Laporan pelanggan

Laporan pelanggan adalah ringkasan yang Anda kirim kepada pelanggan untuk mengingatkan berapa utangnya. Ada dua jenis, keduanya di bawah `Reports`:

| Laporan | Menampilkan | Kegunaan |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Setiap faktur yang belum dibayar beserta tanggal jatuh tempo dan sisa tagihannya | Untuk menagih pembayaran |
| `Customer Statements (Transactions)` | Setiap faktur, nota kredit, dan pembayaran dalam suatu periode, dengan saldo berjalan | Ketika pelanggan ingin mencocokkan catatannya dengan catatan Anda |

Klik laporannya, lalu `New Report`, pilih pelanggan dan tanggalnya, lalu `Create`. Dari laporan itu Anda dapat memilih `Print`, membuat `PDF`, atau mengirimnya lewat `Email`.

Laporan pelanggan tidak berpengaruh pada pembukuan Anda. Pada laporan transaksi, faktur adalah debit (utang pelanggan bertambah) dan pembayaran adalah kredit (utang pelanggan berkurang).

::: note Penjualan tunai tidak muncul di laporan pelanggan
Laporan pelanggan menampilkan apa yang melewati saldo `Accounts receivable` pelanggan. Penjualan yang hanya dicatat sebagai penerimaan ke akun pendapatan tidak pernah menyentuh saldo itu, sehingga tidak muncul, meskipun Anda memilih pelanggan tersebut di `Paid by`.
:::

## Siapa yang berutang kepada Anda, dan seberapa terlambat

`Reports` → `Aged Receivables` menampilkan faktur yang belum dibayar menurut lamanya keterlambatan. Periksalah setiap minggu. Lihat [Semua laporan](/reports/all-reports/).

## Portal pelanggan

Pada edisi server dan edisi cloud, Anda dapat mengizinkan pelanggan melihat dokumennya sendiri secara daring.

### Membuat portal

Buka `Settings` → `Customer Portals`, klik `New Customer Portal`, pilih pelanggan, lalu centang apa saja yang boleh dilihatnya: penawaran penjualan, pesanan penjualan, faktur penjualan, nota kredit, surat jalan.

### Memberi akses kepada pelanggan

Tidak ada nama pengguna atau kata sandi. Portal adalah sebuah alamat web yang memuat pengenal acak yang panjang, dan siapa pun yang mempunyai alamat itu dapat membukanya.

1. Di `Settings` → `Customer Portals`, klik `View` pada portal tersebut.
2. Kolom isian `Customer Portal` menampilkan sebuah tautan, `Go to Customer Portal`. Salin alamat tautan itu.
3. Kirim alamat tersebut kepada pelanggan.

### Yang dilihat pelanggan

- Halaman `Summary` berisi nama, alamat penagihan, alamat pengiriman, dan email pelanggan sebagaimana tersimpan di data Anda.
- Sebuah daftar untuk setiap jenis dokumen yang Anda centang. Daftar faktur menampilkan total setiap faktur, sisa tagihannya, dan apakah sudah lunas.
- Setiap dokumen dapat dibuka dan dicetak.

Portal hanya dapat dibaca. Pelanggan tidak dapat mengubah apa pun, dan tidak dapat melihat penerimaan, laporan pelanggan, atau laporan lainnya. Portal membaca data Anda secara langsung, sehingga faktur yang baru dibuat atau baru disunting akan terlihat saat pelanggan membukanya lagi.

### Yang perlu diketahui

- Peramban pelanggan harus dapat menjangkau Manager Anda. Pada edisi cloud hal itu selalu terpenuhi. Pada edisi server, server Anda harus dapat dijangkau dari internet. Pada edisi desktop, tautan itu hanya dapat dibuka di komputer Anda sendiri.
- Untuk mengubah apa yang dilihat pelanggan, sunting portalnya, lalu centang atau hapus centang jenis dokumen.
- Untuk menutup portal, sunting portalnya dan klik `Delete`. Alamatnya langsung tidak berfungsi lagi.

::: warning Perlakukan tautan itu seperti kunci
Siapa pun yang memperoleh alamat itu melihat dokumen yang sama, lengkap dengan harga Anda. Alamat itu tidak dapat ditebak, tetapi dapat diteruskan. Centang hanya jenis dokumen yang diperlukan pelanggan, dan hapus portalnya jika alamat itu jatuh ke tangan yang salah.
:::

## Pemasok yang juga pelanggan

Buat catatannya satu kali di masing-masing tab. Dari layar `View` pelanggan, `Copy to` → `New Supplier` menyalin rinciannya ke sana. Kedua saldonya dicatat terpisah. Untuk mengompensasikan yang satu dengan yang lain, lihat [Membayar pemasok](/purchases/paying-suppliers/).

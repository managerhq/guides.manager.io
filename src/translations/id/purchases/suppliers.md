---
title: "Pemasok"
description: "Tambahkan pihak tempat Anda membeli secara kredit dan pantau berapa utang Anda kepada masing-masing."
sourceHash: "d66bb6988759"
---
Pemasok di Manager adalah pihak yang mengirimi Anda faktur yang Anda bayar belakangan. Anda tidak memerlukan catatan pemasok untuk hal-hal yang Anda bayar di tempat: catat [pembayaran](/banking/receipts-and-payments/) dan ketik namanya.

Aktifkan tab `Suppliers` melalui `Customize`.

## Menambahkan pemasok

Buka `Suppliers`, klik `New Supplier`, isi formulirnya, dan klik `Create`.

| Kolom isian | Fungsinya |
|---|---|
| `Name` | Nama pemasok |
| `Code` | Opsional. Anda dapat mengetiknya sebagai pengganti nama |
| `Credit limit` | Jumlah tertinggi yang boleh Anda utang kepada pemasok. Manager menampilkan berapa yang masih tersisa |
| `Currency` | Muncul jika Anda memiliki mata uang asing. Pesanan, faktur, dan nota debit untuk pemasok ini lalu memakai mata uang tersebut |
| `Address` | Dicetak pada pesanan pembelian |
| `Email` | Dipakai saat Anda mengirim pesanan pembelian lewat email |
| `Division` | Muncul jika Anda menggunakan divisi |
| `Control account` | Muncul jika Anda membuat akun pengontrol kustom untuk pemasok |
| `Inactive` | Menyembunyikan pemasok dari daftar |

Pemasok yang memiliki transaksi tidak dapat dihapus, karena transaksinya akan kehilangan pemasok. Sebagai gantinya, centang `Inactive`. Pemasok nonaktif tetap berada di bagian bawah daftar `Suppliers` dengan warna pudar. Di sana Anda dapat menyuntingnya dan menghapus centang itu lagi.

`Code` berguna bukan hanya untuk mempercepat pengisian: kode membedakan dua pemasok yang namanya sama, atau dua bagian pemesanan dari satu perusahaan yang Anda daftarkan sebagai pemasok terpisah. Untuk mencatat hal lain tentang pemasok, misalnya narahubung, tambahkan [kolom kustom](/customize/custom-fields/).

## Membaca daftar

| Kolom | Arti |
|---|---|
| `Accounts payable` | Utang Anda kepada pemasok saat ini, dalam mata uang pemasok. Klik untuk melihat transaksinya |
| `Status` | `Paid` jika saldonya nol, `Unpaid` jika Anda berutang kepada mereka, `Overpaid` jika mereka berutang kepada Anda |
| `Available credit` | `Credit limit` dikurangi `Accounts payable` |
| `Qty to receive` | Barang yang sudah difakturkan pemasok tetapi belum tiba |
| `Qty awaiting invoice` | Barang yang sudah tiba tetapi belum difakturkan pemasok |
| `Withholding tax payable` | Pajak yang Anda potong dari pembayaran kepada pemasok dan masih harus Anda setorkan ke otoritas pajak |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Jumlah masing-masing dokumen. Klik untuk melihatnya |

Total kolom `Accounts payable` adalah baris `Accounts payable` di neraca Anda.

## Laporan pemasok dan umur utang

| Laporan | Menampilkan |
|---|---|
| `Aged Payables` | Faktur pemasok yang belum dibayar menurut lamanya lewat jatuh tempo. Gunakan untuk merencanakan pembayaran |
| `Supplier Summary` | Saldo awal, jumlah yang difakturkan, jumlah yang dibayar, dan saldo akhir tiap pemasok dalam suatu periode |
| `Supplier Statements (Unpaid Invoices)` | Faktur satu pemasok yang belum dibayar |
| `Supplier Statements (Transactions)` | Semua transaksi dengan satu pemasok dalam suatu periode, untuk dicocokkan dengan laporan yang mereka kirimkan kepada Anda |

Laporan pemasok adalah untuk keperluan Anda sendiri. Laporan ini jarang dikirimkan kepada pemasok.

Pada `Supplier Statements (Transactions)`, debit dan kredit dilihat dari sudut utang Anda: faktur adalah kredit, karena menambah utang, dan pembayaran adalah debit.

Hanya yang tercatat melalui `Accounts payable` yang muncul di laporan pemasok. Tagihan yang Anda bayar dengan pembayaran biasa ke akun beban tidak muncul, meskipun Anda memilih pemasok itu sebagai `Payee`.

## Ketika Anda sama sekali tidak memerlukan pemasok

Jika Anda membayar setiap tagihan begitu tagihan itu tiba, Anda dapat melewatkan `Suppliers` dan `Purchase Invoices` dan mencatat setiap tagihan sebagai pembayaran ke akun beban. Anda tidak lagi dapat melihat berapa utang Anda, tetapi Anda memang tidak pernah berutang lama.

Anda dapat menggabungkan keduanya: faktur untuk pemasok yang memberi Anda kredit, pembayaran biasa untuk toko, listrik, air, dan apa pun yang dibeli dengan kartu. Ingatlah bahwa pembayaran biasa tidak memakai uang muka atau kredit yang Anda miliki di pemasok, dan tidak menjadi bagian dari riwayat pemasok tersebut. Untuk itu, masukkan faktur pembelian lalu bayar.

Gunakan pemasok dan faktur pembelian ketika:

- Anda membayar tagihan beberapa waktu setelah menerimanya,
- Anda ingin beban dihitung pada bulan terjadinya, bukan pada bulan Anda membayar,
- Anda membeli persediaan secara kredit, atau
- Anda memerlukan daftar utang Anda.

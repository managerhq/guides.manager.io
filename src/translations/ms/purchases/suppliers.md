---
title: "Pembekal"
description: "Tambah perniagaan tempat anda membeli secara kredit dan jejaki berapa yang anda hutang kepada setiap satunya."
sourceHash: "d66bb6988759"
---
Pembekal dalam Manager ialah pihak yang menghantar invois kepada anda untuk dibayar kemudian. Anda tidak memerlukan rekod pembekal untuk barang yang anda bayar serta-merta: rekodkan [bayaran](/banking/receipts-and-payments/) dan taip namanya.

Hidupkan tab `Suppliers` melalui `Customize`.

## Tambah pembekal

Buka `Suppliers`, klik `New Supplier`, isi borang dan klik `Create`.

| Medan | Fungsinya |
|---|---|
| `Name` | Nama pembekal |
| `Code` | Pilihan. Anda boleh menaipnya sebagai ganti nama |
| `Credit limit` | Jumlah paling banyak yang pembekal benarkan anda berhutang. Manager menunjukkan berapa yang masih berbaki |
| `Currency` | Dipaparkan jika anda mempunyai mata wang asing. Pesanan, invois dan nota debit untuk pembekal itu kemudian dibuat dalam mata wang tersebut |
| `Address` | Dicetak pada pesanan belian |
| `Email` | Digunakan apabila anda menghantar pesanan belian melalui e-mel |
| `Division` | Dipaparkan jika anda menggunakan bahagian |
| `Control account` | Dipaparkan jika anda telah mencipta akaun kawalan tersuai untuk pembekal |
| `Inactive` | Menyembunyikan pembekal daripada senarai |

Pembekal yang mempunyai transaksi tidak boleh dipadam, kerana transaksi itu akan kehilangan pembekalnya. Sebaliknya, tandakan `Inactive`. Pembekal yang tidak aktif kekal di bahagian bawah senarai `Suppliers`, dalam warna pudar, dan di situ anda boleh menyuntingnya serta membuang tanda itu semula.

`Code` berguna bukan sahaja untuk kemasukan pantas: kod membezakan dua pembekal yang sama nama, atau dua jabatan pesanan dalam satu syarikat yang anda sediakan sebagai pembekal berasingan. Untuk merekodkan apa-apa lagi tentang pembekal, seperti orang untuk dihubungi, tambah [ruangan khas](/customize/custom-fields/).

## Membaca senarai

| Lajur | Maksud |
|---|---|
| `Accounts payable` | Jumlah yang anda hutang kepada pembekal sekarang, dalam mata wang mereka. Klik untuk melihat transaksinya |
| `Status` | `Paid` apabila bakinya sifar, `Unpaid` apabila anda berhutang kepada mereka, `Overpaid` apabila mereka berhutang kepada anda |
| `Available credit` | `Credit limit` tolak `Accounts payable` |
| `Qty to receive` | Barang yang telah diinvoiskan oleh pembekal tetapi belum tiba |
| `Qty awaiting invoice` | Barang yang telah tiba tetapi belum diinvoiskan oleh pembekal |
| `Withholding tax payable` | Cukai yang anda tahan daripada bayaran kepada pembekal dan masih terhutang kepada pihak berkuasa cukai |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Bilangan setiap satunya. Klik untuk melihatnya |

Jumlah lajur `Accounts payable` ialah baris `Accounts payable` pada kunci kira-kira anda.

## Penyata dan pengumuran

| Laporan | Menunjukkan |
|---|---|
| `Aged Payables` | Invois pembekal yang belum dibayar mengikut tempoh tertunggaknya. Gunakannya untuk merancang bayaran |
| `Supplier Summary` | Baki awal, jumlah diinvoiskan, jumlah dibayar dan baki penutup bagi setiap pembekal dalam sesuatu tempoh |
| `Supplier Statements (Unpaid Invoices)` | Invois yang belum dibayar bagi seorang pembekal |
| `Supplier Statements (Transactions)` | Semua transaksi dengan seorang pembekal dalam sesuatu tempoh, untuk disemak dengan penyata yang mereka hantar kepada anda |

Penyata pembekal adalah untuk kegunaan anda sendiri. Penyata ini jarang dihantar kepada pembekal.

Pada `Supplier Statements (Transactions)`, debit dan kredit dilihat dari sudut jumlah yang anda hutang: invois ialah kredit, kerana ia menambah hutang, dan bayaran ialah debit.

Hanya yang melalui `Accounts payable` terdapat pada penyata. Bil yang anda bayar dengan bayaran biasa ke akaun perbelanjaan tidak termasuk, walaupun anda memilih pembekal itu sebagai `Payee`.

## Apabila anda tidak memerlukan pembekal langsung

Jika anda membayar setiap bil sebaik sahaja bil itu tiba, anda boleh melangkau `Suppliers` dan `Purchase Invoices` dan merekodkan setiap bil sebagai bayaran ke akaun perbelanjaan. Anda tidak lagi dapat melihat berapa yang anda hutang, kerana anda tidak pernah berhutang lama.

Anda boleh menggabungkan kedua-duanya: invois untuk pembekal yang memberi anda kredit, bayaran biasa untuk kedai, utiliti dan apa-apa yang dibeli dengan kad. Ingat bahawa bayaran biasa tidak menggunakan deposit atau kredit yang anda ada dengan pembekal, dan tidak menjadi sebahagian daripada sejarah pembekal itu. Untuk itu, masukkan invois belian dan bayar invois tersebut.

Gunakan pembekal dan invois belian apabila:

- anda membayar bil beberapa lama selepas menerimanya,
- anda mahu perbelanjaan diambil kira dalam bulan yang sepatutnya, bukan bulan anda membayar,
- anda membeli stok secara kredit, atau
- anda memerlukan senarai jumlah yang anda hutang.

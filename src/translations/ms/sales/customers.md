---
title: "Pelanggan"
description: "Tambah orang dan perniagaan yang membeli daripada anda secara kredit, baca jumlah hutang setiap satu, dan hantar penyata."
sourceHash: "810b109ce1fd"
---
Pelanggan dalam Manager ialah pihak yang anda hantar invois kepadanya dan yang membayar kemudian. Anda tidak memerlukan rekod pelanggan bagi orang yang membayar serta-merta: rekodkan [resit](/banking/receipts-and-payments/) dan taip namanya.

Hidupkan tab `Customers` melalui `Customize`.

## Tambah pelanggan

Buka `Customers`, klik `New Customer`, isi borang dan klik `Create`.

| Medan | Fungsinya |
|---|---|
| `Name` | Nama pelanggan, dicetak pada dokumen |
| `Code` | Pilihan. Anda boleh menaip kod ini sebagai ganti nama semasa memilih pelanggan |
| `Credit limit` | Jumlah hutang paling tinggi yang anda sanggup benarkan. Manager menunjukkan baki kredit yang masih ada. Manager tidak menghalang anda mengeluarkan invois melebihi had ini |
| `Currency` | Dipaparkan jika anda mempunyai mata wang asing. Setiap sebut harga, pesanan, invois dan nota kredit untuk pelanggan ini akan menggunakan mata wang tersebut |
| `Billing address` | Diisi secara automatik pada sebut harga, pesanan, invois dan nota kredit |
| `Delivery address` | Diisi pada nota serahan. Dipaparkan jika anda menggunakan tab `Delivery Notes` |
| `Email` | Digunakan apabila anda menghantar dokumen kepada pelanggan melalui e-mel |
| `Division` | Dipaparkan jika anda menggunakan bahagian |
| `Control account` | Dipaparkan jika anda telah mencipta akaun kawalan khas untuk pelanggan |
| `Autofill` → `Sales Invoice` → `Due date` | Terma bayaran anda untuk pelanggan ini, contohnya `Net` 30 `Days`. Invois baharu untuk pelanggan ini bermula dengan terma tersebut |
| `Autofill` → `Billable Time` → `Hourly rate` | Dipaparkan jika anda menggunakan masa boleh dibil |
| `Inactive` | Menyembunyikan pelanggan daripada senarai. Sejarahnya dikekalkan |

::: tip Kegunaan kod
`Code` membezakan dua pelanggan yang sama namanya. Kod juga membolehkan anda menyediakan setiap jabatan atau cawangan sebuah pelanggan besar sebagai pelanggan tersendiri, masing-masing dengan invois dan bakinya sendiri.
:::

Untuk maklumat lain yang ingin anda simpan tentang pelanggan, seperti laluan penghantaran atau kawasan jualan, tambah [ruangan khas](/customize/custom-fields/).

Pelanggan baharu tidak berhutang apa-apa. Jika pelanggan sudah berhutang dengan anda semasa anda mula menggunakan Manager, masukkan invoisnya yang belum dibayar: lihat [Baki permulaan](/accountants/starting-balances/).

## Buang pelanggan

Anda boleh memadam pelanggan hanya selagi tiada apa-apa yang merujuk kepadanya: klik `Edit`, kemudian `Delete`. Sebaik sahaja pelanggan mempunyai invois atau transaksi lain, Manager menolak dan menyenaraikan apa yang merujuk kepadanya. Sebaliknya, tandakan `Inactive`. Buang tanda itu jika pelanggan kembali.

## Baca senarai

Gunakan `Edit columns` untuk memilih lajur. Yang paling berguna:

| Lajur | Maksud |
|---|---|
| `Accounts receivable` | Jumlah hutang pelanggan kepada anda sekarang, dalam mata wangnya. Klik untuk melihat transaksi di sebaliknya |
| `Status` | `Paid` apabila bakinya sifar, `Unpaid` apabila pelanggan berhutang dengan anda, `Overpaid` apabila anda berhutang dengan pelanggan |
| `Available credit` | `Credit limit` tolak `Accounts receivable`. Kosong jika tiada had ditetapkan |
| `Uninvoiced` | Masa boleh dibil dan perbelanjaan boleh dibil untuk pelanggan yang belum anda invoiskan. Klik untuk menginvoiskannya |
| `Qty to deliver` | Barang yang telah anda invoiskan kepada pelanggan tetapi belum diserahkan |
| `Qty to invoice` | Barang yang telah anda serahkan kepada pelanggan tetapi belum diinvoiskan |
| `Withholding tax receivable` | Cukai yang dipegang oleh pelanggan daripada bayaran, yang sijilnya masih anda tunggu |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Bilangan setiap jenis dokumen yang dimiliki pelanggan. Klik nombor untuk melihatnya |

Jumlah lajur `Accounts receivable` ialah baris `Accounts receivable` pada kunci kira-kira anda.

## Pelanggan dengan baki kredit

`Overpaid` dan `Accounts receivable` yang negatif bermaksud anda berhutang dengan pelanggan. Ini berlaku apabila:

- pelanggan membayar deposit sebelum anda mengeluarkan invois,
- pelanggan membayar dua kali atau terlebih bayar, atau
- anda mengeluarkan nota kredit selepas pelanggan membayar.

Kredit itu digunakan secara automatik oleh invois pelanggan yang seterusnya. Untuk memulangkan wang itu pula, lihat [Nota kredit dan bayaran balik](/sales/credit-notes/).

## Penyata

Penyata ialah ringkasan yang anda hantar kepada pelanggan untuk mengingatkannya tentang jumlah hutangnya. Ada dua jenis, kedua-duanya di bawah `Reports`:

| Laporan | Menunjukkan | Gunakannya |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Setiap invois yang belum dibayar berserta tarikh akhir bayaran dan bakinya | Untuk menuntut bayaran |
| `Customer Statements (Transactions)` | Setiap invois, nota kredit dan bayaran dalam sesuatu tempoh, dengan baki berjalan | Apabila pelanggan mahu menyemak rekodnya dengan rekod anda |

Klik laporan itu, kemudian `New Report`, pilih pelanggan dan tarikh, dan klik `Create`. Daripada penyata itu anda boleh memilih `Print`, menghasilkan `PDF` atau menghantarnya dengan `Email`.

Penyata tidak memberi kesan kepada akaun anda. Pada penyata transaksi, invois ialah debit (hutang pelanggan bertambah) dan bayaran ialah kredit (hutang pelanggan berkurang).

::: note Jualan tunai tidak muncul pada penyata
Penyata menunjukkan apa yang melalui baki `Accounts receivable` pelanggan. Jualan yang direkodkan hanya sebagai resit ke akaun pendapatan tidak pernah menyentuh baki itu, maka jualan itu tidak muncul, walaupun anda memilih pelanggan tersebut dalam `Paid by`.
:::

## Siapa yang berhutang dengan anda, dan berapa lewat

`Reports` → `Aged Receivables` menyenaraikan invois yang belum dibayar mengikut tempoh tunggakannya. Lihat laporan ini setiap minggu. Lihat [Semua laporan](/reports/all-reports/).

## Portal pelanggan

Pada edisi pelayan dan edisi awan, anda boleh membenarkan pelanggan melihat dokumennya sendiri dalam talian.

### Sediakan portal

Pergi ke `Settings` → `Customer Portals`, klik `New Customer Portal`, pilih pelanggan dan tandakan apa yang boleh dilihatnya: sebut harga jualan, pesanan jualan, invois jualan, nota kredit, nota serahan.

### Beri akses kepada pelanggan

Tiada nama pengguna atau kata laluan. Portal ialah alamat web yang mengandungi pengecam rawak yang panjang, dan sesiapa yang mempunyai alamat itu boleh membukanya.

1. Dalam `Settings` → `Customer Portals`, klik `View` pada portal itu.
2. Medan `Customer Portal` menunjukkan pautan, `Go to Customer Portal`. Salin alamat pautan itu.
3. Hantar alamat itu kepada pelanggan.

### Apa yang dilihat pelanggan

- Halaman `Summary` dengan nama, alamat bil, alamat penghantaran dan e-melnya seperti yang ada dalam rekod anda.
- Satu senarai bagi setiap jenis dokumen yang anda tandakan. Senarai invois menunjukkan jumlah setiap invois, baki tertunggak dan sama ada invois itu sudah dibayar.
- Setiap dokumen boleh dibuka dan dicetak.

Portal ini untuk bacaan sahaja. Pelanggan tidak boleh mengubah apa-apa, dan tidak boleh melihat resit, penyata atau laporan. Portal membaca data semasa anda, jadi invois yang baharu atau yang disunting akan muncul apabila pelanggan melihatnya lagi.

### Perkara yang perlu diketahui

- Pelayar pelanggan mesti dapat mencapai Manager anda. Pada edisi awan, ini sentiasa boleh. Pada edisi pelayan, pelayan anda mesti boleh dicapai dari internet. Pada edisi desktop, pautan itu hanya boleh dibuka pada komputer anda sendiri.
- Untuk mengubah apa yang dilihat pelanggan, sunting portal itu dan tandakan atau buang tanda pada jenis dokumen.
- Untuk menutup portal, sunting portal itu dan klik `Delete`. Alamat itu terus tidak berfungsi lagi.

::: warning Anggap pautan itu sebagai kunci
Sesiapa yang mendapat alamat itu akan melihat dokumen yang sama, lengkap dengan harga anda. Alamat itu tidak boleh diteka, tetapi boleh dimajukan kepada orang lain. Tandakan hanya jenis dokumen yang diperlukan pelanggan, dan padam portal itu jika alamatnya jatuh ke tangan yang salah.
:::

## Pembekal yang juga pelanggan

Cipta pihak itu sekali pada setiap tab. Daripada skrin `View` pelanggan, `Copy to` → `New Supplier` menyalin butirannya. Kedua-dua bakinya disimpan berasingan. Untuk mengimbangi satu baki dengan yang lain, lihat [Membayar pembekal](/purchases/paying-suppliers/).

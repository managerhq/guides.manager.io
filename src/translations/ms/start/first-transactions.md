---
title: "Transaksi pertama anda"
description: "Panduan langkah demi langkah selama setengah jam. Tambah akaun bank, rekodkan bayaran dan resit, keluarkan invois kepada pelanggan, terima bayaran, dan baca hasilnya pada tab Ringkasan."
sourceHash: "a1d2e2c4a81c"
---
Panduan ini membawa sebuah perniagaan baharu yang masih kosong melalui perkara yang dilakukan oleh kebanyakan perniagaan setiap minggu. Gunakan perniagaan ujian jika anda mahu: cipta satu perniagaan bernama “Latihan” dari skrin `Businesses` dan buang selepas selesai. Lihat [Berlatih dalam perniagaan ujian](/start/practice-business/).

## 1. Hidupkan tab

Klik `Customize` dan tandakan `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` dan `Sales Invoices`. Klik `Update`.

## 2. Tambah akaun bank

1. Buka `Bank and Cash Accounts` dan klik `New Bank or Cash Account`.
2. Dalam `Name`, taipkan nama yang anda gunakan untuk akaun itu, contohnya “Akaun semasa perniagaan”.
3. Klik `Create`.

Akaun itu bermula dengan baki sifar. Jika akaun sebenar anda sudah mempunyai wang, anda memaklumkannya kepada Manager di bawah `Settings` → `Starting Balances`. Lihat [Baki permulaan](/accountants/starting-balances/). Untuk panduan ini, biarkan bakinya sifar.

Sekarang lihat tab `Summary`. Satu baris baharu telah muncul di bawah `Assets`: `Cash & cash equivalents`. Manager telah menambah akaun itu untuk anda.

## 3. Rekodkan wang yang dimasukkan oleh pemilik

Anda tidak boleh berbelanja daripada akaun yang kosong, jadi rekodkan wang pemilik terlebih dahulu.

1. Hidupkan tab `Capital Accounts` melalui `Customize`, buka tab itu, klik `New Capital Account`, masukkan nama pemilik dan klik `Create`.
2. Buka `Receipts` dan klik `New Receipt`.
3. Tetapkan `Date`. Pilih akaun bank anda dalam `Received in`.
4. Pada baris pertama, pilih `Capital Accounts` dalam `Account`, kemudian pilih pemilik.
5. Masukkan 5,000 sebagai amaun. Klik `Create`.

Pada `Summary`, `Cash & cash equivalents` ialah 5,000.00 dan begitu juga `Capital Accounts` di bawah `Equity`. Untung masih sifar: wang pemilik bukan pendapatan.

## 4. Cipta akaun perbelanjaan dan bayar bil

Manager tidak disertakan dengan senarai akaun pendapatan dan perbelanjaan. Anda sendiri mencipta akaun yang diperlukan oleh perniagaan anda.

1. Pergi ke `Settings` → `Chart of Accounts`.
2. Di bahagian `Profit and Loss Statement`, klik `New Account`.
3. Namakan akaun itu “Sewa” dan klik `Create`. Lakukan perkara yang sama untuk “Jualan” dan “Bekalan pejabat”.

Sekarang bayar sewa:

1. Buka `Payments` dan klik `New Payment`.
2. Tetapkan `Date` dan pilih akaun bank dalam `Paid from`.
3. Dalam `Payee`, pilih `Other` dan taipkan nama tuan rumah.
4. Pada baris itu, pilih `Rent` dalam `Account` dan masukkan 800.
5. Klik `Create`.

`Summary` kini menunjukkan `Rent` 800.00 di bawah perbelanjaan, rugi bersih 800.00, dan 4,200.00 di bank.

## 5. Keluarkan invois kepada pelanggan

1. Buka `Customers`, klik `New Customer`, masukkan nama dan klik `Create`.
2. Buka `Sales Invoices` dan klik `New Sales Invoice`.
3. Tetapkan `Issue date` dan pilih `Customer`.
4. Pada baris itu, taipkan `Description`, pilih `Sales` dalam `Account`, masukkan 1 dalam `Qty` dan 1,500 dalam `Unit price`.
5. Klik `Create`.

Anda kini melihat invois itu seperti yang akan dilihat oleh pelanggan. Gunakan `Print`, `PDF` atau `Email` untuk menghantarnya.

Semak `Summary`: `Accounts receivable` ialah 1,500.00 dan `Sales` ialah 1,500.00. Anda mempunyai untung 700.00 dan baki bank tidak berubah. Jualan dikira dari tarikh invois, sama ada anda sudah dibayar atau belum.

Dalam senarai `Sales Invoices`, invois itu menunjukkan `Balance due` sebanyak 1,500.00.

## 6. Terima bayaran

1. Buka invois itu dengan `View`.
2. Klik `Copy to`, kemudian `New Receipt`.
3. Manager mengisi pelanggan, akaun `Accounts receivable`, invois dan amaun yang masih terhutang. Pilih akaun bank dalam `Received in` dan tetapkan `Date`.
4. Klik `Create`.

Status invois itu kini `Paid in full`. Pada `Summary`, `Accounts receivable` kembali kepada sifar dan bank memegang 5,700.00. Untung masih 700.00, kerana bayaran itu hanya menukar satu aset (hutang orang kepada anda) kepada aset yang lain (tunai).

## 7. Baca hasilnya

Tab `Summary` anda sepatutnya menunjukkan:

| Kunci kira-kira | | Untung rugi | |
|---|--:|---|--:|
| Baki & baki setara | 5,700.00 | Jualan | 1,500.00 |
| Akaun modal | 5,000.00 | Sewa | 800.00 |
| Perdapatan terkumpul | 700.00 | Untung (rugi) bersih | 700.00 |

`Retained earnings` ialah nama yang digunakan oleh Manager untuk untung yang disimpan oleh perniagaan. Jumlahnya sentiasa sama dengan semua untung setakat ini, maka kunci kira-kira pun seimbang: aset 5,700, iaitu 5,000 daripada pemilik ditambah 700 yang diperoleh.

Klik mana-mana angka. Setiap angka membuka transaksi di sebaliknya.

## Apa yang telah anda pelajari

- Wang masuk ialah **resit**. Wang keluar ialah **bayaran**. Setiap satunya memerlukan akaun bank atau tunai dan satu akaun yang menyatakan tujuan wang itu.
- **Invois jualan** merekodkan pendapatan pada hari anda mengebil, dan hutang yang perlu dibayar oleh pelanggan. **Resit** terhadap `Accounts receivable` menjelaskan hutang itu.
- Sesetengah akaun dicipta oleh Manager. Akaun pendapatan dan perbelanjaan dicipta oleh anda.
- `Summary` sentiasa menunjukkan kedudukan semasa. Tiada apa-apa yang perlu dipos atau ditutup.

## Ke mana selepas ini

- [Persediaan sebenar](/start/setup-checklist/)
- [Akaun bank dan tunai](/banking/bank-accounts/)
- [Invois jualan](/sales/sales-invoices/)
- [Perakaunan dalam sepuluh minit](/concepts/the-big-picture/), jika istilah di atas masih baharu bagi anda

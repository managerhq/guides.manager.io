---
title: "Membayar pemasok"
description: "Catat pembayaran faktur pemasok, pembayaran sebagian, pembayaran di muka, dan saling hapus saldo."
sourceHash: "f6985db32757"
---
Saat membayar faktur pemasok, Anda mencatat pembayaran ke `Accounts payable`. Bebannya sudah dihitung ketika Anda memasukkan faktur pembelian, jadi pembayaran itu tidak boleh masuk ke akun beban lagi.

## Cara cepat

1. Buka faktur pembelian dengan `View`.
2. Klik `Copy to` → `New Payment`.
3. Manager mengisi pemasok, akun, faktur, dan saldo yang harus dibayar. Tentukan `Date` dan pilih rekening di `Paid from`.
4. Klik `Create`.

## Cara panjang

Pada pembayaran baru:

1. `Payee`: `Supplier`, lalu pilih pemasoknya.
2. Pada baris, `Account`: `Accounts payable`. Lalu pilih `Supplier`, dan pilih `Invoice` atau biarkan pada `Automatic`.
3. Masukkan jumlahnya.

## Pengaruhnya

| Akun | Debit | Kredit |
|---|--:|--:|
| Utang (pemasok) | 550.00 | |
| Kas & Setara Kas (rekening bank) | | 550.00 |

## Beberapa faktur dalam satu pembayaran

Tambahkan satu baris untuk tiap faktur, atau gunakan satu baris dengan `Invoice` pada `Automatic`. Pencocokan otomatis bekerja seperti pada pelanggan: uangnya dialokasikan ke faktur pemasok yang belum dibayar menurut urutan tanggal jatuh tempo. Lihat [Menerima pembayaran](/sales/getting-paid/) untuk aturannya dan contoh yang dapat Anda coba.

Untuk membayar semua utang Anda kepada satu pemasok dengan menyebutkan tiap fakturnya: buka `Reports` → `Supplier Statements (Unpaid Invoices)`, tampilkan laporan pemasok tersebut, lalu klik `Copy to` → `New Payment`. Pembayaran itu berisi satu baris untuk setiap faktur yang belum dibayar. Hapus baris yang tidak Anda bayar, pilih rekening di `Paid from`, dan klik `Create`.

## Pembayaran sebagian

Masukkan jumlah yang Anda bayar. Faktur tetap memiliki `Balance due` untuk sisanya.

## Membayar di muka

Sebagian pemasok meminta uang muka sebelum mengirim barang.

1. Catat pembayaran ke `Accounts payable` → pemasok, tanpa faktur.
2. Status pemasok menjadi `Overpaid`: mereka berutang barang atau uang kepada Anda.
3. Saat faktur mereka tiba dan Anda memasukkannya, uang muka itu otomatis diperhitungkan ke faktur tersebut.

Pada uang muka:

- Jangan memilih `Item`, meskipun uang muka itu untuk item persediaan. Belum ada yang dibeli. Barangnya dicatat oleh faktur pembelian.
- Biarkan `Tax Code` kosong, kecuali aturan pajak Anda menganggap uang muka itu sendiri terkena pajak. Tanyakan kepada akuntan Anda jika ragu.

Perlakuan yang sama cocok untuk uang muka hotel, pembayaran di muka kepada penyedia listrik atau air, atau uang jaminan sewa yang dibayarkan kepada pemilik properti, selama pemasok nantinya akan mengirimkan faktur kepada Anda. Uang muka hanya terpakai oleh faktur pembelian. Pembayaran biasa ke akun beban membiarkannya tetap mengendap.

## Diskon pembayaran lebih awal

Pemasok menawarkan potongan 5% jika Anda membayar dalam 10 hari. Anda memanfaatkannya. Diskon itu merupakan pengurangan harga, dan Manager perlu diberi tahu. Kalau tidak, 5% dari faktur itu tetap tercatat belum dibayar.

Tagihan sebesar 300.00 ditambah pajak 10% menjadi 330.00. Anda membayar 313.50. Diskonnya 16.50.

**Dengan nota debit.** Masukkan [nota debit](/purchases/debit-notes/) untuk pemasok, dengan faktur tersebut dipilih di `Purchase Invoice`:

- Baris: akun beban yang sama dengan di faktur, atau akun tersendiri seperti “Diskon yang diterima” jika Anda ingin melihat berapa banyak yang Anda hemat. `Unit price` 16.50, `Tax Code` yang sama, dan `Amounts are tax inclusive` dicentang.

Saldo faktur turun menjadi 313.50. Bayar sejumlah itu.

| Akun | Debit | Kredit |
|---|--:|--:|
| Utang (pemasok) | 16.50 | |
| Akun beban | | 15.00 |
| Utang Pajak | | 1.50 |

**Tanpa nota debit.** Masukkan diskon pada pembayaran itu sendiri, sebagai baris kedua dengan jumlah negatif:

| Baris | Akun | Kode Pajak | Jumlah |
|---|---|---|--:|
| 1 | `Accounts payable` → pemasok → faktur | | 330.00 |
| 2 | Akun beban | 10% | −16.50 |

Total pembayarannya 313.50, faktur lunas, dan pencatatannya di akun sama saja.

Jika faktur memiliki baris dengan tarif pajak yang berbeda, gunakan satu baris diskon untuk tiap tarif.

::: warning Apakah diskon mengurangi pajak?
Di sebagian besar negara, diskon pembayaran lebih awal menurunkan harga, sehingga pajak yang dapat Anda kreditkan juga turun, seperti di atas. Di beberapa negara tidak demikian. Kalau begitu, jangan isi kode pajak pada baris diskon. Periksa aturan yang berlaku di tempat Anda.
:::

## Pemasok memberi Anda kredit

Jika pemasok mengurangi utang Anda, masukkan [nota debit](/purchases/debit-notes/). Jika mereka mengembalikan uang, catat penerimaan dari pemasok ke `Accounts payable`.

## Saling hapus dengan saldo pelanggan

Jika pihak yang sama adalah pelanggan sekaligus pemasok dan Anda berdua sepakat untuk saling menghapuskan kedua saldo, gunakan entri jurnal:

| Akun | Debit | Kredit |
|---|--:|--:|
| Utang → pemasok | 300.00 | |
| Piutang → pelanggan | | 300.00 |

## Merencanakan pembayaran

`Reports` → `Aged Payables` menampilkan faktur yang belum dibayar menurut umurnya. Di tab `Purchase Invoices`, urutkan menurut `Due date` atau `Days overdue`.

## Pembayaran yang masuk melalui impor bank

Jika Anda membayar lewat perbankan daring lalu mengimpor rekening korannya, pembayaran itu masuk tanpa kategori. Kategorikan ke `Accounts payable` → pemasok. [Aturan bank](/banking/bank-rules/) dapat melakukannya untuk pemasok yang rutin Anda bayar.

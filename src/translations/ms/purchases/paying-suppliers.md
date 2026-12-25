---
title: "Membayar pembekal"
description: "Rekodkan bayaran invois pembekal, bayaran sebahagian, bayaran pendahuluan dan pengimbangan baki."
sourceHash: "f6985db32757"
---
Apabila anda membayar invois pembekal, anda merekodkan bayaran ke `Accounts payable`. Perbelanjaan itu sudah diambil kira semasa anda memasukkan invois belian, jadi bayaran tersebut tidak boleh direkodkan ke akaun perbelanjaan sekali lagi.

## Cara pantas

1. Buka invois belian dengan `View`.
2. Klik `Copy to` → `New Payment`.
3. Manager mengisi pembekal, akaun, invois dan baki yang perlu dibayar. Tetapkan `Date` dan pilih akaun dalam `Paid from`.
4. Klik `Create`.

## Cara panjang

Pada bayaran baharu:

1. `Payee`: `Supplier`, kemudian pilih pembekal itu.
2. Pada baris, `Account`: `Accounts payable`. Kemudian pilih `Supplier`, dan pilih `Invoice` atau biarkannya pada `Automatic`.
3. Masukkan amaun.

## Kesannya

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum bayar (pembekal) | 550.00 | |
| Baki & baki setara (akaun bank) | | 550.00 |

## Beberapa invois dalam satu bayaran

Tambah satu baris bagi setiap invois, atau gunakan satu baris dengan `Invoice` pada `Automatic`. Pemadanan automatik berfungsi sama seperti untuk pelanggan: wang itu pergi ke invois pembekal yang belum dibayar mengikut urutan tarikh akhir bayaran. Lihat [Menerima bayaran](/sales/getting-paid/) untuk peraturannya dan contoh yang boleh anda cuba.

Untuk membayar semua yang anda hutang kepada seorang pembekal, dengan setiap invois dinyatakan: buka `Reports` → `Supplier Statements (Unpaid Invoices)`, paparkan penyata pembekal itu dan klik `Copy to` → `New Payment`. Bayaran itu mempunyai satu baris bagi setiap invois yang belum dibayar. Buang baris yang tidak anda bayar, pilih akaun dalam `Paid from` dan klik `Create`.

## Bayaran sebahagian

Masukkan jumlah yang anda bayar. Invois itu mengekalkan `Balance due` untuk bakinya.

## Membayar pendahuluan

Sesetengah pembekal mahukan deposit sebelum mereka menghantar barang.

1. Rekodkan bayaran ke `Accounts payable` → pembekal itu, tanpa invois.
2. Status pembekal menjadi `Overpaid`: mereka berhutang barang atau wang kepada anda.
3. Apabila invois mereka tiba dan anda memasukkannya, deposit itu digunakan untuk invois tersebut secara automatik.

Pada deposit itu:

- Jangan pilih `Item`, walaupun deposit itu untuk stok. Belum ada apa-apa yang dibeli. Barang itu direkodkan oleh invois belian.
- Biarkan `Tax Code` kosong melainkan peraturan cukai anda menganggap deposit itu sendiri boleh dikenakan cukai. Tanya akauntan anda jika anda tidak pasti.

Layanan yang sama sesuai untuk deposit hotel, bayaran pendahuluan kepada syarikat utiliti, atau wang cagaran penyewa yang dibayar kepada tuan rumah, asalkan pembekal itu akan mengeluarkan invois kepada anda kemudian. Deposit itu hanya digunakan oleh invois belian. Bayaran biasa ke akaun perbelanjaan membiarkan deposit itu kekal di situ.

## Diskaun bayaran awal

Seorang pembekal menawarkan potongan 5% jika anda membayar dalam masa 10 hari. Anda menerimanya. Diskaun itu ialah pengurangan harga, dan Manager perlu diberitahu mengenainya. Jika tidak, 5% daripada invois itu kekal belum dibayar.

Bil sebanyak 300.00 ditambah cukai 10% ialah 330.00. Anda membayar 313.50. Diskaunnya ialah 16.50.

**Dengan nota debit.** Masukkan [nota debit](/purchases/debit-notes/) untuk pembekal itu, dengan invois tersebut dipilih dalam `Purchase Invoice`:

- Baris: akaun perbelanjaan yang sama seperti pada invois, atau akaun tersendiri seperti “Diskaun diterima” jika anda mahu melihat berapa banyak yang anda jimatkan. `Unit price` 16.50, `Tax Code` yang sama, dan `Amounts are tax inclusive` ditandakan.

Baki invois turun kepada 313.50. Bayar jumlah itu.

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum bayar (pembekal) | 16.50 | |
| Akaun perbelanjaan | | 15.00 |
| Cukai berbayar | | 1.50 |

**Tanpa nota debit.** Letakkan diskaun itu pada bayaran itu sendiri, sebagai baris kedua dengan amaun negatif:

| Baris | Akaun | Kod Cukai | Amaun |
|---|---|---|--:|
| 1 | `Accounts payable` → pembekal → invois | | 330.00 |
| 2 | Akaun perbelanjaan | 10% | −16.50 |

Bayaran itu berjumlah 313.50, invois dibayar sepenuhnya, dan catatannya sama.

Jika invois itu mempunyai baris dengan kadar cukai yang berbeza, gunakan satu baris diskaun bagi setiap kadar.

::: warning Adakah diskaun itu mengurangkan cukai?
Di kebanyakan tempat, diskaun bayaran awal menurunkan harga, jadi cukai yang boleh anda tuntut juga turun, seperti di atas. Di sesetengah tempat tidak begitu. Dalam hal itu, jangan letakkan kod cukai pada baris diskaun. Semak peraturan di tempat anda.
:::

## Pembekal memberi anda kredit

Jika pembekal mengurangkan jumlah yang anda hutang, masukkan [nota debit](/purchases/debit-notes/). Jika mereka memulangkan wang, rekodkan resit daripada pembekal ke `Accounts payable`.

## Mengimbangi dengan baki pelanggan

Apabila pihak yang sama ialah pelanggan dan juga pembekal, dan anda bersetuju untuk menolak selesai kedua-dua baki itu, gunakan catatan jurnal:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum bayar → pembekal | 300.00 | |
| Akaun belum terima → pelanggan | | 300.00 |

## Merancang apa yang perlu dibayar

`Reports` → `Aged Payables` menunjukkan invois yang belum dibayar mengikut usia. Pada tab `Purchase Invoices`, isih mengikut `Due date` atau `Days overdue`.

## Bayaran yang masuk melalui import bank

Jika anda membayar melalui perbankan dalam talian dan mengimport penyata bank, bayaran itu masuk tanpa kategori. Kategorikannya ke `Accounts payable` → pembekal itu. [Peraturan bank](/banking/bank-rules/) boleh melakukannya untuk pembekal yang anda bayar secara tetap.

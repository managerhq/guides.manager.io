---
title: "Invois jualan"
description: "Cipta invois, fahami setiap pilihan pada borang, dan baca status invois."
sourceHash: "dc61139d94e2"
---
Invois jualan memberitahu pelanggan jumlah hutangnya kepada anda dan bila perlu dibayar. Dalam buku akaun anda, invois melakukan dua perkara pada tarikh ia dikeluarkan: merekodkan pendapatan, dan merekodkan bahawa pelanggan berhutang dengan anda.

::: note Dibayar serta-merta? Anda tidak memerlukan invois
Invois adalah untuk pelanggan yang membayar kemudian. Jika pelanggan membayar semasa jualan dibuat, rekodkan resit sebagai ganti dan pilih akaun jualan anda atau item pada barisnya: lihat [Jualan tunai](/banking/receipts-and-payments/#a-cash-sale). Pengecualiannya ialah jualan dengan cukai pegangan, yang mesti menjadi invois walaupun dibayar serta-merta.
:::

Hidupkan `Customers` dan `Sales Invoices` melalui `Customize`.

## Cipta invois

Buka `Sales Invoices` dan klik `New Sales Invoice`.

### Bahagian atas borang

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Issue date` | Tarikh invois. Pendapatan dikira dari tarikh ini |
| `Due date` | `Immediate`, `Net` diikuti bilangan hari selepas tarikh dikeluarkan, atau `By` diikuti tarikh tetap |
| `Reference` | Nombor invois. Tandakan `Automatic reference` dan Manager menggunakan nombor seterusnya selepas nombor tertinggi yang sudah digunakan. Hanya digit dalam rujukan sedia ada yang dibaca, jadi elakkan awalan seperti INV- dengan penomboran automatik: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Siapa yang anda invoiskan. Terma bayaran dan alamat bilnya diisi |
| `Sales Quote`, `Sales Order` | Pautan pilihan kepada sebut harga atau pesanan yang menjadi asal invois ini. Dipaparkan selepas anda memilih pelanggan |
| `Billing address` | Daripada rekod pelanggan. Anda boleh mengubahnya untuk invois ini |
| `Exchange rate` | Hanya untuk pelanggan dalam mata wang asing |
| `Description` | Tajuk pilihan untuk keseluruhan invois |

### Baris

| Lajur | Apa yang perlu dimasukkan |
|---|---|
| `Item` | Item inventori (pada skrin: “Butiran Inventori”), item bukan inventori atau kit. Memilih satu akan mengisi butiran, harga, akaun dan kod cukai |
| `Account` | Akaun pendapatan untuk baris itu. Diisi jika anda memilih item |
| `Description` | Apa yang anda caj |
| `Qty` | Kuantiti |
| `Unit price` | Harga untuk satu unit |
| `Discount` | Dipaparkan jika anda menghidupkan lajur diskaun. Peratusan atau amaun |
| `Tax Code` | Dipaparkan sebaik sahaja anda mempunyai kod cukai |
| `Project`, `Division` | Dipaparkan jika anda menggunakannya |

Jumlah baris = `Qty` × `Unit price` − `Discount`. Klik `Add line` untuk menambah baris.

Diskaun yang dimasukkan dalam lajur `Discount` tidak dicatat ke akaun tersendiri. Diskaun itu mengecilkan jumlah baris, jadi pendapatan yang direkodkan lebih rendah, sama seperti jika anda menaip harga yang lebih rendah. Jika anda mahu melihat diskaun yang diberi sebagai satu angka dalam akaun anda, tambah baris berasingan: pilih akaun seperti “Diskaun diberi”, terangkan diskaun itu dan masukkannya sebagai `Unit price` negatif.

Anda tidak memerlukan item. Bagi perniagaan yang ringkas, taip butiran, pilih akaun jualan anda dan masukkan harga. Item menjimatkan kerja menaip apabila anda menjual barang yang sama berulang kali: lihat [Item bukan inventori](#non-inventory-items) di bawah.

### Pilihan

Di bawah baris terdapat senarai kotak semak. Setiap satu menghidupkan satu ciri untuk invois ini.

| Pilihan | Fungsinya |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Memaparkan lajur-lajur itu |
| `Amounts are tax inclusive` | Harga yang anda taip sudah termasuk cukai. Jika tidak ditandakan, cukai ditambah di atas harga |
| `Rounding` | Membundarkan jumlah invois. Bezanya masuk ke `Rounding expense` |
| `Withholding tax` | Untuk pelanggan yang mesti memegang cukai semasa membayar anda. Lihat [Cukai pegangan](/tax/withholding-tax/) |
| `Early payment discount` | Menawarkan diskaun jika dibayar dalam bilangan hari tertentu |
| `Late payment fees` | Mengenakan peratusan bulanan jika lewat dibayar. Lihat [Caj lewat bayar dan diskaun bayaran awal](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Untuk invois mata wang asing, mencetak juga jumlahnya dalam mata wang anda sendiri |
| `Custom title` | Menggantikan perkataan “Invois” di bahagian atas, contohnya dengan “Invois Cukai” |
| `Custom theme` | Menggunakan susun atur yang berbeza. Lihat [Tema dan pengaki](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Tidak memaparkannya pada invois bercetak |
| `Show item images`, `Show tax amount column` | Menambahkannya pada invois bercetak |
| `Also acts as delivery note` | Untuk invois dengan item inventori: barang keluar daripada stok anda dengan invois ini. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/) |
| `Footers` | Teks di bahagian bawah, seperti butiran bank |
| `Closed invoice` | Pada invois sedia ada. Menyembunyikan invois daripada senarai tempat anda memilih invois |

Klik `Create`. Anda melihat invois yang sudah siap.

::: tip Tetapkan sekali sahaja
Jika anda menandakan pilihan yang sama pada setiap invois, tetapkannya sebagai lalai. Pada senarai `Sales Invoices`, klik `Form Defaults`, isi borang mengikut cara invois baharu patut bermula, dan klik `Update`. Penomboran automatik, terma bayaran dan pengaki ialah yang biasa ditetapkan. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).
:::

## Mulakan daripada dokumen sedia ada

Anda jarang perlu menaip invois dari awal.

| Titik permulaan | Caranya |
|---|---|
| Invois terdahulu untuk perkara yang sama | Buka invois itu dan klik `Clone` |
| Sebut harga, pesanan atau nota serahan | Buka dokumen itu, `Copy to` → `New Sales Invoice`. Lihat [Sebut harga dan pesanan](/sales/quotes-and-orders/) |
| Invois belian bagi barang yang anda jual semula | Buka invois itu, `Copy to` → `New Sales Invoice`. Baris-barisnya disalin pada harga jualan anda. Pilih pelanggan |
| Masa dan perbelanjaan boleh dibil | Daripada lajur `Uninvoiced` pada tab `Customers`. Lihat [Masa dan perbelanjaan boleh dibil](/sales/billable-time/) |

::: tip Kemas kini harga lama
Invois yang diklon atau disalin membawa harga dokumen asalnya. Jika anda telah mengubah harga sesuatu item sejak itu, kosongkan medan `Item` pada baris dan pilih item yang sama sekali lagi. Manager mengisi harga semasa item itu, bersama butiran, kuantiti dan kod cukainya yang biasa, jadi semak semuanya selepas itu. Cara ini berfungsi pada setiap borang yang mempunyai item.
:::

## Hantar invois

Daripada skrin paparan invois:

- `Print` mencetaknya.
- `PDF` memuat turunnya.
- `Email` menghantarnya sebagai lampiran PDF, setelah [e-mel](/customize/email/) disediakan.

## Kesan invois pada akaun anda

Invois sebanyak 1,000 campur cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima (pelanggan itu) | 1,100.00 | |
| Jualan | | 1,000.00 |
| Cukai berbayar | | 100.00 |

Jika baris-barisnya mengandungi item inventori, kos barang itu berpindah daripada `Inventory on hand` ke `Inventory - cost` pada tarikh yang sama. Lihat [Pengekosan inventori](/inventory/costing/).

## Status

Lajur `Status` memberitahu anda kedudukan setiap invois.

| Status | Maksud |
|---|---|
| `Coming due` | Belum dibayar, dan tarikh akhir bayaran belum berlalu |
| `Overdue` | Belum dibayar, dan tarikh akhir bayaran sudah berlalu |
| `Paid in full` | Tiada lagi yang perlu dibayar |
| `Overpaid` | Jumlah yang diterima bagi invois itu melebihi jumlah invois |

`Balance due` menunjukkan apa yang masih belum dibayar. Klik padanya untuk melihat bayaran dan kredit yang digunakan pada invois itu. `Days to Due Date` dan `Days overdue` membantu anda mengisih mengikut kesegeraan.

Cara merekodkan bayaran diterangkan dalam [Menerima bayaran](/sales/getting-paid/).

## Mengubah atau membatalkan invois

- **Kesilapan, sebelum pelanggan bertindak atas invois itu:** klik `Edit` pada invois dan betulkan.
- **Pelanggan sudah menerimanya:** biarkan invois itu dan keluarkan [nota kredit](/sales/credit-notes/), supaya rekod anda dan rekod pelanggan menunjukkan dokumen yang sama.
- **Dicipta secara tersilap:** klik `Edit`, kemudian `Delete`. Invois yang sudah ada bayaran terhadapnya tidak boleh dipadam sehingga bayaran itu diubah.

Jika invois itu bertarikh dalam tempoh yang dikunci, lihat [Tarikh kunci](/accountants/lock-date/).

## Item bukan inventori

Jika anda mengebil perkhidmatan yang sama berulang kali, cipta perkhidmatan itu sekali di bawah `Settings` → `Non-inventory Items`. Setiap satu mempunyai nama, butiran lalai, harga jualan, akaun pendapatan dan kod cukai. Memilih item itu pada baris akan mengisi kesemuanya.

Item bukan inventori tiada kuantiti stok dan tiada kos. Untuk barang yang anda simpan dalam stok, gunakan [item inventori](/inventory/basics/).

## Invois yang berulang

Bagi pelanggan yang anda bil dengan amaun yang sama setiap bulan, sediakan invois jualan berulang di bawah `Settings` → `Recurring Transactions`, atau buka invois sedia ada dan gunakan `Copy to` → `New Recurring Sales Invoice`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Laporan yang berguna

| Laporan | Menunjukkan |
|---|---|
| `Aged Receivables` | Invois yang belum dibayar mengikut usia |
| `Sales Invoice Totals by Customer` | Kepada siapa anda paling banyak menjual dalam sesuatu tempoh |
| `Sales Invoice Totals by Item` | Apa yang paling banyak anda jual |
| `Sales Invoice Totals by Custom Field` | Jualan dikumpulkan mengikut medan anda sendiri, seperti jurujual |

Ketiga-tiga laporan jumlah itu mengira invois jualan sahaja. Jualan yang direkodkan sebagai resit tanpa invois tidak termasuk di dalamnya, jadi jumlahnya boleh lebih rendah daripada akaun jualan anda.

`Sales Invoice Totals by Custom Field` boleh mengumpulkan mengikut ruangan khas pada invois, pada baris invois, pada pelanggan, pada item inventori atau pada item bukan inventori. Ini merangkumi kebanyakan soalan: jualan mengikut jurujual (medan pada invois), mengikut negara (medan pada pelanggan), mengikut jenama (medan pada item). Jualan yang medannya kosong tidak dimasukkan ke dalam laporan. Lihat [Ruangan khas](/customize/custom-fields/).

---
title: "Invois belian"
description: "Masukkan bil yang dihantar oleh pembekal, supaya perbelanjaan diambil kira pada tarikh yang betul dan anda tahu berapa yang anda hutang."
sourceHash: "508da6b0f6c5"
---
Invois belian ialah bil daripada pembekal yang akan anda bayar kemudian. Bukan anda yang menciptanya: pembekal yang mengeluarkannya. Anda memasukkannya ke dalam Manager supaya buku anda menunjukkan perbelanjaan dan hutang itu.

::: note Dibayar serta-merta? Anda tidak memerlukan invois belian
Jika anda membayar semasa membeli, tiada hutang untuk direkodkan. Masukkan bayaran sebagai ganti dan pilih akaun perbelanjaan atau item pada barisnya: lihat [Memilih akaun](/banking/receipts-and-payments/#choosing-the-account). Pengecualiannya ialah belian dengan cukai pegangan, yang mesti menjadi invois walaupun dibayar serta-merta.
:::

Hidupkan `Suppliers` dan `Purchase Invoices` melalui `Customize`.

## Masukkan invois belian

Buka `Purchase Invoices` dan klik `New Purchase Invoice`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Issue date` | Tarikh yang tercetak pada invois pembekal |
| `Due date` | `Immediate`, `Net` diikuti bilangan hari, atau `By` diikuti tarikh |
| `Reference` | Nombor invois pembekal |
| `Supplier` | Pembekal yang mengeluarkannya |
| `Purchase Quote`, `Purchase Order` | Pautan pilihan |
| `Description` | Pilihan |

Baris-barisnya:

| Lajur | Apa yang perlu diisi |
|---|---|
| `Item` | Item inventori (Manager memaparkannya sebagai “Butiran Inventori”) atau item bukan inventori, jika anda menggunakannya. Item bukan inventori boleh digunakan untuk belian juga: berikan akaun belian dan harga kepadanya di bawah `Settings` → `Non-inventory Items`, untuk sesuatu yang kerap anda beli, dan baris itu terisi sebaik sahaja anda memilihnya |
| `Account` | Jenis belian itu: akaun perbelanjaan, atau aset seperti `Fixed assets, at cost` |
| `Description` | Butiran pilihan |
| `Qty`, `Unit price` | Kuantiti dan harga seunit |
| `Discount` | Jika lajur diskaun dihidupkan |
| `Tax Code` | Cukai pada baris itu, jika anda boleh menuntutnya semula |
| `Project`, `Division` | Jika anda menggunakannya |

Pilihan di bawah baris:

| Pilihan | Fungsinya |
|---|---|
| `Amounts are tax inclusive` | Harga yang anda taip sudah termasuk cukai |
| `Freight-in` | Menambah kos penghantaran dan kos seumpamanya kepada kos item inventori pada invois itu. Lihat [Pengekosan inventori](/inventory/costing/). Jika penghantaran itu dibilkan oleh pihak selain pembekal barang, lihat [Kos penghantaran yang dibilkan oleh pihak lain](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Jika anda mesti menahan cukai semasa membayar pembekal ini |
| `Also acts as goods receipt` | Untuk item inventori: barang tiba bersama invois ini. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/) |
| `Closed invoice` | Menyembunyikan invois itu daripada senarai tempat anda memilih invois |

Klik `Create`.

::: warning Nombor pembekal atau nombor anda sendiri, bukan kedua-duanya
`Reference` boleh menyimpan nombor invois pembekal, atau anda boleh menandakan `Automatic reference` dan membiarkan Manager menomborkan invois. Penomboran automatik mengambil nombor tertinggi yang sudah digunakan dan menambah satu, jadi satu nombor invois pembekal seperti 884213 sahaja sudah menjadikan nombor automatik seterusnya 884214. Pilih satu kaedah dan kekal dengannya.
:::

Untuk bil yang serupa dengan bil yang pernah anda masukkan, buka invois yang terdahulu dan klik `Clone`. Jika anda telah mengeluarkan pesanan belian, buka pesanan itu dan gunakan `Copy to` → `New Purchase Invoice`. Lihat [Sebut harga belian, pesanan belian dan resit barangan](/purchases/purchase-orders/).

::: tip Lampirkan dokumen asal
Selepas menyimpan, lampirkan imbasan atau gambar invois pembekal dari skrin paparan. Anda akan sentiasa dapat mencarinya, dan akauntan anda boleh melihatnya tanpa perlu bertanya.
:::

## Kesannya pada akaun anda

Bil sebanyak 500 untuk kerja baik pulih ditambah cukai 10%:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Baik pulih dan penyelenggaraan | 500.00 | |
| Cukai berbayar | 50.00 | |
| Akaun belum bayar (pembekal) | | 550.00 |

Cukai yang anda bayar mengurangkan jumlah yang anda hutang kepada pihak berkuasa cukai. Itulah sebabnya cukai itu didebitkan ke `Tax payable`.

Jika sesuatu baris mempunyai item inventori, amaun itu pergi ke `Inventory on hand` dan bukan ke akaun perbelanjaan. Amaun itu menjadi perbelanjaan apabila barang tersebut dijual.

## Apa yang perlu dipilih sebagai akaun

| Bil itu untuk | Akaun |
|---|---|
| Kos operasi: sewa, elektrik, telefon, baik pulih | Akaun perbelanjaan |
| Barang untuk dijual semula yang anda jejak sebagai stok | Pilih item inventori pada baris |
| Peralatan, kenderaan, perabot | `Fixed assets, at cost`, kemudian aset itu. Cipta aset itu dahulu pada tab `Fixed Assets` |
| Sesuatu yang akan anda caj semula kepada pelanggan | `Billable expenses`, kemudian pelanggan itu. Lihat [Masa dan perbelanjaan boleh dibil](/sales/billable-time/) |
| Kos yang meliputi bulan-bulan akan datang, seperti insurans tahunan | Akaun aset “Perbelanjaan prabayar”, yang dilepaskan bulan demi bulan dengan [catatan jurnal](/accountants/journal-entries/) |

## Status

Sama seperti untuk invois jualan, tetapi dari pihak anda:

| Status | Maksud |
|---|---|
| `Coming due` | Belum dibayar, belum sampai tarikh akhir bayaran |
| `Overdue` | Belum dibayar, sudah melepasi tarikh akhir bayaran |
| `Paid in full` | Tiada lagi yang perlu dibayar |
| `Overpaid` | Anda membayar lebih daripada jumlah invois |

Pembayaran diterangkan dalam [Membayar pembekal](/purchases/paying-suppliers/).

### Invois yang menunjukkan Terlebih bayar

`Overpaid` pada invois bermaksud jumlah yang dipadankan dengannya melebihi jumlah invois itu. Klik `Balance due` invois itu untuk melihat setiap transaksi yang dipadankan dengannya. Puncanya biasanya salah satu daripada yang berikut:

| Punca | Penyelesaian |
|---|---|
| Bayaran ditaip dengan amaun yang salah | Sunting bayaran itu |
| Bayaran dipadankan dengan invois yang salah | Sunting bayaran itu dan pilih invois yang betul |
| Anda memang terlebih bayar | Sunting bayaran itu dan pecahkannya kepada dua baris: satu untuk jumlah invois dengan invois itu dipilih, satu lagi untuk lebihannya dengan `Invoice` dibiarkan pada `Automatic`. Lebihan itu pergi ke invois lain pembekal itu yang belum dibayar, bermula dengan tarikh akhir bayaran yang paling awal, atau menunggu sebagai kredit untuk invois seterusnya |
| Nota debit tiba selepas invois dibayar | Sama ada dapatkan bayaran balik dan rekodkan resit itu terhadap invois tersebut, atau sunting nota debit itu dan kosongkan medan `Purchase Invoice` supaya kredit itu disimpan untuk invois seterusnya |

Beritahu pembekal yang mana satu anda mahu: bayaran balik, atau kredit itu disimpan dalam akaun anda.

## Apabila jumlah anda berbeza satu sen daripada jumlah pembekal

Manager mengira diskaun dan cukai baris demi baris dan membundarkan setiap baris. Sesetengah pembekal menjumlahkan semua baris dahulu, kemudian mengenakan diskaun atau cukai sekali sahaja. Hasil kedua-dua kaedah itu boleh berbeza satu atau dua sen.

::: example
Dua baris bernilai 11.55 dan 24.59 dengan diskaun 3%.

- Baris demi baris: 11.20 + 23.85 = **35.05**
- Pada jumlah keseluruhan: 36.14 × 0.97 = 35.0558, dibundarkan kepada **35.06**
:::

Invois anda mesti sama dengan invois pembekal. Jika tidak, penyata mereka dan `Accounts payable` anda tidak akan sepadan sampai bila-bila. Jangan gunakan diskaun peratusan dalam kes ini. Sebaliknya, sama ada:

- taip harga selepas diskaun dalam `Unit price` dan tambahkan sen yang kurang itu pada salah satu daripadanya, atau
- tukar lajur `Discount` kepada `Exact amount` dan masukkan diskaun yang jumlahnya sama dengan angka pembekal.

Tidak kira baris mana yang menerima sen itu.

Jika perbezaan itu berpunca daripada cukai, tandakan `Amounts are tax inclusive` dan masukkan harga termasuk cukai daripada invois pembekal.

## Bil yang berulang

Sewa, langganan dan pajakan boleh disediakan sebagai invois belian berulang di bawah `Settings` → `Recurring Transactions`. Lihat [Transaksi berulang](/customize/recurring-transactions/).

## Memasukkan banyak bil dengan cepat

`Batch Create` pada tab `Purchase Invoices` membolehkan anda menampal baris daripada hamparan. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

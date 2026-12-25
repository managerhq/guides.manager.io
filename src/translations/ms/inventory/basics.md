---
title: "Asas inventori"
description: "Apa itu item inventori, cara menciptanya, dan apa yang berlaku apabila anda membeli dan menjualnya."
sourceHash: "8b1343ea0c40"
---
Item inventori ialah barang fizikal yang anda beli atau hasilkan, simpan dan jual. Pada skrin, Manager menamakannya “Butiran Inventori”. Manager menjejaki dua perkara tentangnya: **berapa banyak** yang anda ada, dan **berapa kosnya** kepada anda.

Gunakan item inventori apabila anda perlu tahu kuantiti atau keuntungan bagi setiap produk. Jika anda hanya menjual perkhidmatan, atau anda membeli barang dan terus menggunakannya, anda tidak memerlukannya. Bagi perkhidmatan dan yuran yang anda invoiskan berulang kali, gunakan item bukan inventori: lihat [Invois jualan](/sales/sales-invoices/).

## Ideanya dalam satu perenggan

Membeli stok bukan satu perbelanjaan. Anda menukar wang dengan barang, dan barang itu berada dalam kunci kira-kira anda di bawah `Inventory on hand`. Apabila anda menjual sesuatu item, dua perkara berlaku: harga jualan menjadi pendapatan (`Inventory - sales`), dan kos item itu berpindah daripada `Inventory on hand` kepada perbelanjaan (`Inventory - cost`). Bezanya ialah untung kasar anda atas jualan itu.

## Cipta item

Hidupkan `Inventory Items` melalui `Customize`. Buka tab itu dan klik `New Inventory Item`.

| Medan | Fungsinya |
|---|---|
| `Item code` | Pilihan. Kod stok atau SKU. Dipaparkan sebagai “kod - nama”. Jangan gunakan nombor siri: setiap unit akan menjadi item yang berasingan |
| `Item name` | Nama item itu pada dokumen |
| `Unit Name` | Pilihan: biji, kotak, kg, meter. Dicetak selepas kuantiti. Satu item mempunyai satu unit sahaja, jadi beli, jual dan kira item itu dalam unit tersebut |
| `Valuation method` | Label yang merekodkan kaedah yang anda gunakan. Lihat [Pengekosan inventori](/inventory/costing/) untuk cara Manager mengira kos |
| `Division` | Jika anda menggunakan bahagian |
| `Control account` | Jika anda telah mencipta akaun kawalan tersuai untuk inventori |
| `Reorder point` | Tandakan untuk menetapkan `Qty desired`: paras yang ingin anda kekalkan. Manager kemudian memberitahu anda berapa banyak yang perlu dipesan |
| `Custom income account` | Tandakan untuk menghantar jualan item ini ke akaun selain `Inventory - sales` |
| `Custom expense account` | Tandakan untuk menghantar kos jualannya ke akaun selain `Inventory - cost` |
| `Autofill` → `Line description` | Teks yang dimasukkan pada baris apabila item itu dipilih |
| `Autofill` → `Purchases` → `Unit price` | Harga belian biasa anda |
| `Autofill` → `Sales` → `Unit price` | Harga jualan biasa anda |
| `Autofill` → `Tax Code` | Kod cukai yang dimasukkan pada baris |
| `Hide item name on printed documents` | Hanya kod yang dicetak |
| `Inactive` | Menyembunyikan item yang tidak lagi anda jual |

Jika anda menukar harga atau teks isian automatik sesuatu item kemudian, hanya dokumen baharu yang terjejas. Dokumen yang telah anda masukkan mengekalkan angkanya.

Item baharu tidak mempunyai kuantiti. Bagi stok yang sudah anda pegang, masukkan baki permulaan: lihat [Baki permulaan](/accountants/starting-balances/).

Apabila anda menambah item pertama anda, empat akaun muncul dalam carta akaun anda:

| Akaun | Jenis | Kandungannya |
|---|---|---|
| `Inventory on hand` | Aset | Kos stok yang anda miliki |
| `Inventory - sales` | Pendapatan | Jualan item inventori |
| `Inventory - cost` | Perbelanjaan | Kos item yang telah anda jual |
| `Negative inventory clearing` | Aset | Biasanya kosong. Lihat [Masalah inventori](/inventory/troubleshooting/) |

## Beli stok

Pilih item itu pada baris invois belian (atau pada baris bayaran, jika anda membayar serta-merta). Masukkan kuantiti dan harga yang anda bayar.

Belian 10 unit pada harga 5.00:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Inventori di tangan | 50.00 | |
| Akaun belum bayar | | 50.00 |

Belum ada perbelanjaan.

## Jual stok

Pilih item itu pada baris invois jualan (atau pada baris resit, bagi jualan tunai). Masukkan kuantiti dan harga jualan.

Jualan 4 unit pada harga 12.00, yang kosnya 5.00 seunit:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima | 48.00 | |
| Inventori - jualan | | 48.00 |
| Inventori - kos | 20.00 | |
| Inventori di tangan | | 20.00 |

Untung kasar: 28.00. Anda tidak perlu menaip pasangan baris yang kedua. Manager menambahnya, menggunakan kos seunit item itu pada tarikh jualan.

::: warning Dua perkara yang mesti anda lakukan supaya ini berfungsi
**1. Beritahu Manager bila barang tiba dan keluar secara fizikal.** Invois menukar siapa pemilik barang. Invois tidak memasukkan barang ke rak anda atau mengeluarkannya, melainkan anda menandakan `Also acts as goods receipt` (invois belian) atau `Also acts as delivery note` (invois jualan), atau memasukkan resit barangan dan nota serahan yang berasingan. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

**2. Pastikan kos seunit sentiasa terkini.** Kos sesuatu jualan diambil daripada kos seunit item itu, dan kos seunit dikemas kini apabila anda menjalankan `Inventory Cost Correction`. Jika sesuatu item tidak mempunyai kos seunit, jualannya direkodkan dengan kos sifar. Lihat [Pengekosan inventori](/inventory/costing/).
:::

## Pulangan dan pertukaran

Barang yang dipulangkan oleh pelanggan yang telah anda invoiskan direkodkan dengan [nota kredit](/sales/credit-notes/). Barang yang anda pulangkan kepada pembekal yang telah menginvoiskan anda direkodkan dengan [nota debit](/purchases/debit-notes/).

Apabila tiada invois terlibat, kerana barang itu dibayar serta-merta, anda boleh merekodkan pertukaran dalam satu dokumen. Berikan setiap item barisnya sendiri, dan masukkan kuantiti **negatif** bagi item yang dipulangkan.

| Siapa | Dokumen | Kuantiti positif | Kuantiti negatif |
|---|---|---|---|
| Pelanggan menukar item | Resit | Item yang diambil oleh pelanggan | Item yang dipulangkan oleh pelanggan |
| Anda menukar item dengan pembekal | Bayaran | Item yang anda terima | Item yang anda pulangkan |

Gunakan harga dan kod cukai yang sama pada item yang dipulangkan seperti pada jualan atau belian asal. Jumlahnya ialah beza harga. Jumlah negatif bermaksud wang bergerak ke arah yang bertentangan: pada resit, anda memulangkan wang kepada pelanggan.

::: example
Seorang pelanggan yang membayar 195 secara tunai untuk sebuah lampu memulangkannya dan mengambil kit lampu berharga 87 sebagai ganti. Masukkan resit dengan dua baris: kit lampu, kuantiti 1, harga 87, dan lampu, kuantiti −1, harga 195. Jumlahnya −108, iaitu amaun yang anda pulangkan. Lampu bertambah satu dan kit lampu berkurang satu.
:::

Gunakan resit untuk pelanggan dan bayaran untuk pembekal, bukan sebaliknya. Resit menganggap barisnya sebagai jualan, jadi item yang dipulangkan membalikkan pendapatan dan kos jualan. Bayaran menganggap barisnya sebagai belian, jadi item yang dipulangkan keluar daripada `Inventory on hand` pada harga yang anda masukkan.

## Membaca tab Butiran Inventori

Senarai itu bermula dengan lajur berikut:

| Lajur | Maksud |
|---|---|
| `Item name` | |
| `Qty owned` | Berapa banyak yang anda miliki |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Kos stok yang anda miliki. Jumlah lajur ini ialah `Inventory on hand` anda |

Terdapat banyak lagi lajur kuantiti. Tambahkannya dengan `Edit columns`. Semuanya diterangkan dalam [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

Klik mana-mana angka untuk melihat transaksi di sebaliknya.

## Persediaan ringkas yang berkesan

Untuk kedai kecil atau peniaga yang tidak memerlukan nota serahan atau resit barangan:

1. Hidupkan `Inventory Items`, `Suppliers`, `Purchase Invoices`, serta `Customers` dan `Sales Invoices` jika anda menjual secara kredit.
2. Dalam `Form Defaults` untuk invois belian, tandakan `Also acts as goods receipt`. Dalam `Form Defaults` untuk invois jualan, tandakan `Also acts as delivery note`.
3. Cipta item anda bersama harga jualannya.
4. Masukkan belian dan jualan apabila ia berlaku.
5. Sebulan sekali, atau sebelum anda melihat keuntungan, jalankan `Inventory Cost Correction`.
6. Kira stok anda dari semasa ke semasa, dan hapus kira bezanya. Lihat [Lokasi, pemindahan dan hapus kira](/inventory/locations-and-write-offs/).

## Laporan

| Laporan | Menunjukkan |
|---|---|
| `Inventory Value Summary` | Bagi setiap item sepanjang sesuatu tempoh: nilai awal, belian, pengeluaran, pelarasan, kos jualan, nilai akhir |
| `Inventory Quantity Summary` | Perkara yang sama dalam unit |
| `Inventory Profit Margin` | Jualan, kos jualan, untung dan margin bagi setiap item |
| `Inventory Price List` | Harga jualan anda |
| `Inventory Quantity by Location` | Kuantiti di tangan di setiap lokasi |

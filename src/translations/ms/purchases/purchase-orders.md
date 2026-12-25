---
title: "Sebut harga belian, pesanan belian dan resit barangan"
navTitle: "Pesanan dan resit barangan"
description: "Minta harga daripada pembekal, buat pesanan, dan rekodkan ketibaan barang secara berasingan daripada invois."
sourceHash: "a1ae255f2e3c"
---
Tiga dokumen ini mengelilingi invois belian. Tiada satu pun daripadanya yang menjejaskan akaun anda.

| Dokumen | Maksudnya | Menjejaskan akaun | Menjejaskan kuantiti stok |
|---|---|---|---|
| Sebut harga belian | “Berapakah kosnya?” atau “Inilah yang ditawarkan oleh pembekal” | Tidak | Tidak |
| Pesanan belian | “Kami memesan ini” | Tidak | `Qty on order` |
| Invois belian | “Kami berhutang kepada pembekal” | Ya | Ya |
| Resit barangan | “Barang sudah tiba” | Tidak | Ya |

Gunakan yang anda perlukan sahaja. Perniagaan yang membeli terus di kaunter tidak memerlukan satu pun.

## Rantaiannya

Setiap satu boleh disalin kepada yang seterusnya dengan `Copy to`:

1. Sebut harga belian → `New Purchase Order`
2. Pesanan belian → `New Goods Receipt` apabila barang tiba
3. Pesanan belian → `New Purchase Invoice` apabila bil tiba

Dokumen baharu itu dipautkan kepada dokumen asalnya.

`Copy to` juga merentas dari jualan ke belian. Jika anda membeli barang hanya selepas pelanggan memesannya, buka sebut harga jualan, pesanan jualan atau invois jualan itu dan gunakan `Copy to` → `New Purchase Order`. Baris-barisnya disalin dan anda memilih pembekal. Apabila baris-baris itu datang daripada beberapa pembekal, salin sekali untuk setiap pembekal dan padam baris yang tidak berkenaan.

## Sebut harga belian

Hidupkan `Purchase Quotes`. Gunakannya untuk merekodkan tawaran daripada pembekal, atau untuk menghantar permintaan.

Tandakan `Request for quotation` untuk menghasilkan dokumen yang menyenaraikan apa yang anda mahu tanpa harga, untuk dihantar kepada pembekal.

Apabila pembekal menjawab, sama ada sunting permintaan itu, buang tanda pada `Request for quotation` dan isikan harga mereka, atau biarkan permintaan itu seadanya dan masukkan tawaran mereka sebagai sebut harga belian kedua. Cara kedua menyimpan rekod kedua-duanya.

| Status | Bila |
|---|---|
| `Active` | Terbuka |
| `Accepted` | Pesanan belian atau invois belian telah dicipta daripadanya |
| `Cancelled` | Anda menandakan `Cancelled` |

## Pesanan belian

Hidupkan `Purchase Orders`. Klik `New Purchase Order`, masukkan pembekal dan baris-barisnya, dan hantar kepada pembekal dengan `Email`, `PDF` atau `Print`.

| Lajur | Maksud |
|---|---|
| `Order Amount` | Nilai pesanan |
| `Invoice Amount` | Jumlah invois belian yang dipautkan kepadanya |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` atau `Invoiced` |
| `Qty on order` | Untuk item inventori: yang masih belum sampai |
| `Delivery Status` | `Pending` selagi `Qty on order` bukan sifar, kemudian `Delivered` |

Pesanan belian untuk item inventori (Manager memaparkannya sebagai “Butiran Inventori”) menambah `Qty on order` bagi item tersebut. Ini memberitahu anda bahawa stok sedang dalam perjalanan, supaya anda tidak tersilap memesan semula.

Baris pesanan belian boleh membawa `Project`. Tab [Projek](/accountants/divisions-and-projects/) menunjukkan pesanan belian yang belum diinvoiskan sebagai kos komited.

Tandakan `Cancelled` pada pesanan yang tidak akan dipenuhi.

## Resit barangan

Resit barangan merekodkan bahawa barang telah tiba secara fizikal. Resit ini mempunyai kuantiti dan tiada harga.

### Adakah saya memerlukan resit barangan?

| Keadaan anda | Gunakan resit barangan? |
|---|---|
| Anda tidak menyimpan stok | Tidak |
| Barang dan invois tiba serentak, atau hampir serentak | Tidak. Tandakan `Also acts as goods receipt` pada invois belian |
| Barang tiba sebelum atau selepas invois, dan anda perlu tahu apa yang belum tiba | Ya |
| Anda mempunyai beberapa lokasi dan perlu merekodkan ke mana barang itu pergi | Ya |

::: warning Jika anda membeli item inventori, pilih salah satu daripada dua cara ini
Invois belian untuk item inventori menjadikan barang itu milik anda dalam Manager tetapi tidak meletakkannya di rak anda. Barang itu menunggu dalam `Qty to receive` sehingga resit barangan dimasukkan, atau sehingga `Also acts as goods receipt` ditandakan pada invois itu.

Jika anda tidak mahu menggunakan resit barangan, tandakan `Also acts as goods receipt` dalam `Form Defaults` untuk invois belian.
:::

### Cipta resit barangan

Hidupkan `Goods Receipts`. Salin daripada pesanan belian atau invois, atau klik `New Goods Receipt`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Bila barang itu tiba |
| `Reference` | Nombor anda, atau nombor nota serahan pembekal |
| `From` | Pembekal |
| `To` | Lokasi inventori tempat barang itu disimpan |
| Pautan pesanan dan invois | Pesanan belian dan invois belian |
| Baris | `Item`, `Qty` |

Resit ini menambah `Qty on hand` dan mengurangkan `Qty to receive`. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

## Penghantaran yang tidak cukup

Pembekal menghantar 80 daripada 100 yang dipesan.

1. Resit barangan untuk 80. `Qty on hand` bertambah 80.
2. Jika mereka menginvoiskan kesemua 100, `Qty to receive` menunjukkan 20 sehingga bakinya tiba.
3. Jika mereka menginvoiskan 80 sahaja, pesanan itu menunjukkan `Partially Invoiced` dan `Qty on order` menunjukkan 20.

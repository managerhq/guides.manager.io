---
title: "Sebut harga jualan dan pesanan jualan"
navTitle: "Sebut harga dan pesanan"
description: "Hantar sebut harga, tukarkannya kepada pesanan dan kemudian kepada invois. Kegunaan setiap dokumen dan maksud statusnya."
sourceHash: "543675053929"
---
Sebut harga dan pesanan datang sebelum invois. Kedua-duanya tidak menjejaskan akaun anda: dokumen ini merekodkan niat, bukan jualan.

| Dokumen | Menyatakan | Menjejaskan akaun | Menjejaskan kuantiti stok |
|---|---|---|---|
| Sebut harga jualan | “Inilah kosnya” | Tidak | Tidak |
| Pesanan jualan | “Pelanggan sudah bersetuju untuk membeli” | Tidak | Menempah stok |
| Invois jualan | “Pelanggan berhutang dengan kita” | Ya | Ya |
| Nota serahan | “Barang sudah diserahkan” | Tidak | Ya |

Gunakan yang anda perlukan sahaja. Banyak perniagaan terus mengeluarkan invois.

## Rantaian dokumen

Setiap dokumen boleh ditukar kepada dokumen seterusnya dengan `Copy to` pada skrin paparannya. Manager menyalin pelanggan dan baris-barisnya, serta memautkan dokumen baharu kepada dokumen lama.

1. Cipta sebut harga. Hantarkannya.
2. Pelanggan bersetuju: buka sebut harga itu, `Copy to` → `New Sales Order`.
3. Anda sedia untuk mengebil: buka pesanan itu, `Copy to` → `New Sales Invoice`.
4. Anda menghantar barang: buka invois atau pesanan itu, `Copy to` → `New Delivery Note`.

Tarikh dan nombor rujukan tidak disalin, jadi setiap dokumen mendapat tarikh dan nombornya sendiri. Anda juga boleh melangkau langkah: sebut harga boleh disalin terus kepada invois.

## Sebut harga jualan

Hidupkan `Sales Quotes`. Klik `New Sales Quote`.

Borangnya seperti invois, dengan perbezaan berikut:

| Medan | Maksud |
|---|---|
| `Valid for` … `Days` | Berapa lama tawaran itu sah. Selepas itu sebut harga dipaparkan sebagai tamat tempoh |
| `Cancelled` | Tandakan bagi sebut harga yang ditolak oleh pelanggan atau yang anda tarik balik |
| `Hide total amount` | Bagi sebut harga yang menyenaraikan harga seunit tanpa jumlah keseluruhan |

Kegunaan selain tawaran harga biasa:

- **Sebut harga untuk pihak yang belum menjadi pelanggan.** Biarkan `Customer` kosong dan taip nama serta alamat dalam `Billing address`. Maklumat itu dicetak di tempat biasa. Jika sebut harga itu membawa kepada urusan niaga, cipta pelanggan itu ketika itu. Selagi anda belum berbuat demikian, nama itu tidak dibawa bersama apabila anda menyalin sebut harga kepada pesanan atau invois.
- **Beberapa pilihan untuk dipilih.** Senaraikan setiap pilihan pada barisnya sendiri dan tandakan `Hide total amount`, supaya sebut harga itu tidak menjumlahkan alternatif yang hanya satu daripadanya akan dipilih oleh pelanggan.
- **Invois pro forma, cadangan atau senarai harga.** Tandakan `Custom title` dan taip nama yang patut tertera pada dokumen itu.
- **Harga terkini untuk pesanan berulang.** Buka invois terdahulu dan pilih `Copy to` → `New Sales Quote`.

### Status sebut harga

Manager yang menentukan status. Anda tidak menetapkannya.

| Status | Bila |
|---|---|
| `Active` | Sebut harga masih terbuka dan dalam tempoh sahnya |
| `Accepted` | Pesanan jualan atau invois jualan telah dicipta daripadanya |
| `Expired` | Tempoh sah telah berlalu tanpa pesanan atau invois |
| `Cancelled` | Anda menandakan `Cancelled` |

Sebut harga menjadi `Accepted` hanya melalui pautannya kepada pesanan atau invois. `Copy to` mencipta pautan itu. Jika anda menaip sendiri pesanan atau invois itu, pilih sebut harga tersebut dalam medan `Sales Quote` pada dokumen itu.

Sebut harga yang `Active` dan `Expired` ialah yang sedang menunggu keputusan. Pastikan senarai itu mencerminkan keadaan sebenar: apabila pelanggan menolak, tandakan `Cancelled` dan jangan padam sebut harga itu, supaya anda menyimpan rekod apa yang telah anda tawarkan.

## Pesanan jualan

Hidupkan `Sales Orders`. Klik `New Sales Order`, atau salin daripada sebut harga.

Pesanan jualan merekodkan bahawa pelanggan telah memberi komitmen. Pesanan ini paling berguna apabila ada jarak masa antara pesanan dengan invois: barang yang perlu dibuat atau dibeli dahulu, atau penghantaran secara berperingkat.

### Lajur pesanan

| Lajur | Maksud |
|---|---|
| `Order Amount` | Nilai pesanan |
| `Invoice Amount` | Jumlah invois yang dipautkan kepadanya |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` atau `Invoiced` |
| `Qty reserved` | Bagi item inventori: yang belum diinvoiskan dan belum juga diserahkan |
| `Status` | `Pending`, `Completed` atau `Cancelled` |

`Status` memberitahu anda sama ada pesanan itu masih memerlukan perhatian:

- `Pending` selagi ada item inventori padanya yang belum diinvoiskan dan belum juga diserahkan.
- `Completed` sebaik sahaja setiap item inventori padanya sama ada telah diinvoiskan atau diserahkan, yang mana dahulu.
- `Cancelled` jika anda menandakan `Cancelled`.

Salah satu sudah memadai, kerana mulai saat itu Manager menjejaki barang itu bagi pelanggan, bukan bagi pesanan. Barang yang telah diinvoiskan tetapi belum diserahkan dipaparkan dalam `Qty to deliver`. Barang yang telah diserahkan tetapi belum diinvoiskan dipaparkan dalam `Qty to invoice`. Kedua-duanya ialah lajur pada tab `Customers` dan `Inventory Items`. Jadi pesanan yang berstatus `Completed` masih boleh mempunyai serahan atau invois yang belum dibuat, dan di situlah tempat untuk mencarinya. Untuk sebab-sebab di sebaliknya, lihat [Mengapa ia berfungsi begini](/inventory/quantities/#why-it-works-this-way).

Pesanan tanpa item inventori menjadi `Completed` sebaik sahaja jumlah invois yang dipautkan kepadanya menyamai `Order Amount`. Jika sesuatu pesanan mempunyai item inventori dan juga baris lain, `Status` mengikut item inventori sahaja, jadi semak `Invoice Status` juga.

Status pesanan tidak menyatakan apa-apa tentang bayaran: bayaran dijejaki pada invois.

Tandakan `Cancelled` pada pesanan yang tidak akan diteruskan.

### Pesanan dan stok

Pesanan jualan untuk item inventori menempah item itu. `Qty reserved` bagi item itu bertambah dan `Qty available` berkurang, jadi anda dapat melihat bahawa stok di rak sudah dijanjikan. Apabila anda mengeluarkan invois atau menyerahkan barang bagi pesanan itu, tempahan stok itu dilepaskan, dan barang itu berpindah ke `Qty to deliver` atau `Qty to invoice`. Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

### Menginvoiskan sebahagian pesanan

Salin pesanan itu kepada invois dan buang atau kurangkan baris yang belum anda bil. Pesanan itu menunjukkan `Partially Invoiced`. Ulang untuk bakinya kemudian. Setiap invois mesti mengekalkan pautannya kepada pesanan: medan `Sales Order` pada invois.

`Invoice Status` membandingkan amaun, bukan baris. Pesanan itu menjadi `Invoiced` sebaik sahaja jumlah invois yang dipautkan kepadanya mencapai sekurang-kurangnya `Order Amount`. Jika akhirnya anda menginvoiskan kurang daripada yang dinyatakan dalam pesanan, contohnya selepas perubahan harga, pesanan itu kekal `Partially Invoiced` sehingga anda menyunting pesanan itu supaya sepadan. Invois yang ditaip dari awal dan tidak dipautkan kepada pesanan itu tidak dikira langsung.

### Menyerahkan secara berperingkat

Salin pesanan itu kepada nota serahan untuk apa yang anda hantar sekarang. Kemudian salin setiap nota serahan kepada invois, atau invoiskan pesanan itu secara keseluruhan pada penghujungnya. Sehingga itu, apa yang telah anda serahkan dipaparkan dalam `Qty to invoice` pelanggan itu.

## Petua

- Beri sebut harga, pesanan dan invois urutan nombor masing-masing. Hidupkan `Automatic reference` dalam `Form Defaults` pada setiap tab.
- Sebut harga yang ingin anda semak semula: klik `Clone`, ubah salinannya, dan tandakan `Cancelled` pada yang asal.
- Sebut harga dan pesanan boleh berulang. Lihat [Transaksi berulang](/customize/recurring-transactions/).

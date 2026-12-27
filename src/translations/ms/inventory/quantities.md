---
title: "Kuantiti yang dijejaki oleh Manager"
navTitle: "Jenis kuantiti"
description: "Kuantiti di tangan, Kuantiti dimiliki, Kuantiti untuk dihantar, Kuantiti untuk invois, Kuantiti untuk diterima, Kuantiti ditempah dan yang lain. Maksud setiap satu, apa yang mengubahnya, dan simulator untuk mencubanya."
sourceHash: "41f0388ef16c"
---
Kebanyakan sistem stok menyimpan satu angka bagi setiap item: berapa banyak yang ada. Manager menyimpan beberapa angka, kerana soalan “berapa banyak yang kita ada?” mempunyai lebih daripada satu jawapan yang jujur.

Katakan semalam anda menginvoiskan seorang pelanggan untuk 10 kerusi dan kerusi itu masih berada di gudang anda menunggu kurier. Berapa banyak kerusi yang anda ada? Sepuluh ada di situ. Tiada satu pun milik anda. Manager menunjukkan kedua-dua fakta itu.

## Dua soalan

**Siapa pemiliknya?** Pemilikan berubah dengan **invois**. Invois belian menjadikan barang milik anda. Invois jualan menjadikannya milik pelanggan. Pemilikanlah yang penting bagi akaun anda: nilai stok dalam kunci kira-kira anda ialah nilai apa yang anda miliki.

**Di mana barang itu?** Lokasi berubah dengan **resit barangan dan nota serahan**. Resit barangan meletakkan barang di rak anda. Nota serahan mengeluarkannya. Dokumen ini tidak membawa nilai wang dan tidak pernah menyentuh akaun anda.

Jurang antara dua soalan itu menghasilkan dua angka lagi: barang milik anda yang belum tiba, dan barang di rak anda yang bukan lagi milik anda.

Jurang itu juga boleh berlaku ke arah sebaliknya, apabila barang bergerak sebelum invois: barang di rak anda yang belum menjadi milik anda, dan barang yang telah keluar tetapi masih milik anda. Itu menghasilkan dua angka lagi.

## Lajur kuantiti

Pada tab `Inventory Items`, klik `Edit columns` untuk memaparkannya.

| Lajur | Maksud | Cara ia dikira |
|---|---|---|
| `Qty on hand` | Berada dalam simpanan anda secara fizikal | Barang yang diterima tolak barang yang diserahkan |
| `Qty to receive` | Anda telah diinvoiskan, tetapi barang belum tiba | Invois belian tolak resit barangan |
| `Qty awaiting invoice` | Barang telah tiba, tetapi pembekal belum menginvoiskan anda | Resit barangan tolak invois belian |
| `Qty to deliver` | Anda telah menginvoiskan, tetapi belum menyerahkan barang | Invois jualan tolak nota serahan |
| `Qty to invoice` | Anda telah menyerahkan barang, tetapi belum menginvoiskan | Nota serahan tolak invois jualan |
| `Qty owned` | Apa yang menjadi milik anda | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Dijanjikan pada pesanan jualan yang belum diinvoiskan atau diserahkan | Daripada pesanan jualan |
| `Qty available` | Apa yang masih boleh anda janjikan kepada pelanggan baharu | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Pada pesanan belian yang belum diinvoiskan atau diterima | Daripada pesanan belian |
| `Qty to be available` | Apa yang boleh anda jual sebaik sahaja semua yang sedang dalam perjalanan telah tiba | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Paras stok yang ingin anda kekalkan | Titik pesanan semula yang ditetapkan pada item |
| `Qty to order` | Berapa banyak yang perlu dibeli untuk kembali ke paras yang diingini | `Qty desired` − `Qty to be available`, apabila hasilnya lebih daripada sifar |

`Qty to deliver` dan `Qty to invoice` ialah dua sisi bagi satu baki, yang disimpan bagi setiap pelanggan: invois jualan tolak nota serahan. Apabila seorang pelanggan telah diinvoiskan lebih daripada yang telah anda serahkan, bezanya ialah `Qty to deliver`. Apabila anda telah menyerahkan lebih daripada yang telah anda invoiskan, bezanya ialah `Qty to invoice`. Seorang pelanggan tidak pernah mempunyai kedua-duanya bagi item yang sama.

`Qty to receive` dan `Qty awaiting invoice` berfungsi dengan cara yang sama bagi setiap pembekal.

Oleh sebab baki itu disimpan bagi setiap pelanggan dan setiap pembekal, baki yang satu tidak membatalkan baki yang lain. Jika anda masih perlu menyerahkan 10 kerusi kepada seorang pelanggan dan telah menyerahkan 4 kerusi kepada pelanggan lain tanpa menginvois, item itu menunjukkan `Qty to deliver` 10 dan `Qty to invoice` 4.

Yang perlu diingat, apabila invois sentiasa datang dahulu:

**Kuantiti dimiliki = Kuantiti di tangan + Kuantiti untuk diterima − Kuantiti untuk dihantar**

Versi penuh, bagi keadaan apabila barang juga bergerak sebelum invois:

**Kuantiti dimiliki = Kuantiti di tangan + Kuantiti untuk diterima − Kuantiti menunggu invois − Kuantiti untuk dihantar + Kuantiti untuk invois**

## Cubalah

Rekodkan dokumen bagi satu item dan perhatikan angkanya.

Contoh ini bermula dengan empat dokumen dan empat kuantiti yang paling penting. Klik invois belian, resit barangan, invois jualan dan nota serahan, kemudian cuba dokumen itu di luar urutan: serahkan sebelum anda menginvois, atau terima barang sebelum pembekal menginvoiskan anda. `Qty to invoice` dan `Qty awaiting invoice` muncul dalam contoh itu pada kali pertama anda memerlukannya.

Apabila itu sudah jelas, gunakan butang “+ Tambah” di bahagian atas contoh untuk memasukkan invois yang menggerakkan stok dalam satu langkah, kemudian pesanan, kemudian pesanan semula.

<div data-widget="inventory-qty"></div>

## Apa yang diubah oleh setiap dokumen

`q` ialah kuantiti pada baris. Tanda sempang bermaksud tiada perubahan.

| Dokumen | Dimiliki | Di tangan | Untuk diterima | Untuk dihantar | Ditempah | Dalam pesanan |
|---|---|---|---|---|---|---|
| Pesanan belian | – | – | – | – | – | +q |
| Invois belian | +q | – | +q | – | – | −q jika dipautkan kepada pesanan |
| Invois belian dengan `Also acts as goods receipt` | +q | +q | – | – | – | −q jika dipautkan |
| Resit barangan | – | +q | −q | – | – | −q jika dipautkan dan belum diinvoiskan |
| Nota debit (pulangan kepada pembekal) | −q | – | −q | – | – | – |
| Nota debit dengan `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Pesanan jualan | – | – | – | – | +q | – |
| Invois jualan | −q | – | – | +q | −q jika dipautkan kepada pesanan | – |
| Invois jualan dengan `Also acts as delivery note` | −q | −q | – | – | −q jika dipautkan | – |
| Nota serahan | – | −q | – | −q | −q jika dipautkan dan belum diinvoiskan | – |
| Nota kredit (pulangan daripada pelanggan) | +q | – | – | −q | – | – |
| Nota kredit dengan `Also acts as delivery note` | +q | +q | – | – | – | – |
| Resit dengan item itu pada baris (jualan tunai) | −q | −q | – | – | – | – |
| Bayaran atau tuntutan perbelanjaan dengan item itu (belian tunai) | +q | +q | – | – | – | – |
| Hapus kira inventori | −q | −q | – | – | – | – |
| Pemindahan inventori | – | −q di satu lokasi, +q di lokasi lain | – | – | – | – |
| Pesanan pengeluaran | Barang siap +, bahan − | Sama | – | – | – | – |

Jualan tunai dan belian tunai menggerakkan barang serta-merta: tiada peringkat “untuk dihantar” apabila pelanggan terus membawa pulang barang itu.

### Apabila barang bergerak sebelum invois

Jadual di atas mengandaikan invois datang dahulu. Apabila barang bergerak dahulu, kuantiti yang satu lagi dalam pasangan itu yang berubah:

| Dokumen | Apa yang berubah |
|---|---|
| Nota serahan bagi barang yang belum diinvoiskan | `Qty to invoice` +q, dan `Qty to deliver` tidak berubah |
| Invois jualan bagi barang yang sudah diserahkan | `Qty to invoice` −q, dan `Qty to deliver` tidak berubah |
| Resit barangan bagi barang yang belum diinvoiskan | `Qty awaiting invoice` +q, dan `Qty to receive` tidak berubah |
| Invois belian bagi barang yang sudah diterima | `Qty awaiting invoice` −q, dan `Qty to receive` tidak berubah |

Kuantiti dimiliki dan di tangan berubah seperti dalam jadual di atas.

Manager memadankan invois dan pergerakan mengikut pelanggan dan item, atau pembekal dan item, bukan dokumen demi dokumen. Invois jualan tidak perlu menyebut nota serahan, dan kedua-duanya tidak perlu dipautkan kepada pesanan jualan.

Sesuatu dokumen boleh melakukan sebahagian daripada setiap satu. Jika seorang pelanggan telah diinvoiskan untuk 6 kerusi yang masih bersama anda dan anda menyerahkan 10, `Qty to deliver` turun sebanyak 6 dan `Qty to invoice` naik sebanyak 4.

### Cara pesanan dilepaskan

Sesuatu baris pesanan tidak lagi dikira sebagai ditempah, atau dalam pesanan, sebaik sahaja baris itu **sama ada** diinvoiskan **atau** diserahkan, yang mana dahulu. Mulai saat itu, kuantiti tersebut dijejaki bagi pelanggan atau pembekal, bukan bagi pesanan, atau sudah tiada lagi:

| Apa yang berlaku dahulu | Ke mana kuantiti itu pergi |
|---|---|
| Invois jualan | `Qty to deliver`, sehingga anda menyerahkan barang |
| Nota serahan | `Qty to invoice`, sehingga anda menginvois |
| Invois belian | `Qty to receive`, sehingga barang tiba |
| Resit barangan | `Qty awaiting invoice`, sehingga pembekal menginvoiskan anda |

Inilah sebabnya salah satu sudah memadai untuk menyelesaikan pesanan itu. Mana-mana separuh yang masih belum berlaku, ada kuantiti yang terus mengingatkan anda tentangnya.

Supaya ini berfungsi, invois atau nota serahan itu mesti dipautkan kepada pesanan. Pautan itu wujud apabila anda menciptanya dengan `Copy to` daripada pesanan, atau memilih pesanan itu pada borangnya.

## Kotak semak yang menentukan segalanya

Pada invois jualan: `Also acts as delivery note`.
Pada invois belian: `Also acts as goods receipt`.

| | Kotak ditandakan | Kotak tidak ditandakan |
|---|---|---|
| Invois jualan | Barang keluar daripada `Qty on hand` sekarang | Barang kekal di tangan dan dipaparkan dalam `Qty to deliver` sehingga anda memasukkan nota serahan |
| Invois belian | Barang ditambah kepada `Qty on hand` sekarang | Barang dipaparkan dalam `Qty to receive` sehingga anda memasukkan resit barangan |

Ini ialah pilihan pada setiap dokumen, bukan tetapan bagi perniagaan atau item. Manager tidak melihat sama ada tab `Delivery Notes` atau `Goods Receipts` dihidupkan.

::: warning Kesilapan inventori yang paling biasa
Jika anda tidak pernah menandakan kotak itu dan tidak pernah memasukkan nota serahan atau resit barangan, `Qty on hand` kekal pada angka asalnya, manakala `Qty to deliver` dan `Qty to receive` terus bertambah tanpa had. `Qty owned` masih betul.

Tentukan cara anda bekerja, kemudian tetapkannya dalam `Form Defaults`:

- **Barang bergerak bersama invois:** tandakan kedua-dua kotak dalam `Form Defaults` untuk invois jualan dan invois belian.
- **Barang bergerak secara berasingan:** biarkan kotak itu tidak bertanda dan gunakan tab `Delivery Notes` dan `Goods Receipts`.
:::

## Contoh lengkap

Anda menjual kerusi. Tiada apa-apa dalam stok.

| Langkah | Dokumen | Di tangan | Untuk diterima | Untuk dihantar | Dimiliki | Ditempah | Dalam pesanan |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Pesanan belian untuk 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Invois belian untuk 20, dipautkan kepada pesanan | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Resit barangan untuk 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Pesanan jualan untuk 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Invois jualan untuk 8, dipautkan kepada pesanan | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Nota serahan untuk 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Selepas langkah 4, `Qty available` ialah 12: dua puluh di rak, lapan telah dijanjikan. Selepas langkah 5, angkanya masih 12: dua puluh di rak, lapan milik seorang pelanggan.

Jualan yang sama dengan barang keluar dahulu. Langkah 1 hingga 4 adalah seperti di atas.

| Langkah | Dokumen | Di tangan | Untuk dihantar | Untuk invois | Dimiliki | Ditempah |
|---|---|--:|--:|--:|--:|--:|
| 4 | Pesanan jualan untuk 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Nota serahan untuk 8, dipautkan kepada pesanan | 12 | 0 | 8 | 20 | 0 |
| 6 | Invois jualan untuk 8 | 12 | 0 | 0 | 12 | 0 |

Selepas langkah 5, kerusi itu telah keluar, pesanan itu tidak lagi menempah apa-apa, dan anda masih memiliki 20: lapan kerusi dalam `Qty to invoice` ialah milik anda sehingga anda menginvoiskannya.

## Perincian

Setiap kuantiti ialah pautan.

| Klik | Untuk melihat |
|---|---|
| `Qty on hand` | Kuantiti di setiap lokasi inventori, kemudian transaksinya |
| `Qty owned` | Setiap transaksi bagi item itu, dengan jumlah berjalan |
| `Qty to deliver` | Pelanggan mana yang sedang menunggu |
| `Qty to invoice` | Pelanggan mana yang mempunyai barang yang belum anda invoiskan |
| `Qty to receive` | Pembekal mana yang belum menghantar |
| `Qty awaiting invoice` | Pembekal mana yang belum menginvoiskan anda |
| `Qty reserved` | Pesanan jualan |
| `Qty on order` | Pesanan belian |

## Pesanan semula

Tandakan `Reorder point` pada sesuatu item dan masukkan `Qty desired`. Tambah lajur `Qty to order` pada senarai. Isih mengikut lajur itu, dan anda mendapat senarai belian yang sudah mengambil kira stok yang sedang dalam perjalanan dan stok yang sudah dijanjikan.

## Mengapa ia berfungsi begini

Ada tiga pilihan dalam cara Manager mengira yang wajar diketahui sebabnya.

### Pesanan hanya memerlukan salah satu daripada dua

Mungkin kelihatan bahawa pesanan patut kekal terbuka sehingga pesanan itu diinvoiskan dan juga diserahkan. Manager melepaskannya selepas yang pertama daripada dua itu, atas sebab-sebab berikut:

- **Bukan semua orang menggunakan kedua-dua dokumen.** Jika anda menandakan `Also acts as delivery note`, atau langsung tidak menjejaki serahan, peraturan yang menunggu kedua-duanya akan membiarkan setiap pesanan terbuka selama-lamanya.
- **Hanya satu dokumen yang perlu dipautkan kepada pesanan.** Separuh yang kedua dicari mengikut pelanggan dan item, maka separuh itu dikira walaupun tiada sesiapa memilih pesanan itu padanya.
- **Tiada apa-apa yang hilang.** Separuh yang masih belum berlaku tidak dilupakan, tetapi dipindahkan: ke `Qty to deliver` atau `Qty to invoice` bagi jualan, ke `Qty to receive` atau `Qty awaiting invoice` bagi belian. Angka-angka itu kekal sehingga dokumen kedua dimasukkan.

Jadi pesanan menjawab satu soalan: adakah apa-apa padanya yang belum diambil tindakan oleh sesiapa? Apa yang masih anda hutang kepada pelanggan, atau yang masih dihutang oleh pelanggan kepada anda, ialah soalan tentang pelanggan, dan di situlah Manager menjawabnya.

### Invois dan serahan dipadankan mengikut item, bukan satu demi satu

Sepuluh kerusi daripada jenis yang sama boleh saling ditukar ganti. Jika anda menyerahkan 10 kepada seorang pelanggan dalam tiga perjalanan dan menginvoiskannya sekali pada hujung bulan, tidak penting baris invois mana yang meliputi perjalanan mana: 10 diserahkan dan 10 diinvoiskan tidak meninggalkan apa-apa yang tertunggak.

Inilah sebabnya invois jualan tidak perlu menyebut nota serahannya, dan sebabnya menginvois secara pukal bagi banyak serahan kecil berfungsi tanpa langkah tambahan.

### Setiap pelanggan dan setiap pembekal dikira secara berasingan

Barang yang masih perlu anda serahkan kepada seorang pelanggan tidak ditampung oleh barang yang telah anda serahkan kepada orang lain. Jika kedua-duanya dicampurkan, 10 kerusi yang masih perlu diserahkan kepada seorang pelanggan dan 10 yang diserahkan tanpa invois kepada pelanggan lain akan dipaparkan sebagai tiada apa-apa yang perlu dibuat, sedangkan ada dua perkara yang perlu dibuat. Begitu juga dengan pembekal.

## Kuantiti di tangan yang negatif

Manager membenarkan `Qty on hand` turun di bawah sifar dan memaparkannya dalam warna merah. Ini bermaksud lebih banyak barang telah keluar daripada yang masuk, menurut apa yang telah anda masukkan. Punca biasa: resit barangan yang tidak dimasukkan, belian yang dimasukkan selepas jualan, atau invois belian tanpa `Also acts as goods receipt`. Lihat [Masalah inventori](/inventory/troubleshooting/).

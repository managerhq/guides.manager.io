---
title: "Kit dan pesanan pengeluaran"
description: "Jual beberapa item sebagai satu pakej, dan tukar bahan menjadi barang siap."
sourceHash: "874ed90b192b"
---
Dua ciri mengendalikan item yang terdiri daripada item lain. Bezanya satu sahaja: **kit** itu sendiri tidak pernah ada dalam stok, manakala **pesanan pengeluaran** menghasilkan item baharu yang ada dalam stok.

| | Kit inventori | Pesanan pengeluaran |
|---|---|---|
| Apakah ia | Pakej yang dijual sebagai satu baris | Rekod penghasilan sesuatu |
| Mempunyai kuantiti stok sendiri | Tidak | Ya: barang siap |
| Bila komponen keluar daripada stok | Pada saat jualan | Pada saat pengeluaran |
| Sesuai untuk | Set hadiah, pek permulaan, pakej yang dipasang apabila dijual | Pengilangan, pemasangan untuk stok, pembungkusan semula |

## Kit inventori

### Cipta kit

Pergi ke `Settings` → `Inventory Kits`, klik `New Inventory Kit`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Item code`, `Item name` | Cara kit itu dipaparkan pada dokumen |
| `Unit Name` | Pilihan |
| `Bill of materials` | Item inventori dalam satu kit dan kuantiti setiap satunya |
| Medan `Autofill` | Keterangan, harga jualan dan kod cukai lalai |
| `Custom income account` | Jika jualan kit perlu pergi ke akaun selain `Inventory - sales` |

### Jual kit

Pilih kit itu dalam `Item` pada invois jualan, pesanan jualan atau sebut harga jualan. Pelanggan melihat satu baris dengan satu harga.

Di sebalik tabir, kuantiti setiap komponen berkurang sebanyak kuantitinya bagi satu kit didarab dengan bilangan kit yang dijual, dan kos setiap komponen pergi ke kos jualan.

::: example
“Kit permulaan kopi” mengandungi 1 pengisar dan 2 beg biji kopi, dan dijual pada harga 90. Anda menjual 3 kit.

- Pendapatan: 270.
- Stok: pengisar berkurang 3, beg biji kopi berkurang 6.
- Kos jualan: 3 × kos seunit pengisar + 6 × kos seunit biji kopi.
:::

Tiada langkah pemasangan dan tiada apa-apa yang perlu dikira bagi kit itu sendiri.

## Pesanan pengeluaran

Pesanan pengeluaran menyatakan: “pada tarikh ini kami menggunakan bahan-bahan ini dan menghasilkan sekian banyak item itu”.

### Persediaan

1. Cipta item inventori untuk bahan dan untuk produk siap.
2. Hidupkan `Production Orders` melalui `Customize`.

### Rekodkan pengeluaran

Klik `New Production Order`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Date` | Bila pengeluaran selesai |
| `Reference` | Pilihan |
| `Inventory Location` | Tempat pengeluaran berlaku. Bahan diambil dari lokasi ini, dan barang siap dimasukkan ke lokasi ini |
| `Description` | Pilihan |
| `Finished item`, `Qty` | Apa yang anda hasilkan dan berapa banyak |
| `Bill of materials` | Setiap bahan dan **jumlah** kuantiti yang digunakan untuk keseluruhan kelompok, bukan bagi setiap unit |
| `Add non-inventory cost into production` | Tandakan untuk menambah kos yang bukan bahan. Setiap baris mempunyai `Account` dan `Amount` |

### Kesannya

- Kuantiti setiap bahan berkurang.
- Kuantiti barang siap bertambah.
- Kos bahan, pada kos seunitnya pada tarikh itu, ditambah apa-apa kos yang anda tambah, menjadi kos barang siap.

::: example
Anda menghasilkan 100 balang jem daripada 40 kg buah (kos seunit 2.00), 30 kg gula (kos seunit 1.00) dan 100 balang (kos seunit 0.50). Anda menambah 60 untuk kos buruh.

| | Kuantiti | Kos seunit | Kos |
|---|--:|--:|--:|
| Buah | 40 | 2.00 | 80.00 |
| Gula | 30 | 1.00 | 30.00 |
| Balang | 100 | 0.50 | 50.00 |
| Buruh (kos tambahan) | | | 60.00 |
| **100 balang jem** | | | **220.00** |

Kos setiap balang jem ialah 2.20.
:::

### Menambah kos buruh dan overhed

`Add non-inventory cost into production` memindahkan sesuatu amaun keluar daripada akaun lain dan masuk ke dalam kos barang siap. Dalam contoh itu, 60 dikreditkan ke akaun yang anda pilih, lazimnya akaun perbelanjaan gaji anda, dan menjadi sebahagian daripada `Inventory on hand`. Kos gaji itu kemudian sampai ke penyata untung rugi sebagai kos jualan apabila jem itu dijual, bukan sebagai gaji semasa ia dibayar.

### Jalankan Pembetulan Kos Inventori selepas itu

Kos sesuatu barang siap bergantung pada kos seunit bahannya, dan kos seunit barang siap itu sendiri ditetapkan oleh `Inventory Cost Correction`. Jalankannya selepas memasukkan pesanan pengeluaran. Fungsi ini mengendalikan rantaian, iaitu apabila hasil satu pesanan pengeluaran menjadi bahan bagi pesanan pengeluaran yang lain. Lihat [Pengekosan inventori](/inventory/costing/).

### Pembaikan dan penambahbaikan pada item dalam stok

Pesanan pengeluaran juga boleh menambah kos kepada item yang sudah anda pegang, tanpa menghasilkan lebih banyak item itu. Masukkan item itu sebagai `Finished item` dengan `Qty` 0. Senaraikan alat ganti yang digunakan dalam `Bill of materials` dan tambah kos buruh dengan `Add non-inventory cost into production`.

Alat ganti itu keluar daripada stok. Kosnya, bersama kos buruh, ditambah kepada nilai barang siap. Kuantitinya kekal sama, jadi kos puratanya naik.

::: example
Seorang pengedar kereta menyimpan setiap kereta yang hendak dijual sebagai item inventori, dan alat ganti juga sebagai item inventori. Sebelum menjual sebuah kereta terpakai, bengkel memasang dua tayar baharu daripada stok dan membelanjakan 80 untuk buruh. Pesanan pengeluaran itu mempunyai kereta tersebut sebagai barang siap dengan kuantiti 0, dua tayar dalam bil bahan dan 80 sebagai kos tambahan. Tayar itu keluar daripada stok, dan kos kereta itu naik sebanyak kos tayar ditambah 80. Apabila kereta itu dijual, keseluruhan kos itu menjadi kos jualan.
:::

### Perkara yang perlu diketahui

- Pengeluaran direkodkan dalam satu langkah. Tiada peringkat “kerja dalam proses” yang berasingan: masukkan pesanan pengeluaran apabila barang itu sudah siap.
- Jika bahan yang sebenarnya digunakan berbeza daripada resipi, masukkan apa yang sebenarnya digunakan.
- Untuk membungkus semula, contohnya membahagikan satu guni 25 kg kepada beg 1 kg, gunakan pesanan pengeluaran: bahannya 1 guni dan barang siapnya 25 beg.

## Yang mana patut saya gunakan?

- Anda menyimpan barang siap di rak dan ingin tahu berapa banyak yang ada: pesanan pengeluaran.
- Anda hanya menyusun pakej itu apabila ia dipesan: kit.

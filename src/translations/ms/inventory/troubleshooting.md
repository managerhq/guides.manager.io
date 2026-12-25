---
title: "Masalah inventori dan cara membetulkannya"
navTitle: "Masalah inventori"
description: "Kuantiti negatif, kos jualan sifar, baki dalam Penghapusan inventori negatif, dan kuantiti yang tidak pernah berkurang."
sourceHash: "2d39c5898243"
---
Kebanyakan masalah inventori berpunca daripada salah satu daripada tiga sebab: dokumen dimasukkan dalam urutan yang salah, kotak semak “juga bertindak sebagai”, atau kos seunit yang tidak terkini. Halaman ini menyenaraikan simptom dan cara membetulkan setiap satunya.

## Kuantiti di tangan tidak pernah berkurang (atau tidak pernah bertambah)

**Simptom.** Anda sudah berbulan-bulan menjual dan `Qty on hand` tidak berubah. `Qty to deliver` besar.

**Punca.** `Also acts as delivery note` tidak ditandakan pada invois jualan anda, dan anda tidak memasukkan nota serahan. Versi bagi pihak belian: `Qty to receive` besar kerana `Also acts as goods receipt` tidak ditandakan pada invois belian.

**Penyelesaian.**

1. Untuk masa hadapan, tandakan kotak itu dalam `Form Defaults` pada tab `Sales Invoices` dan `Purchase Invoices`.
2. Bagi invois sedia ada, gunakan `Batch Update` pada tab tersebut untuk menandakan kotak itu pada kesemuanya sekali gus. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

## Kos jualan sifar, atau keuntungan kelihatan terlalu tinggi

**Simptom.** `Inventory - cost` sifar atau terlalu rendah. `Inventory Profit Margin` menunjukkan margin hampir 100%.

**Punca.** Item itu tidak mempunyai kos seunit, atau kos seunitnya tidak terkini.

**Penyelesaian.** Jalankan `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, kemudian `Apply Changes`. Lihat [Pengekosan inventori](/inventory/costing/).

## Kuantiti dimiliki atau Kuantiti di tangan negatif

**Simptom.** Sesuatu kuantiti berada di bawah sifar, dipaparkan dalam warna merah.

**Punca.** Menurut rekod anda, anda telah menjual atau menyerahkan lebih banyak daripada yang pernah anda beli atau terima. Manager membenarkan perkara ini, kerana dalam keadaan sebenar jualan sering dimasukkan sebelum belian. Sebab biasa:

| Sebab | Penyelesaian |
|---|---|
| Belian itu belum dimasukkan | Masukkannya |
| Belian itu bertarikh selepas jualan | Betulkan tarikhnya |
| Belian itu dimasukkan di bawah item lain | Sunting belian itu dan pilih item yang betul |
| Satu jualan dimasukkan dua kali | Padam pendua itu |
| Sudah ada stok sebelum anda mula menggunakan Manager | Masukkan baki permulaan bagi item itu |
| Unit tidak sepadan: dibeli dalam kotak, dijual satu-satu | Gunakan satu unit secara konsisten, atau tukarkan dengan pesanan pengeluaran |

Klik kuantiti itu untuk melihat transaksi mengikut urutan tarikh dan cari di mana kuantiti itu mula-mula menjadi negatif.

::: note Jualan tunai bagi barang yang belum anda miliki
Resit sentiasa mengeluarkan barang dari rak serta-merta. Jika anda menerima bayaran untuk sesuatu yang kehabisan stok, item itu menjadi negatif, dan tiada apa-apa yang muncul dalam `Qty to deliver` untuk mengingatkan anda bahawa pelanggan masih menunggu. Simpan catatan anda sendiri tentang apa yang masih terhutang. Atau rekodkan jualan itu sebagai invois jualan tanpa `Also acts as delivery note`, dan satu resit bagi invois itu: barang itu kemudian dipaparkan dalam `Qty to deliver` sehingga anda menyerahkannya.
:::

## Baki dalam Penghapusan inventori negatif

**Simptom.** Akaun bernama `Negative inventory clearing` menunjukkan baki pada tab `Summary`.

**Apakah ia.** Apabila kuantiti dimiliki sesuatu item sifar atau negatif, tiada apa-apa di rak yang boleh dinilai oleh `Inventory on hand`. Apa-apa amaun kos yang masih terlekat pada item itu ditunjukkan dalam `Negative inventory clearing`, supaya `Inventory on hand` hanya menunjukkan nilai stok yang benar-benar anda miliki.

Baki di situ bermaksud: item-item ini mempunyai kuantiti sifar atau kurang, dan kosnya belum diselaraskan.

**Penyelesaian.**

1. Klik baki itu. Manager menyenaraikan item yang terlibat.
2. Selesaikan puncanya: biasanya belian yang tertinggal atau lewat dimasukkan, seperti dalam jadual di atas.
3. Klik `Recalculate` untuk menjalankan `Inventory Cost Correction`.

Sebaik sahaja item itu mempunyai stok semula dan kosnya dikira semula, baki itu hilang dengan sendirinya.

Jika amaun kecil masih berbaki bagi item yang tidak lagi anda simpan, skrin yang sama mempunyai butang `New Journal Entry`. Butang ini menyediakan catatan yang memindahkan baki yang dipilih ke `Inventory - cost`.

## Jumlah kos pada tab Butiran Inventori tidak sepadan dengan kunci kira-kira

**Semak.**

- `Negative inventory clearing`: amaun di situ tidak termasuk dalam `Inventory on hand`.
- Akaun kawalan tersuai: item yang diletakkan di bawah akaun kawalan lain berada pada baris kunci kira-kira yang berbeza.
- Tarikh: tab itu menunjukkan kedudukan hari ini; kunci kira-kira anda mungkin bagi tarikh lain.

`Reports` → `Inventory Value Summary` menyesuaikan nilai awal, pergerakan dan nilai akhir bagi setiap item.

## Kos purata sesuatu item kelihatan salah

Klik `Total cost` atau `Qty owned` item itu untuk menyenaraikan setiap transaksi bersama amaunnya.

| Apa yang anda lihat | Maksud |
|---|---|
| Belian dengan kuantiti tetapi tanpa amaun, atau dengan amaun tetapi tanpa kuantiti | Baris yang dimasukkan dengan salah. Sunting dokumen itu |
| Belian dalam mata wang asing dengan nilai yang pelik | Kadar tukaran pada invois itu salah |
| Invois belian dengan harga termasuk cukai dan tanpa kod cukai | Cukai telah dimasukkan ke dalam kos |
| Jualan dikoskan pada kos seunit yang sangat berbeza pada tarikh yang berdekatan | Kos seunit dimasukkan secara manual, atau pembetulan sudah lama tertangguh. Jalankan `Inventory Cost Correction` |

## Saya mengubah belian lama dan kos jualan tidak berubah

Kos seunit hanya dikemas kini apabila anda menjalankan `Inventory Cost Correction`. Jalankannya.

Jika tempoh itu dikunci, kos seunit di dalamnya tidak akan diubah. Lihat [Tarikh kunci](/accountants/lock-date/).

## Saya tidak dapat memadam item inventori

Item itu digunakan pada sekurang-kurangnya satu dokumen. Manager menyenaraikan dokumen itu. Sebaliknya, tandakan `Inactive` pada item itu: item itu hilang daripada senarai dan sejarahnya kekal.

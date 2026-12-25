---
title: "Pengekosan inventori"
description: "Cara Manager menentukan kos barang yang telah anda jual. Kos purata, kos seunit, dan Pembetulan Kos Inventori yang perlu anda jalankan."
sourceHash: "88594c6d35e8"
---
Apabila anda menjual sesuatu item, Manager perlu tahu berapa kos item itu kepada anda, supaya ia boleh menunjukkan keuntungan. Jika anda membeli item yang sama pada harga yang berbeza dari semasa ke semasa, harga manakah yang terpakai?

## Kos purata

Manager menggunakan **purata wajaran bergerak**. Semua unit sesuatu item dianggap sebagai satu kumpulan. Setiap belian menambah kuantiti dan kosnya ke dalam kumpulan itu. Kos satu unit ialah jumlah kos kumpulan itu dibahagikan dengan kuantitinya. Setiap jualan mengeluarkan unit pada purata tersebut.

::: example
Anda membeli 10 unit pada harga 5.00 dan kemudian 10 unit pada harga 7.00. Anda memegang 20 unit yang kosnya 120.00, jadi puratanya 6.00. Anda menjual 8 unit: kosnya 48.00. Anda masih memegang 12 unit pada 6.00, bernilai 72.00.
:::

Cubalah. Beli pada harga yang berbeza dan jual, dan perhatikan puratanya.

<div data-widget="average-cost"></div>

Perkara yang perlu diperhatikan:

- Belian pada harga baharu mengubah purata bagi semua yang ada dalam stok.
- Jualan tidak mengubah purata.
- Harga jualan tiada kaitan dengan kos.

## Tempat Manager menyimpan kos: kos seunit

Manager menyimpan kos seunit bagi setiap item sebagai senarai bertarikh, di bawah `Settings` → `Inventory Unit Costs`. Setiap entri mempunyai `Date`, `Inventory Item` dan `Unit cost` dalam mata wang asas anda.

Apabila anda menjual sesuatu item, menghapus kiranya atau menggunakannya dalam pengeluaran, Manager mencari kos seunit item itu **pada atau sebelum tarikh transaksi** dan menggunakan yang paling baharu. Sesuatu entri kekal berkuat kuasa sehingga entri yang bertarikh lebih lewat menggantikannya.

| Jika | Maka |
|---|---|
| Item itu mempunyai kos seunit pada atau sebelum tarikh jualan | Kos jualan = kuantiti × kos seunit itu |
| Item itu tidak mempunyai kos seunit langsung | Kos jualan = sifar. Kuantiti tetap bergerak. Keuntungan anda terlebih nyata sehingga anda membetulkannya |

## Pembetulan Kos Inventori

Kos seunit **tidak** dikemas kini secara automatik setiap kali anda membeli. Anda mengemaskininya dengan menjalankan `Inventory Cost Correction`.

Fungsi ini membaca setiap belian, jualan, hapus kira dan pesanan pengeluaran bagi setiap item mengikut urutan tarikh, mengira purata bergerak pada setiap titik, dan membandingkan hasilnya dengan kos seunit yang anda ada. Kemudian ia menunjukkan perubahan yang dicadangkannya.

### Jalankannya

1. Pergi ke `Settings` → `Inventory Unit Costs` dan klik `Inventory Cost Correction`. Atau, pada tab `Inventory Items`, klik `Recalculate` di atas lajur `Total cost`.
2. Manager menyenaraikan kos seunit yang akan dicipta, dikemas kini atau dipadamkannya, satu demi satu item.
3. Biarkan yang anda terima bertanda dan klik `Apply Changes`.

Laporan anda berubah serta-merta: kos jualan, keuntungan dan nilai stok semuanya menggunakan kos seunit yang baharu.

### Bila perlu dijalankan

- Sebelum anda melihat keuntungan bagi sesuatu tempoh: sekurang-kurangnya setiap bulan.
- Selepas memasukkan atau membetulkan belian yang bertarikh lampau.
- Selepas memasukkan pesanan pengeluaran.
- Pada akhir tahun, sebelum mengunci tempoh.

### Mengapa ia tidak automatik

Perubahan pada satu belian boleh mengubah kos setiap jualan item itu yang kemudian, dan kos semua barang yang dikilang daripadanya. Jika perkara itu dilakukan secara senyap setiap kali anda menyimpan dokumen, angka lampau akan berubah tanpa amaran. Dengan menjalankannya sendiri, anda yang menentukan bila angka itu berubah.

Fungsi ini mematuhi [tarikh kunci](/accountants/lock-date/): kos seunit dalam tempoh yang dikunci tidak disentuh.

### Anda juga boleh menetapkan kos seunit secara manual

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Berguna untuk pengekosan standard, atau untuk memberi sesuatu item kos pertamanya pada hari anda bermula.

## Contoh yang sama dengan tarikh

| Tarikh | Dokumen | Kuantiti | Nilai | Kuantiti dimiliki | Jumlah kos | Purata |
|---|---|--:|--:|--:|--:|--:|
| 1 Mac | Invois belian, 10 pada 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 Mac | Invois belian, 10 pada 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 Mac | Invois jualan, 8 pada 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` mencipta satu kos seunit bagi item itu: 15 Mac, 6.00. Jualan pada 15 Mac kemudian dicatat seperti berikut:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima | 96.00 | |
| Inventori - jualan | | 96.00 |
| Inventori - kos | 48.00 | |
| Inventori di tangan | | 48.00 |

Selagi anda belum menjalankannya, item itu tidak mempunyai kos seunit dan dua baris terakhir bernilai sifar.

## Apa yang termasuk dalam kos

| Dokumen | Kesan pada kos |
|---|---|
| Invois belian, bayaran atau tuntutan perbelanjaan yang mengandungi item itu | Menambah amaun baris, yang ditukar kepada mata wang asas pada kadar tukaran dokumen itu, ke dalam `Inventory on hand` |
| `Freight-in` pada invois belian | Menambah kos penghantaran, duti dan kos seumpamanya kepada item inventori pada invois itu, dibahagikan mengikut nisbah nilai setiap baris |
| Baris belian yang mengandungi item itu dengan `Qty` yang kosong | Menambah amaun itu kepada nilai item tanpa mengubah kuantiti. Lihat [Kos penghantaran yang dibilkan oleh pihak lain](#freight-billed-by-someone-else) |
| Nota debit | Mengeluarkan amaun yang dipulangkan |
| Pesanan pengeluaran | Kos barang siap ialah bahan yang digunakan ditambah apa-apa kos lain yang anda tambah. Lihat [Kit dan pesanan pengeluaran](/inventory/kits-and-production/) |
| Baki permulaan | Kuantiti dimiliki × kos purata yang anda masukkan |

Cukai yang boleh anda tuntut semula bukan sebahagian daripada kos.

### Contoh kos penghantaran masuk

Satu invois belian mempunyai dua baris: item A bernilai 600 dan item B bernilai 400. Kos penghantaran ialah 100. Tandakan `Freight-in` dan tambah satu baris bernilai 100.

- Kos item A menjadi 600 + 60 = 660.
- Kos item B menjadi 400 + 40 = 440.

### Kos penghantaran yang dibilkan oleh pihak lain

`Freight-in` hanya berfungsi apabila kos penghantaran berada pada invois belian yang sama dengan barang. Selalunya tidak begitu: syarikat pengangkutan, ejen kastam atau pejabat kastam mengebilkan anda secara berasingan, atau anda membayar mereka serta-merta.

Tambahkan kos itu kepada item sendiri. Pada invois belian atau bayaran untuk penghantaran itu:

1. Tambah satu baris dan pilih item inventori yang menanggung kos itu.
2. Kosongkan medan `Qty`, supaya tiada apa-apa di dalamnya.
3. Masukkan kos itu sebagai amaun dan nyatakan dalam keterangan apakah kos tersebut.

Amaun itu ditambah kepada nilai item dalam `Inventory on hand`. Kuantiti tidak berubah, jadi kos purata item itu naik. Tambah satu baris bagi setiap item yang berkongsi kos itu.

::: example
Anda membeli 100 unit pada harga 4.00 daripada pembekal. Syarikat kurier mengebilkan anda 20.00 untuk menghantarnya. Pada invois kurier itu, tambah satu baris dengan item tersebut, tanpa kuantiti dan dengan amaun 20.00. Item itu kini mempunyai 100 unit yang kosnya 420.00: purata 4.20.
:::

Baris yang serupa boleh digunakan pada invois pembekal itu sendiri, sebagai ganti `Freight-in`, apabila kos itu tidak wajar dibahagikan mengikut nisbah nilai. Item yang berat tetapi murah mungkin patut menanggung lebih banyak kos penghantaran berbanding item yang ringan tetapi mahal. Anda yang menentukan pembahagiannya.

Kedua-dua dokumen itu boleh mempunyai tarikh yang berbeza. Kos tambahan itu dikira mulai tarikh dokumen penghantaran. Jalankan `Inventory Cost Correction` selepas itu.

## Bila kos diiktiraf

Kos jualan direkodkan pada **tarikh invois** (atau tarikh resit, bagi jualan tunai), bukan pada tarikh penghantaran. Pendapatan dan kosnya jatuh dalam tempoh yang sama.

## Baki permulaan juga memerlukan kos seunit

Baki permulaan menetapkan kuantiti dan nilai permulaan anda. Baki itu tidak mencipta kos seunit. Selepas memasukkan baki permulaan, sama ada jalankan `Inventory Cost Correction` sebaik sahaja anda mempunyai beberapa transaksi, atau tambah kos seunit bagi setiap item yang bertarikh pada tarikh mula anda, sama dengan kos purata permulaannya.

## Medan Kaedah penilaian

Setiap item mempunyai `Valuation method` dengan pilihan `First in, first out`, `Weighted average cost` dan `Manual`. Medan ini merekodkan kaedah yang anda gunakan bagi item itu dan boleh dipaparkan sebagai lajur. `Inventory Cost Correction` mengira purata wajaran bergerak.

Laporan `Inventory Costing Calculation Worksheet` boleh menilai stok akhir anda pada sesuatu tarikh mengikut kaedah masuk dahulu, keluar dahulu atau kaedah purata wajaran. Laporan ini ialah alat bantu pengiraan dan tidak mengubah akaun anda.

## Untuk akauntan

::: accountant
- Sistem ini berasaskan inventori berterusan. Belian dipermodalkan ke akaun kawalan inventori; kos jualan dilepaskan pada tarikh jualan pada kos seunit yang bertarikh.
- Kos seunit ialah siri masa data induk, bukan lapisan pada peringkat transaksi. Mengubah atau memadam rekod kos seunit menyebabkan kos setiap aliran keluar dalam julat tarikhnya dikira semula.
- Pembetulan itu meneliti setiap item mengikut kronologi, menyimpan kuantiti dan nilai berjalan, menetapkan kos seunit pada setiap hari yang mempunyai aliran keluar kepada nilai ÷ kuantiti, dan menggabungkan kos berturutan yang sama. Proses ini diulang supaya rantaian pesanan pengeluaran menumpu.
- Aliran keluar yang akan menjadikan kuantiti kurang daripada sifar ditentukan kosnya sebaik sahaja aliran masuk yang kemudian memulihkan kuantiti kepada bukan negatif.
- Semasa laporan dijana, mana-mana item yang kuantiti dimilikinya sifar atau negatif dan masih mempunyai nilai baki akan dipindahkan nilainya ke `Negative inventory clearing`. Lihat [Masalah inventori](/inventory/troubleshooting/).
- `Inventory Value Summary` sepatutnya sepadan dengan akaun kawalan inventori dalam kunci kira-kira.
:::

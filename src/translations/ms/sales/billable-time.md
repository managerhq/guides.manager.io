---
title: "Masa boleh dibil dan perbelanjaan boleh dibil"
navTitle: "Masa dan perbelanjaan boleh dibil"
description: "Rekodkan jam kerja dan kos yang dibayar bagi pihak pelanggan dari semasa ke semasa, dan invoiskannya kemudian dalam satu langkah."
sourceHash: "ae06c467bf8b"
---
Jika anda mengenakan caj mengikut jam, atau membayar kos untuk klien dan mengebilnya semula kepada mereka, anda memerlukan tempat untuk mengumpulkan amaun itu sehingga anda mengeluarkan invois. Manager mempunyai satu tempat untuk setiap satunya.

## Masa boleh dibil

### Sediakannya

Hidupkan `Billable Time` melalui `Customize`. Jika seseorang pelanggan mempunyai kadar sejam yang biasa, masukkannya pada rekod pelanggan di bawah `Autofill` → `Billable Time` → `Hourly rate`.

### Rekodkan masa

Buka `Billable Time` dan klik `New Billable Time`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Date` | Hari kerja itu dilakukan |
| `Customer` | Untuk siapa kerja itu dilakukan |
| `Description` | Apa yang dilakukan. Ini menjadi teks pada baris invois |
| `Hourly rate` | Diisi daripada rekod pelanggan |
| `Hours`, `Minutes` | Masa yang digunakan |
| `Status` | Bermula sebagai `Uninvoiced`. Biarkan sahaja: pengeluaran invois akan mengubahnya untuk anda |

Masa boleh dibil ialah rekod kerja yang akan dicaj. Ia bukan perakam waktu: ia tiada masa mula dan masa tamat, dan tidak disalurkan ke penyata gaji.

Untuk merekodkan siapa yang melakukan kerja itu atau jenis kerjanya, tambah [ruangan khas](/customize/custom-fields/) pada masa boleh dibil, contohnya nama kakitangan atau senarai jenis perkhidmatan. Medan itu boleh dipaparkan sebagai lajur pada tab, dan anda boleh mencari serta mengisih mengikutnya.

### Invoiskannya

1. Buka tab `Customers`. Lajur `Uninvoiced` menunjukkan nilai masa yang belum dibil bagi setiap pelanggan.
2. Klik amaun itu. Manager menyenaraikan catatannya.
3. Tandakan catatan yang hendak dibil dan klik `New Sales Invoice`.

Manager mencipta invois dengan satu baris bagi setiap catatan dan menukar catatan itu kepada `Invoiced`. Setiap catatan kini menunjukkan invois yang memuatkannya.

Invois itu ialah invois biasa. Klik `Edit` untuk menambah baris lain, mengubah harga atau memberi diskaun sebelum anda menghantarnya. Mulakan daripada senarai `Uninvoiced` dan tambah baris lain selepas itu: pada invois tiada butang untuk menarik masuk masa.

### Mengecaj kurang daripada yang direkodkan

| Bila | Apa yang perlu dilakukan |
|---|---|
| Sebelum invois dikeluarkan, anda tidak akan mengebilnya langsung | Sunting catatan itu dan tetapkan `Status` kepada `Written-off` |
| Sebelum invois dikeluarkan, anda akan mengebil sebahagiannya | Sunting catatan itu dan kurangkan masa atau kadarnya |
| Semasa mengeluarkan invois | Sunting invois baharu itu dan turunkan harga atau masukkan `Discount` pada baris |
| Selepas invois dikeluarkan | [Nota kredit](/sales/credit-notes/) dengan baris ke `Billable time - invoiced`, dengan invois itu dipilih. Jika pelanggan memang tidak mampu membayar, hapus kira hutang itu: lihat [Catatan jurnal](/accountants/journal-entries/) |

### Status

| Status | Maksud |
|---|---|
| `Uninvoiced` | Direkodkan dan menunggu untuk dibil |
| `Invoiced` | Sudah ada pada invois jualan |
| `Written-off` | Tidak akan dibil. Sunting catatan itu, tetapkan status dan tarikh anda memutuskan untuk tidak menuntutnya lagi |

### Kesannya pada akaun anda

::: accountant
Masa boleh dibil diiktiraf sebagai pendapatan apabila kerja dilakukan, bukan apabila diinvoiskan.

Apabila catatan sebanyak 300 direkodkan:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Masa boleh dibayar (aset) | 300.00 | |
| Masa boleh dikenakan bayaran - pergerakan (pendapatan) | | 300.00 |

Apabila masa itu diinvoiskan, catatan tersebut dibalikkan pada tarikh invois dan baris invois mengkreditkan `Billable time - invoiced`:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Akaun belum terima | 300.00 | |
| Masa Boleh Dibayar - Difaktur (pendapatan) | | 300.00 |
| Masa boleh dikenakan bayaran - pergerakan (pendapatan) | 300.00 | |
| Masa boleh dibayar (aset) | | 300.00 |

Pendapatan bersih bagi kedua-dua langkah itu ialah 300, diiktiraf semasa kerja dilakukan. `Billable time` pada kunci kira-kira ialah kerja dalam proses anda yang belum dibil. Hapus kira membalikkan catatan pertama pada tarikh hapus kira.

Jika anda mengubah harga pada invois, hanya baris `Billable time - invoiced` yang berubah. Pembalikan itu sentiasa bagi 300 yang direkodkan. Invoiskan masa itu pada 250 dan pendapatan akhirnya menjadi 250: 300 yang diiktiraf lebih awal, tolak 300 yang dibalikkan, campur 250 yang diinvoiskan.
:::

Ringkasnya: masa yang belum dibil dipaparkan sebagai aset pada tab `Summary` anda dan sudah dikira sebagai pendapatan.

`Reports` → `Billable Time Summary` memberikan jumlah mengikut pelanggan.

## Perbelanjaan boleh dibil

Perbelanjaan boleh dibil ialah kos yang anda bayar untuk pelanggan dan akan anda caj semula kepadanya: kurier, yuran pemfailan, bahan untuk kerjanya.

### Sediakannya

Pergi ke `Settings` → `Billable Expenses` dan tandakan `Enabled`. Manager menambah akaun `Billable expenses`.

### Rekodkan perbelanjaan

Apabila anda merekodkan bayaran, invois belian atau tuntutan perbelanjaan bagi kos itu, pilih `Billable expenses` sebagai akaun pada baris dan kemudian pilih `Customer`.

Pada peringkat ini kos itu bukan perbelanjaan anda. Kos itu berada pada kunci kira-kira sebagai sesuatu yang akan dituntut semula.

Anda boleh melakukan perkara yang sama pada baris catatan jurnal. [Nota debit](/purchases/debit-notes/) daripada pembekal bagi kos yang telah anda jadikan boleh dibil juga dimasukkan ke `Billable expenses` dan pelanggan yang sama. Nota itu dipaparkan sebagai amaun negatif yang perlu disalurkan kepada pelanggan.

::: note Cukai ke atas kos
- **Cukai yang boleh anda tuntut semula** (VAT atau GST atas belian anda): gunakan kod cukai pada baris belian seperti biasa. Cukai itu masuk ke akaun cukai anda dan hanya kos bersih yang menjadi boleh dibil.
- **Cukai yang tidak boleh anda tuntut semula**: jangan gunakan kod cukai dan masukkan harga penuh. Cukai itu sebahagian daripada kos yang anda salurkan kepada pelanggan.
:::

### Invoiskannya

Perbelanjaan itu muncul dalam lajur `Uninvoiced` yang sama pada tab `Customers`, bersama masa boleh dibil. Klik amaun itu, tandakan perbelanjaannya, dan klik `New Sales Invoice`.

::: accountant
Semasa invois dikeluarkan, baris invois mengkreditkan `Billable expenses - invoiced` (pendapatan) dan kos asal dilepaskan daripada aset `Billable expenses` ke `Billable expenses - cost` (perbelanjaan). Penyata untung rugi kemudiannya menunjukkan caj semula dan kosnya pada baris yang berasingan.
:::

Jika senarai itu mengandungi amaun negatif daripada nota debit, tandakannya bersama kos yang berkaitan dengannya. Jika tidak, anda mengebil kos penuh kepada pelanggan dan menyimpan kredit daripada pembekal itu.

### Tokokan dan pengurangan harga

Baris invois bermula pada harga kos. Ubah harga pada invois jika anda menambah margin atau memutuskan untuk menanggung sebahagian kos itu. Hanya amaun yang masuk ke `Billable expenses - invoiced` yang berubah. Amaun yang dilepaskan ke `Billable expenses - cost` sentiasa sama dengan apa yang anda bayar, jadi beza antara kedua-dua akaun itu ialah untung atau rugi anda daripada caj semula.

::: example
Anda membayar 350 untuk bahan bagi seorang pelanggan dan menginvoiskannya pada 400. `Billable expenses - invoiced` menunjukkan 400, `Billable expenses - cost` menunjukkan 350, dan untungnya 50.
:::

### Kos yang tidak akan anda tuntut semula

| Bila | Apa yang perlu dilakukan |
|---|---|
| Sebelum invois dikeluarkan | Sunting bayaran atau invois belian itu dan tukar akaun pada baris daripada `Billable expenses` kepada akaun perbelanjaan biasa. Kos itu menjadi perbelanjaan anda sendiri |
| Semasa mengeluarkan invois | Turunkan harga atau masukkan `Discount` pada baris invois. Diskaun 100% bermaksud anda menanggung kos itu sepenuhnya |
| Selepas invois dikeluarkan | [Nota kredit](/sales/credit-notes/) dengan baris ke `Billable expenses - invoiced`. Ini mengurangkan hutang pelanggan dan membiarkan kos itu seperti sedia ada. Anda tidak boleh memilih `Billable expenses` itu sendiri pada nota kredit |

### Memasukkan kos pada invois secara manual

Senarai `Uninvoiced` ialah cara yang selamat. Jika anda menaip sendiri caj semula itu pada invois, pilih `Billable expenses - invoiced` sebagai akaun pada baris. Kemudian beritahu Manager kos mana yang berkaitan dengannya:

- **Kos itu sudah direkodkan.** Sunting bayaran atau invois belian itu. Pada baris `Billable expenses`, tukar `Invoice` daripada `Uninvoiced` kepada invois jualan tersebut.
- **Kos itu datang kemudian.** Apabila anda merekodkannya, pilih `Billable expenses`, pelanggan itu, dan invois jualan tersebut dalam `Invoice`.

::: warning
Jika anda melangkau langkah ini, kos itu kekal dalam `Billable expenses` seolah-olah masih belum dibil. Aset dan untung anda sama-sama terlebih nyata sehingga anda memautkannya.
:::

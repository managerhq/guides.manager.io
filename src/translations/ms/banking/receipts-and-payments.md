---
title: "Resit dan bayaran"
description: "Rekodkan wang masuk dan wang keluar. Setiap medan pada borang, berserta contoh bagi kes-kes yang biasa."
sourceHash: "1afc8d0c0824"
---
**Resit** merekodkan wang yang masuk ke dalam akaun bank atau tunai. **Bayaran** merekodkan wang yang keluar daripadanya. Kedua-duanya meliputi sebahagian besar perkara yang direkodkan oleh perniagaan kecil.

Kedua-dua borang ini saling bercermin, jadi panduan ini menerangkan resit dan menyatakan di mana bayaran berbeza.

## Rekodkan resit

Buka `Receipts` dan klik `New Receipt`.

| Medan | Apa yang perlu diisi |
|---|---|
| `Date` | Hari wang itu diterima |
| `Reference` | Pilihan: nombor resit, atau rujukan daripada penyata bank |
| `Paid by` | Siapa yang membayar: `Customer`, `Supplier` atau `Other`. Dengan `Other` anda boleh menaip sebarang nama |
| `Received in` | Akaun bank atau tunai yang menerima wang itu |
| `Cleared` | Hanya bagi akaun yang boleh mempunyai transaksi yang belum selesai. Lihat [Akaun bank dan tunai](/banking/bank-accounts/) |
| `Description` | Pilihan: ringkasan bagi keseluruhan resit |

Kemudian baris-barisnya. Setiap baris menyatakan untuk apa sebahagian daripada wang itu.

| Lajur | Apa yang perlu diisi |
|---|---|
| `Item` | Pilihan. Item inventori atau item bukan inventori. Mengisi bahagian lain baris itu |
| `Account` | Untuk apa wang itu |
| `Description` | Pilihan: butiran lanjut |
| `Qty`, `Unit price` | Dipaparkan jika anda menghidupkan lajur-lajur itu. Jika tidak, hanya ada satu `Amount` |
| `Tax Code` | Dipaparkan sebaik sahaja anda mempunyai kod cukai |
| `Project`, `Division` | Dipaparkan jika anda menggunakannya dan akaun itu membenarkannya |

Klik `Add line` untuk membahagikan satu resit kepada beberapa akaun. Klik `Create` apabila selesai.

Pada **bayaran**, `Paid by` menjadi `Payee` dan `Received in` menjadi `Paid from`. Yang lain semuanya sama.

## Memilih akaun

Akaun menjawab soalan “untuk apa wang ini?”.

| Situasi | Akaun yang perlu dipilih |
|---|---|
| Jualan tunai | Akaun pendapatan jualan anda, atau pilih item inventori |
| Pelanggan membayar invois | `Accounts receivable`, kemudian pelanggan, kemudian invois |
| Membayar invois pembekal | `Accounts payable`, kemudian pembekal, kemudian invois |
| Membayar bil yang tidak pernah anda masukkan sebagai invois | Akaun perbelanjaan: sewa, elektrik, bahan api |
| Pemilik memasukkan wang atau mengeluarkan wang | `Capital Accounts`, kemudian pemilik |
| Membayar gaji pekerja | `Employee clearing account`, kemudian pekerja |
| Membeli peralatan | `Fixed assets, at cost`, kemudian aset |
| Membayar cukai kepada kerajaan | `Tax payable` |
| Pinjaman yang diterima atau dibayar balik | Akaun pinjaman |
| Faedah bank yang diterima, caj bank yang dibayar | Akaun pendapatan, akaun perbelanjaan |

Jika anda tidak pasti sama ada sesuatu itu pendapatan atau perbelanjaan, baca [Perkara yang bukan pendapatan atau perbelanjaan](/concepts/not-income-not-expense/).

Jika anda membiarkan `Account` kosong, amaun itu masuk ke `Suspense` sehingga anda kembali dan memilih akaun.

## Cukai pada resit dan bayaran

Amaun pada resit dan bayaran dianggap **termasuk** cukai melainkan anda menyatakan sebaliknya. Jika anda menerima 110 dan kod cukainya 10%, masukkan 110 dan Manager mengira bahawa 100 ialah pendapatan dan 10 ialah cukai.

Tandakan `Amounts are tax exclusive` jika amaun yang anda taip adalah sebelum cukai.

Ini berlawanan dengan invois, yang amaunnya tidak termasuk cukai melainkan anda menandakan `Amounts are tax inclusive`. Lihat [Cukai pada transaksi](/tax/tax-on-transactions/).

## Pilihan di bawah baris

| Pilihan | Fungsinya |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Menambah lajur-lajur itu pada baris |
| `Amounts are tax exclusive` | Cukai ditambah di atas amaun |
| `Fixed total` | Anda memasukkan jumlah keseluruhan yang sebenarnya bergerak di bank. Jika jumlah baris-baris berbeza daripadanya, selisihnya masuk ke `Suspense`. Berguna apabila anda tahu jumlah keseluruhan tetapi belum menentukan pembahagiannya |
| `Custom title` | Menukar tajuk pada dokumen bercetak |
| `Footers` | Menambah teks di bahagian bawah dokumen bercetak |

## Contoh

### Jualan tunai

Seorang pelanggan membeli barang bernilai 55.00 termasuk cukai 10% dan membayar secara tunai.

- `Received in`: Laci tunai kedai. `Paid by`: `Other`.
- Baris: `Account` Jualan, `Tax Code` 10%, amaun 55.00.

Manager merekodkan jualan 50.00 dan cukai terhutang 5.00.

Jualan tunai tidak semestinya dibayar dengan wang kertas dan syiling. Jualan tunai ialah apa-apa jualan yang dibayar oleh pelanggan serta-merta, maka invois tidak diperlukan. Kedai yang mempunyai banyak jualan kecil boleh memasukkan satu resit bagi kutipan sepanjang hari, tanpa perlu satu resit bagi setiap jualan.

::: note Apa yang tidak diliputi oleh jualan tunai
Resit yang terus masuk ke akaun pendapatan atau item tidak pernah menyentuh `Accounts receivable`. Maka resit itu tidak menggunakan kredit yang dimiliki pelanggan dengan anda, dan tidak muncul dalam penyata pelanggan, walaupun anda memilih pelanggan itu dalam `Paid by`. Jika anda memerlukan salah satunya, keluarkan invois jualan dan rekodkan resit terhadap invois itu. Hal yang sama berlaku apabila anda membeli daripada pembekal dengan bayaran biasa.
:::

### Pelanggan membayar invois

Cara pantas: buka invois itu, klik `Copy to` → `New Receipt`, pilih akaun bank, klik `Create`. Lihat [Menerima bayaran](/sales/getting-paid/).

### Satu bayaran yang meliputi beberapa perkara

Anda membayar 1,340 kepada kedai perkakasan: 900 untuk bahan bagi satu kerja, 240 untuk alatan dan 200 untuk bekalan pembersihan.

- Tiga baris, masing-masing dengan akaun dan amaunnya sendiri.

Penyata bank menunjukkan satu pengeluaran sebanyak 1,340, begitu juga Manager, manakala perbelanjaan anda dibahagikan dengan betul.

### Bayaran balik daripada pembekal

- `Paid by`: `Supplier`, pilih pembekal itu.
- Baris: akaun perbelanjaan yang sama dengan belian asal. Bayaran balik itu mengurangkan perbelanjaan tersebut.

Jika belian asal ialah invois belian dengan nota debit, gunakan `Accounts payable` dan pembekal itu. Lihat [Nota debit](/purchases/debit-notes/).

### Bayaran yang ditolak

Cek pelanggan dikembalikan tanpa dibayar, atau bank menarik balik deposit. Lihat [Bayaran yang ditolak dan dibalikkan](/banking/bounced-payments/).

## Senarai

Senarai `Receipts` dan `Payments` menunjukkan tarikh, bila transaksi itu dijelaskan, rujukan, siapa yang membayar atau dibayar, akaun bank, butiran, akaun yang digunakan dan amaun. Gunakan `Search` untuk mencari transaksi mengikut amaun, nama atau rujukan.

Pemindahan antara akaun tiada dalam senarai ini. Pemindahan mempunyai tabnya sendiri. Ketiga-tiga jenis ini muncul bersama apabila anda klik baki sesuatu akaun pada tab `Bank and Cash Accounts`.

## Pindahkan banyak baris ke akaun lain

`Find & recode`, di bahagian bawah tab `Receipts` dan `Payments`, menukar akaun atau kod cukai pada banyak baris sekali gus.

1. Klik `Find & recode`. Manager menyenaraikan baris resit (atau baris bayaran), satu baris senarai bagi setiap baris transaksi, supaya satu baris daripada transaksi yang dibahagikan boleh diubah tanpa menjejaskan baris yang lain.
2. Taip dalam kotak carian untuk mengecilkan senarai. Carian meliputi tarikh, akaun bank, butiran, akaun dan kod cukai.
3. Tandakan baris yang hendak diubah.
4. Di bahagian bawah, pilih `Account` yang baharu, kod cukai yang baharu, atau kedua-duanya. Apa yang anda biarkan kosong kekal seperti sedia ada.
5. Klik `Bulk Update`.

Baris yang mempunyai item tidak disenaraikan, kerana item itulah yang menentukan akaunnya.

::: example Memecahkan satu akaun pendapatan kepada tiga
Seorang pengusaha katering telah merekodkan setiap jualan ke satu akaun “Jualan”. Kini dia mahu melihat majlis perkahwinan dan majlis persendirian secara berasingan. Dia menamakan semula “Jualan” kepada “Katering korporat”, menambah dua akaun pendapatan, mencari resit majlis perkahwinan dalam `Find & recode`, menandakannya dan memindahkannya ke “Majlis perkahwinan”. Kemudian dia melakukan perkara yang sama untuk majlis persendirian.
:::

Ini juga cara pembetulan yang pantas apabila [peraturan bank](/banking/bank-rules/) menghantar baris yang diimport ke akaun yang salah, atau apabila akauntan anda memutuskan pada akhir tahun bahawa sekumpulan bayaran sepatutnya berada dalam akaun perbelanjaan yang lain.

## Resit dan bayaran yang tidak perlu anda taip

- **Penyata bank yang diimport** mencipta resit dan bayaran untuk anda. Lihat [Import penyata bank](/banking/import-bank-statements/).
- Resit dan bayaran **berulang**, seperti sewa, boleh disediakan sekali sahaja. Lihat [Transaksi berulang](/customize/recurring-transactions/).
- **Salin kepada** daripada invois mengisi resit atau bayaran bagi invois itu.

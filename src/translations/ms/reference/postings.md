---
title: "Apa yang dipos oleh setiap transaksi"
description: "Rujukan: debit dan kredit yang diterbitkan oleh Manager daripada setiap jenis dokumen, termasuk kesan cukai, inventori dan mata wang asing."
sourceHash: "68c539744401"
---
Manager menyimpan dokumen dan menerbitkan lejar am daripadanya. Halaman ini menyenaraikan apa yang dipos oleh setiap dokumen. Gunakannya untuk meramal kesan sesuatu dokumen, untuk menjelaskan sesuatu angka, atau semasa menulis perisian yang mencipta dokumen melalui [API](/admin/api/).

Kelaziman:

- **Dt** ialah debit, **Kt** ialah kredit.
- Pengeposan bertarikh sama dengan tarikh dokumen kecuali dinyatakan sebaliknya.
- “Akaun baris” bermaksud akaun yang dipilih pada baris itu, atau akaun yang tersirat daripada item pada baris itu.
- Akaun kawalan sentiasa dipos bersama subakaunnya: pelanggan, pembekal, pekerja, aset dan sebagainya.
- Amaun ditukar kepada mata wang asas pada kadar tukaran dokumen.

## Dokumen yang tidak mengepos apa-apa

Dokumen ini merekodkan niat atau pergerakan fizikal. Ia tidak sekali-kali menjejaskan baki akaun.

| Dokumen | Kesan |
|---|---|
| Sebut harga jualan, sebut harga belian | Tiada |
| Pesanan jualan | `Qty reserved` |
| Pesanan belian | `Qty on order` |
| Nota serahan | `Qty on hand` turun. `Qty to deliver` turun, atau `Qty to invoice` naik jika barang itu belum diinvoiskan |
| Resit barangan | `Qty on hand` naik. `Qty to receive` turun, atau `Qty awaiting invoice` naik jika barang itu belum diinvoiskan |
| Pemindahan inventori | `Qty on hand` berpindah antara lokasi |

Lihat [Kuantiti yang dijejaki oleh Manager](/inventory/quantities/).

## Bank dan tunai

### Resit

| | Akaun |
|---|---|
| Dt | Akaun bank atau akaun tunai (dalam `Cash & cash equivalents`), bagi jumlah keseluruhan |
| Kt | Akaun baris, bagi amaun bersih setiap baris |
| Kt | Akaun kod cukai (biasanya `Tax payable`), bagi cukai pada setiap baris |

Kesan tambahan:

- Baris dengan item inventori ialah jualan tunai: baris itu turut mengepos pasangan kos jualan yang ditunjukkan di bawah Invois jualan, serta mengurangkan `Qty on hand` dan `Qty owned`.
- Baris tanpa akaun dipos ke `Suspense`.
- Dengan `Fixed total`, sebarang perbezaan antara jumlah keseluruhan dengan baris-barisnya dipos ke `Suspense`.

### Bayaran

| | Akaun |
|---|---|
| Dt | Akaun baris, bagi amaun bersih setiap baris |
| Dt | Akaun kod cukai, bagi cukai pada setiap baris |
| Kt | Akaun bank atau akaun tunai, bagi jumlah keseluruhan |

Baris dengan item inventori mendebitkan `Inventory on hand` serta menambah `Qty on hand` dan `Qty owned`.

### Pemindahan antara akaun

| | Akaun |
|---|---|
| Dt | Akaun bank yang menerima |
| Kt | Akaun bank yang membayar |

Kedua-dua akaun bank dipos secara terus. Akaun `Inter Account Transfers` hanya digunakan apabila pemindahan direkodkan sebagai bayaran dan resit yang berasingan, masing-masing dikodkan kepadanya: lihat [Pemindahan antara akaun](/banking/transfers/).

### Penyesuaian bank

Tidak mengepos apa-apa. Ia membandingkan baki penyata dengan transaksi yang telah dijelaskan.

## Jualan

### Invois jualan

| | Akaun |
|---|---|
| Dt | `Accounts receivable` (pelanggan, invois ini), bagi jumlah keseluruhan |
| Kt | Akaun baris, bagi amaun bersih setiap baris. Bagi item inventori: `Inventory - sales`, atau akaun pendapatan tersuai item itu |
| Kt | Akaun kod cukai, bagi cukai |

Bagi setiap baris dengan item inventori, sebagai tambahan:

| | Akaun | Amaun |
|---|---|---|
| Dt | `Inventory - cost`, atau akaun perbelanjaan tersuai item itu | Kuantiti × kos seunit item itu pada tarikh invois |
| Kt | `Inventory on hand` | Sama |

Pilihan:

| Pilihan | Pengeposan |
|---|---|
| `Rounding` | Perbezaan penggenapan ke `Rounding expense` |
| `Withholding tax` | Dt `Withholding tax receivable` (pelanggan), Kt `Accounts receivable`, bagi amaun yang ditahan |

Kuantiti: `Qty owned` turun. `Qty to deliver` naik, atau `Qty on hand` turun jika `Also acts as delivery note` ditandakan. Jika barang itu diserahkan sebelum invois, `Qty to invoice` turun dan `Qty to deliver` tidak berubah.

### Nota kredit

Songsangan invois jualan.

| | Akaun |
|---|---|
| Dt | Akaun baris, bersih |
| Dt | Akaun kod cukai, cukai |
| Kt | `Accounts receivable` (pelanggan; invois yang dipilih, atau dipadankan secara automatik) |

Bagi item inventori: Dt `Inventory on hand`, Kt `Inventory - cost`, pada kos seunit pada tarikh nota kredit.

### Caj lewat bayar

| | Akaun |
|---|---|
| Dt | `Accounts receivable` (pelanggan, invois berkenaan) |
| Kt | `Late payment fees` |

### Masa boleh dibil

| Bila | Dt | Kt |
|---|---|---|
| Dimasukkan | `Billable time` (pelanggan) | `Billable time - movement` |
| Diinvoiskan, pada tarikh invois | `Billable time - movement` | `Billable time` (pelanggan) |
| | (dan baris invois mengkreditkan `Billable time - invoiced`) | |
| Dihapus kira, pada tarikh hapus kira | `Billable time - movement` | `Billable time` (pelanggan) |

### Resit cukai pegangan

| | Akaun |
|---|---|
| Dt | `Withholding tax` |
| Kt | `Withholding tax receivable` (pelanggan) |

## Belian

### Invois belian

| | Akaun |
|---|---|
| Dt | Akaun baris, bersih. Bagi item inventori: `Inventory on hand` |
| Dt | Akaun kod cukai, cukai |
| Kt | `Accounts payable` (pembekal, invois ini), bagi jumlah keseluruhan |

Pilihan:

| Pilihan | Pengeposan |
|---|---|
| `Freight-in` | Amaun tambang ditambah kepada baris inventori mengikut nisbah nilainya |
| `Withholding tax` | Dt `Accounts payable`, Kt `Withholding tax payable` (pembekal) |

Kuantiti: `Qty owned` naik. `Qty to receive` naik, atau `Qty on hand` naik jika `Also acts as goods receipt` ditandakan. Jika barang itu diterima sebelum invois, `Qty awaiting invoice` turun dan `Qty to receive` tidak berubah.

### Nota debit

Songsangan invois belian: Dt `Accounts payable`; Kt akaun baris atau `Inventory on hand`; Kt cukai.

### Tuntutan perbelanjaan

| | Akaun |
|---|---|
| Dt | Akaun baris, bersih |
| Dt | Akaun kod cukai, cukai |
| Kt | Bergantung pada `Paid by`: pekerja → `Employee clearing account`; akaun modal → `Capital Accounts`; pembayar tuntutan perbelanjaan → `Expense claims` |

## Gaji

### Penyata gaji

| | Akaun | Amaun |
|---|---|---|
| Dt | Akaun perbelanjaan setiap butiran pendapatan | Pendapatan |
| Kt | Akaun setiap butiran potongan | Potongan |
| Kt | `Employee clearing account` (pekerja) | Gaji bersih = pendapatan − potongan |
| Dt | Akaun perbelanjaan setiap butiran caruman | Caruman |
| Kt | Akaun liabiliti setiap butiran caruman | Caruman |

## Aset

### Catatan susut nilai

| | Akaun |
|---|---|
| Dt | `Fixed assets - depreciation`, atau akaun perbelanjaan tersuai aset itu |
| Kt | `Fixed assets, accumulated depreciation` (aset) |

### Catatan pelunasan

| | Akaun |
|---|---|
| Dt | `Intangible assets - amortization` |
| Kt | `Intangible assets, accumulated amortization` (aset) |

### Pelupusan aset tetap atau aset tak ketara

Bukan dokumen: pelupusan berlaku apabila kotak semak pelupusan pada aset ditandakan. Pada tarikh pelupusan:

| | Akaun | Amaun |
|---|---|---|
| Dt | Susut nilai terkumpul (aset) | Susut nilai terkumpul |
| Dt | `Fixed assets - loss on disposal`, atau akaun yang dipilih | Nilai buku |
| Kt | `Fixed assets, at cost` (aset) | Kos |

Hasil jualan yang direkodkan terhadap aset pada kos, bertarikh pada atau sebelum tarikh pelupusan, mengurangkan amaun yang masuk ke kerugian atas pelupusan. Lihat [Aset tetap](/assets/fixed-assets/).

## Inventori

### Hapus kira inventori

| | Akaun | Amaun |
|---|---|---|
| Dt | Akaun hapus kira yang dipilih (lalai: akaun perbelanjaan Pembatalan Inventori) | Kuantiti × kos seunit pada tarikh itu |
| Kt | `Inventory on hand` | Sama |

### Pesanan pengeluaran

| | Akaun | Amaun |
|---|---|---|
| Kt | `Inventory on hand`, bagi setiap bahan | Kuantiti × kos seunit |
| Kt | Setiap akaun kos bukan inventori yang ditambah | Amaun yang dimasukkan |
| Dt | `Inventory on hand`, bagi barang siap | Jumlah semua di atas |

### Kos seunit

Setiap “kos seunit” di atas ialah entri item itu di `Settings` → `Inventory Unit Costs` dengan tarikh terkini pada atau sebelum tarikh transaksi. Tanpa entri, kosnya sifar. Lihat [Pengekosan inventori](/inventory/costing/).

## Catatan jurnal

Tepat debit dan kredit yang dimasukkan, serta baris cukai jika kod cukai digunakan. Perbezaan yang tidak seimbang dipos ke `Suspense`.

## Baki permulaan

Setiap baki permulaan dipos ke akaunnya sendiri dan sisi lawannya diambil daripada `Retained earnings`. Baki permulaan mendahului semua transaksi bertarikh. Lihat [Baki permulaan](/accountants/starting-balances/).

## Cukai

| Pada baris | Pengeposan |
|---|---|
| Amaun tidak termasuk cukai | Amaun bersih ke akaun baris; cukai ditambah dan dipos ke akaun kod cukai |
| Amaun termasuk cukai | Cukai = amaun ÷ (100 + kadar) × kadar, dikeluarkan daripada amaun; bakinya ke akaun baris |
| Kod `Reverse charged` | Cukai dipos dua kali, sebagai debit dan kredit, dengan bersih sifar |
| Kod `Pass-through (100%)` | Seluruh amaun baris ke akaun kod cukai |
| Kod dengan berbilang kadar | Setiap komponen ke akaunnya sendiri |

## Catatan yang ditambah oleh Manager semasa melaporkan

Catatan ini tidak disimpan dan tidak terikat pada mana-mana dokumen. Ia dikira setiap kali laporan dijalankan.

| Catatan | Apa yang dilakukannya | Lihat |
|---|---|---|
| Untung ke ekuiti | Setiap pengeposan ke akaun pendapatan atau perbelanjaan turut dikira dalam `Retained earnings` pada kunci kira-kira | [Akhir tahun](/accountants/year-end/) |
| Penilaian semula mata wang asing | Menyatakan semula setiap baki mata wang asing pada kadar terkini pada atau sebelum tarikh laporan; perbezaannya ke `Foreign exchange gains (losses)` | [Keuntungan dan kerugian mata wang](/currencies/gains-and-losses/) |
| Penilaian semula pelaburan | Menyatakan semula setiap pelaburan pada kuantiti × harga pasaran terkini; perbezaannya ke `Investment gains (losses)` | [Pelaburan](/assets/investments/) |
| Inventori negatif | Memindahkan nilai item yang kuantiti dimilikinya sifar atau negatif daripada `Inventory on hand` ke `Negative inventory clearing` | [Masalah inventori](/inventory/troubleshooting/) |
| Pemadanan invois automatik | Memadankan resit, bayaran dan kredit yang tidak menyebut mana-mana invois dengan invois mengikut urutan tarikh akhir bayaran | [Menerima bayaran](/sales/getting-paid/) |
| Asas tunai | Apabila laporan menggunakan `Cash basis`: mengeluarkan bahagian yang belum dibayar daripada pendapatan, perbelanjaan dan cukai setiap invois | [Untung bukan tunai](/concepts/profit-vs-cash/) |
| Pinjaman antara bahagian | Mengimbangkan setiap bahagian apabila sesuatu transaksi merentas bahagian | [Bahagian dan projek](/accountants/divisions-and-projects/) |

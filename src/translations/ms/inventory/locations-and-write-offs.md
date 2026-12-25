---
title: "Lokasi, pemindahan dan hapus kira"
description: "Jejaki stok di lebih daripada satu tempat, pindahkannya antara tempat itu, dan rekodkan stok yang hilang, rosak atau digunakan."
sourceHash: "83c1ffe0bb75"
---
## Lokasi inventori

Jika anda menyimpan stok di lebih daripada satu tempat, seperti sebuah gudang dan sebuah kedai, atau dua gudang, atau sebuah van, Manager boleh menjejaki kuantiti di tangan di setiap tempat itu.

### Sediakan lokasi

Pergi ke `Settings` → `Inventory Locations`. Sentiasa ada satu lokasi terbina dalam, iaitu lokasi lalai, yang boleh anda namakan semula. Klik `New Inventory Location` untuk menambah lokasi lain. Setiap lokasi mempunyai `Name` dan `Code` yang tidak wajib diisi.

Apabila anda menambah lokasi pertama anda, semua yang sudah anda pegang berada di lokasi lalai. Kira apa yang ada di mana, kemudian pindahkannya dengan [pemindahan inventori](#inventory-transfers).

Apabila anda berhenti menggunakan sesuatu lokasi, sunting lokasi itu dan tandakan `Inactive`. Lokasi itu hilang daripada senarai dan sejarahnya kekal.

### Gunakan lokasi

Sebaik sahaja anda mempunyai lebih daripada satu lokasi, dokumen yang menggerakkan barang secara fizikal akan bertanya di mana:

| Dokumen | Medan |
|---|---|
| Resit barangan | `To` |
| Nota serahan | `From` |
| Invois jualan dengan `Also acts as delivery note` | `Inventory Location` |
| Invois belian dengan `Also acts as goods receipt` | `Inventory Location` |
| Resit, bayaran atau tuntutan perbelanjaan yang mengandungi item inventori | `Inventory Location` |
| Hapus kira inventori, pesanan pengeluaran | `Inventory Location` |

Jika anda membiarkannya kosong, lokasi lalai digunakan.

### Lihat kuantiti mengikut lokasi

- Klik `Qty on hand` sesuatu item pada tab `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokasi hanya terpakai pada `Qty on hand`. Pemilikan dan kos dijejaki bagi item itu secara keseluruhan: kos puratanya sama di mana-mana pun item itu berada.

## Pemindahan inventori

Pemindahan menggerakkan stok dari satu lokasi ke lokasi lain. Pemindahan tidak mengubah berapa banyak yang anda miliki atau nilainya, dan tidak menyentuh akaun anda.

Hidupkan `Inventory Transfers` melalui `Customize`. Klik `New Inventory Transfer`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Date` | Bila barang itu dipindahkan |
| `Reference` | Pilihan |
| `From` | Lokasi yang ditinggalkan oleh barang itu |
| `To` | Lokasi yang dituju oleh barang itu |
| Baris | `Item`, `Qty` |

`Qty on hand` berkurang di satu lokasi dan bertambah di lokasi yang satu lagi. Jumlahnya tidak berubah.

Pemindahan menggerakkan apa sahaja yang ada di situ secara fizikal, sama ada anda masih memilikinya atau sudah menginvoiskannya kepada pelanggan.

## Hapus kira inventori

Hapus kira mengeluarkan stok yang sudah tiada atas sebab selain jualan:

- barang yang rosak, tamat tempoh atau dicuri,
- kekurangan yang ditemui semasa kiraan stok,
- barang yang digunakan oleh perniagaan itu sendiri, atau diberikan sebagai sampel.

Hidupkan `Inventory Write-offs`. Klik `New Write-off`.

| Medan | Apa yang perlu dimasukkan |
|---|---|
| `Date` | Bila kehilangan itu berlaku atau ditemui |
| `Reference` | Pilihan |
| `Inventory Location` | Tempat stok itu berada |
| `Description` | Sebabnya |
| Baris | `Inventory Item`, `Qty` |
| `Account` | Akaun perbelanjaan yang menanggung kos itu. Biarkan pada akaun lalai bagi kehilangan biasa |
| `Tax Code` | Jika peraturan cukai anda mengenakan cukai ke atas barang yang diambil untuk kegunaan sendiri |
| `Project`, `Division` | Jika anda menggunakannya |

### Kesannya

`Qty on hand` dan `Qty owned` berkurang. Kos item itu, pada kos seunitnya pada tarikh tersebut, keluar daripada `Inventory on hand`.

Menghapus kira 3 unit dengan kos seunit 6.00:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Pembatalan Inventori | 18.00 | |
| Inventori di tangan | | 18.00 |

### Memilih akaun lain

| Situasi | Akaun |
|---|---|
| Sampel yang diberikan percuma | Akaun perbelanjaan pemasaran |
| Barang yang digunakan di pejabat | Akaun perbelanjaan yang berkenaan |
| Stok yang dijadikan peralatan perniagaan | `Fixed assets, at cost`, kemudian aset itu |
| Barang yang diambil oleh pemilik | `Capital Accounts` → pemilik itu, sebagai ambilan |

## Stok yang anda temui: merekodkan lebihan

Kadangkala anda mempunyai lebih banyak stok daripada yang tercatat dalam rekod: kiraan menemui unit tambahan, pembekal menghantar lebih daripada yang diinvoiskannya, atau barang yang telah anda hapus kira muncul semula. Tiada tab untuk merekodkan lebihan stok. Gunakan catatan jurnal.

1. `Journal Entries` → `New Journal Entry`.
2. Tandakan `Column` → `Item` dan `Column` → `Qty`.
3. Pada baris pertama, pilih item inventori itu. Akaunnya menjadi `Inventory on hand`. Masukkan `Qty` yang ditemui dan, sebagai `Debit`, nilai unit-unit itu.
4. Pada baris kedua, kreditkan amaun yang sama ke akaun yang anda gunakan untuk pelarasan stok. Akaun yang menerima hapus kira anda ialah pilihan yang biasa, supaya keuntungan dan kerugian daripada kiraan saling mengimbangi di satu tempat.

Manager tidak mengira nilai itu untuk anda. Anda yang memilihnya:

| Situasi | Nilai yang digunakan |
|---|---|
| Unit tambahan ditemui semasa kiraan | Kuantiti × `Average cost` semasa item itu. Puratanya kekal sama |
| Barang yang dihapus kira sebelum ini muncul semula | Amaun hapus kira asal, supaya ia dibalikkan dengan tepat |
| Item yang sudah lama tidak dibeli | Kuantiti × harga semasa pembekal, jika peraturan perakaunan anda membenarkannya |

Merekodkan lebihan 2 lampu pada kos purata 196.06:

| Akaun | Debit | Kredit |
|---|--:|--:|
| Inventori di tangan (Lampu meja, Kuantiti 2) | 392.12 | |
| Pembatalan Inventori | | 392.12 |

Satu catatan jurnal boleh merekodkan lebihan beberapa item: tambah satu baris debit bagi setiap item dan satu baris kredit bagi jumlahnya.

## Kiraan stok

Kira stok anda secara berkala: sekurang-kurangnya pada akhir tahun.

1. Tambah lajur `Qty on hand` pada senarai `Inventory Items`, dan klik `Copy to clipboard` untuk menampalnya ke dalam hamparan sebagai helaian kiraan.
2. Kira.
3. Bagi setiap item yang kiraannya **lebih rendah** daripada angka Manager, masukkan hapus kira bagi bezanya.
4. Bagi setiap item yang kiraannya **lebih tinggi**, cari sebabnya dahulu. Biasanya satu belian atau resit barangan tidak dimasukkan, atau satu jualan dimasukkan dua kali. Betulkan perkara itu. Jika anda tidak menemui sebabnya, rekodkan lebihan itu. Lihat [Stok yang anda temui: merekodkan lebihan](#stock-you-find-writing-on).
5. Jalankan `Inventory Cost Correction`.

Untuk memasukkan banyak baris hapus kira sekali gus, gunakan `Batch Create`. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

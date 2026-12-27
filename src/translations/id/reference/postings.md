---
title: "Apa yang diposting setiap transaksi"
description: "Referensi: debit dan kredit yang diturunkan Manager dari setiap jenis dokumen, termasuk pengaruh pajak, persediaan, dan valuta asing."
sourceHash: "68c539744401"
---
Manager menyimpan dokumen dan menurunkan buku besar dari dokumen itu. Halaman ini memuat apa yang diposting oleh setiap dokumen. Gunakan untuk memperkirakan pengaruh sebuah dokumen, untuk menjelaskan suatu angka, atau ketika menulis perangkat lunak yang membuat dokumen melalui [API](/admin/api/).

Ketentuan:

- **Dr** adalah debit, **Cr** adalah kredit.
- Posting bertanggal sama dengan tanggal dokumen, kecuali dinyatakan lain.
- “Akun baris” berarti akun yang dipilih pada baris tersebut, atau akun yang ditentukan oleh item pada baris itu.
- Akun pengontrol selalu diposting bersama subakunnya: pelanggan, pemasok, pegawai, aset, dan seterusnya.
- Jumlah dikonversi ke mata uang dasar dengan kurs dokumen.

## Dokumen yang tidak memposting apa pun

Dokumen berikut mencatat niat atau perpindahan fisik. Dokumen ini tidak pernah memengaruhi saldo akun.

| Dokumen | Efek |
|---|---|
| Penawaran penjualan, penawaran pembelian | Tidak ada |
| Pesanan penjualan | `Qty reserved` |
| Pesanan pembelian | `Qty on order` |
| Surat jalan | `Qty on hand` turun. `Qty to deliver` turun, atau `Qty to invoice` naik jika barangnya belum difakturkan |
| Penerimaan barang | `Qty on hand` naik. `Qty to receive` turun, atau `Qty awaiting invoice` naik jika barangnya belum difakturkan |
| Pemindahan persediaan | `Qty on hand` berpindah antarlokasi |

Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Bank dan kas

### Penerimaan

| | Akun |
|---|---|
| Dr | Akun bank atau kas (di dalam `Cash & cash equivalents`), sebesar total |
| Cr | Akun baris, sebesar jumlah neto setiap baris |
| Cr | Akun kode pajak (biasanya `Tax payable`), sebesar pajak setiap baris |

Pengaruh tambahan:

- Baris yang memuat item persediaan adalah penjualan tunai: baris itu juga memposting pasangan biaya pokok penjualan yang ditunjukkan pada bagian Faktur penjualan, serta mengurangi `Qty on hand` dan `Qty owned`.
- Baris tanpa akun diposting ke `Suspense`.
- Dengan `Fixed total`, selisih antara total dan baris-barisnya diposting ke `Suspense`.

### Pembayaran

| | Akun |
|---|---|
| Dr | Akun baris, sebesar jumlah neto setiap baris |
| Dr | Akun kode pajak, sebesar pajak setiap baris |
| Cr | Akun bank atau kas, sebesar total |

Baris yang memuat item persediaan mendebit `Inventory on hand` serta menambah `Qty on hand` dan `Qty owned`.

### Transfer antar akun

| | Akun |
|---|---|
| Dr | Akun bank yang menerima |
| Cr | Akun bank yang membayar |

Kedua akun bank diposting secara langsung. Akun `Inter Account Transfers` hanya dipakai ketika transfer dicatat sebagai pembayaran dan penerimaan terpisah yang masing-masing diarahkan ke akun itu: lihat [Transfer antar akun](/banking/transfers/).

### Rekonsiliasi bank

Tidak memposting apa pun. Rekonsiliasi membandingkan saldo rekening koran dengan transaksi yang sudah dikliring.

## Penjualan

### Faktur penjualan

| | Akun |
|---|---|
| Dr | `Accounts receivable` (pelanggan, faktur ini), sebesar total |
| Cr | Akun baris, sebesar jumlah neto setiap baris. Untuk item persediaan: `Inventory - sales`, atau akun pendapatan kustom barang itu |
| Cr | Akun kode pajak, sebesar pajak |

Untuk setiap baris yang memuat item persediaan, sebagai tambahan:

| | Akun | Jumlah |
|---|---|---|
| Dr | `Inventory - cost`, atau akun beban kustom barang itu | Kuantitas × biaya satuan barang pada tanggal faktur |
| Cr | `Inventory on hand` | Sama |

Opsi:

| Opsi | Posting |
|---|---|
| `Rounding` | Selisih pembulatan ke `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (pelanggan), Cr `Accounts receivable`, sebesar jumlah yang dipotong |

Kuantitas: `Qty owned` turun. `Qty to deliver` naik, atau `Qty on hand` turun jika `Also acts as delivery note` dicentang. Jika barangnya dikirim sebelum faktur, `Qty to invoice` turun dan `Qty to deliver` tidak berubah.

### Nota kredit

Kebalikan dari faktur penjualan.

| | Akun |
|---|---|
| Dr | Akun baris, jumlah neto |
| Dr | Akun kode pajak, pajak |
| Cr | `Accounts receivable` (pelanggan; faktur yang dipilih, atau dicocokkan otomatis) |

Untuk item persediaan: Dr `Inventory on hand`, Cr `Inventory - cost`, dengan biaya satuan pada tanggal nota kredit.

### Denda keterlambatan pembayaran

| | Akun |
|---|---|
| Dr | `Accounts receivable` (pelanggan, faktur yang bersangkutan) |
| Cr | `Late payment fees` |

### Waktu yang dapat ditagihkan

| Kapan | Dr | Cr |
|---|---|---|
| Dicatat | `Billable time` (pelanggan) | `Billable time - movement` |
| Difakturkan, pada tanggal faktur | `Billable time - movement` | `Billable time` (pelanggan) |
| | (dan baris faktur mengkredit `Billable time - invoiced`) | |
| Dihapuskan, pada tanggal penghapusan | `Billable time - movement` | `Billable time` (pelanggan) |

### Bukti potong pajak penghasilan

| | Akun |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (pelanggan) |

## Pembelian

### Faktur pembelian

| | Akun |
|---|---|
| Dr | Akun baris, jumlah neto. Untuk item persediaan: `Inventory on hand` |
| Dr | Akun kode pajak, pajak |
| Cr | `Accounts payable` (pemasok, faktur ini), sebesar total |

Opsi:

| Opsi | Posting |
|---|---|
| `Freight-in` | Jumlah ongkos kirim ditambahkan ke baris-baris persediaan sebanding dengan nilainya |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (pemasok) |

Kuantitas: `Qty owned` naik. `Qty to receive` naik, atau `Qty on hand` naik jika `Also acts as goods receipt` dicentang. Jika barangnya diterima sebelum faktur, `Qty awaiting invoice` turun dan `Qty to receive` tidak berubah.

### Nota debit

Kebalikan dari faktur pembelian: Dr `Accounts payable`; Cr akun baris atau `Inventory on hand`; Cr pajak.

### Klaim pengeluaran

| | Akun |
|---|---|
| Dr | Akun baris, jumlah neto |
| Dr | Akun kode pajak, pajak |
| Cr | Bergantung pada `Paid by`: pegawai → `Employee clearing account`; akun modal → `Capital Accounts`; pembayar klaim pengeluaran → `Expense claims` |

## Penggajian

### Slip gaji

| | Akun | Jumlah |
|---|---|---|
| Dr | Akun beban setiap komponen pendapatan | Pendapatan |
| Cr | Akun setiap komponen potongan | Potongan |
| Cr | `Employee clearing account` (pegawai) | Penghasilan neto = pendapatan − potongan |
| Dr | Akun beban setiap komponen kontribusi | Kontribusi |
| Cr | Akun kewajiban setiap komponen kontribusi | Kontribusi |

## Aset

### Entri penyusutan

| | Akun |
|---|---|
| Dr | `Fixed assets - depreciation`, atau akun beban kustom aset itu |
| Cr | `Fixed assets, accumulated depreciation` (aset) |

### Entri amortisasi

| | Akun |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (aset) |

### Pelepasan aset tetap atau aset tak berwujud

Bukan dokumen: pelepasan terjadi karena kotak centang pelepasan pada aset dicentang. Pada tanggal pelepasan:

| | Akun | Jumlah |
|---|---|---|
| Dr | Akumulasi penyusutan (aset) | Akumulasi penyusutan |
| Dr | `Fixed assets - loss on disposal`, atau akun yang dipilih | Nilai buku |
| Cr | `Fixed assets, at cost` (aset) | Harga perolehan |

Hasil penjualan yang dicatat terhadap harga perolehan aset itu, dengan tanggal pada atau sebelum tanggal pelepasan, mengurangi jumlah yang masuk ke kerugian pelepasan. Lihat [Aset tetap](/assets/fixed-assets/).

## Persediaan

### Penghapusan persediaan

| | Akun | Jumlah |
|---|---|---|
| Dr | Akun penghapusan yang dipilih (bawaan: akun beban penghapusan persediaan) | Kuantitas × biaya satuan pada tanggal itu |
| Cr | `Inventory on hand` | Sama |

### Pesanan produksi

| | Akun | Jumlah |
|---|---|---|
| Cr | `Inventory on hand`, untuk setiap bahan | Kuantitas × biaya satuan |
| Cr | Setiap akun biaya bukan persediaan yang ditambahkan | Jumlah yang dimasukkan |
| Dr | `Inventory on hand`, untuk barang jadi | Total dari semua baris di atas |

### Biaya satuan

Setiap “biaya satuan” di atas adalah entri barang itu di `Settings` → `Inventory Unit Costs` dengan tanggal paling akhir yang jatuh pada atau sebelum tanggal transaksi. Jika tidak ada entri, biayanya nol. Lihat [Penetapan biaya persediaan](/inventory/costing/).

## Entri jurnal

Persis debit dan kredit yang dimasukkan, ditambah baris pajak jika kode pajak dipakai. Selisih yang membuat jurnal tidak seimbang diposting ke `Suspense`.

## Saldo awal

Setiap saldo awal diposting ke akunnya sendiri dan sisi lawannya diambil dari `Retained earnings`. Saldo awal mendahului semua transaksi bertanggal. Lihat [Saldo awal](/accountants/starting-balances/).

## Pajak

| Pada baris | Posting |
|---|---|
| Jumlah belum termasuk pajak | Jumlah neto ke akun baris; pajak ditambahkan dan diposting ke akun kode pajak |
| Jumlah sudah termasuk pajak | Pajak = jumlah ÷ (100 + tarif) × tarif, dikeluarkan dari jumlah itu; sisanya ke akun baris |
| Kode `Reverse charged` | Pajak diposting dua kali, sebagai debit dan sebagai kredit, sehingga hasil bersihnya nol |
| Kode `Pass-through (100%)` | Seluruh jumlah baris ke akun kode pajak |
| Kode dengan beberapa tarif | Setiap komponen ke akunnya masing-masing |

## Ayat yang ditambahkan Manager saat menyusun laporan

Ayat-ayat ini tidak disimpan dan tidak terikat pada dokumen. Semuanya dihitung setiap kali sebuah laporan dijalankan.

| Ayat | Fungsinya | Lihat |
|---|---|---|
| Laba ke ekuitas | Setiap posting ke akun pendapatan atau beban juga diperhitungkan dalam `Retained earnings` di neraca | [Akhir tahun](/accountants/year-end/) |
| Revaluasi valuta asing | Menyajikan kembali setiap saldo valuta asing dengan kurs terakhir pada atau sebelum tanggal laporan; selisihnya ke `Foreign exchange gains (losses)` | [Keuntungan dan kerugian selisih kurs](/currencies/gains-and-losses/) |
| Revaluasi investasi | Menyajikan kembali setiap investasi sebesar kuantitas × harga pasar terakhir; selisihnya ke `Investment gains (losses)` | [Investasi](/assets/investments/) |
| Persediaan negatif | Memindahkan nilai barang yang kuantitas dimilikinya nol atau negatif dari `Inventory on hand` ke `Negative inventory clearing` | [Masalah persediaan](/inventory/troubleshooting/) |
| Pencocokan faktur otomatis | Memperhitungkan penerimaan, pembayaran, dan kredit yang tidak menyebut faktur dengan faktur-faktur menurut urutan tanggal jatuh tempo | [Menerima pembayaran](/sales/getting-paid/) |
| Basis kas | Ketika laporan memakai `Cash basis`: mengeluarkan bagian yang belum dibayar dari pendapatan, beban, dan pajak setiap faktur | [Laba bukan kas](/concepts/profit-vs-cash/) |
| Pinjaman antardivisi | Menyeimbangkan setiap divisi ketika sebuah transaksi melibatkan lebih dari satu divisi | [Divisi dan proyek](/accountants/divisions-and-projects/) |

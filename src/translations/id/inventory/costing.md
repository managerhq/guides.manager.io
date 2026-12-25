---
title: "Penetapan biaya persediaan"
description: "Cara Manager menghitung biaya perolehan barang yang Anda jual. Biaya rata-rata, biaya satuan, dan Koreksi Biaya Persediaan yang perlu Anda jalankan."
sourceHash: "88594c6d35e8"
---
Saat Anda menjual sebuah item, Manager perlu mengetahui berapa biaya perolehan item itu agar dapat menampilkan labanya. Jika Anda membeli item yang sama dengan harga yang berbeda-beda dari waktu ke waktu, harga mana yang berlaku?

## Biaya rata-rata

Manager menggunakan **rata-rata tertimbang bergerak**. Semua unit suatu item diperlakukan sebagai satu kumpulan. Setiap pembelian menambahkan kuantitas dan biayanya ke kumpulan itu. Biaya satu unit adalah total biaya kumpulan dibagi kuantitasnya. Setiap penjualan mengeluarkan unit dengan biaya rata-rata tersebut.

::: example
Anda membeli 10 unit seharga 5.00, lalu 10 unit seharga 7.00. Anda memiliki 20 unit dengan biaya 120.00, sehingga rata-ratanya 6.00. Anda menjual 8 unit: biayanya 48.00. Anda masih memiliki 12 unit dengan biaya 6.00 per unit, senilai 72.00.
:::

Cobalah. Beli dengan harga yang berbeda-beda, lalu jual, dan perhatikan rata-ratanya.

<div data-widget="average-cost"></div>

Hal-hal yang perlu diperhatikan:

- Pembelian dengan harga baru menggeser rata-rata untuk seluruh stok.
- Penjualan tidak menggeser rata-rata.
- Harga jual tidak ada hubungannya dengan biaya.

## Tempat Manager menyimpan biaya: biaya satuan

Manager menyimpan biaya per unit setiap item sebagai daftar bertanggal, di `Settings` → `Inventory Unit Costs`. Setiap entri memiliki `Date`, `Inventory Item`, dan `Unit cost` dalam mata uang dasar Anda.

Saat Anda menjual sebuah item, menghapuskannya, atau memakainya dalam produksi, Manager mencari biaya satuan item itu **pada atau sebelum tanggal transaksi** dan memakai yang paling baru. Sebuah entri tetap berlaku sampai digantikan oleh entri bertanggal lebih baru.

| Jika | Maka |
|---|---|
| Item memiliki biaya satuan pada atau sebelum tanggal penjualan | Biaya penjualan = kuantitas × biaya satuan tersebut |
| Item sama sekali tidak memiliki biaya satuan | Biaya penjualan = nol. Kuantitas tetap bergerak. Laba Anda tercatat terlalu tinggi sampai Anda memperbaikinya |

## Koreksi Biaya Persediaan

Biaya satuan **tidak** diperbarui secara otomatis setiap kali Anda membeli. Anda memperbaruinya dengan menjalankan `Inventory Cost Correction`.

Fitur ini membaca setiap pembelian, penjualan, penghapusan, dan pesanan produksi untuk setiap item menurut urutan tanggal, menghitung rata-rata bergerak di setiap titik, lalu membandingkan hasilnya dengan biaya satuan yang sudah ada. Setelah itu, fitur ini menampilkan perubahan yang diusulkannya.

### Menjalankannya

1. Buka `Settings` → `Inventory Unit Costs` dan klik `Inventory Cost Correction`. Atau, pada tab `Inventory Items`, klik `Recalculate` di atas kolom `Total cost`.
2. Manager menampilkan daftar biaya satuan yang akan dibuat, diperbarui, atau dihapusnya, item demi item.
3. Biarkan yang Anda setujui tetap tercentang dan klik `Apply Changes`.

Laporan Anda langsung berubah: biaya pokok penjualan, laba, dan nilai stok semuanya memakai biaya satuan yang baru.

### Kapan menjalankannya

- Sebelum Anda melihat laba suatu periode: setidaknya sebulan sekali.
- Setelah memasukkan atau mengoreksi pembelian bertanggal lampau.
- Setelah memasukkan pesanan produksi.
- Pada akhir tahun, sebelum mengunci periode.

### Mengapa tidak otomatis

Perubahan pada satu pembelian dapat mengubah biaya setiap penjualan item itu sesudahnya, dan biaya semua barang yang diproduksi darinya. Jika hal itu dilakukan diam-diam setiap kali Anda menyimpan dokumen, angka-angka masa lalu akan berubah tanpa peringatan. Dengan menjalankannya sendiri, Anda yang menentukan kapan angka-angka itu berubah.

Fitur ini mematuhi [tanggal penguncian](/accountants/lock-date/): biaya satuan dalam periode yang terkunci tidak diubah.

### Anda juga dapat mengisi biaya satuan secara manual

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Berguna untuk penetapan biaya standar, atau untuk memberi sebuah item biaya pertamanya pada hari Anda mulai.

## Contoh yang sama dengan tanggal

| Tanggal | Dokumen | Kuantitas | Nilai | Kuantitas yang dimiliki | Total biaya | Rata-rata |
|---|---|--:|--:|--:|--:|--:|
| 1 Mar | Faktur pembelian, 10 unit seharga 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 Mar | Faktur pembelian, 10 unit seharga 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 Mar | Faktur penjualan, 8 unit seharga 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` membuat satu biaya satuan untuk item tersebut: 15 Maret, 6.00. Penjualan pada 15 Maret kemudian dibukukan sebagai berikut:

| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang | 96.00 | |
| Penjualan Barang Dagang | | 96.00 |
| Harga Pokok Persediaan | 48.00 | |
| Persediaan Barang | | 48.00 |

Sebelum Anda menjalankannya, item itu tidak memiliki biaya satuan dan dua baris terakhir bernilai nol.

## Apa saja yang masuk ke dalam biaya

| Dokumen | Pengaruh pada biaya |
|---|---|
| Faktur pembelian, pembayaran, atau klaim pengeluaran yang memuat item | Menambahkan jumlah baris, yang dikonversi ke mata uang dasar dengan kurs dokumen, ke `Inventory on hand` |
| `Freight-in` pada faktur pembelian | Menambahkan ongkos kirim, bea masuk, dan biaya sejenis ke item persediaan pada faktur itu, dibagi secara proporsional menurut nilai setiap baris |
| Baris pembelian yang memuat item dengan `Qty` kosong | Menambahkan jumlahnya ke nilai item tanpa mengubah kuantitas. Lihat [Ongkos kirim yang ditagih pihak lain](#freight-billed-by-someone-else) |
| Nota debit | Mengeluarkan jumlah yang diretur |
| Pesanan produksi | Biaya barang jadi adalah bahan yang dipakai ditambah biaya lain yang Anda tambahkan. Lihat [Kit dan pesanan produksi](/inventory/kits-and-production/) |
| Saldo awal | Kuantitas yang dimiliki × biaya rata-rata yang Anda masukkan |

Pajak yang dapat Anda klaim kembali bukan bagian dari biaya.

### Contoh Ongkos Kirim

Sebuah faktur pembelian memiliki dua baris: item A senilai 600 dan item B senilai 400. Ongkos kirimnya 100. Centang `Freight-in` dan tambahkan baris senilai 100.

- Biaya item A menjadi 600 + 60 = 660.
- Biaya item B menjadi 400 + 40 = 440.

### Ongkos kirim yang ditagih pihak lain

`Freight-in` hanya berfungsi jika ongkos kirim berada pada faktur pembelian yang sama dengan barangnya. Sering kali tidak demikian: perusahaan ekspedisi, pengurus jasa kepabeanan, atau kantor bea cukai menagih Anda secara terpisah, atau Anda membayar mereka di tempat.

Tambahkan sendiri biaya tersebut ke item. Pada faktur pembelian atau pembayaran untuk ongkos kirim itu:

1. Tambahkan satu baris dan pilih item persediaan yang menanggung biaya tersebut.
2. Hapus isi kolom isian `Qty` sehingga kosong.
3. Masukkan biayanya sebagai jumlah dan jelaskan biaya apa itu di deskripsi.

Jumlah itu ditambahkan ke nilai item di `Inventory on hand`. Kuantitasnya tidak berubah, sehingga biaya rata-rata item naik. Tambahkan satu baris untuk setiap item yang ikut menanggung biaya tersebut.

::: example
Anda membeli 100 unit seharga 4.00 dari seorang pemasok. Sebuah perusahaan kurir menagih Anda 20.00 untuk mengantarkannya. Pada faktur kurir, tambahkan satu baris dengan item itu, tanpa kuantitas, dan 20.00. Item itu kini berisi 100 unit dengan biaya 420.00: rata-rata 4.20.
:::

Baris semacam ini juga dapat dipakai pada faktur pemasok itu sendiri, sebagai pengganti `Freight-in`, jika biaya tidak semestinya dibagi secara proporsional menurut nilai. Item yang berat dan murah mungkin pantas menanggung ongkos kirim lebih besar daripada item yang ringan dan mahal. Anda yang menentukan pembagiannya.

Kedua dokumen boleh memiliki tanggal yang berbeda. Biaya tambahan itu diperhitungkan sejak tanggal dokumen ongkos kirim. Setelah itu, jalankan `Inventory Cost Correction`.

## Kapan biaya diakui

Biaya pokok penjualan dicatat pada **tanggal faktur** (atau tanggal penerimaan, untuk penjualan tunai), bukan pada tanggal pengiriman. Pendapatan dan biayanya jatuh pada periode yang sama.

## Saldo awal juga memerlukan biaya satuan

Saldo awal menetapkan kuantitas dan nilai yang menjadi titik awal Anda. Saldo awal tidak membuat biaya satuan. Setelah memasukkan saldo awal, jalankan `Inventory Cost Correction` begitu Anda sudah memiliki beberapa transaksi, atau tambahkan biaya satuan untuk setiap item dengan tanggal mulai Anda, sebesar biaya rata-rata awalnya.

## Kolom isian Metode valuasi

Setiap item memiliki `Valuation method` dengan pilihan `First in, first out`, `Weighted average cost`, dan `Manual`. Kolom ini mencatat metode yang Anda gunakan untuk item tersebut dan dapat ditampilkan sebagai kolom daftar. `Inventory Cost Correction` menghitung rata-rata tertimbang bergerak.

Laporan `Inventory Costing Calculation Worksheet` dapat menilai stok akhir Anda pada suatu tanggal dengan metode masuk pertama, keluar pertama atau rata-rata tertimbang. Laporan ini adalah alat bantu hitung dan tidak mengubah akun Anda.

## Untuk akuntan

::: accountant
- Sistemnya perpetual. Pembelian dikapitalisasi ke akun pengontrol persediaan; biaya pokok penjualan dibebankan pada tanggal penjualan sebesar biaya satuan bertanggal.
- Biaya satuan adalah deret waktu data induk, bukan lapisan di tingkat transaksi. Mengubah atau menghapus catatan biaya satuan menghitung ulang biaya setiap arus keluar dalam rentang berlakunya.
- Koreksi menelusuri setiap item secara kronologis, menyimpan kuantitas dan nilai berjalan, menetapkan biaya satuan pada setiap hari yang memiliki arus keluar sebesar nilai ÷ kuantitas, dan menggabungkan biaya berurutan yang sama. Prosesnya diulang sampai rantai pesanan produksi konvergen.
- Arus keluar yang membuat kuantitas turun di bawah nol baru dihitung biayanya setelah arus masuk berikutnya mengembalikan kuantitas ke angka non-negatif.
- Pada saat laporan dibuat, setiap item dengan kuantitas yang dimiliki nol atau negatif dan masih memiliki nilai sisa, nilainya dipindahkan ke `Negative inventory clearing`. Lihat [Masalah persediaan](/inventory/troubleshooting/).
- `Inventory Value Summary` harus sama dengan akun pengontrol persediaan di neraca.
:::

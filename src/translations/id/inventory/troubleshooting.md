---
title: "Masalah persediaan dan cara mengatasinya"
navTitle: "Masalah persediaan"
description: "Kuantitas negatif, biaya pokok penjualan nol, saldo di Penyelesaian persediaan negatif, dan kuantitas yang tidak pernah berkurang."
sourceHash: "2d39c5898243"
---
Sebagian besar masalah persediaan berasal dari salah satu dari tiga penyebab: dokumen dimasukkan dengan urutan yang salah, kotak centang “buat juga sebagai”, atau biaya satuan yang tidak mutakhir. Halaman ini memuat gejala-gejalanya dan cara mengatasi masing-masing.

## Kuantitas yang tersedia tidak pernah berkurang (atau tidak pernah bertambah)

**Gejala.** Anda sudah berbulan-bulan menjual dan `Qty on hand` tidak berubah. `Qty to deliver` besar.

**Penyebab.** `Also acts as delivery note` tidak dicentang pada faktur penjualan Anda, dan Anda tidak memasukkan surat jalan. Versi di sisi pembelian: `Qty to receive` besar karena `Also acts as goods receipt` tidak dicentang pada faktur pembelian.

**Solusi.**

1. Untuk selanjutnya, centang kotak itu di `Form Defaults` pada tab `Sales Invoices` dan `Purchase Invoices`.
2. Untuk faktur yang sudah ada, gunakan `Batch Update` pada tab-tab itu untuk mencentang kotak tersebut pada semua faktur sekaligus. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

Lihat [Kuantitas yang dicatat Manager](/inventory/quantities/).

## Biaya pokok penjualan nol, atau laba tampak terlalu tinggi

**Gejala.** `Inventory - cost` nol atau jauh terlalu rendah. `Inventory Profit Margin` menampilkan margin mendekati 100%.

**Penyebab.** Item tidak memiliki biaya satuan, atau biaya satuannya tidak mutakhir.

**Solusi.** Jalankan `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, lalu `Apply Changes`. Lihat [Penetapan biaya persediaan](/inventory/costing/).

## Kuantitas yang dimiliki atau Kuantitas yang tersedia bernilai negatif

**Gejala.** Suatu kuantitas berada di bawah nol, ditampilkan dengan warna merah.

**Penyebab.** Menurut catatan Anda, Anda menjual atau mengirim lebih banyak daripada yang pernah Anda beli atau terima. Manager mengizinkan hal ini, karena dalam praktik penjualan sering dimasukkan sebelum pembelian. Alasan yang lazim:

| Alasan | Solusi |
|---|---|
| Pembelian belum dimasukkan | Masukkan pembelian itu |
| Pembelian bertanggal setelah penjualan | Koreksi tanggalnya |
| Pembelian dimasukkan pada item lain | Sunting pembelian itu dan pilih item yang benar |
| Sebuah penjualan dimasukkan dua kali | Hapus duplikatnya |
| Sudah ada stok sebelum Anda mulai menggunakan Manager | Masukkan saldo awal untuk item itu |
| Satuan tidak cocok: dibeli per dus, dijual satuan | Gunakan satu satuan secara konsisten, atau konversikan dengan pesanan produksi |

Klik kuantitasnya untuk melihat transaksi menurut urutan tanggal dan menemukan kapan angkanya pertama kali menjadi negatif.

::: note Penjualan tunai atas barang yang belum Anda miliki
Penerimaan selalu langsung mengeluarkan barang dari rak. Jika Anda menerima pembayaran untuk barang yang stoknya habis, item itu menjadi negatif, dan tidak ada yang muncul di `Qty to deliver` untuk mengingatkan Anda bahwa pelanggan masih menunggu. Buat catatan sendiri tentang apa yang masih harus diserahkan. Atau catat penjualan itu sebagai faktur penjualan tanpa `Also acts as delivery note`, beserta penerimaan atas faktur tersebut: barangnya lalu muncul di `Qty to deliver` sampai Anda menyerahkannya.
:::

## Saldo di Penyelesaian persediaan negatif

**Gejala.** Akun bernama `Negative inventory clearing` menampilkan saldo pada tab `Summary`.

**Apa itu.** Jika kuantitas yang dimiliki suatu item nol atau negatif, tidak ada barang di rak yang dapat dinilai oleh `Inventory on hand`. Jumlah biaya yang masih melekat pada item itu ditampilkan di `Negative inventory clearing`, sehingga `Inventory on hand` hanya menampilkan nilai stok yang benar-benar Anda miliki.

Saldo di sana berarti: item-item ini memiliki kuantitas nol atau kurang, dan biayanya belum dibereskan.

**Solusi.**

1. Klik saldonya. Manager menampilkan daftar item yang terkait.
2. Atasi penyebabnya: biasanya pembelian yang belum dimasukkan atau terlambat, seperti pada tabel di atas.
3. Klik `Recalculate` untuk menjalankan `Inventory Cost Correction`.

Begitu item itu memiliki stok lagi dan biayanya dihitung ulang, saldo tersebut hilang dengan sendirinya.

Jika masih tersisa jumlah kecil untuk item yang tidak lagi Anda stok, layar yang sama memiliki tombol `New Journal Entry`. Tombol ini menyiapkan jurnal yang memindahkan saldo terpilih ke `Inventory - cost`.

## Total biaya pada tab Persediaan Barang tidak cocok dengan neraca

**Periksa.**

- `Negative inventory clearing`: jumlah di sana tidak termasuk dalam `Inventory on hand`.
- Akun pengontrol kustom: item yang ditetapkan ke akun pengontrol lain berada di baris neraca yang berbeda.
- Tanggal: tab menampilkan posisi hari ini; neraca Anda mungkin untuk tanggal lain.

`Reports` → `Inventory Value Summary` merekonsiliasi nilai awal, mutasi, dan nilai akhir setiap item.

## Biaya rata-rata sebuah item tampak salah

Klik `Total cost` atau `Qty owned` item itu untuk menampilkan setiap transaksi beserta jumlahnya.

| Yang Anda lihat | Arti |
|---|---|
| Pembelian dengan kuantitas tetapi tanpa jumlah, atau dengan jumlah tetapi tanpa kuantitas | Baris yang salah dimasukkan. Sunting dokumennya |
| Pembelian dalam mata uang asing dengan nilai yang janggal | Kurs pada faktur itu salah |
| Faktur pembelian dengan harga termasuk pajak dan tanpa kode pajak | Pajak ikut masuk ke dalam biaya |
| Penjualan yang biayanya dihitung dengan biaya satuan sangat berbeda pada tanggal yang berdekatan | Biaya satuan dimasukkan secara manual, atau koreksi sudah terlalu lama tidak dijalankan. Jalankan `Inventory Cost Correction` |

## Saya mengubah pembelian lama dan biaya pokok penjualan tidak berubah

Biaya satuan hanya diperbarui saat Anda menjalankan `Inventory Cost Correction`. Jalankan fitur itu.

Jika periodenya terkunci, biaya satuan di dalamnya tidak akan diubah. Lihat [Tanggal penguncian](/accountants/lock-date/).

## Saya tidak dapat menghapus item persediaan

Item itu dipakai pada setidaknya satu dokumen. Manager menampilkan daftarnya. Sebagai gantinya, centang `Inactive` pada item itu: item hilang dari daftar dan riwayatnya tetap tersimpan.

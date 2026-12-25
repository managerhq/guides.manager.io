---
title: "Kit dan pesanan produksi"
description: "Jual beberapa item sebagai satu paket, dan ubah bahan menjadi barang jadi."
sourceHash: "874ed90b192b"
---
Ada dua fitur untuk item yang terdiri atas item-item lain. Perbedaannya hanya satu: **kit** itu sendiri tidak pernah ada dalam stok, sedangkan **pesanan produksi** menghasilkan item baru yang ada dalam stok.

| | Kit persediaan | Pesanan produksi |
|---|---|---|
| Apa itu | Paket yang dijual sebagai satu baris | Catatan pembuatan suatu barang |
| Memiliki kuantitas stok sendiri | Tidak | Ya: barang jadinya |
| Kapan komponen keluar dari stok | Pada saat penjualan | Pada saat produksi |
| Cocok untuk | Paket hadiah, paket perdana, paket yang baru dirakit saat dijual | Manufaktur, perakitan untuk stok, pengemasan ulang |

## Kit persediaan

### Membuat kit

Buka `Settings` → `Inventory Kits`, lalu klik `New Inventory Kit`.

| Kolom isian | Yang diisi |
|---|---|
| `Item code`, `Item name` | Tampilan kit pada dokumen |
| `Unit Name` | Opsional |
| `Bill of materials` | Item persediaan dalam satu kit dan kuantitas masing-masing |
| Kolom isian `Autofill` | Deskripsi, harga jual, dan kode pajak bawaan |
| `Custom income account` | Jika penjualan kit perlu dicatat ke akun selain `Inventory - sales` |

### Menjual kit

Pilih kit di kolom `Item` pada faktur, pesanan, atau penawaran penjualan. Pelanggan melihat satu baris dengan satu harga.

Di balik layar, kuantitas setiap komponen berkurang sebesar kuantitasnya per kit dikalikan jumlah kit yang terjual, dan biaya setiap komponen masuk ke biaya pokok penjualan.

::: example
“Kit perdana kopi” berisi 1 penggiling dan 2 kantong biji kopi, dan dijual seharga 90. Anda menjual 3 kit.

- Pendapatan: 270.
- Stok: penggiling berkurang 3, kantong biji kopi berkurang 6.
- Biaya pokok penjualan: 3 × biaya satuan penggiling + 6 × biaya satuan biji kopi.
:::

Tidak ada langkah perakitan dan tidak ada yang perlu dihitung untuk kit itu sendiri.

## Pesanan produksi

Pesanan produksi menyatakan: “pada tanggal ini kami memakai bahan-bahan ini dan membuat item itu sebanyak sekian”.

### Penyiapan

1. Buat item persediaan untuk bahan-bahan dan untuk produk jadinya.
2. Aktifkan `Production Orders` melalui `Customize`.

### Mencatat produksi

Klik `New Production Order`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Kapan produksi selesai |
| `Reference` | Opsional |
| `Inventory Location` | Tempat produksi berlangsung. Bahan diambil dari lokasi ini, dan barang jadi dimasukkan ke lokasi ini |
| `Description` | Opsional |
| `Finished item`, `Qty` | Apa yang Anda buat dan berapa banyak |
| `Bill of materials` | Setiap bahan dan kuantitas **total** yang dipakai untuk seluruh batch, bukan per unit |
| `Add non-inventory cost into production` | Centang untuk menambahkan biaya yang bukan bahan. Setiap baris memiliki `Account` dan `Amount` |

### Pengaruhnya

- Kuantitas setiap bahan berkurang.
- Kuantitas barang jadi bertambah.
- Biaya bahan, sebesar biaya satuannya pada tanggal itu, ditambah biaya lain yang Anda tambahkan, menjadi biaya barang jadi.

::: example
Anda membuat 100 stoples selai dari 40 kg buah (biaya satuan 2.00), 30 kg gula (biaya satuan 1.00), dan 100 stoples (biaya satuan 0.50). Anda menambahkan biaya tenaga kerja 60.

| | Kuantitas | Biaya satuan | Biaya |
|---|--:|--:|--:|
| Buah | 40 | 2.00 | 80.00 |
| Gula | 30 | 1.00 | 30.00 |
| Stoples | 100 | 0.50 | 50.00 |
| Tenaga kerja (biaya tambahan) | | | 60.00 |
| **100 stoples selai** | | | **220.00** |

Biaya setiap stoples selai adalah 2.20.
:::

### Menambahkan tenaga kerja dan overhead

`Add non-inventory cost into production` memindahkan suatu jumlah dari akun lain ke dalam biaya barang jadi. Dalam contoh di atas, 60 dikreditkan ke akun yang Anda pilih, biasanya akun beban gaji Anda, dan menjadi bagian dari `Inventory on hand`. Biaya gaji itu kemudian sampai ke laporan laba rugi sebagai biaya pokok penjualan saat selai terjual, bukan sebagai gaji saat dibayarkan.

### Jalankan Koreksi Biaya Persediaan setelahnya

Biaya barang jadi bergantung pada biaya satuan bahan-bahannya, dan biaya satuan barang jadi itu sendiri ditetapkan oleh `Inventory Cost Correction`. Jalankan fitur itu setelah memasukkan pesanan produksi. Fitur ini menangani produksi berantai, yaitu ketika hasil satu pesanan produksi menjadi bahan pesanan produksi lain. Lihat [Penetapan biaya persediaan](/inventory/costing/).

### Perbaikan dan peningkatan pada item dalam stok

Pesanan produksi juga dapat menambahkan biaya ke item yang sudah Anda miliki, tanpa menambah jumlahnya. Masukkan item itu sebagai `Finished item` dengan `Qty` 0. Cantumkan suku cadang yang dipakai di `Bill of materials` dan tambahkan tenaga kerja dengan `Add non-inventory cost into production`.

Suku cadang keluar dari stok. Biayanya, beserta tenaga kerja, ditambahkan ke nilai barang jadi. Kuantitasnya tetap sama, sehingga biaya rata-ratanya naik.

::: example
Sebuah dealer mobil mencatat setiap mobil yang dijual sebagai item persediaan, begitu pula suku cadangnya. Sebelum menjual sebuah mobil bekas, bengkel memasang dua ban baru dari stok dan menghabiskan 80 untuk tenaga kerja. Pesanan produksinya memuat mobil itu sebagai barang jadi dengan kuantitas 0, dua ban dalam daftar kebutuhan material, dan biaya tambahan 80. Ban keluar dari stok, dan biaya mobil naik sebesar biaya ban ditambah 80. Saat mobil terjual, seluruh biaya itu menjadi biaya pokok penjualan.
:::

### Yang perlu diketahui

- Produksi dicatat dalam satu langkah. Tidak ada tahap “barang dalam proses” tersendiri: masukkan pesanan produksi saat barang sudah jadi.
- Jika bahan yang benar-benar dipakai berbeda dari resepnya, masukkan apa yang benar-benar dipakai.
- Untuk mengemas ulang, misalnya membagi karung 25 kg menjadi kantong 1 kg, gunakan pesanan produksi: bahannya 1 karung dan barang jadinya 25 kantong.

## Mana yang sebaiknya saya gunakan?

- Anda menyimpan barang jadi di rak dan ingin mengetahui jumlahnya: pesanan produksi.
- Anda baru menyusun paketnya saat dipesan: kit.

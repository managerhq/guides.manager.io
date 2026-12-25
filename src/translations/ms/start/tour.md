---
title: "Kenali selok-belok Manager"
description: "Bahagian-bahagian skrin, dan butang yang berfungsi dengan cara yang sama pada setiap tab."
sourceHash: "026399421cb0"
---
Manager kelihatan sama pada setiap skrin. Sebaik sahaja anda tahu cara satu tab berfungsi, anda tahu kesemuanya.

## Skrin Perniagaan

Ini skrin yang pertama. Skrin ini menyenaraikan perniagaan anda. Klik sesuatu nama untuk membukanya.

Di bahagian atas:

| Item | Kegunaannya |
|---|---|
| `Businesses` | Kembali ke senarai perniagaan |
| `Users` | Orang yang boleh log masuk (edisi pelayan dan edisi awan) |
| `Extensions` | Tambahan, termasuk persediaan cukai khusus mengikut negara |
| `Support` | Tempat mendapatkan bantuan |

Bar atas juga mempunyai suis bahasa dan suis mod gelap. Pada edisi pelayan dan edisi awan, bar itu menunjukkan nama anda dan `Logout`.

## Di dalam sesebuah perniagaan

| Bahagian skrin | Kandungannya |
|---|---|
| Kiri atas | Nama perniagaan, dengan `Rename` |
| Kanan atas | `Backup`, `History`, `Emails`, dan `Attachments` setelah anda mempunyai lampiran |
| Sebelah kiri | Tab-tab. Nombor di sebelah sesuatu tab ialah bilangan rekod di dalamnya |
| Di bawah tab | `Customize`, yang menghidupkan dan mematikan tab |
| Sebelah kanan | Tab yang sedang anda kerjakan |
| Bahagian bawah setiap skrin | Versi Manager yang anda gunakan, dalam warna kelabu |

Dua ikon kecil terletak pada baris di atas tab yang sedang anda kerjakan:

| Ikon | Fungsinya |
|---|---|
| Tiga garisan | Mengecilkan tab di sebelah kiri menjadi ikon, untuk memberi lebih ruang pada skrin yang kecil. Halakan penuding pada sesuatu ikon untuk melihat nama tabnya. Klik garisan itu sekali lagi untuk memaparkan semula nama-nama tab |
| Topeng | Mengaburkan angka pada `Summary` dan dalam senarai, untuk keadaan apabila orang lain boleh melihat skrin anda: pelanggan di kaunter, pelawat di meja anda. Satu sepanduk memaparkan `Obscure mode is on. Financial figures are concealed.` Halakan penuding pada sesuatu angka untuk membaca angka itu sahaja. Borang, paparan dan laporan tidak dikaburkan |

Kedua-dua pilihan ini diingat oleh pelayar anda, bukan disimpan dalam perniagaan.

## Tab ialah senarai

Klik tab seperti `Customers` dan anda mendapat satu senarai. Setiap senarai berfungsi dengan cara yang sama.

| Kawalan | Di mana | Fungsinya |
|---|---|---|
| `New Customer`, `New Receipt`, … | Kanan atas, berwarna biru | Membuka borang kosong untuk menambah rekod |
| `Search` | Kanan atas | Menyembunyikan baris yang tidak mengandungi apa yang anda taip |
| `Edit` | Di permulaan setiap baris | Membuka borang untuk mengubah rekod |
| `View` | Di permulaan setiap baris | Menunjukkan dokumen yang telah siap, sedia untuk dicetak atau dihantar melalui e-mel |
| Tajuk lajur | Bahagian atas senarai | Klik untuk mengisih |
| Angka berwarna biru | Di dalam senarai | Klik untuk melihat perinciannya |
| `Edit columns` | Kanan bawah | Pilih lajur yang ditunjukkan dalam senarai dan urutannya |
| `Form Defaults` | Kanan bawah | Tetapkan nilai permulaan bagi rekod baharu |
| `Batch Operations` | Kanan bawah | Cipta, ubah atau padam banyak rekod sekali gus |
| `Copy to clipboard` | Kanan bawah | Salin senarai supaya anda boleh menampalnya ke dalam hamparan |

Empat yang terakhir diterangkan dalam [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).

## Borang mencipta atau mengubah rekod

Borang mempunyai medan dari atas ke bawah dan butang di bahagian bawah.

| Butang | Fungsinya |
|---|---|
| `Create` | Menyimpan rekod baharu |
| `Create & add another` | Menyimpannya dan membuka borang kosong untuk rekod yang seterusnya |
| `Update` | Menyimpan perubahan pada rekod yang sedia ada |
| `Delete` | Memadam rekod itu. Manager bertanya `Are you sure?` terlebih dahulu |

Perkara yang perlu diketahui tentang borang:

- **Kotak semak mendedahkan lebih banyak medan.** Banyak ciri pilihan berbentuk kotak semak. Tandakan kotak itu dan medan untuk ciri tersebut akan muncul. Jika anda tidak menemui medan yang diterangkan dalam sesuatu panduan, cari kotak semak dengan nama itu.
- **Medan muncul hanya apabila boleh digunakan.** `Tax Code` hanya ditunjukkan selepas anda mencipta kod cukai. `Currency` hanya ditunjukkan selepas anda menambah mata wang asing. `Division` hanya ditunjukkan selepas anda mencipta bahagian.
- **Baris.** Dokumen seperti invois mempunyai baris. Klik `Add line` untuk menambah satu lagi.
- **Anda tidak boleh memadam sesuatu yang sedang digunakan.** Jika anda cuba memadam pelanggan yang mempunyai invois, Manager menolak dan menyenaraikan invois tersebut.

## Paparan menunjukkan dokumen yang telah siap

Klik `View` pada sesuatu baris untuk melihat dokumen itu seperti yang dilihat oleh pelanggan anda. Butang-butang di bahagian atas:

| Butang | Fungsinya |
|---|---|
| `Edit` | Kembali ke borang |
| `Clone` | Memulakan dokumen baharu daripada jenis yang sama dengan kandungan yang sama |
| `Copy to` | Memulakan dokumen daripada jenis yang lain berdasarkan dokumen ini. Contohnya, sebut harga jualan menjadi pesanan jualan, kemudian invois jualan |
| `Print` | Mencetaknya |
| `PDF` | Memuat turunnya sebagai fail PDF |
| `Email` | Menghantarnya melalui e-mel sebagai PDF. Ditunjukkan selepas anda menyediakan [e-mel](/customize/email/) |

Manager memastikan dokumen itu seringkas apa yang anda masukkan. Lajur yang tidak digunakan oleh mana-mana baris ditinggalkan: invois yang baris-barisnya tiada `Qty` dicetak tanpa lajur kuantiti dan harga unit.

Anda boleh melampirkan fail, seperti imbasan bil pembekal, pada mana-mana rekod dari skrin paparannya. Butang kecil `History` di bahagian bawah sesuatu paparan menyenaraikan setiap perubahan yang dibuat pada rekod itu. Lihat [Sejarah](/admin/history-and-updates/).

## Nombor biru ialah pautan

Hampir setiap jumlah dalam Manager boleh diklik. Pada tab `Summary`, klik sesuatu baki untuk melihat transaksi di dalamnya. Pada tab `Customers`, klik angka `Accounts receivable` seseorang pelanggan untuk melihat invois dan bayarannya. Ini dipanggil menelusur ke perincian, dan inilah cara terpantas untuk menjawab “dari mana datangnya angka ini?”.

## Tetapan

Tab `Settings` ialah sekumpulan jubin dalam susunan abjad. Jubin yang sudah anda gunakan berada di bahagian atas. Jubin yang belum anda gunakan dimalapkan, di bawah satu garisan. Sesetengah jubin hanya muncul selepas anda menghidupkan tab yang berkaitan dengannya: `Inventory Kits`, misalnya, memerlukan tab `Inventory Items`. Senarai penuhnya terdapat dalam [Setiap tetapan](/reference/settings/).

## Mendapatkan bantuan

- Cari dalam panduan ini menggunakan kotak di bahagian atas halaman ini.
- Tanya di [forum](https://forum.manager.io).

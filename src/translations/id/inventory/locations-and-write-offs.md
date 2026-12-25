---
title: "Lokasi, pemindahan, dan penghapusan"
description: "Catat stok di lebih dari satu tempat, pindahkan antartempat, dan catat stok yang hilang, rusak, atau terpakai."
sourceHash: "83c1ffe0bb75"
---
## Lokasi persediaan

Jika Anda menyimpan stok di lebih dari satu tempat, misalnya gudang dan toko, dua gudang, atau sebuah mobil boks, Manager dapat mencatat kuantitas yang tersedia di masing-masing tempat.

### Menyiapkan lokasi

Buka `Settings` → `Inventory Locations`. Selalu ada satu lokasi bawaan, yaitu lokasi default, yang dapat Anda ganti namanya. Klik `New Inventory Location` untuk menambahkan lokasi lain. Setiap lokasi memiliki `Name` dan `Code` yang opsional.

Saat Anda menambahkan lokasi-lokasi pertama, semua stok yang sudah Anda miliki berada di lokasi default. Hitung apa yang ada di mana, lalu pindahkan dengan [pemindahan persediaan](#inventory-transfers).

Jika Anda berhenti memakai suatu lokasi, sunting lokasi itu dan centang `Inactive`. Lokasi itu hilang dari daftar dan riwayatnya tetap tersimpan.

### Menggunakannya

Begitu Anda memiliki lebih dari satu lokasi, dokumen yang memindahkan barang secara fisik akan menanyakan lokasinya:

| Dokumen | Kolom isian |
|---|---|
| Penerimaan barang | `To` |
| Surat jalan | `From` |
| Faktur penjualan dengan `Also acts as delivery note` | `Inventory Location` |
| Faktur pembelian dengan `Also acts as goods receipt` | `Inventory Location` |
| Penerimaan, pembayaran, atau klaim pengeluaran yang memuat item persediaan | `Inventory Location` |
| Penghapusan persediaan, pesanan produksi | `Inventory Location` |

Jika Anda mengosongkannya, lokasi default yang dipakai.

### Melihat kuantitas per lokasi

- Klik `Qty on hand` sebuah item pada tab `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokasi hanya berlaku untuk `Qty on hand`. Kepemilikan dan biaya dicatat untuk item secara keseluruhan: biaya rata-ratanya sama di mana pun item itu berada.

## Pemindahan persediaan

Pemindahan menggeser stok dari satu lokasi ke lokasi lain. Pemindahan tidak mengubah berapa banyak yang Anda miliki atau berapa nilainya, dan tidak menyentuh akun Anda.

Aktifkan `Inventory Transfers` melalui `Customize`. Klik `New Inventory Transfer`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Kapan barang dipindahkan |
| `Reference` | Opsional |
| `From` | Lokasi asal barang |
| `To` | Lokasi tujuan barang |
| Baris | `Item`, `Qty` |

`Qty on hand` berkurang di satu lokasi dan bertambah di lokasi lain. Totalnya tidak berubah.

Pemindahan menggeser apa pun yang secara fisik ada di sana, baik yang masih Anda miliki maupun yang sudah Anda fakturkan kepada pelanggan.

## Penghapusan persediaan

Penghapusan mengeluarkan stok yang sudah tidak ada karena alasan selain penjualan:

- barang rusak, kedaluwarsa, atau dicuri,
- kekurangan yang ditemukan saat penghitungan stok,
- barang yang dipakai sendiri oleh bisnis, atau dibagikan sebagai sampel.

Aktifkan `Inventory Write-offs`. Klik `New Write-off`.

| Kolom isian | Yang diisi |
|---|---|
| `Date` | Kapan kehilangan terjadi atau ditemukan |
| `Reference` | Opsional |
| `Inventory Location` | Tempat stok itu berada |
| `Description` | Alasannya |
| Baris | `Inventory Item`, `Qty` |
| `Account` | Akun beban yang menanggung biayanya. Biarkan pada akun bawaan untuk kehilangan biasa |
| `Tax Code` | Jika aturan pajak Anda mewajibkan pajak atas barang yang diambil untuk dipakai sendiri |
| `Project`, `Division` | Jika Anda menggunakannya |

### Pengaruhnya

`Qty on hand` dan `Qty owned` berkurang. Biaya item, sebesar biaya satuannya pada tanggal itu, keluar dari `Inventory on hand`.

Menghapuskan 3 unit dengan biaya satuan 6.00:

| Akun | Debit | Kredit |
|---|--:|--:|
| Penghapusan Persediaan | 18.00 | |
| Persediaan Barang | | 18.00 |

### Memilih akun lain

| Situasi | Akun |
|---|---|
| Sampel yang dibagikan | Akun beban pemasaran |
| Barang yang dipakai di kantor | Akun beban yang sesuai |
| Stok yang dijadikan peralatan usaha | `Fixed assets, at cost`, lalu asetnya |
| Barang yang diambil pemilik | `Capital Accounts` → pemiliknya, sebagai pengambilan dana |

## Stok yang ditemukan: mencatat kelebihan

Kadang-kadang stok Anda lebih banyak daripada yang tertulis di catatan: penghitungan menemukan unit berlebih, pemasok mengirim lebih banyak daripada yang difakturkannya, atau barang yang sudah Anda hapuskan muncul kembali. Tidak ada tab untuk mencatat kelebihan. Gunakan entri jurnal.

1. `Journal Entries` → `New Journal Entry`.
2. Centang `Column` → `Item` dan `Column` → `Qty`.
3. Pada baris pertama, pilih item persediaannya. Akunnya menjadi `Inventory on hand`. Masukkan `Qty` yang ditemukan dan, sebagai `Debit`, nilai unit-unit tersebut.
4. Pada baris kedua, kreditkan jumlah yang sama ke akun yang Anda gunakan untuk penyesuaian stok. Akun yang menampung penghapusan Anda adalah pilihan yang lazim, agar keuntungan dan kerugian dari penghitungan saling mengimbangi di satu tempat.

Manager tidak menghitungkan nilainya untuk Anda. Anda yang memilihnya:

| Situasi | Nilai yang dipakai |
|---|---|
| Unit berlebih yang ditemukan saat penghitungan | Kuantitas × `Average cost` item saat ini. Rata-ratanya tetap sama |
| Barang yang sebelumnya dihapuskan dan muncul kembali | Jumlah penghapusan aslinya, sehingga penghapusan itu dibalik dengan tepat |
| Item yang sudah lama tidak dibeli | Kuantitas × harga pemasok saat ini, jika aturan akuntansi Anda mengizinkan |

Mencatat kelebihan 2 lampu dengan biaya rata-rata 196.06:

| Akun | Debit | Kredit |
|---|--:|--:|
| Persediaan Barang (Lampu meja, Kuantitas 2) | 392.12 | |
| Penghapusan Persediaan | | 392.12 |

Satu entri jurnal dapat mencatat kelebihan beberapa item: tambahkan satu baris debit untuk setiap item dan satu baris kredit untuk totalnya.

## Penghitungan stok

Hitung stok Anda secara teratur: setidaknya pada akhir tahun.

1. Tambahkan kolom `Qty on hand` ke daftar `Inventory Items`, lalu klik `Copy to clipboard` untuk menempelkannya ke spreadsheet sebagai lembar hitung.
2. Hitung.
3. Untuk setiap item yang hasil hitungnya **lebih rendah** daripada angka Manager, masukkan penghapusan sebesar selisihnya.
4. Untuk setiap item yang hasil hitungnya **lebih tinggi**, cari tahu dulu penyebabnya. Biasanya ada pembelian atau penerimaan barang yang belum dimasukkan, atau penjualan yang dimasukkan dua kali. Perbaiki hal itu. Jika Anda tidak menemukan penyebabnya, catat kelebihannya. Lihat [Stok yang ditemukan: mencatat kelebihan](#stock-you-find-writing-on).
5. Jalankan `Inventory Cost Correction`.

Untuk memasukkan banyak baris penghapusan sekaligus, gunakan `Batch Create`. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).

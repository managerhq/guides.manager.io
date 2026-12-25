---
title: "Laporan kustom dan pencarian lanjutan"
navTitle: "Laporan kustom"
description: "Susun laporan Anda sendiri dari buku besar, atau tampilan Anda sendiri atas daftar apa pun, dengan memilih kolom, filter, pengurutan, dan pengelompokan."
sourceHash: "1ab2f21e90d6"
---
Ketika tidak ada laporan bawaan yang menjawab pertanyaan Anda, Manager menyediakan dua alat untuk merancang sendiri. Keduanya memakai empat unsur penyusun yang sama:

| Unsur | Menentukan |
|---|---|
| `Select` | Kolom mana yang ditampilkan |
| `Where` | Baris mana yang disertakan |
| `Order by` | Cara mengurutkan |
| `Group by` | Dasar penjumlahan |

`Select` selalu ada. Tiga lainnya berupa kotak centang: centang salah satunya untuk menambahkan baris-barisnya.

| | Laporan kustom | Pencarian lanjutan |
|---|---|---|
| Bekerja pada | Transaksi buku besar: setiap posting di bisnis | Baris-baris satu tab, misalnya faktur penjualan atau pelanggan |
| Letaknya | `Reports` → `Custom Reports` | Menu tarik-turun di samping `Search` pada daftar apa pun |
| Cocok untuk | “Beban per pemasok”, “penjualan per proyek dan bulan” | “Faktur belum dibayar di atas 1,000”, “pelanggan di satu kota” |

## Pencarian lanjutan

Pencarian lanjutan adalah tampilan sebuah daftar yang disimpan.

### Membuatnya

1. Buka tabnya, misalnya `Sales Invoices`.
2. Buka menu tarik-turun di samping kotak `Search` lalu klik `New Advanced Query`.
3. Beri nama pada `Name`.
4. Di `Select`, pilih kolom-kolomnya.
5. Bila perlu, tambahkan syarat, pengurutan, dan pengelompokan.
6. Klik `Create`.

Pencarian itu disimpan untuk tab tersebut. Pilih dari menu tarik-turun yang sama setiap kali Anda memerlukannya.

### Syarat

Setiap syarat membandingkan sebuah kolom dengan suatu nilai: sama dengan, mengandung, lebih besar dari, kosong, dan seterusnya. Semua syarat harus terpenuhi agar sebuah baris ditampilkan.

### Pengelompokan

Kelompokkan menurut sebuah kolom untuk mendapatkan satu baris per nilai. Kolom angka dijumlahkan.

### Contoh

| Tab | Pencarian | Penyiapan |
|---|---|---|
| `Sales Invoices` | Lewat jatuh tempo per pelanggan | Syarat: `Status` adalah `Overdue`. Kelompokkan menurut `Customer`. Pilih `Customer`, `Balance due` |
| `Sales Invoices` | Faktur bulan ini | Syarat: `Issue date` berada dalam bulan ini. Urutkan menurut `Issue date` |
| `Payments` | Pembayaran kepada satu penerima | Syarat: `Payee` mengandung nama tersebut |
| `Inventory Items` | Barang yang perlu dipesan ulang | Syarat: `Qty to order` lebih besar dari 0. Pilih `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Pelanggan yang melampaui batas kreditnya | Syarat: `Available credit` kurang dari 0 |

Kolom kustom dapat dipakai sebagai kolom tampilan, syarat, dan dasar pengelompokan. Itulah alasan utama untuk menambahkannya: lihat [Kolom kustom](/customize/custom-fields/).

Gunakan `Copy to clipboard` untuk membawa hasilnya ke spreadsheet.

## Laporan kustom

Laporan kustom mengambil data dari buku besar: setiap debit dan kredit yang diturunkan Manager dari dokumen Anda.

### Membuatnya

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Isi `Name` dan periodenya di `From` dan `To`.
3. Pilih `Accounting method`.
4. Susun kuerinya dengan `Select`, dan bila perlu dengan syarat, urutan, dan pengelompokan.
5. Klik `Create`.

Setiap baris `Select` menjadi satu kolom. Ketik judul kolom yang lebih pendek di `Alias` jika nama isiannya panjang. Jika `Group by` dicentang, Anda juga dapat mencentang `Groups to collapse`, yang menampilkan setiap kelompok sebagai satu baris total.

### Apa saja yang dapat Anda tanyakan

Setiap posting buku besar mengetahui tanggalnya, akunnya, jumlahnya, dokumen asalnya, dan bila relevan juga pelanggan, pemasok, item persediaan, proyek, divisi, dan kode pajaknya. Jadi Anda dapat menanyakan hal-hal seperti:

| Pertanyaan | Kelompokkan menurut | Syarat |
|---|---|---|
| Beban per pemasok | Pemasok | Akun termasuk dalam kelompok beban Anda |
| Penjualan per proyek | Proyek | Akun adalah akun penjualan Anda |
| Pengeluaran per divisi dan akun | Divisi, akun | – |

Mulailah dengan pilihan yang sedikit dan periode yang pendek, lihat hasilnya, lalu sempurnakan.

Dua hal yang sering menjebak:

- **Baris adalah posting, bukan dokumen.** Satu faktur penjualan untuk item persediaan memposting ke piutang, penjualan, pajak, persediaan, dan biaya pokok penjualan, sehingga tanpa syarat faktur itu muncul beberapa kali. Tambahkan syarat `Where` pada akun untuk menyisakan posting yang Anda inginkan.
- **Syarat digabungkan dengan “dan”.** Sebuah posting harus memenuhi semuanya. Tidak ada “atau”: untuk mendapatkan “ini atau itu”, kecualikan semua yang lain.

Untuk membuat variasi sebuah laporan, buka laporan itu dengan `View`, klik `Clone`, lalu ubah salinannya.

## Kapan memakai yang mana

| Yang Anda inginkan | Gunakan |
|---|---|
| Susunan kolom yang berbeda pada sebuah daftar | `Edit columns`: lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/) |
| Daftar dokumen yang disaring atau dijumlahkan | Pencarian lanjutan |
| Total mutasi akun menurut suatu dimensi | Laporan kustom |
| Laporan standar | [Laporan bawaan](/reports/all-reports/) |

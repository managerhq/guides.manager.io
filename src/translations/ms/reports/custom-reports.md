---
title: "Laporan khas dan pertanyaan lanjutan"
navTitle: "Laporan khas"
description: "Bina laporan anda sendiri daripada lejar, atau paparan anda sendiri bagi mana-mana senarai, dengan memilih lajur, tapisan, susunan dan pengumpulan."
sourceHash: "1ab2f21e90d6"
---
Apabila tiada laporan terbina dalam yang menjawab soalan anda, Manager mempunyai dua alat yang membolehkan anda mereka laporan sendiri. Kedua-duanya berkongsi empat blok binaan yang sama:

| Blok | Menentukan |
|---|---|
| `Select` | Lajur mana yang dipaparkan |
| `Where` | Baris mana yang disertakan |
| `Order by` | Cara menyusun |
| `Group by` | Dijumlahkan mengikut apa |

`Select` sentiasa ada. Tiga yang lain ialah kotak semak: tandakan salah satu untuk menambah barisnya.

| | Laporan khas | Pertanyaan lanjutan |
|---|---|---|
| Bekerja pada | Transaksi lejar am: setiap pengeposan dalam perniagaan | Baris-baris satu tab, seperti invois jualan atau pelanggan |
| Terdapat di | `Reports` → `Custom Reports` | Senarai juntai bawah di sebelah `Search` pada mana-mana senarai |
| Sesuai untuk | “Perbelanjaan mengikut pembekal”, “jualan mengikut projek dan bulan” | “Invois belum dibayar melebihi 1,000”, “pelanggan di satu bandar” |

## Pertanyaan lanjutan

Pertanyaan lanjutan ialah paparan senarai yang disimpan.

### Mencipta pertanyaan

1. Buka tab, contohnya `Sales Invoices`.
2. Buka senarai juntai bawah di sebelah kotak `Search` dan klik `New Advanced Query`.
3. Isi medan `Name`.
4. Dalam `Select`, pilih lajur.
5. Jika mahu, tambah syarat, susunan dan pengumpulan.
6. Klik `Create`.

Pertanyaan itu disimpan untuk tab tersebut. Pilihnya daripada senarai juntai bawah yang sama bila-bila masa anda memerlukannya.

### Syarat

Setiap syarat membandingkan satu lajur dengan satu nilai: sama dengan, mengandungi, lebih besar daripada, kosong dan sebagainya. Semua syarat mesti benar barulah sesuatu baris dipaparkan.

### Pengumpulan

Kumpulkan mengikut satu lajur untuk mendapat satu baris bagi setiap nilai. Lajur bernombor dijumlahkan.

### Contoh

| Tab | Pertanyaan | Persediaan |
|---|---|---|
| `Sales Invoices` | Tertunggak mengikut pelanggan | Syarat: `Status` ialah `Overdue`. Kumpulkan mengikut `Customer`. Pilih `Customer`, `Balance due` |
| `Sales Invoices` | Invois bulan ini | Syarat: `Issue date` berada dalam bulan ini. Susun mengikut `Issue date` |
| `Payments` | Bayaran kepada satu penerima | Syarat: `Payee` mengandungi nama itu |
| `Inventory Items` | Item untuk dipesan semula | Syarat: `Qty to order` lebih besar daripada 0. Pilih `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Pelanggan yang melebihi had kredit | Syarat: `Available credit` kurang daripada 0 |

Ruangan khas boleh digunakan sebagai lajur, syarat dan kumpulan. Itulah sebab utama untuk menambahnya: lihat [Ruangan khas](/customize/custom-fields/).

Gunakan `Copy to clipboard` untuk membawa hasilnya ke dalam hamparan.

## Laporan khas

Laporan khas membuat pertanyaan pada lejar am: setiap debit dan kredit yang diterbitkan oleh Manager daripada dokumen anda.

### Mencipta laporan

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Masukkan `Name` dan tempohnya dalam `From` dan `To`.
3. Pilih `Accounting method`.
4. Bina pertanyaan dengan `Select`, dan jika mahu, syarat, susunan dan pengumpulan.
5. Klik `Create`.

Setiap baris `Select` menjadi satu lajur. Taip tajuk yang lebih pendek untuknya dalam `Alias` jika nama medannya panjang. Apabila `Group by` ditandakan, anda juga boleh menandakan `Groups to collapse`, yang memaparkan setiap kumpulan sebagai satu baris jumlah sahaja.

### Apa yang boleh anda tanya

Setiap pengeposan lejar mengetahui tarikhnya, akaunnya, amaunnya, dokumen asalnya, dan jika berkenaan pelanggan, pembekal, item inventori, projek, bahagian dan kod cukainya. Jadi anda boleh bertanya perkara seperti:

| Soalan | Kumpulkan mengikut | Syarat |
|---|---|---|
| Perbelanjaan mengikut pembekal | Pembekal | Akaun berada dalam kumpulan perbelanjaan anda |
| Jualan mengikut projek | Projek | Akaun ialah akaun jualan anda |
| Perbelanjaan mengikut bahagian dan akaun | Bahagian, akaun | – |

Mulakan dengan pilihan yang kecil dan tempoh yang pendek, lihat hasilnya, kemudian perhalusi.

Dua perkara yang sering mengelirukan:

- **Baris ialah pengeposan, bukan dokumen.** Satu invois jualan bagi item inventori dipos ke akaun belum terima, jualan, cukai, inventori dan kos jualan, jadi tanpa syarat invois itu muncul beberapa kali. Tambah syarat `Where` pada akaun untuk mengekalkan pengeposan yang anda mahu sahaja.
- **Syarat digabungkan dengan “dan”.** Sesuatu pengeposan mesti memenuhi kesemuanya. Tiada “atau”: untuk mendapat “ini atau itu”, kecualikan semua yang lain.

Untuk membuat variasi sesuatu laporan, bukanya dengan `View`, klik `Clone` dan ubah salinannya.

## Bila menggunakan yang mana

| Anda mahu | Gunakan |
|---|---|
| Set lajur yang berbeza pada senarai | `Edit columns`: lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/) |
| Senarai dokumen yang ditapis atau dijumlahkan | Pertanyaan lanjutan |
| Jumlah pergerakan akaun mengikut sesuatu dimensi | Laporan khas |
| Penyata standard | [Laporan terbina dalam](/reports/all-reports/) |

---
title: "Carta akaun"
description: "Cara membina senarai akaun anda. Kumpulan, jumlah kecil, akaun yang ditambah sendiri oleh Manager, dan cara susun atur menentukan laporan anda."
sourceHash: "ec0c81c82ef0"
---
Carta akaun ialah senarai akaun tempat transaksi anda diasingkan. Dalam Manager, carta ini juga menjadi susun atur tab `Summary`, kunci kira-kira dan penyata untung rugi anda: susunan yang anda tetapkan di sini ialah susunan yang dipaparkan di sana.

Buka carta ini di `Settings` → `Chart of Accounts`.

## Dua bahagian

Skrin ini mempunyai dua panel.

| Panel | Kandungan | Butang |
|---|---|---|
| `Balance Sheet` | Tiga tajuk tetap: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Kumpulan dan akaun pendapatan serta perbelanjaan anda | `New Group`, `New Account`, `New Total` |

Setiap baris mempunyai butang `Edit` dan anak panah untuk menggerakkannya ke atas atau ke bawah.

Tiada “jenis akaun” yang perlu dipilih. Sesuatu akaun ialah aset kerana anda meletakkannya di bawah `Assets`. Sesuatu akaun ialah perbelanjaan kerana anda meletakkannya dalam kumpulan perbelanjaan.

`Assets` dan `Liabilities` tidak boleh dinamakan semula. `Equity` boleh: klik `Edit` di sebelahnya untuk menamakannya, contohnya, “Dana ahli” bagi sebuah kelab atau “Dana terkumpul” bagi sebuah badan amal.

## Rancang sebelum membina

Carta ini menentukan apa yang dapat diberitahu oleh laporan anda, jadi luangkan beberapa minit untuknya sebelum memasukkan transaksi.

- **Mulakan daripada borang yang wajib anda kemukakan.** Jika penyata cukai anda meminta perbelanjaan kenderaan dan perjalanan secara berasingan, jadikan kedua-duanya akaun yang berasingan. Jauh lebih mudah mengepos ke akaun yang sepadan dengan borang daripada memecahkan satu akaun ketika tarikh akhir tiba.
- **Fikirkan apa yang ingin anda bandingkan.** Buat satu akaun bagi setiap angka yang ingin anda lihat bulan demi bulan atau tahun demi tahun. Jangan kumpulkan perincian yang tidak akan anda gunakan.
- **Buat akaun yang kekal lama.** Akaun yang mempunyai transaksi tidak boleh dipadam. “Acara” ialah akaun yang baik. “Majlis makan malam amal 2026” tidak: akaun itu masih akan berada pada penyata anda bertahun-tahun kemudian. Gunakan [projek](/accountants/divisions-and-projects/) untuk kerja sekali sahaja, dan jangan sekali-kali membuat satu akaun bagi setiap pelanggan.
- **Catatkan apa yang masuk ke mana.** Satu baris bagi setiap akaun, yang menyatakan transaksi mana yang tergolong di dalamnya, membantu sesiapa yang menguruskan buku selepas anda.

::: tip Cuba dalam perniagaan ujian
Cipta perniagaan kedua, bina carta di situ dan masukkan beberapa transaksi yang lazim. Lihat `Summary` dan laporan-laporannya. Membuang perniagaan ujian lebih mudah daripada menyusun semula buku sebenar.
:::

## Tambah akaun pendapatan atau perbelanjaan

1. Di bahagian `Profit and Loss Statement`, klik `New Account`.
2. Isi borang dan klik `Create`.

| Medan | Fungsinya |
|---|---|
| `Name` | Nama akaun pada skrin dan dalam laporan |
| `Code` | Pilihan. Jika anda menggunakan kod, akaun dipaparkan sebagai “Kod - Nama” dalam senarai |
| `Group` | Kumpulan tempat akaun itu berada. Akaun tanpa kumpulan dipaparkan di bawah `Uncategorized` |
| `Cash Flow Statement` | Sama ada pergerakannya dikira sebagai aktiviti operasi, pelaburan atau pembiayaan |
| `Autofill` → `Line description` | Teks yang diletakkan pada baris apabila akaun ini dipilih |
| `Autofill` → `Tax Code` | Kod cukai yang diletakkan pada baris apabila akaun ini dipilih. Dipaparkan sebaik sahaja anda mempunyai kod cukai |
| `Inactive` | Menyembunyikan akaun daripada senarai tanpa menjejaskan sejarahnya |

::: tip Mulakan dengan sedikit akaun
Cipta akaun apabila anda mahu melihat jumlahnya dalam laporan. “Perbelanjaan kenderaan bermotor” berguna. Akaun berasingan bagi setiap kenderaan jarang berguna: gunakan [projek atau bahagian](/accountants/divisions-and-projects/) atau ruangan khas untuk tujuan itu.
:::

## Kumpulan dan jumlah di bahagian untung rugi

Kumpulan menghimpunkan akaun di bawah satu tajuk dengan jumlah kecil. Apabila mencipta kumpulan, anda menyatakan sama ada kumpulan itu ialah `Income group`, `Expense group`, atau `Subgroup of` kumpulan lain.

`New Total` menambah baris jumlah berjalan di antara kumpulan. Begitulah caranya anda mendapat penyata berbilang peringkat:

| Baris | Jenis |
|---|---|
| Jualan | Kumpulan Pendapatan |
| Kos jualan | Kumpulan perbelanjaan |
| **Untung kasar** | Jumlah |
| Perbelanjaan operasi | Kumpulan perbelanjaan |
| **Untung operasi** | Jumlah |
| Pendapatan lain | Kumpulan Pendapatan |
| Kos kewangan | Kumpulan perbelanjaan |
| **Untung (rugi) bersih** | Jumlah akhir, sentiasa ada. Anda boleh menamakannya semula |

## Tambah akaun kunci kira-kira

Klik `New Account` di bahagian `Balance Sheet`. Medannya sama. Gunakan akaun kunci kira-kira anda sendiri untuk perkara yang tiada ciri khusus dalam Manager, seperti pinjaman, perbelanjaan prabayar, perbelanjaan terakru atau deposit yang telah dibayar.

Gunakan `New Group` untuk membuat tajuk seperti “Aset semasa” dan “Aset bukan semasa”. Kumpulan boleh berada di dalam kumpulan.

Sebelum mencipta akaun kunci kira-kira, pastikan Manager belum mempunyai ciri untuknya:

| Untuk | Gunakan ini dan bukannya akaun biasa |
|---|---|
| Akaun bank, wang tunai, kad kredit | Tab `Bank and Cash Accounts` |
| Wang yang terhutang oleh pelanggan | `Customers` dan `Sales Invoices` |
| Wang yang anda hutang kepada pembekal | `Suppliers` dan `Purchase Invoices` |
| Peralatan dan kenderaan | `Fixed Assets` |
| Stok | `Inventory Items` |
| Sumbangan dan ambilan pemilik | `Capital Accounts` |
| Banyak pinjaman atau deposit yang sama jenis | `Special Accounts` |
| Gaji yang terhutang kepada kakitangan | `Employees` dan `Payslips` |

Setiap ciri itu menyimpan baki bagi setiap akaun bank, pelanggan, aset atau orang, sesuatu yang tidak dapat dilakukan oleh akaun biasa.

::: warning Jangan buat “Akaun belum terima” anda sendiri
Jika anda mencipta akaun biasa dengan nama itu, Manager tidak dapat mengaitkan invois jualan dengan pelanggan, mengumurkan amaun yang terhutang, atau mengenakan deposit atau lebihan bayaran pada invois. Begitu juga dengan “Akaun belum bayar” buatan sendiri. Tambah seorang pelanggan atau pembekal dan akaun yang sebenar akan muncul.
:::

## Akaun yang ditambah oleh Manager untuk anda

Apabila anda mula menggunakan sesuatu ciri, akaun yang diperlukannya muncul dalam carta. Anda boleh menamakannya semula, memberinya kod dan memindahkannya ke kumpulan lain. Anda tidak boleh memadamnya selagi ciri itu digunakan. Akaun terbina dalam yang dinamakan semula masih memaparkan nama asalnya, dicoret, di sebelah nama baharu pada skrin ini, jadi anda sentiasa tahu akaun apakah itu. Contoh:

| Akaun | Muncul apabila |
|---|---|
| `Retained earnings` | Sentiasa |
| `Cash & cash equivalents` | Anda menambah akaun bank atau tunai |
| `Accounts receivable` | Anda menambah pelanggan |
| `Accounts payable` | Anda menambah pembekal |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Anda menambah item inventori |
| `Tax payable` | Anda menambah kod cukai yang mempunyai kadar |
| `Employee clearing account` | Anda menambah pekerja |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Anda menambah aset tetap |
| `Capital Accounts` | Anda menambah akaun modal |
| `Foreign exchange gains (losses)` | Anda menambah mata wang asing |

Senarai lengkap ada dalam [Akaun terbina dalam](/reference/built-in-accounts/).

::: tip Susun akaun terbina dalam lebih awal
Akaun terbina dalam hanya muncul apabila cirinya mempunyai rekod. Untuk meletakkan, menamakan semula dan memberinya kod sebelum anda bermula, tambah satu rekod sekarang: akaun bank, pelanggan, aset tetap. Akaun itu muncul dan anda boleh menyusunnya.
:::

## Susun mengikut tertib

Gunakan anak panah pada setiap baris untuk menggerakkan akaun dan kumpulan. Susunan di sini ialah susunan pada `Summary` dan pada penyata kewangan. Amalan biasa ialah aset daripada yang paling cair kepada yang paling kurang cair (bank, akaun belum terima, inventori, aset tetap) dan liabiliti daripada yang paling awal perlu dibayar kepada yang paling lewat.

## Mengubah carta kemudian

- **Menamakan semula atau memindahkan** akaun selamat dilakukan pada bila-bila masa. Laporan bagi tempoh terdahulu menggunakan nama dan tempat baharu, kerana lejar dikira semula setiap kali.
- **Menggabungkan** dua akaun: tiada butang gabung. Gunakan `Batch Recode` pada tab yang mengandungi transaksi, atau carian dan pengekodan semula, untuk memindahkan transaksi daripada satu akaun ke akaun yang lain, kemudian padam akaun yang kosong. Lihat [Senarai dan alat pukal](/customize/lists-and-bulk-tools/).
- **Memadam** akaun hanya berjaya apabila tiada apa-apa yang menggunakannya. Jika tidak, tandakannya sebagai `Inactive`.

## Carta sedia ada

Jika anda tidak mahu bermula daripada kosong, lihat di bawah `Extensions` pada bar atas. Terdapat pembina carta akaun, dan sesetengah pakej negara menyertakan carta. Lihat [Sambungan](/customize/extensions/).

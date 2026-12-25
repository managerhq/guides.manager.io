---
title: "Bagan akun"
description: "Cara menyusun daftar akun Anda. Kelompok, subtotal, akun yang ditambahkan Manager dengan sendirinya, dan bagaimana susunannya menentukan laporan Anda."
sourceHash: "ec0c81c82ef0"
---
Bagan akun adalah daftar akun tempat transaksi Anda dikelompokkan. Di Manager, bagan akun juga menjadi susunan tab `Summary`, neraca, dan laporan laba rugi Anda: urutan yang Anda atur di sini adalah urutan tampilnya di sana.

Buka bagan akun melalui `Settings` → `Chart of Accounts`.

## Dua sisi

Layar ini terdiri atas dua panel.

| Panel | Isi | Tombol |
|---|---|---|
| `Balance Sheet` | Tiga judul tetap: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Kelompok serta akun pendapatan dan beban Anda | `New Group`, `New Account`, `New Total` |

Setiap baris memiliki tombol `Edit` dan panah untuk memindahkannya ke atas atau ke bawah.

Tidak ada “jenis akun” yang perlu dipilih. Sebuah akun menjadi aset karena Anda menaruhnya di bawah `Assets`. Sebuah akun menjadi beban karena Anda menaruhnya di dalam kelompok beban.

Nama `Assets` dan `Liabilities` tidak dapat diganti. Nama `Equity` dapat diganti: klik `Edit` di sampingnya untuk menamainya, misalnya, “Dana anggota” untuk sebuah perkumpulan atau “Akumulasi dana” untuk sebuah badan amal.

## Rencanakan sebelum menyusun

Bagan akun menentukan apa saja yang dapat ditunjukkan laporan Anda, jadi luangkan beberapa menit untuk memikirkannya sebelum mulai memasukkan transaksi.

- **Mulailah dari formulir yang wajib Anda laporkan.** Jika SPT Anda meminta beban kendaraan dan beban perjalanan secara terpisah, buatlah dua akun yang terpisah. Jauh lebih mudah mencatat ke akun yang sesuai dengan formulir daripada memecah satu akun menjelang tenggat.
- **Pikirkan apa yang ingin Anda bandingkan.** Buat satu akun untuk setiap angka yang ingin Anda lihat dari bulan ke bulan atau dari tahun ke tahun. Jangan mengumpulkan rincian yang tidak akan pernah Anda gunakan.
- **Buat akun yang tahan lama.** Akun yang sudah memiliki transaksi tidak dapat dihapus. “Acara” adalah akun yang baik. “Makan malam amal 2026” bukan: akun itu masih akan muncul di laporan Anda bertahun-tahun kemudian. Gunakan [proyek](/accountants/divisions-and-projects/) untuk pekerjaan yang hanya terjadi sekali, dan jangan pernah membuat satu akun untuk setiap pelanggan.
- **Catat apa yang masuk ke mana.** Satu baris keterangan untuk setiap akun, yang menyebutkan transaksi apa saja yang termasuk di dalamnya, akan membantu siapa pun yang mengerjakan pembukuan setelah Anda.

::: tip Coba dulu di bisnis percobaan
Buat bisnis kedua, susun bagan akunnya di sana, dan masukkan beberapa transaksi yang umum terjadi. Lihat `Summary` dan laporan-laporannya. Membuang bisnis percobaan lebih mudah daripada menata ulang pembukuan yang sesungguhnya.
:::

## Menambah akun pendapatan atau beban

1. Di sisi `Profit and Loss Statement`, klik `New Account`.
2. Isi formulirnya, lalu klik `Create`.

| Kolom isian | Fungsinya |
|---|---|
| `Name` | Nama akun di layar dan di laporan |
| `Code` | Opsional. Jika Anda menggunakan kode, akun ditampilkan sebagai “Kode - Nama” di daftar |
| `Group` | Kelompok tempat akun berada. Akun tanpa kelompok ditampilkan di bawah `Uncategorized` |
| `Cash Flow Statement` | Apakah mutasinya terhitung sebagai aktivitas operasi, investasi, atau pendanaan |
| `Autofill` → `Line description` | Teks yang diisikan ke baris ketika akun ini dipilih |
| `Autofill` → `Tax Code` | Kode pajak yang diisikan ke baris ketika akun ini dipilih. Muncul setelah Anda memiliki kode pajak |
| `Inactive` | Menyembunyikan akun dari daftar tanpa mengubah riwayatnya |

::: tip Mulailah dengan sedikit akun
Buatlah akun apabila Anda memang ingin melihat jumlahnya di laporan. “Beban kendaraan bermotor” berguna. Akun terpisah untuk setiap kendaraan jarang berguna: untuk itu gunakan [proyek atau divisi](/accountants/divisions-and-projects/) atau kolom kustom.
:::

## Kelompok dan jumlah di sisi laba rugi

Kelompok mengumpulkan akun-akun di bawah satu judul dengan subtotal. Saat membuat kelompok, Anda menentukan apakah kelompok itu `Income group`, `Expense group`, atau `Subgroup of` kelompok lain.

`New Total` menambahkan baris jumlah berjalan di antara kelompok-kelompok. Dengan cara itulah Anda memperoleh laporan laba rugi bertahap:

| Baris | Jenis |
|---|---|
| Penjualan | Kelompok pendapatan |
| Biaya pokok penjualan | Kelompok beban |
| **Laba kotor** | Jumlah |
| Beban usaha | Kelompok beban |
| **Laba usaha** | Jumlah |
| Pendapatan lain-lain | Kelompok pendapatan |
| Beban keuangan | Kelompok beban |
| **Laba (rugi) bersih** | Jumlah akhir, selalu ada. Namanya dapat Anda ganti |

## Menambah akun neraca

Klik `New Account` di sisi `Balance Sheet`. Kolom isiannya sama. Gunakan akun neraca buatan Anda sendiri untuk hal-hal yang tidak memiliki fitur khusus di Manager, seperti pinjaman, beban dibayar di muka, beban yang masih harus dibayar, atau uang jaminan yang Anda bayarkan.

Gunakan `New Group` untuk membuat judul seperti “Aset lancar” dan “Aset tidak lancar”. Kelompok dapat berada di dalam kelompok lain.

Sebelum membuat akun neraca, periksa dulu apakah Manager sudah memiliki fitur untuk keperluan itu:

| Untuk | Gunakan ini, bukan akun biasa |
|---|---|
| Rekening bank, kas, kartu kredit | Tab `Bank and Cash Accounts` |
| Uang yang harus dibayar pelanggan kepada Anda | `Customers` dan `Sales Invoices` |
| Uang yang harus Anda bayar kepada pemasok | `Suppliers` dan `Purchase Invoices` |
| Peralatan dan kendaraan | `Fixed Assets` |
| Stok barang | `Inventory Items` |
| Setoran dan pengambilan dana pemilik | `Capital Accounts` |
| Banyak pinjaman atau uang jaminan yang sejenis | `Special Accounts` |
| Gaji yang masih harus dibayar kepada pegawai | `Employees` dan `Payslips` |

Masing-masing fitur itu menyimpan saldo per rekening bank, per pelanggan, per aset, atau per orang, sesuatu yang tidak dapat dilakukan akun biasa.

::: warning Jangan membuat sendiri akun “Piutang”
Jika Anda membuat akun biasa dengan nama itu, Manager tidak dapat mengaitkan faktur penjualan dengan pelanggan, menghitung umur piutang, atau menerapkan uang muka maupun kelebihan pembayaran ke sebuah faktur. Hal yang sama berlaku untuk akun “Utang” buatan sendiri. Tambahkan pelanggan atau pemasok, maka akun yang sebenarnya akan muncul.
:::

## Akun yang ditambahkan Manager untuk Anda

Ketika Anda mulai menggunakan sebuah fitur, akun-akun yang dibutuhkannya muncul di bagan akun. Anda dapat mengganti namanya, memberinya kode, dan memindahkannya ke kelompok lain. Anda tidak dapat menghapusnya selama fitur itu masih digunakan. Di layar ini, akun bawaan yang sudah diganti namanya tetap menampilkan nama aslinya, dicoret, di samping nama barunya, sehingga Anda selalu tahu akun apa itu. Contohnya:

| Akun | Muncul ketika |
|---|---|
| `Retained earnings` | Selalu ada |
| `Cash & cash equivalents` | Anda menambahkan rekening bank atau akun kas |
| `Accounts receivable` | Anda menambahkan pelanggan |
| `Accounts payable` | Anda menambahkan pemasok |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Anda menambahkan item persediaan |
| `Tax payable` | Anda menambahkan kode pajak yang memiliki tarif |
| `Employee clearing account` | Anda menambahkan pegawai |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Anda menambahkan aset tetap |
| `Capital Accounts` | Anda menambahkan akun modal |
| `Foreign exchange gains (losses)` | Anda menambahkan mata uang asing |

Daftar lengkapnya ada di [Akun bawaan](/reference/built-in-accounts/).

::: tip Atur akun bawaan lebih awal
Akun bawaan baru muncul setelah fiturnya memiliki satu catatan. Untuk menempatkan, mengganti nama, dan memberinya kode sebelum Anda mulai, tambahkan satu catatan sekarang: sebuah rekening bank, seorang pelanggan, sebuah aset tetap. Akunnya akan muncul dan dapat Anda atur.
:::

## Mengatur urutan

Gunakan panah di setiap baris untuk memindahkan akun dan kelompok. Urutan di sini adalah urutan di `Summary` dan di laporan keuangan. Praktik yang umum adalah mengurutkan aset dari yang paling likuid ke yang paling tidak likuid (bank, piutang, persediaan, aset tetap) dan kewajiban dari yang paling cepat ke yang paling lambat jatuh tempo.

## Mengubah bagan akun di kemudian hari

- **Mengganti nama atau memindahkan** akun aman dilakukan kapan saja. Laporan untuk periode sebelumnya memakai nama dan tempat yang baru, karena buku besar dihitung ulang setiap kali.
- **Menggabungkan** dua akun: tidak ada tombol untuk menggabungkan. Gunakan `Batch Recode` di tab yang berisi transaksi, atau fitur cari dan kodekan ulang, untuk memindahkan transaksi dari satu akun ke akun lainnya, lalu hapus akun yang sudah kosong. Lihat [Daftar dan alat massal](/customize/lists-and-bulk-tools/).
- **Menghapus** akun hanya dapat dilakukan jika tidak ada yang menggunakannya. Jika masih digunakan, tandai akun itu sebagai `Inactive`.

## Bagan akun siap pakai

Jika Anda tidak ingin memulai dari nol, lihat `Extensions` di bilah atas. Di sana ada penyusun bagan akun, dan beberapa paket negara menyertakan bagan akun. Lihat [Ekstensi](/customize/extensions/).

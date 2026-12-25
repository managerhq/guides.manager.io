---
title: "Pegawai"
description: "Tambahkan orang-orang yang Anda gaji, dan pahami saldo yang dicatat Manager untuk masing-masing."
sourceHash: "8b2e4ff1237c"
---
Tab `Employees` memuat orang-orang dalam daftar gaji Anda. Untuk setiap orang, Manager mencatat saldo berjalan: berapa utang bisnis kepada mereka, atau berapa utang mereka kepada usaha.

Aktifkan `Employees` melalui `Customize`.

## Apakah Anda memerlukan tab ini?

::: note Siapa yang dianggap pegawai
Hukum setempat yang menentukan. Seseorang yang dibayar secara rutin bisa saja seorang sekutu atau pemilik usaha perseorangan, yang bayarannya merupakan [pengambilan dana](/assets/capital-accounts/), atau seorang subkontraktor, yang merupakan [pemasok](/purchases/suppliers/). Masukkan seseorang sebagai pegawai jika yang Anda bayarkan kepadanya adalah upah.
:::

Jika jasa penggajian atau akuntan Anda yang menghitung gaji dan menyimpan catatan setiap orang, Anda mungkin sama sekali tidak memerlukan `Employees` atau `Payslips`. Sebagai gantinya, catat setiap periode penggajian sebagai beberapa jumlah gabungan, dari angka yang diberikan jasa tersebut: upah yang dibayarkan, serta pajak dan jumlah lain yang disetorkan. Ini pilihan yang lebih sederhana jika aturan penggajian rumit atau sering berubah.

Gunakan kedua tab itu jika Anda ingin Manager membuat slip gaji dan mencatat saldo untuk setiap orang.

## Menambahkan pegawai

Buka `Employees`, klik `New Employee`, isi formulirnya, lalu klik `Create`.

| Kolom isian | Fungsinya |
|---|---|
| `Name` | Dicetak pada slip gaji |
| `Code` | Opsional: nomor pegawai |
| `Address` | Dicetak pada slip gaji |
| `Email` | Dipakai saat Anda mengirim slip gaji lewat email |
| `Currency` | Jika pegawai dibayar dalam mata uang asing |
| `Division` | Jika Anda menggunakan divisi |
| `Control account` | Jika Anda membuat akun pengontrol kustom untuk pegawai |
| `Inactive` | Menyembunyikan orang yang sudah keluar. Riwayatnya tetap tersimpan. Hapus centangnya jika orang itu kembali |

Jika pada hari Anda mulai menggunakan Manager Anda masih berutang upah kepada seorang pegawai, atau pegawai itu berutang uang kepada Anda, masukkan jumlahnya di `Settings` → `Starting Balances` → `Employees`. Lihat [Saldo awal](/accountants/starting-balances/).

## Saldo pegawai

Saldo setiap pegawai berada di akun bernama `Employee clearing account`, yang muncul di neraca Anda pada kelompok kewajiban.

| Yang terjadi | Pengaruh pada saldo |
|---|---|
| Anda menerbitkan slip gaji | Naik sebesar penghasilan neto: Anda berutang kepada pegawai |
| Anda membayar upahnya | Turun |
| Pegawai mengklaim pengeluaran yang ia bayar sendiri | Naik |
| Anda memberinya uang muka | Turun, mungkin sampai di bawah nol: pegawai berutang kepada Anda |

Daftar menampilkan saldo dan status:

| `Status` | Arti |
|---|---|
| `Paid` | Saldo nol |
| `Unpaid` | Anda berutang kepada pegawai |
| `Paid in advance` | Pegawai berutang kepada Anda, atau sudah dibayar sebelum slip gajinya dibuat |

Klik saldo untuk melihat slip gaji dan pembayaran di baliknya.

Tombol `Amount to pay` menampilkan daftar semua pegawai yang masih harus Anda bayar, yang sangat membantu pada hari gajian.

## Rutinitas yang lazim

1. **Buat slip gaji** untuk setiap pegawai untuk periode penggajian. Slip gaji mencatat beban gaji dan jumlah yang Anda utang. Lihat [Slip gaji](/payroll/payslips/).
2. **Bayar** setiap pegawai. Catat pembayaran dengan `Employee clearing account` dan pegawainya pada baris.
3. **Setorkan kepada otoritas pajak** dan dana pensiun jumlah yang Anda potong.

## Uang muka dan pinjaman kepada pegawai

Untuk memberikan uang muka, catat pembayaran ke `Employee clearing account` → pegawainya. Statusnya menjadi `Paid in advance`. Slip gaji berikutnya menguranginya.

Untuk pinjaman berjangka lebih panjang yang dicicil selama berbulan-bulan, Anda mungkin lebih suka memakai akun pengontrol kustom tersendiri untuk pegawai, yang diberi nama misalnya “Pinjaman pegawai”, agar pinjaman tidak bercampur dengan upah yang terutang. Lihat [Akun pengontrol](/accountants/control-accounts/).

Cara lainnya adalah memisahkan pinjaman dari saldo pegawai dan mengambil cicilannya dari gaji pegawai:

1. Buat akun aset di bagan akun, misalnya “Pinjaman pegawai”.
2. Saat Anda menyerahkan pinjaman, catat pembayaran ke akun itu.
3. Buat [komponen slip gaji](/payroll/payslips/) berjenis potongan, misalnya “Cicilan pinjaman”, dengan “Pinjaman pegawai” sebagai akunnya.
4. Tambahkan potongan itu ke setiap slip gaji sampai pinjaman lunas.

Setiap slip gaji lalu mengurangi pinjaman dan penghasilan neto pegawai sebesar jumlah yang sama. Akun biasa hanya menyimpan satu total untuk semua pegawai, sehingga cara ini cocok untuk bisnis yang hanya perlu memantau beberapa pinjaman.

## Laporan

| Laporan | Menampilkan |
|---|---|
| `Employee Summary` | Total slip gaji setiap pegawai selama satu periode |
| `Employee Statements (Transactions)` | Setiap slip gaji dan pembayaran seorang pegawai |
| `Payslip Summary` | Total setiap komponen slip gaji selama satu periode |
| `Payslip Totals per Item and Employee` | Hal yang sama, dirinci per pegawai |

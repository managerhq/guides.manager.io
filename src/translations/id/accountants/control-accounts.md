---
title: "Akun pengontrol"
description: "Baris-baris neraca yang menjumlahkan pelanggan, pemasok, rekening bank, dan buku besar pembantu lainnya, serta cara memecahnya."
sourceHash: "9ddcd3f29660"
---
Akun pengontrol adalah satu baris di neraca yang mewakili banyak saldo perorangan.

::: owner
`Accounts receivable` di neraca Anda menyatakan bahwa pelanggan berutang kepada Anda sebesar 12,400 secara keseluruhan. Baris itu tidak menyebutkan siapa saja. Tab `Customers` yang menyebutkannya: setiap pelanggan memiliki saldonya sendiri, dan jika dijumlahkan, saldo-saldo itu menjadi 12,400. Baris di neraca itulah akun pengontrol. Daftar pelanggan di baliknya disebut buku besar pembantu.
:::

## Akun pengontrol yang dibuat Manager

| Buku besar pembantu (tab) | Akun pengontrol bawaan | Letaknya |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aset |
| `Customers` | `Accounts receivable` | Aset |
| `Suppliers` | `Accounts payable` | Kewajiban |
| `Inventory Items` | `Inventory on hand` | Aset |
| `Fixed Assets` | `Fixed assets, at cost` dan `Fixed assets, accumulated depreciation` | Aset |
| `Intangible Assets` | `Intangible assets, at cost` dan `Intangible assets, accumulated amortization` | Aset |
| `Investments` | `Investments` | Aset |
| `Employees` | `Employee clearing account` | Kewajiban |
| `Capital Accounts` | `Capital Accounts` | Ekuitas |
| `Special Accounts` | `Special Accounts` | Aset |

Masing-masing muncul ketika Anda menambahkan catatan pertama di tabnya.

## Menggunakan akun pengontrol dalam transaksi

Ketika Anda memilih akun pengontrol di sebuah baris, Manager menanyakan subakun mana yang Anda maksud:

- `Accounts receivable` meminta `Customer`, dan secara opsional `Invoice`.
- `Accounts payable` meminta `Supplier`, dan secara opsional `Invoice`.
- `Fixed assets, at cost` meminta `Fixed asset`.
- `Capital Accounts` meminta akun modalnya.
- `Employee clearing account` meminta `Employee`.

Jika subakun dibiarkan kosong, Manager tidak dapat mengetahui saldo siapa yang harus diubah dan mencatat jumlah itu ke `Suspense`.

## Mengapa Anda mungkin membutuhkan lebih dari satu

Secara bawaan, Anda mendapat satu baris untuk setiap buku besar pembantu. Kadang-kadang itu belum cukup:

| Situasi | Akun pengontrol kustom yang perlu dibuat |
|---|---|
| Kartu kredit adalah utang, bukan aset | Akun pengontrol kewajiban “Kartu kredit” untuk rekening bank |
| Anda ingin setiap bank ditampilkan di barisnya sendiri | Satu akun pengontrol untuk setiap bank |
| Pinjaman kepada dan dari pihak berelasi, yang dicatat sebagai akun spesial | “Piutang pinjaman” di bawah aset dan “Utang pinjaman” di bawah kewajiban |
| Kendaraan dan mesin ditampilkan terpisah | “Kendaraan, harga perolehan”, “Mesin, harga perolehan”, dan akun akumulasi penyusutan yang sepadan |
| Bahan baku dan barang jadi ditampilkan terpisah | Dua akun pengontrol persediaan |
| Piutang usaha dan piutang lain-lain | Dua akun pengontrol pelanggan |
| Utang gaji dan pinjaman pegawai | Dua akun pengontrol pegawai |

## Membuat akun pengontrol kustom

1. Buka `Settings` → `Control Accounts`.
2. Pilih jenis buku besar pembantu yang dituju.
3. Klik `New Control Account`.
4. Isi `Name`, secara opsional `Code`, dan pilih `Group` di neraca tempat akun itu berada. Klik `Create`.

## Menetapkan catatan ke akun pengontrol

Setelah setidaknya satu akun pengontrol kustom dibuat untuk sebuah buku besar pembantu, formulir setiap catatan di buku besar pembantu itu memiliki kolom isian `Control account`.

1. Buka catatannya dengan `Edit`: rekening bank, pelanggan, aset tetap, dan sebagainya.
2. Pilih akun pengontrolnya di `Control account`.
3. Klik `Update`.

Jika kolom isian itu dibiarkan kosong, catatan tersebut tetap berada di akun pengontrol bawaan. Aset tetap memiliki dua kolom isian, satu untuk harga perolehan dan satu untuk akumulasi penyusutan.

Semua transaksi catatan tersebut, baik yang lalu maupun yang akan datang, langsung berpindah ke akun pengontrol yang baru. Jika tidak ada lagi catatan yang menggunakan akun pengontrol bawaan, akun itu menghilang dari bagan akun. Akun itu tetap menjadi bawaan: catatan baru dengan kolom isian `Control account` yang kosong akan memunculkannya kembali.

::: example Aset tetap per kategori
Sebuah bisnis ingin tanah dan bangunan, kendaraan bermotor, serta perabot tampil di baris yang terpisah, masing-masing dengan akumulasi penyusutannya sendiri.

1. Di `Settings` → `Control Accounts`, buat tiga akun pengontrol untuk harga perolehan aset tetap: “Tanah dan bangunan”, “Kendaraan bermotor”, dan “Perabot”.
2. Buat tiga lagi untuk akumulasi penyusutan: “Tanah dan bangunan, akumulasi penyusutan”, dan yang serupa untuk dua lainnya.
3. Taruh keenamnya di kelompok neraca yang sama, sehingga setiap baris harga perolehan berdampingan dengan baris penyusutannya.
4. Sunting setiap aset di tab `Fixed Assets` dan pilih kedua akun pengontrolnya.
:::

::: example Kartu kredit
1. `Settings` → `Control Accounts`, jenis rekening bank, `New Control Account`, nama “Kartu kredit”, kelompok `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nama “Visa Perusahaan”, `Control account` “Kartu kredit”.
3. Catat pembelian dengan kartu sebagai pembayaran dari “Visa Perusahaan”. Catat pelunasan kartu sebagai transfer antar akun dari rekening bank Anda ke “Visa Perusahaan”.

Saldo kartu itu kini muncul di bawah kewajiban.
:::

## Ketika akun pengontrol tidak lagi diperlukan

Buka akun pengontrol itu dengan `Edit` dan centang `Inactive`. Akun itu disembunyikan dari daftar pilihan dan riwayatnya tetap tersimpan. Hanya akun pengontrol buatan Anda yang dapat dinonaktifkan, bukan akun bawaan.

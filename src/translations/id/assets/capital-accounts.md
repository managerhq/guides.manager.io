---
title: "Akun modal"
description: "Pantau berapa yang disetor tiap pemilik ke dalam bisnis, berapa yang diambil, dan berapa yang dihasilkannya."
sourceHash: "7187821dab87"
---
Akun modal mencatat bagian kepemilikan satu orang pemilik dalam bisnis. Gunakan untuk pengusaha perseorangan, sekutu dalam persekutuan, dan anggota bisnis sejenis yang dijalankan oleh pemiliknya.

::: owner
Dalam pembukuan, bisnis dan pemiliknya terpisah, meskipun hukum memperlakukan keduanya sebagai satu. Saat Anda memindahkan uang pribadi ke rekening bank bisnis, bisnis itu tidak memperoleh penghasilan: bisnis itu berutang kepada Anda. Saat Anda mengambil uang untuk diri sendiri, bisnis itu tidak mengeluarkan beban: bisnis itu mengembalikan sebagian dari bagian kepemilikan Anda. Keduanya dicatat di akun modal.
:::

## Penyiapan

1. Aktifkan `Capital Accounts` melalui `Customize`.
2. Klik `New Capital Account` dan masukkan nama pemilik. Tambahkan satu akun untuk tiap pemilik.

Semua akun modal dijumlahkan menjadi baris `Capital Accounts` di bagian ekuitas pada neraca. Saldo masing-masing ada di tab `Capital Accounts`.

Berapa akun yang Anda perlukan bergantung pada usahanya: satu untuk pengusaha perseorangan, satu untuk tiap sekutu dalam persekutuan, satu untuk tiap penerima manfaat dalam sebuah trust, satu untuk tiap anggota dana bersama.

Anda dapat mengganti nama baris neraca itu, misalnya menjadi “Ekuitas pemilik” untuk pengusaha perseorangan. Sunting akunnya di `Settings` → `Chart of Accounts`.

Saat seorang pemilik keluar, akun modalnya tidak dapat dihapus, karena ada transaksi yang merujuk ke akun itu. Sunting akun tersebut dan centang `Inactive`.

## Mencatat transaksi pemilik

| Yang terjadi | Catat | Baris |
|---|---|---|
| Pemilik menyetor uang ke dalam bisnis | Penerimaan | `Capital Accounts` → pemilik |
| Pemilik mengambil uang | Pembayaran | `Capital Accounts` → pemilik |
| Bisnis membayar tagihan pribadi pemilik | Pembayaran | `Capital Accounts` → pemilik |
| Pemilik membayar biaya bisnis dari kantong sendiri | [Klaim pengeluaran](/purchases/expense-claims/) dengan pemilik sebagai `Paid by` | Akun beban |
| Pemilik mengambil item persediaan untuk dirinya sendiri | [Penghapusan persediaan](/inventory/locations-and-write-offs/) | Akun: `Capital Accounts` → pemilik |
| Suatu pembayaran sebagian bersifat pribadi, seperti tagihan telepon | Pembayaran dengan dua baris | Akun beban untuk bagian bisnis, `Capital Accounts` → pemilik untuk sisanya |

Tidak satu pun dari transaksi ini merupakan pendapatan atau beban, jadi tidak satu pun mengubah laba.

## Subakun: melihat susunan saldo

Saldo akun modal hanyalah satu angka. Untuk melihat susunannya, gunakan subakun. Buka `Settings` → `Capital subaccounts` dan buat, misalnya:

- Dana Disetor
- Pengambilan Dana
- Pembagian Laba

Subakun yang sama berlaku untuk setiap akun modal. Saat mencatat ke `Capital Accounts`, Anda lalu memilih pemilik dan subakunnya.

`Reports` → `Capital Accounts Summary` menampilkan saldo awal tiap pemilik, mutasi per subakun, dan saldo akhir.

## Laba

Laba tidak otomatis ditambahkan ke akun modal. Laba terkumpul di `Retained earnings`.

- **Pengusaha perseorangan:** Anda dapat membiarkannya di sana. Ekuitas adalah `Capital Accounts` ditambah `Retained earnings`, dan keduanya milik Anda.
- **Persekutuan:** pada akhir tahun, bagikan laba kepada para sekutu dengan entri jurnal. Dengan begitu laba tidak menumpuk di `Retained earnings` dari tahun ke tahun, dan terlihat berapa bagian yang sekarang menjadi milik tiap sekutu.

| Akun | Debit | Kredit |
|---|--:|--:|
| Laba ditahan | 60,000.00 | |
| Akun Modal → Sekutu A → Pembagian Laba | | 36,000.00 |
| Akun Modal → Sekutu B → Pembagian Laba | | 24,000.00 |

Lihat [Akhir tahun](/accountants/year-end/).

## Gaji pemilik

Di banyak negara, pengusaha perseorangan atau sekutu tidak dapat menjadi pegawai di usahanya sendiri, dan uang yang mereka ambil adalah pengambilan pribadi, bukan gaji. Catat ke akun modal mereka. Direktur perseroan yang masuk dalam daftar gaji adalah [pegawai](/payroll/employees/). Tanyakan kepada akuntan Anda mana yang berlaku.

## Perseroan

Ekuitas perseroan biasanya berupa modal saham dan laba ditahan, bukan akun modal. Buat akun “Modal saham” di bawah `Equity` dalam bagan akun. Untuk akun pinjaman direktur atau pemegang saham, gunakan [akun spesial](/assets/special-accounts/) atau akun kewajiban.

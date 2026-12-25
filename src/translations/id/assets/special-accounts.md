---
title: "Akun spesial"
description: "Tempat yang fleksibel untuk pinjaman, uang jaminan, retensi, dan apa pun yang memerlukan banyak saldo terpisah."
sourceHash: "d98f10bb54f2"
---
Kadang Anda memerlukan banyak akun sejenis, masing-masing dengan saldonya sendiri, yang bukan pelanggan, pemasok, pegawai, maupun rekening bank. Membuat akun tersendiri di bagan akun untuk tiap-tiapnya akan membuat neraca Anda penuh sesak. Akun spesial mengatasi hal ini.

Akun spesial bekerja seperti pelanggan atau pemasok: masing-masing memiliki saldo sendiri, dan semua akun spesial yang sejenis dijumlahkan menjadi satu baris di neraca.

## Kegunaannya

| Kegunaan | Tiap akun spesial adalah | Akun pengontrol di bawah |
|---|---|---|
| Pinjaman yang Anda terima | Satu pinjaman | Kewajiban |
| Pinjaman yang Anda berikan | Satu peminjam | Aset |
| Uang jaminan yang Anda pegang dari pelanggan atau penyewa | Satu pelanggan atau penyewa | Kewajiban |
| Uang jaminan yang Anda bayarkan | Satu pemilik properti atau pemasok | Aset |
| Retensi yang ditahan atas kontrak | Satu kontrak | Aset atau kewajiban |
| Dana titipan klien | Satu klien | Kewajiban |
| Akun pinjaman direktur atau pemegang saham | Satu orang | Kewajiban atau aset |
| Kartu hadiah dan saldo belanja | Satu kartu atau pelanggan | Kewajiban |

Akun spesial hanyalah akun neraca. Akun ini tidak dapat dipakai untuk pendapatan atau beban.

## Penyiapan

1. Aktifkan `Special Accounts` melalui `Customize`.
2. Tentukan letaknya di neraca. Secara bawaan, setiap akun spesial dijumlahkan ke dalam satu baris bernama `Special Accounts` di bagian aset. Untuk kewajiban, atau untuk memisahkan jenis yang berbeda, buat akun pengontrol kustom: `Settings` → `Control Accounts`, untuk akun spesial, `New Control Account`, dengan nama seperti “Utang pinjaman” dan kelompok neraca yang tepat. Lihat [Akun pengontrol](/accountants/control-accounts/).
3. Klik `New Special Account`.

| Kolom isian | Yang diisi |
|---|---|
| `Name` | Misalnya “Pinjaman peralatan, First Bank” |
| `Code` | Opsional |
| `Currency` | Jika saldonya dicatat dalam mata uang asing |
| `Tax Code` | Kode pajak bawaan untuk transaksi pada akun ini, jika ada |
| `Division` | Jika Anda menggunakan divisi |
| `Control account` | Akun pengontrol tempat akun ini dijumlahkan |

## Menggunakannya

Pada baris penerimaan, pembayaran, faktur, atau entri jurnal mana pun, pilih akun pengontrolnya (misalnya “Utang pinjaman”) lalu akun spesialnya.

::: example Pinjaman
1. Akun pengontrol “Utang pinjaman” di bawah kewajiban. Akun spesial “Pinjaman peralatan, First Bank” di dalamnya.
2. Dana pinjaman masuk: penerimaan sebesar 30,000 ke “Utang pinjaman” → “Pinjaman peralatan, First Bank”.
3. Setiap bulan Anda mengangsur 900, dan 200 di antaranya adalah bunga: pembayaran dengan dua baris, 700 ke akun spesial dan 200 ke akun “Beban bunga”.

Tab `Special Accounts` menampilkan saldo yang masih terutang.
:::

::: example Uang jaminan pelanggan
1. Akun pengontrol “Uang jaminan pelanggan” di bawah kewajiban. Satu akun spesial untuk tiap pelanggan.
2. Uang jaminan diterima: penerimaan ke akun spesial.
3. Uang jaminan dikembalikan: pembayaran ke akun spesial.
:::

::: example Dana titipan
Seorang pengelola properti menagih sewa untuk para pemilik bangunan yang diurusnya. Ia membuat akun pengontrol “Utang dana titipan” di bawah kewajiban dan satu akun spesial untuk tiap properti. Sewa yang diterima masuk ke akun spesial properti itu. Uang yang diteruskan kepada pemilik, atau dibelanjakan untuk properti itu, keluar dari akun tersebut. Neraca menampilkan satu baris saja berapa pun jumlah properti yang dikelolanya, dan tab `Special Accounts` menampilkan berapa yang dipegang untuk masing-masing.
:::

::: example Saldo belanja
1. Akun pengontrol “Saldo belanja” di bawah kewajiban. Satu akun spesial untuk tiap kartu hadiah atau pelanggan.
2. Sebuah kartu hadiah terjual seharga 400: penerimaan ke akun spesial.
3. Pelanggan membeli sesuatu seharga 500 dan memakai kartu itu: penerimaan dengan dua baris, 500 ke akun penjualan Anda dan −400 ke akun spesial. Pelanggan membayar sisanya, 100.

Akun spesial itu kembali nol, sehingga saldo yang sama tidak dapat dipakai dua kali. Anda dapat melihat saldo pelanggan di tab `Special Accounts` meskipun ia lupa membawa kartunya.
:::

Saat sebuah akun spesial sudah selesai dipakai, misalnya pinjaman yang sudah lunas, sunting akun itu dan centang `Inactive`. Akun itu tidak dapat dihapus selama ada transaksi yang merujuk kepadanya.

## Akun spesial atau yang lain?

| Yang Anda perlukan | Gunakan |
|---|---|
| Satu atau dua pinjaman | Akun kewajiban biasa di bagan akun sudah cukup |
| Banyak saldo sejenis | Akun spesial |
| Saldo untuk tiap pemilik | [Akun modal](/assets/capital-accounts/) |
| Saldo untuk tiap pelanggan atas barang dan jasa | [Pelanggan](/sales/customers/) |
| Pembayaran di muka dari pelanggan untuk sebuah faktur | Akun pelanggan itu sendiri: lihat [Menerima pembayaran](/sales/getting-paid/) |

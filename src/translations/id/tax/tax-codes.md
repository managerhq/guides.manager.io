---
title: "Kode pajak"
description: "Siapkan pajak penjualan, PPN, atau GST. Tarif, pajak gabungan, pengenaan pajak terbalik, dan akun tempat pajak terkumpul."
sourceHash: "c373a0837853"
---
Jika Anda memungut pajak penjualan, PPN, atau GST, atau dapat mengkreditkan pajak atas apa yang Anda beli, Anda memberitahukannya kepada Manager melalui kode pajak. Kode pajak adalah tarif bernama yang Anda pasang pada baris transaksi. Manager kemudian menghitung pajaknya dan terus mencatat total yang Anda utang kepada otoritas pajak.

Jika Anda tidak terdaftar untuk pajak semacam itu, lewati bagian ini. Tanpa kode pajak, kolom isian pajak tidak muncul.

::: tip Periksa dulu apakah ada penyiapan siap pakai
Buka `Extensions` pada bilah atas. Banyak negara memiliki paket yang membuatkan kode pajak yang tepat, dan kadang juga laporan SPT, untuk Anda. Lihat [Ekstensi](/customize/extensions/).
:::

## Cara kerja pajak dalam pembukuan Anda

Pajak yang Anda pungut dari pelanggan bukanlah pendapatan Anda. Anda memungutnya untuk pemerintah. Pajak yang Anda bayar kepada pemasok, jika dapat dikreditkan, bukanlah beban Anda. Keduanya masuk ke satu akun neraca, `Tax payable`:

- Pajak atas penjualan menambah jumlah yang Anda utang.
- Pajak atas pembelian menguranginya.
- Saldonya adalah jumlah yang harus Anda bayar kepada otoritas pajak, atau yang harus mereka kembalikan kepada Anda.

## Membuat kode pajak

Buka `Settings` → `Tax Codes` dan klik `New Tax Code`.

| Kolom isian | Yang diisi |
|---|---|
| `Name` | Yang akan Anda lihat saat memilihnya, misalnya “GST 10%” atau “PPN 20% standar” |
| `Label` | Opsional. Yang dicetak pada dokumen sebagai pengganti nama |
| Tarif pajak | `Zero (0%)`, `Pass-through (100%)`, atau `Custom %` |
| `Rate` | Untuk `Custom %`: persentasenya |
| `Account` | Tempat pajak dibukukan. Biarkan `Tax payable` kecuali Anda memerlukan akun terpisah |
| `Reverse charged` | Lihat di bawah |
| `Custom sales invoice title`, `Custom credit note title` | Jika faktur yang memakai kode ini harus berjudul “Faktur Pajak”, misalnya |
| `Inactive` | Menyembunyikan kode yang tidak lagi Anda pakai |

### Kode apa saja yang saya perlukan?

Buat satu kode untuk setiap perlakuan yang harus dilaporkan terpisah dalam SPT Anda. Kumpulan yang umum:

| Kode | Tarif | Untuk |
|---|---|---|
| Tarif standar | Tarif negara Anda | Sebagian besar penjualan dan pembelian |
| Tarif rendah | Tarif yang lebih rendah | Barang dan jasa yang dikenai tarif lebih rendah |
| Tarif nol | `Zero (0%)` | Kena pajak dengan tarif 0%, seperti ekspor. Tetap dilaporkan |
| Dibebaskan | `Zero (0%)` | Penyerahan yang dibebaskan, jika SPT Anda meminta totalnya |

Kode bertarif nol tidak menghitung pajak, tetapi transaksinya muncul dalam laporan pajak. Baris tanpa kode pajak sama sekali tidak dimasukkan ke laporan pajak. Itulah perbedaan antara “kena pajak dengan tarif 0%” dan “tidak ada hubungannya dengan pajak”.

## Beberapa tarif dalam satu kode

Di beberapa tempat, dua pajak dikenakan atas penjualan yang sama, misalnya pajak federal dan pajak negara bagian. Pilih `Custom %`, lalu `Multiple rates`, dan tambahkan satu baris untuk setiap komponen dengan `Name`, `Rate`, dan `Account`-nya. Tarif-tarif itu dijumlahkan, dan laporan menampilkan setiap komponen.

Setiap komponen dihitung dari jumlah baris secara tersendiri. Jika satu pajak dikenakan di atas pajak lain, isikan tarif efektif untuk komponen tersebut.

Jika komponen-komponen itu dibayarkan kepada otoritas yang berbeda, atau pada tanggal yang berbeda, beri setiap komponen akun kewajibannya sendiri. `Summary` kemudian menunjukkan utang Anda kepada setiap otoritas, dan Anda membayar masing-masing dengan pembayaran ke akunnya sendiri.

::: example Pajak negara bagian, county, dan transit
Sebuah penjualan dikenai pajak 4% oleh negara bagian, 1.5% oleh county, dan 0.75% oleh distrik transit. Satu kode, “Pajak penjualan 6.25%”, memiliki tiga komponen, yang dibukukan ke “Utang pajak penjualan negara bagian”, “Utang pajak penjualan county”, dan “Utang pajak transit”.

Penjualan yang diserahkan di luar county tidak dikenai pajak county. Untuk penjualan itu, buat kode kedua, “Pajak penjualan 4.75%”, yang hanya berisi komponen negara bagian dan transit, dibukukan ke dua akun yang sama.
:::

Buat satu kode untuk setiap kombinasi komponen yang mungkin berlaku. Saat tarif salah satu komponen berubah, buat kode baru dengan tarif baru dan pertahankan akun yang sama.

## Melewati (100%)

Dengan `Pass-through (100%)`, seluruh jumlah baris adalah pajak. Gunakan saat Anda membayar pajak saja tanpa jumlah neto, seperti PPN impor yang dibayarkan kepada bea cukai atau kepada agen pengangkutan.

## Pengenaan pajak terbalik

Dalam pengenaan pajak terbalik (reverse charge), Anda membeli sesuatu tanpa dipungut pajak dan harus memperhitungkan sendiri pajaknya, seolah-olah Anda penjual sekaligus pembeli. Hal ini lazim untuk jasa yang dibeli dari luar negeri.

Centang `Reverse charged` pada kode `Custom %`. Manager kemudian menghitung pajaknya dan membukukannya dua kali, sekali sebagai pajak terutang dan sekali sebagai pajak yang dapat dikreditkan. Keduanya saling meniadakan di `Tax payable`, jumlah yang Anda bayar kepada pemasok tidak berubah, dan kedua angka muncul dalam laporan pajak Anda.

::: example Perangkat lunak dibeli dari luar negeri seharga 1,000, dengan pengenaan pajak terbalik 5%
| Akun | Debit | Kredit |
|---|--:|--:|
| Beban komputer | 1,000.00 | |
| Utang Pajak | 50.00 | |
| Utang Pajak | | 50.00 |
| Utang | | 1,000.00 |

Anda membayar pemasok 1,000. Angka 50 dilaporkan sebagai pajak atas penjualan sekaligus pajak atas pembelian untuk kode ini.
:::

Kode bertarif nol akan menghasilkan saldo yang sama, tetapi SPT biasanya meminta kedua angka itu. Untuk itulah kode pengenaan pajak terbalik dibuat.

## Skema tarif tetap

Dalam skema tarif tetap, Anda memungut tarif standar dari pelanggan tetapi membayar persentase yang lebih rendah kepada otoritas pajak, dan Anda tidak mengkreditkan pajak atas pembelian. Selisihnya menjadi milik Anda sebagai pendapatan.

Siapkan ini sebagai kode `Multiple rates` dengan dua komponen:

| Komponen | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Pajak yang dilihat pelanggan | Misalnya “GST” | 10 | Akun pajak Anda |
| Bagian yang Anda simpan | Biarkan kosong | -3 | Akun pajak yang sama |

Pelanggan dikenai 10%. Hanya 7% yang tinggal di akun pajak. Sisanya, 3%, ditambahkan ke akun pendapatan pada baris tersebut.

::: example Penjualan senilai 100 dengan kode ini
| Akun | Debit | Kredit |
|---|--:|--:|
| Piutang | 110.00 | |
| Penjualan | | 103.00 |
| Utang Pajak | | 7.00 |
:::

Kedua komponen dihitung dari jumlah sebelum pajak. Jika skema Anda menyatakan persentasenya sebagai bagian dari total termasuk pajak, konversikan dulu. Dalam skema semacam itu, jangan gunakan kode pajak pada pembelian: catat pembelian dengan pajak sudah termasuk dalam biayanya.

## Akun pajak terpisah

Secara default setiap kode dibukukan ke `Tax payable`. Jika Anda memerlukan saldo terpisah, misalnya untuk dua pajak berbeda yang dibayarkan kepada dua otoritas, buat akun kewajiban dalam [bagan akun](/accountants/chart-of-accounts/) Anda dan pilih akun itu di `Account` pada kode pajak.

## Membuat kode pajak terisi dengan sendirinya

Anda jarang ingin memilih kode pajak secara manual pada setiap baris.

| Tetapkan default pada | Di mana | Efek |
|---|---|---|
| Sebuah akun | `Settings` → `Chart of Accounts` → akunnya → `Autofill` → `Tax Code` | Memilih akun itu pada baris akan mengisi kodenya |
| Item persediaan atau item bukan persediaan | Itemnya → `Autofill` → `Tax Code` | Memilih item itu akan mengisi kodenya |

## Mengubah tarif

Saat pemerintah mengubah tarif, **buat kode pajak baru** untuk tarif baru dan tandai kode lama sebagai `Inactive`. Jangan menyunting tarif pada kode yang ada: tindakan itu akan menghitung ulang pajak pada setiap transaksi lama yang memakainya.

Kode yang nonaktif tidak lagi ditawarkan saat Anda memilih kode pajak pada baris. Transaksi lama tetap memakainya, dan Anda dapat menghapus centang `Inactive` jika kode itu dipakai lagi. Kode yang sudah pernah dipakai tidak dapat dihapus. Mengganti nama kode lama, misalnya menjadi “GST 10% (sampai 2025)”, membuat laporan lama lebih mudah dibaca.

## Selanjutnya

- [Pajak pada transaksi](/tax/tax-on-transactions/): jumlah termasuk dan belum termasuk pajak.
- [Laporan pajak](/tax/tax-reports/): angka untuk SPT Anda, dan pembayaran pajaknya.

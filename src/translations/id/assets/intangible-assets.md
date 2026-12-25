---
title: "Aset tak berwujud dan amortisasi"
navTitle: "Aset tak berwujud"
description: "Perangkat lunak, lisensi, paten, dan goodwill. Gagasannya sama dengan aset tetap, untuk hal-hal yang tidak dapat disentuh."
sourceHash: "d767ff305c8a"
---
Aset tak berwujud adalah sesuatu yang bernilai, tidak memiliki bentuk fisik, dan bertahan lebih dari setahun: perangkat lunak yang dibeli, lisensi, paten, merek dagang, biaya waralaba, goodwill dari pembelian sebuah usaha.

Seperti aset tetap, harga perolehannya disebarkan selama masa manfaatnya. Untuk aset tak berwujud, penyebaran itu disebut **amortisasi**, bukan penyusutan. Selebihnya cara kerjanya sama.

| Aset tetap | Aset tak berwujud |
|---|---|
| Tab `Fixed Assets` | Tab `Intangible Assets` |
| Tab `Depreciation Entries` | Tab `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Langkah-langkahnya

1. Aktifkan `Intangible Assets` dan `Amortization Entries` melalui `Customize`.
2. Buat asetnya: `New Intangible Asset`, dengan `Item name` dan `Amortization rate`.
3. Catat pembeliannya dengan pembayaran atau faktur pembelian. Pada baris, pilih `Intangible assets, at cost` lalu asetnya.
4. Pada akhir setiap periode, catat amortisasi dengan `New Amortization Entry`, atau biarkan `Reports` → `Amortization Calculation Worksheet` menghitungnya lalu klik `New Amortization Entry` pada laporan.
5. Saat aset dijual atau tidak lagi bernilai, sunting aset itu, centang `Disposed intangible asset`, dan masukkan tanggalnya. Jika Anda menjualnya, catat dahulu penerimaannya ke `Intangible assets, at cost` → aset, persis seperti pada aset tetap.

Untuk rincian tiap langkah, baca [Aset tetap dan penyusutan](/assets/fixed-assets/) dan ganti nama-namanya dengan bantuan tabel di atas.

Jika Anda sudah memiliki aset itu sebelum mulai memakai Manager, masukkan harga perolehan dan amortisasinya sampai saat itu di `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Aset yang tidak berasal dari pembelian
Tidak semua aset tak berwujud dibeli dalam satu transaksi. Sebagian dari harga sebuah usaha yang Anda beli mungkin berupa goodwill atau daftar pelanggan. Biaya pengembangan yang semula Anda catat sebagai beban mungkin kelak harus disajikan sebagai aset, misalnya paten. Dalam kasus seperti itu, [entri jurnal](/accountants/journal-entries/) memindahkan jumlahnya: debit `Intangible assets, at cost` → aset, kredit akun tempat biaya itu berada sekarang. Standar akuntansi Anda menentukan kapan hal ini diperbolehkan.
:::

## Apa saja yang termasuk

| Biasanya aset tak berwujud | Biasanya beban |
|---|---|
| Perangkat lunak yang dibeli putus dengan lisensi beberapa tahun | Langganan perangkat lunak bulanan |
| Paten atau merek dagang yang Anda peroleh dengan membayar | Biaya perpanjangan |
| Biaya waralaba atau lisensi yang mencakup beberapa tahun | Biaya lisensi tahunan |
| Goodwill yang dibayar saat membeli sebuah usaha | Iklan, pelatihan |

Aturan akuntansi dan pajak untuk aset tak berwujud berbeda-beda. Tanyakan kepada akuntan Anda biaya mana saja yang memenuhi syarat.

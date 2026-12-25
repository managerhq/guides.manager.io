---
title: "Laba bukan kas"
description: "Mengapa bisnis yang untung bisa kehabisan uang, apa arti basis akrual dan basis kas, dan bagaimana Manager memungkinkan Anda melihat keduanya."
sourceHash: "eaab2c916b02"
---
Pemilik bisnis baru sering melihat saldo bank untuk menilai keadaan bisnisnya. Itu angka yang keliru untuk tujuan tersebut. Sebuah bisnis bisa untung tetapi kekurangan kas, atau merugi dengan saldo bank yang sehat.

## Mengapa keduanya berbeda

Ada empat hal yang menggerakkan kas tanpa menyentuh laba, atau menggerakkan laba tanpa menyentuh kas:

| Kejadian | Kas | Laba |
|---|---|---|
| Anda membuat faktur untuk pelanggan yang membayar bulan depan | Belum berubah | Naik sekarang |
| Pemasok menagih Anda dan Anda membayar bulan depan | Belum berubah | Turun sekarang |
| Anda membeli peralatan atau stok | Turun sekarang | Belum berubah (menjadi beban nanti, sebagai penyusutan atau saat stoknya terjual) |
| Anda menerima pinjaman, melunasi pinjaman, atau pemilik menyetor atau menarik uang | Berubah | Tidak pernah berubah |

## Dua cara menghitung

**Basis akrual** menghitung pendapatan saat Anda memperolehnya (tanggal faktur) dan beban saat Anda menanggungnya (tanggal tagihan). Beginilah akuntan mengukur kinerja, dan beginilah Manager mengerjakan pembukuan Anda.

**Basis kas** menghitung pendapatan saat uangnya masuk dan beban saat uangnya keluar. Sebagian otoritas pajak mengizinkan usaha kecil melapor dengan cara ini.

Contoh di bawah ini adalah bisnis yang sama, dihitung dengan kedua cara. Contoh ini dimulai dengan satu faktur: ubah bulan penerbitannya dan bulan pembayarannya. Lalu gunakan tombol “+ Tambah” di bagian atas untuk menambahkan pembayaran sebagian, dan setelah itu tagihan pemasok dan sewa.

<div data-widget="cash-accrual"></div>

## Contoh yang sama dalam bentuk tabel

Seorang pelanggan difakturkan 4,000 pada bulan Januari, membayar separuhnya pada bulan Februari dan sisanya pada bulan Maret. Tagihan pemasok sebesar 1,500 bertanggal Januari dan dibayar pada bulan Februari. Sewa 500 per bulan.

| Bulan | Akrual: pendapatan | Akrual: beban | Akrual: laba | Kas: pendapatan | Kas: beban | Kas: laba |
|---|--:|--:|--:|--:|--:|--:|
| Januari | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februari | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Maret | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Totalnya sama. Hanya waktunya yang berbeda.

## Di Manager Anda memilih per laporan

Anda tidak pernah memberi tahu Manager bahwa “bisnis ini berbasis kas”. Anda selalu memasukkan faktur pada tanggal penerbitannya dan penerimaan pada tanggal uangnya masuk. Lalu, pada setiap laporan, Anda memilih `Accounting method`: `Accrual basis` atau `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` dan laporan-laporan pajak semuanya mempunyai pilihan ini.
- Tab `Summary` mempunyai kotak centang `Show balances on cash basis` di formulir `Edit`.

Pada basis kas, Manager menghitung setiap faktur sebanding dengan bagian yang sudah dibayar. Faktur yang baru dibayar separuh menampilkan separuh pendapatannya dan separuh pajaknya. Faktur yang belum dibayar tidak lagi masuk dalam `Accounts receivable` dan `Accounts payable`.

::: tip Mana yang sebaiknya saya pakai?
Pakailah basis akrual untuk menjalankan bisnis: basis ini menunjukkan apakah Anda benar-benar menghasilkan uang. Pakailah basis kas hanya bila aturan pajak Anda memintanya. Jika Anda ragu mana yang berlaku bagi Anda, tanyakan kepada akuntan atau otoritas pajak Anda.
:::

## Memantau kas

Untuk melihat ke mana kas pergi, gunakan yang berikut ini:

- Tab `Bank and Cash Accounts` menampilkan saldo setiap akun.
- Laporan `Cash Flow Statement` menjelaskan perubahan kas selama suatu periode, dibagi menjadi aktivitas operasi, investasi dan pendanaan.
- Laporan `Aged Receivables` menampilkan siapa yang berutang kepada Anda dan sudah berapa lama. Faktur yang belum dibayar adalah laba yang belum dapat Anda belanjakan.

Selengkapnya di [Laporan keuangan](/reports/financial-statements/).

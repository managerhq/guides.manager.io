---
title: "Menyiapkan bisnis sungguhan"
navTitle: "Daftar periksa penyiapan"
description: "Daftar periksa untuk menyiapkan bisnis sungguhan di Manager, dalam urutan yang paling sedikit menimbulkan pekerjaan ulang."
sourceHash: "f716d3b98d47"
---
Kerjakan daftar ini satu kali dari awal sampai akhir. Kebanyakan langkah hanya memakan waktu semenit. Setiap langkah bertaut ke panduan yang menjelaskannya.

## Sebelum Anda memasukkan apa pun

| Langkah | Tempat | Panduan |
|---|---|---|
| Isi nama, alamat dan logo bisnis | `Settings` → `Business Details` | [Memasang dan membuat bisnis](/start/install/) |
| Atur mata uang dasar | `Settings` → `Currencies` → `Base Currency` | [Mengatur mata uang](/currencies/setup/) |
| Atur format tanggal dan angka | `Settings` → `Date & Number Format` | |
| Aktifkan tab yang Anda perlukan | `Customize` | [Memilih tab](/start/tabs/) |
| Pasang pengaturan pajak negara Anda, jika tersedia | `Extensions` di bilah atas | [Ekstensi](/customize/extensions/) |

## Membangun kerangkanya

| Langkah | Tempat | Panduan |
|---|---|---|
| Buat akun pendapatan dan beban | `Settings` → `Chart of Accounts` | [Bagan akun](/accountants/chart-of-accounts/) |
| Buat kode pajak, jika Anda memungut atau mengkreditkan pajak | `Settings` → `Tax Codes` | [Kode pajak](/tax/tax-codes/) |
| Tambahkan akun bank dan kas | `Bank and Cash Accounts` | [Akun bank dan kas](/banking/bank-accounts/) |
| Tambahkan para pemilik | `Capital Accounts` | [Akun modal](/assets/capital-accounts/) |
| Tambahkan pelanggan dan pemasok | `Customers`, `Suppliers` | [Pelanggan](/sales/customers/), [Pemasok](/purchases/suppliers/) |
| Tambahkan item persediaan, jika Anda menyimpan stok | `Inventory Items` | [Dasar-dasar persediaan](/inventory/basics/) |
| Tambahkan pegawai dan komponen slip gaji, jika Anda mempunyai pegawai | `Employees`, `Settings` → `Payslip Items` | [Pegawai](/payroll/employees/) |
| Tambahkan aset tetap | `Fixed Assets` | [Aset tetap](/assets/fixed-assets/) |

## Memasukkan posisi awal Anda

Lewati bagian ini jika bisnisnya benar-benar baru.

Pilih tanggal mulai, biasanya hari pertama tahun buku atau hari pertama suatu bulan. Lalu masukkan apa yang dimiliki dan apa yang menjadi utang bisnis pada hari sebelumnya.

| Langkah | Tempat |
|---|---|
| Saldo bank | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Faktur pelanggan yang belum dibayar | Masukkan satu per satu di `Sales Invoices` dengan tanggal aslinya |
| Faktur pemasok yang belum dibayar | Masukkan satu per satu di `Purchase Invoices` dengan tanggal aslinya |
| Kuantitas dan biaya perolehan stok | `Settings` → `Starting Balances` → `Inventory Items` |
| Aset tetap: harga perolehan dan penyusutan sampai saat ini | `Settings` → `Starting Balances` → `Fixed Assets` |
| Pinjaman, saldo pemilik dan akun neraca lainnya | `Settings` → `Starting Balances` |

Petunjuk lengkapnya ada di [Saldo awal](/accountants/starting-balances/).

## Merapikan tampilan dokumen

| Langkah | Tempat | Panduan |
|---|---|---|
| Aktifkan nomor faktur otomatis dan syarat pembayaran bawaan | `Form Defaults` di tab `Sales Invoices` | [Daftar dan alat massal](/customize/lists-and-bulk-tools/) |
| Tambahkan petunjuk pembayaran pada faktur | `Settings` → `Footers` | [Tema dan catatan kaki](/customize/themes-and-footers/) |
| Atur email | `Settings` → `Email Settings` | [Email](/customize/email/) |

## Melindungi pekerjaan Anda

| Langkah | Panduan |
|---|---|
| Buat cadangan, dan putuskan seberapa sering Anda akan membuatnya | [Mencadangkan dan memulihkan](/admin/backup/) |
| Di edisi server atau cloud, tambahkan pengguna dan tentukan apa yang boleh dilakukan masing-masing | [Pengguna dan izin](/admin/users-and-permissions/) |

## Memeriksanya

Buka tab `Summary`.

- Apakah `Cash & cash equivalents` sama dengan total saldo bank Anda yang sebenarnya pada tanggal mulai, ditambah atau dikurangi apa yang sudah Anda masukkan sejak itu?
- Apakah `Accounts receivable` dan `Accounts payable` cocok dengan utang pelanggan kepada Anda dan utang Anda kepada pemasok?
- Apakah ada baris `Suspense`? Jika ada, klik baris itu dan perbaiki isinya. Lihat [Akun Sementara](/accountants/suspense/).

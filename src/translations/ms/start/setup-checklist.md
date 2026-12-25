---
title: "Persediaan sebenar"
navTitle: "Senarai semak persediaan"
description: "Senarai semak untuk menyediakan perniagaan sebenar dalam Manager, mengikut urutan yang paling kurang memerlukan kerja semula."
sourceHash: "f716d3b98d47"
---
Ikuti senarai ini sekali dari awal hingga akhir. Kebanyakan langkah mengambil masa seminit. Setiap langkah dipautkan kepada panduan yang menerangkannya.

## Sebelum anda memasukkan apa-apa

| Langkah | Di mana | Panduan |
|---|---|---|
| Masukkan nama, alamat dan logo perniagaan | `Settings` → `Business Details` | [Pasang dan cipta perniagaan](/start/install/) |
| Tetapkan mata wang asas | `Settings` → `Currencies` → `Base Currency` | [Sediakan mata wang](/currencies/setup/) |
| Tetapkan format tarikh dan nombor | `Settings` → `Date & Number Format` | |
| Hidupkan tab yang anda perlukan | `Customize` | [Pilih tab anda](/start/tabs/) |
| Pasang persediaan cukai negara anda, jika ada | `Extensions` pada bar atas | [Sambungan](/customize/extensions/) |

## Bina rangka kerja

| Langkah | Di mana | Panduan |
|---|---|---|
| Cipta akaun pendapatan dan perbelanjaan | `Settings` → `Chart of Accounts` | [Carta akaun](/accountants/chart-of-accounts/) |
| Cipta kod cukai, jika anda mengenakan atau menuntut cukai | `Settings` → `Tax Codes` | [Kod cukai](/tax/tax-codes/) |
| Tambah akaun bank dan tunai | `Bank and Cash Accounts` | [Akaun bank dan tunai](/banking/bank-accounts/) |
| Tambah pemilik | `Capital Accounts` | [Akaun modal](/assets/capital-accounts/) |
| Tambah pelanggan dan pembekal | `Customers`, `Suppliers` | [Pelanggan](/sales/customers/), [Pembekal](/purchases/suppliers/) |
| Tambah item inventori, jika anda menyimpan stok | `Inventory Items` | [Asas inventori](/inventory/basics/) |
| Tambah pekerja dan butiran penyata gaji, jika anda mempunyai kakitangan | `Employees`, `Settings` → `Payslip Items` | [Pekerja](/payroll/employees/) |
| Tambah aset tetap | `Fixed Assets` | [Aset tetap](/assets/fixed-assets/) |

## Bawa masuk kedudukan pembukaan anda

Langkau bahagian ini jika perniagaan itu baru sahaja bermula.

Pilih tarikh mula, biasanya hari pertama tahun kewangan atau hari pertama sesuatu bulan. Kemudian masukkan apa yang dimiliki dan dihutang oleh perniagaan pada hari sebelumnya.

| Langkah | Di mana |
|---|---|
| Baki bank | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Invois pelanggan yang belum dibayar | Masukkan setiap satunya dalam `Sales Invoices` dengan tarikh asalnya |
| Invois pembekal yang belum dibayar | Masukkan setiap satunya dalam `Purchase Invoices` dengan tarikh asalnya |
| Kuantiti dan kos stok | `Settings` → `Starting Balances` → `Inventory Items` |
| Aset tetap: kos dan susut nilai setakat ini | `Settings` → `Starting Balances` → `Fixed Assets` |
| Pinjaman, baki pemilik dan akaun kunci kira-kira yang lain | `Settings` → `Starting Balances` |

Arahan penuh terdapat dalam [Baki permulaan](/accountants/starting-balances/).

## Jadikan dokumen kelihatan kemas

| Langkah | Di mana | Panduan |
|---|---|---|
| Hidupkan nombor invois automatik dan terma bayaran lalai | `Form Defaults` pada tab `Sales Invoices` | [Senarai dan alat pukal](/customize/lists-and-bulk-tools/) |
| Tambah arahan bayaran pada invois | `Settings` → `Footers` | [Tema dan pengaki](/customize/themes-and-footers/) |
| Sediakan e-mel | `Settings` → `Email Settings` | [E-mel](/customize/email/) |

## Lindungi kerja anda

| Langkah | Panduan |
|---|---|
| Buat sandaran, dan tentukan kekerapan anda akan membuatnya | [Sandaran dan pemulihan](/admin/backup/) |
| Pada edisi pelayan atau edisi awan, tambah pengguna dan tetapkan apa yang boleh dilakukan oleh setiap pengguna | [Pengguna dan kebenaran](/admin/users-and-permissions/) |

## Semak hasilnya

Buka tab `Summary`.

- Adakah `Cash & cash equivalents` sama dengan jumlah baki bank sebenar anda pada tarikh mula, ditambah atau ditolak apa yang telah anda masukkan sejak itu?
- Adakah `Accounts receivable` dan `Accounts payable` sepadan dengan hutang pelanggan kepada anda dan hutang anda kepada pembekal?
- Adakah terdapat baris `Suspense`? Jika ada, klik baris itu dan betulkan apa yang ada di dalamnya. Lihat [Akaun Tergantung](/accountants/suspense/).

---
title: "Semua laporan"
description: "Setiap laporan bawaan, dikelompokkan seperti di tab Laporan, beserta apa yang ditampilkannya dan kapan memakainya."
sourceHash: "c36742b912e4"
---
Tab `Reports` mengelompokkan laporan di bawah beberapa judul. Sebuah laporan hanya muncul jika fitur yang terkait dengannya dipakai: laporan persediaan muncul setelah Anda memiliki tab `Inventory Items`, laporan pajak setelah Anda memiliki kode pajak.

Untuk cara membuat, menduplikasi, dan membagikan laporan, lihat [Laporan keuangan](/reports/financial-statements/).

## Laporan Keuangan

| Laporan | Menampilkan |
|---|---|
| `Profit and Loss Statement` | Pendapatan, beban, dan laba bersih untuk suatu periode |
| `Profit and Loss Statement by Group` | Rincian satu kelompok laba rugi |
| `Balance Sheet` | Aset, kewajiban, dan ekuitas pada suatu tanggal |
| `Balance Sheet by Group` | Rincian satu kelompok neraca |
| `Cash Flow Statement` | Pergerakan kas menurut aktivitas operasi, investasi, dan pendanaan |
| `Statement of Changes in Equity` | Saldo awal, laba, mutasi lain, dan saldo akhir setiap akun ekuitas |

## Perkiraan

| Laporan | Menampilkan |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | Angka aktual dibandingkan dengan jumlah anggaran yang Anda masukkan di laporan itu |
| `Forecast Profit & Loss Statement` | Proyeksi laba rugi dari perkiraan Anda. Muncul setelah ada perkiraan di `Settings` → `Forecasts` |

Lihat [Anggaran dan perkiraan](/reports/financial-statements/#budgets-and-forecasts).

## Kas & Setara Kas

| Laporan | Menampilkan |
|---|---|
| `Receipts & Payments Summary` | Uang masuk dan keluar per akun untuk suatu periode |
| `Bank Account Summary` | Saldo awal, penerimaan, pembayaran, dan saldo akhir setiap akun bank |

## Buku Besar

| Laporan | Menampilkan |
|---|---|
| `Trial Balance` | Saldo debit atau kredit setiap akun |
| `General Ledger Summary` | Saldo awal, debit, kredit, dan saldo akhir setiap akun |
| `General Ledger Transactions` | Setiap posting, bila perlu hanya untuk satu akun |

## Kode Pajak

| Laporan | Menampilkan |
|---|---|
| `Tax Audit` | Jumlah neto dan pajak untuk setiap kode pajak, dengan penelusuran rincian |
| `Tax Summary` | Pajak yang dipungut dan dibayar untuk setiap kode, serta selisih bersihnya |
| `Tax Totals` | Total sebelum pajak, pajak, dan total setelah pajak untuk setiap kode |
| `Tax Reconciliation` | Mutasi akun-akun pajak |
| `Tax Transactions` | Setiap baris yang dikenai pajak |
| `Taxable Sales per Customer` | Penjualan kena pajak per pelanggan |
| `Taxable Purchases per Supplier` | Pembelian kena pajak per pemasok |

Lihat [Laporan pajak](/tax/tax-reports/).

## Pelanggan

| Laporan | Menampilkan | Gunakan untuk |
|---|---|---|
| `Aged Receivables` | Faktur belum dibayar, dikelompokkan menurut lamanya lewat jatuh tempo | Menagih pembayaran |
| `Customer Summary` | Saldo awal, jumlah difakturkan, jumlah diterima, dan saldo akhir per pelanggan | Meninjau suatu periode |
| `Customer Statements (Unpaid Invoices)` | Faktur satu pelanggan yang masih terutang | Mengirim pengingat |
| `Customer Statements (Transactions)` | Aktivitas satu pelanggan dengan saldo berjalan | Mencocokkan saldo dengan pelanggan |

## Pemasok

| Laporan | Menampilkan |
|---|---|
| `Aged Payables` | Faktur pemasok yang belum dibayar menurut umurnya |
| `Supplier Summary` | Saldo awal, jumlah difakturkan, jumlah dibayar, dan saldo akhir per pemasok |
| `Supplier Statements (Unpaid Invoices)` | Faktur satu pemasok yang masih terutang |
| `Supplier Statements (Transactions)` | Aktivitas satu pemasok |

## Faktur Penjualan

| Laporan | Menampilkan |
|---|---|
| `Sales Invoice Totals by Customer` | Penjualan per pelanggan |
| `Sales Invoice Totals by Item` | Penjualan per item |
| `Sales Invoice Totals by Custom Field` | Penjualan yang dikelompokkan menurut salah satu kolom kustom Anda |

## Persediaan Barang

| Laporan | Menampilkan |
|---|---|
| `Inventory Value Summary` | Nilai awal, pembelian, produksi, penyesuaian, biaya pokok penjualan, dan nilai akhir per barang |
| `Inventory Quantity Summary` | Hal yang sama dalam satuan unit |
| `Inventory Profit Margin` | Penjualan, biaya pokok penjualan, laba, dan margin per barang |
| `Inventory Price List` | Harga jual |
| `Inventory Costing Calculation Worksheet` | Kuantitas dan nilai akhir menurut metode penilaian yang dipilih |
| `Inventory Quantity by Location` | Kuantitas yang tersedia per lokasi |

Lihat [Dasar-dasar persediaan](/inventory/basics/).

## Aset Tetap dan Aset Tak Berwujud

| Laporan | Menampilkan |
|---|---|
| `Fixed Asset Summary` | Harga perolehan, penyusutan, dan nilai buku per aset |
| `Depreciation Calculation Worksheet` | Penyusutan hasil perhitungan untuk suatu periode, dan yang masih harus dicatat |
| `Intangible Asset Summary` | Harga perolehan, amortisasi, dan nilai buku |
| `Amortization Calculation Worksheet` | Amortisasi hasil perhitungan untuk suatu periode |

## Pegawai dan Slip Gaji

| Laporan | Menampilkan |
|---|---|
| `Employee Summary` | Total slip gaji per pegawai |
| `Employee Statements (Transactions)` | Slip gaji dan pembayaran untuk satu pegawai |
| `Payslip Summary` | Total per komponen slip gaji |
| `Payslip Totals per Item and Employee` | Total per komponen, dirinci per pegawai |

## Lainnya

| Judul | Laporan | Menampilkan |
|---|---|---|
| Klaim Pengeluaran | `Expense Claims Summary` | Klaim yang dibayar oleh pembayar klaim pengeluaran, per pembayar. Klaim yang dibayar pegawai dan pemilik tidak termasuk |
| Akun Modal | `Capital Accounts Summary` | Mutasi akun setiap pemilik |
| Waktu yang Dapat Ditagihkan | `Billable Time Summary` | Waktu per pelanggan dan status |
| Divisi | `Division Exception Report` | Transaksi tanpa divisi |
| Investasi | `Realized investment gains (losses)` | Laba dari penjualan investasi |
| Mata Uang | `Realized Currency Gains and Losses` | Keuntungan selisih kurs atas saldo yang sudah dilunasi |
| Laporan Kustom | `Custom Reports` | Laporan yang Anda rancang sendiri |

## Laporan mana yang menjawab pertanyaan saya?

| Pertanyaan | Laporan |
|---|---|
| Apakah saya menghasilkan laba? | `Profit and Loss Statement` |
| Apa yang saya miliki dan apa utang saya? | `Balance Sheet` |
| Ke mana perginya kas? | `Cash Flow Statement` |
| Siapa yang berutang kepada saya, dan sudah terlambat berapa lama? | `Aged Receivables` |
| Apa yang harus segera saya bayar? | `Aged Payables` |
| Berapa pajak yang harus saya setor? | `Tax Summary` |
| Produk mana yang paling menguntungkan? | `Inventory Profit Margin` |
| Siapa pelanggan terbesar saya? | `Sales Invoice Totals by Customer` |
| Berapa biaya penggajian? | `Payslip Summary` |
| Apa yang diperlukan akuntan saya? | `Trial Balance`, `General Ledger Transactions`, dan sebuah [cadangan](/admin/backup/) |

Jika tidak ada yang cocok, lihat [Laporan kustom dan pencarian lanjutan](/reports/custom-reports/).

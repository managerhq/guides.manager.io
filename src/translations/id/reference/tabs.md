---
title: "Semua tabulasi"
description: "Referensi: semua tabulasi sesuai urutan tampilnya, kegunaan masing-masing, apa yang diperlukannya, dan panduan yang menjelaskannya."
---
Tabulasi diaktifkan dan dinonaktifkan dengan `Customize`, di bawah daftar tabulasi. Empat di antaranya selalu aktif. Tabulasi yang berisi catatan tetap terlihat meskipun centangnya dihapus. Lihat [Memilih tabulasi](/start/tabs/).

| Tabulasi | Yang dicatat | Memengaruhi akun | Memerlukan | Panduan |
|---|---|---|---|---|
| `Summary` | – | – | Selalu aktif | [Tabulasi Ringkasan](/reports/summary/) |
| `Bank and Cash Accounts` | Rekening bank, kas kecil, kartu | – | | [Akun bank dan kas](/banking/bank-accounts/) |
| `Receipts` | Uang yang diterima | Ya | `Bank and Cash Accounts` | [Penerimaan dan pembayaran](/banking/receipts-and-payments/) |
| `Payments` | Uang yang dibayarkan | Ya | `Bank and Cash Accounts` | [Penerimaan dan pembayaran](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Uang yang dipindahkan antarakun Anda | Ya | `Bank and Cash Accounts` | [Transfer antar akun](/banking/transfers/) |
| `Bank Reconciliations` | Saldo rekening koran sebagai pembanding | Tidak | `Bank and Cash Accounts` | [Rekonsiliasi bank](/banking/reconciliation/) |
| `Expense Claims` | Biaya yang dibayar seseorang dengan uang pribadi | Ya | | [Klaim pengeluaran](/purchases/expense-claims/) |
| `Customers` | Pihak yang membeli dari Anda secara kredit | – | | [Pelanggan](/sales/customers/) |
| `Sales Quotes` | Penawaran kepada pelanggan | Tidak | `Customers` | [Penawaran dan pesanan](/sales/quotes-and-orders/) |
| `Sales Orders` | Pesanan dari pelanggan | Tidak | `Customers` | [Penawaran dan pesanan](/sales/quotes-and-orders/) |
| `Sales Invoices` | Tagihan kepada pelanggan | Ya | `Customers` | [Faktur penjualan](/sales/sales-invoices/) |
| `Credit Notes` | Pengurangan utang pelanggan | Ya | `Sales Invoices` | [Nota kredit dan pengembalian dana](/sales/credit-notes/) |
| `Late Payment Fees` | Denda atas faktur yang lewat jatuh tempo | Ya | `Sales Invoices` | [Denda keterlambatan dan diskon](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Barang yang diserahkan kepada pelanggan | Tidak | `Customers` | [Surat jalan](/sales/delivery-notes/) |
| `Billable Time` | Jam kerja yang akan difakturkan | Ya | `Sales Invoices` | [Waktu dan beban yang dapat ditagihkan](/sales/billable-time/) |
| `Withholding Tax Receipts` | Bukti potong pajak dari pelanggan | Ya | `Sales Invoices` | [Potongan pajak penghasilan](/tax/withholding-tax/) |
| `Suppliers` | Pihak tempat Anda membeli secara kredit | – | | [Pemasok](/purchases/suppliers/) |
| `Purchase Quotes` | Penawaran dari pemasok | Tidak | `Suppliers` | [Pesanan dan penerimaan barang](/purchases/purchase-orders/) |
| `Purchase Orders` | Pesanan Anda kepada pemasok | Tidak | `Suppliers` | [Pesanan dan penerimaan barang](/purchases/purchase-orders/) |
| `Purchase Invoices` | Tagihan dari pemasok | Ya | `Suppliers` | [Faktur pembelian](/purchases/purchase-invoices/) |
| `Debit Notes` | Pengurangan utang Anda | Ya | `Purchase Invoices` | [Nota debit](/purchases/debit-notes/) |
| `Goods Receipts` | Barang yang sudah datang | Tidak | `Suppliers` | [Pesanan dan penerimaan barang](/purchases/purchase-orders/) |
| `Inventory Items` | Barang yang Anda stok | – | | [Dasar-dasar persediaan](/inventory/basics/) |
| `Inventory Transfers` | Stok yang dipindahkan antarlokasi | Tidak | `Inventory Items` | [Lokasi, pemindahan, dan penghapusan](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Stok yang hilang atau terpakai | Ya | `Inventory Items` | [Lokasi, pemindahan, dan penghapusan](/inventory/locations-and-write-offs/) |
| `Production Orders` | Barang yang diproduksi | Ya | `Inventory Items` | [Perakitan dan produksi](/inventory/kits-and-production/) |
| `Projects` | Pekerjaan yang labanya ingin diukur | – | | [Divisi dan proyek](/accountants/divisions-and-projects/) |
| `Employees` | Orang yang Anda gaji | – | | [Pegawai](/payroll/employees/) |
| `Payslips` | Gaji untuk suatu periode | Ya | `Employees` | [Slip gaji](/payroll/payslips/) |
| `Investments` | Surat berharga yang dimiliki | – | | [Investasi](/assets/investments/) |
| `Fixed Assets` | Peralatan, kendaraan, bangunan | – | | [Aset tetap](/assets/fixed-assets/) |
| `Depreciation Entries` | Penyusutan yang dibebankan | Ya | `Fixed Assets` | [Aset tetap](/assets/fixed-assets/) |
| `Intangible Assets` | Perangkat lunak, lisensi, goodwill | – | | [Aset tak berwujud](/assets/intangible-assets/) |
| `Amortization Entries` | Amortisasi yang dibebankan | Ya | `Intangible Assets` | [Aset tak berwujud](/assets/intangible-assets/) |
| `Capital Accounts` | Bagian para pemilik | – | | [Akun modal](/assets/capital-accounts/) |
| `Special Accounts` | Pinjaman, simpanan, dan sejenisnya | – | | [Akun spesial](/assets/special-accounts/) |
| `Journal Entries` | Debit dan kredit manual | Ya | Selalu aktif | [Penjurnalan](/accountants/journal-entries/) |
| `Folders` | Tempat melampirkan file yang tidak terkait dengan satu transaksi tertentu | Tidak | | [Daftar dan alat massal](/customize/lists-and-bulk-tools/) |
| `Reports` | Laporan tersimpan | – | Selalu aktif | [Semua laporan](/reports/all-reports/) |
| `Settings` | Penyiapan | – | Selalu aktif | [Semua pengaturan](/reference/settings/) |

"Memengaruhi akun" menunjukkan apakah catatan di tabulasi itu mengubah saldo dalam laporan keuangan Anda. Tabulasi bertanda "–" berisi data induk (pelanggan, barang, aset) atau layar, bukan transaksi.

## Ketika yang dicari ternyata bukan tabulasi

Beberapa hal yang dicari orang sebagai tabulasi sebenarnya adalah pengaturan atau akun:

| Yang dicari | Sebenarnya |
|---|---|
| Beban yang dapat ditagihkan | Sebuah akun, diaktifkan di `Settings` → `Billable Expenses` |
| Item bukan persediaan, perakitan persediaan | `Settings` |
| Transaksi berulang | `Settings` → `Recurring Transactions` |
| Kode pajak, mata uang, bagan akun | `Settings` |
| Aturan bank | `Settings` → `Bank Rules` |
| Pengguna | Bilah atas, pada edisi server dan cloud |

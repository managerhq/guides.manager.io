---
title: "Setiap tab"
description: "Rujukan: semua tab mengikut urutan paparannya, kegunaan setiap satu, apa yang diperlukannya dan panduan yang menerangkannya."
sourceHash: "befda6fa3c38"
---
Tab dihidupkan dan dimatikan dengan `Customize`, di bawah senarai tab. Empat tab sentiasa hidup. Tab yang mengandungi rekod kekal kelihatan walaupun tandanya dibuang. Lihat [Pilih tab anda](/start/tabs/).

| Tab | Merekodkan | Menjejaskan akaun | Memerlukan | Panduan |
|---|---|---|---|---|
| `Summary` | – | – | Sentiasa hidup | [Tab Ringkasan](/reports/summary/) |
| `Bank and Cash Accounts` | Akaun bank, laci tunai, kad | – | | [Akaun bank dan tunai](/banking/bank-accounts/) |
| `Receipts` | Wang yang diterima | Ya | `Bank and Cash Accounts` | [Resit dan bayaran](/banking/receipts-and-payments/) |
| `Payments` | Wang yang dibayar | Ya | `Bank and Cash Accounts` | [Resit dan bayaran](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Wang yang dipindahkan antara akaun anda | Ya | `Bank and Cash Accounts` | [Pemindahan antara akaun](/banking/transfers/) |
| `Bank Reconciliations` | Baki penyata untuk disemak | Tidak | `Bank and Cash Accounts` | [Penyesuaian bank](/banking/reconciliation/) |
| `Expense Claims` | Kos yang dibayar oleh seseorang dengan wang sendiri | Ya | | [Tuntutan perbelanjaan](/purchases/expense-claims/) |
| `Customers` | Orang yang membeli daripada anda secara kredit | – | | [Pelanggan](/sales/customers/) |
| `Sales Quotes` | Tawaran kepada pelanggan | Tidak | `Customers` | [Sebut harga dan pesanan](/sales/quotes-and-orders/) |
| `Sales Orders` | Pesanan daripada pelanggan | Tidak | `Customers` | [Sebut harga dan pesanan](/sales/quotes-and-orders/) |
| `Sales Invoices` | Bil kepada pelanggan | Ya | `Customers` | [Invois jualan](/sales/sales-invoices/) |
| `Credit Notes` | Pengurangan hutang pelanggan | Ya | `Sales Invoices` | [Nota kredit dan bayaran balik](/sales/credit-notes/) |
| `Late Payment Fees` | Caj ke atas invois yang tertunggak | Ya | `Sales Invoices` | [Caj lewat bayar dan diskaun](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Barang yang diserahkan kepada pelanggan | Tidak | `Customers` | [Nota serahan](/sales/delivery-notes/) |
| `Billable Time` | Jam kerja untuk diinvoiskan | Ya | `Sales Invoices` | [Masa dan perbelanjaan boleh dibil](/sales/billable-time/) |
| `Withholding Tax Receipts` | Sijil cukai daripada pelanggan | Ya | `Sales Invoices` | [Cukai pegangan](/tax/withholding-tax/) |
| `Suppliers` | Orang yang menjual kepada anda secara kredit | – | | [Pembekal](/purchases/suppliers/) |
| `Purchase Quotes` | Tawaran daripada pembekal | Tidak | `Suppliers` | [Pesanan dan resit barangan](/purchases/purchase-orders/) |
| `Purchase Orders` | Pesanan anda kepada pembekal | Tidak | `Suppliers` | [Pesanan dan resit barangan](/purchases/purchase-orders/) |
| `Purchase Invoices` | Bil daripada pembekal | Ya | `Suppliers` | [Invois belian](/purchases/purchase-invoices/) |
| `Debit Notes` | Pengurangan jumlah yang anda berhutang | Ya | `Purchase Invoices` | [Nota debit](/purchases/debit-notes/) |
| `Goods Receipts` | Barang yang tiba | Tidak | `Suppliers` | [Pesanan dan resit barangan](/purchases/purchase-orders/) |
| `Inventory Items` | Barang yang anda simpan sebagai stok | – | | [Asas inventori](/inventory/basics/) |
| `Inventory Transfers` | Stok yang dipindahkan antara lokasi | Tidak | `Inventory Items` | [Lokasi, pemindahan dan hapus kira](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Stok yang hilang atau digunakan | Ya | `Inventory Items` | [Lokasi, pemindahan dan hapus kira](/inventory/locations-and-write-offs/) |
| `Production Orders` | Barang yang dikilangkan | Ya | `Inventory Items` | [Kit dan pesanan pengeluaran](/inventory/kits-and-production/) |
| `Projects` | Kerja yang ingin diukur untungnya | – | | [Bahagian dan projek](/accountants/divisions-and-projects/) |
| `Employees` | Orang yang anda bayar gaji | – | | [Pekerja](/payroll/employees/) |
| `Payslips` | Gaji bagi sesuatu tempoh | Ya | `Employees` | [Penyata gaji](/payroll/payslips/) |
| `Investments` | Sekuriti yang dipegang | – | | [Pelaburan](/assets/investments/) |
| `Fixed Assets` | Peralatan, kenderaan, bangunan | – | | [Aset tetap](/assets/fixed-assets/) |
| `Depreciation Entries` | Susut nilai yang dicaj | Ya | `Fixed Assets` | [Aset tetap](/assets/fixed-assets/) |
| `Intangible Assets` | Perisian, lesen, muhibah | – | | [Aset tak ketara](/assets/intangible-assets/) |
| `Amortization Entries` | Pelunasan yang dicaj | Ya | `Intangible Assets` | [Aset tak ketara](/assets/intangible-assets/) |
| `Capital Accounts` | Kepentingan pemilik | – | | [Akaun modal](/assets/capital-accounts/) |
| `Special Accounts` | Pinjaman, deposit dan seumpamanya | – | | [Akaun khas](/assets/special-accounts/) |
| `Journal Entries` | Debit dan kredit manual | Ya | Sentiasa hidup | [Catatan jurnal](/accountants/journal-entries/) |
| `Folders` | Tempat untuk melampirkan fail yang tidak berkaitan dengan satu transaksi tertentu | Tidak | | [Senarai dan alat pukal](/customize/lists-and-bulk-tools/) |
| `Reports` | Laporan yang disimpan | – | Sentiasa hidup | [Semua laporan](/reports/all-reports/) |
| `Settings` | Persediaan | – | Sentiasa hidup | [Setiap tetapan](/reference/settings/) |

“Menjejaskan akaun” menyatakan sama ada rekod pada tab itu mengubah baki dalam penyata kewangan anda. Tab bertanda “–” mengandungi rekod induk (pelanggan, item, aset) atau skrin, bukan transaksi.

## Apabila yang dicari bukan tab

Sesetengah perkara yang dicari orang sebagai tab sebenarnya ialah tetapan atau akaun:

| Yang dicari | Sebenarnya |
|---|---|
| Perbelanjaan boleh dibil | Satu akaun, dihidupkan di `Settings` → `Billable Expenses` |
| Item bukan inventori, kit inventori | `Settings` |
| Transaksi berulang | `Settings` → `Recurring Transactions` |
| Kod cukai, mata wang, carta akaun | `Settings` |
| Peraturan bank | `Settings` → `Bank Rules` |
| Pengguna | Bar atas, pada edisi pelayan dan edisi awan |

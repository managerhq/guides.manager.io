---
title: "Tüm sekmeler"
description: "Başvuru: göründükleri sırayla tüm sekmeler; her birinin ne işe yaradığı, neye ihtiyaç duyduğu ve onu açıklayan kılavuz."
sourceHash: "befda6fa3c38"
---
Sekmeler, sekme listesinin altındaki `Customize` bağlantısıyla açılıp kapatılır. Dördü her zaman açıktır. İçinde kayıt bulunan bir sekme, işareti kaldırılsa bile görünür kalır. Bkz. [Sekmelerinizi seçin](/start/tabs/).

| Sekme | Kaydettiği | Hesapları etkiler | Gerektirdiği | Kılavuz |
|---|---|---|---|---|
| `Summary` | – | – | Her zaman açık | [Özet sekmesi](/reports/summary/) |
| `Bank and Cash Accounts` | Banka hesapları, kasalar, kartlar | – | | [Banka ve nakit hesapları](/banking/bank-accounts/) |
| `Receipts` | Alınan para | Evet | `Bank and Cash Accounts` | [Tahsilatlar ve ödemeler](/banking/receipts-and-payments/) |
| `Payments` | Ödenen para | Evet | `Bank and Cash Accounts` | [Tahsilatlar ve ödemeler](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Hesaplarınız arasında aktarılan para | Evet | `Bank and Cash Accounts` | [Hesaplar arası transferler](/banking/transfers/) |
| `Bank Reconciliations` | Karşılaştırma yapılacak ekstre bakiyeleri | Hayır | `Bank and Cash Accounts` | [Banka mutabakatı](/banking/reconciliation/) |
| `Expense Claims` | Birinin kendi cebinden ödediği masraflar | Evet | | [Gider talepleri](/purchases/expense-claims/) |
| `Customers` | Vadeli satış yaptığınız kişiler | – | | [Müşteriler](/sales/customers/) |
| `Sales Quotes` | Müşterilere verilen teklifler | Hayır | `Customers` | [Teklifler ve siparişler](/sales/quotes-and-orders/) |
| `Sales Orders` | Müşterilerin siparişleri | Hayır | `Customers` | [Teklifler ve siparişler](/sales/quotes-and-orders/) |
| `Sales Invoices` | Müşterilere kesilen faturalar | Evet | `Customers` | [Satış faturaları](/sales/sales-invoices/) |
| `Credit Notes` | Müşteri borçlarındaki azaltmalar | Evet | `Sales Invoices` | [Alacak dekontları ve para iadeleri](/sales/credit-notes/) |
| `Late Payment Fees` | Vadesi geçmiş faturalar için alınan ücretler | Evet | `Sales Invoices` | [Geç ödeme ücretleri ve erken ödeme indirimleri](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Müşterilere teslim edilen mallar | Hayır | `Customers` | [Sevk irsaliyeleri](/sales/delivery-notes/) |
| `Billable Time` | Faturalanacak saatler | Evet | `Sales Invoices` | [Faturalanabilir süre ve giderler](/sales/billable-time/) |
| `Withholding Tax Receipts` | Müşterilerden gelen vergi belgeleri | Evet | `Sales Invoices` | [Stopaj vergisi](/tax/withholding-tax/) |
| `Suppliers` | Vadeli alım yaptığınız kişiler | – | | [Satıcılar](/purchases/suppliers/) |
| `Purchase Quotes` | Satıcılardan gelen teklifler | Hayır | `Suppliers` | [Siparişler ve mal makbuzları](/purchases/purchase-orders/) |
| `Purchase Orders` | Satıcılara verdiğiniz siparişler | Hayır | `Suppliers` | [Siparişler ve mal makbuzları](/purchases/purchase-orders/) |
| `Purchase Invoices` | Satıcılardan gelen faturalar | Evet | `Suppliers` | [Satın alma faturaları](/purchases/purchase-invoices/) |
| `Debit Notes` | Borcunuzdaki azaltmalar | Evet | `Purchase Invoices` | [Borç dekontları](/purchases/debit-notes/) |
| `Goods Receipts` | Gelen mallar | Hayır | `Suppliers` | [Siparişler ve mal makbuzları](/purchases/purchase-orders/) |
| `Inventory Items` | Stokta tuttuğunuz mallar | – | | [Stokun temelleri](/inventory/basics/) |
| `Inventory Transfers` | Konumlar arasında taşınan stok | Hayır | `Inventory Items` | [Konumlar, transferler ve stoktan düşümler](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Kaybolan veya kullanılan stok | Evet | `Inventory Items` | [Konumlar, transferler ve stoktan düşümler](/inventory/locations-and-write-offs/) |
| `Production Orders` | Üretilen mallar | Evet | `Inventory Items` | [Setler ve üretim siparişleri](/inventory/kits-and-production/) |
| `Projects` | Kârını ölçmek istediğiniz işler | – | | [Bölümler ve projeler](/accountants/divisions-and-projects/) |
| `Employees` | Ücret ödediğiniz kişiler | – | | [Personel](/payroll/employees/) |
| `Payslips` | Bir döneme ait ücret | Evet | `Employees` | [Maaş bordroları](/payroll/payslips/) |
| `Investments` | Elde tutulan menkul kıymetler | – | | [Yatırımlar](/assets/investments/) |
| `Fixed Assets` | Ekipman, taşıtlar, binalar | – | | [Duran varlıklar](/assets/fixed-assets/) |
| `Depreciation Entries` | Ayrılan amortisman | Evet | `Fixed Assets` | [Duran varlıklar](/assets/fixed-assets/) |
| `Intangible Assets` | Yazılım, lisanslar, şerefiye | – | | [Maddi olmayan duran varlıklar](/assets/intangible-assets/) |
| `Amortization Entries` | Ayrılan itfa payı | Evet | `Intangible Assets` | [Maddi olmayan duran varlıklar](/assets/intangible-assets/) |
| `Capital Accounts` | Sahiplerin işletmedeki payları | – | | [Sermaye hesapları](/assets/capital-accounts/) |
| `Special Accounts` | Krediler, depozitolar ve benzerleri | – | | [Özel hesaplar](/assets/special-accounts/) |
| `Journal Entries` | Elle girilen borç ve alacak kayıtları | Evet | Her zaman açık | [Yevmiye kayıtları](/accountants/journal-entries/) |
| `Folders` | Tek bir işleme ait olmayan dosyaları eklemek için yerler | Hayır | | [Listeler ve toplu işlem araçları](/customize/lists-and-bulk-tools/) |
| `Reports` | Kaydedilmiş raporlar | – | Her zaman açık | [Tüm raporlar](/reports/all-reports/) |
| `Settings` | Yapılandırma | – | Her zaman açık | [Tüm ayarlar](/reference/settings/) |

“Hesapları etkiler” sütunu, sekmedeki kayıtların finansal tablolarınızdaki bakiyeleri değiştirip değiştirmediğini belirtir. “–” ile işaretlenen sekmeler işlem değil, ana kayıtlar (müşteriler, ürünler, varlıklar) veya ekranlar içerir.

## Sekme sanılan ama sekme olmayanlar

İnsanların sekme olarak aradığı bazı şeyler aslında ayar veya hesaptır:

| Aradığınız | Aslında |
|---|---|
| Faturalandırılabilir giderler | `Settings` → `Billable Expenses` altında açılan bir hesap |
| Stok dışı ürünler, envanter setleri | `Settings` |
| Tekrarlanan işlemler | `Settings` → `Recurring Transactions` |
| Vergi kodları, para birimleri, hesap planı | `Settings` |
| Banka kuralları | `Settings` → `Bank Rules` |
| Kullanıcılar | Üst çubuk, sunucu ve bulut sürümlerinde |

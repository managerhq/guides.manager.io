---
title: "Bütün tablar"
description: "Məlumat: göründükləri sıra ilə bütün tablar, hər birinin nə üçün olduğu, nə tələb etdiyi və onu izah edən təlimat."
sourceHash: "befda6fa3c38"
---
Tablar tab siyahısının altındakı `Customize` düyməsi ilə aktivləşdirilir və söndürülür. Dördü həmişə aktivdir. İçində qeydlər olan tab işarəsi götürülsə belə görünən qalır. Bax: [Tablarınızı seçin](/start/tabs/).

| Tab | Qeydlər | Hesablara təsir edir | Nə tələb edir | Təlimat |
|---|---|---|---|---|
| `Summary` | – | – | Həmişə aktivdir | [Xülasə tabı](/reports/summary/) |
| `Bank and Cash Accounts` | Bank hesabları, kassalar, kartlar | – | | [Bank və kassa hesabları](/banking/bank-accounts/) |
| `Receipts` | Alınmış pul | Bəli | `Bank and Cash Accounts` | [Mədaxillər və ödəmələr](/banking/receipts-and-payments/) |
| `Payments` | Ödənilmiş pul | Bəli | `Bank and Cash Accounts` | [Mədaxillər və ödəmələr](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Hesablarınız arasında köçürülmüş pul | Bəli | `Bank and Cash Accounts` | [Hesablararası köçürmələr](/banking/transfers/) |
| `Bank Reconciliations` | Yoxlama üçün çıxarış qalıqları | Xeyr | `Bank and Cash Accounts` | [Bank üzləşdirməsi](/banking/reconciliation/) |
| `Expense Claims` | Kiminsə öz pulu ilə ödədiyi xərclər | Bəli | | [Xərc iddiaları](/purchases/expense-claims/) |
| `Customers` | Nisyə mal satdığınız şəxslər | – | | [Alıcılar](/sales/customers/) |
| `Sales Quotes` | Alıcılara təkliflər | Xeyr | `Customers` | [Təkliflər və sifarişlər](/sales/quotes-and-orders/) |
| `Sales Orders` | Alıcıların sifarişləri | Xeyr | `Customers` | [Təkliflər və sifarişlər](/sales/quotes-and-orders/) |
| `Sales Invoices` | Alıcılara yazılan hesablar | Bəli | `Customers` | [Satış fakturaları](/sales/sales-invoices/) |
| `Credit Notes` | Alıcı borclarının azaldılması | Bəli | `Sales Invoices` | [Kredit notlar və pulun qaytarılması](/sales/credit-notes/) |
| `Late Payment Fees` | Vaxtı keçmiş fakturalar üzrə cərimələr | Bəli | `Sales Invoices` | [Gec ödəməyə görə cərimələr və vaxtından əvvəl ödənişə görə endirimlər](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Alıcılara təhvil verilmiş mallar | Xeyr | `Customers` | [Qaimə-fakturalar](/sales/delivery-notes/) |
| `Billable Time` | Fakturası yazılacaq saatlar | Bəli | `Sales Invoices` | [Ödənişli iş vaxtı və xərclər](/sales/billable-time/) |
| `Withholding Tax Receipts` | Alıcılardan alınan vergi arayışları | Bəli | `Sales Invoices` | [Ödəmə mənbəyində tutulan vergi](/tax/withholding-tax/) |
| `Suppliers` | Nisyə mal aldığınız şəxslər | – | | [Təchizatçılar](/purchases/suppliers/) |
| `Purchase Quotes` | Təchizatçılardan təkliflər | Xeyr | `Suppliers` | [Sifarişlər və mal-material mədaxilləri](/purchases/purchase-orders/) |
| `Purchase Orders` | Təchizatçılara sifarişləriniz | Xeyr | `Suppliers` | [Sifarişlər və mal-material mədaxilləri](/purchases/purchase-orders/) |
| `Purchase Invoices` | Təchizatçılardan gələn hesablar | Bəli | `Suppliers` | [Alış fakturaları](/purchases/purchase-invoices/) |
| `Debit Notes` | Borcunuzun azaldılması | Bəli | `Purchase Invoices` | [Debit notlar](/purchases/debit-notes/) |
| `Goods Receipts` | Daxil olmuş mallar | Xeyr | `Suppliers` | [Sifarişlər və mal-material mədaxilləri](/purchases/purchase-orders/) |
| `Inventory Items` | Ehtiyatda saxladığınız mallar | – | | [Mal-materialların əsasları](/inventory/basics/) |
| `Inventory Transfers` | Anbarlar arasında yeri dəyişdirilmiş ehtiyatlar | Xeyr | `Inventory Items` | [Anbarlar, yerdəyişmələr və silinmələr](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | İtirilmiş və ya istifadə edilmiş ehtiyatlar | Bəli | `Inventory Items` | [Anbarlar, yerdəyişmələr və silinmələr](/inventory/locations-and-write-offs/) |
| `Production Orders` | İstehsal olunmuş mallar | Bəli | `Inventory Items` | [Dəstlər və istehsal sifarişləri](/inventory/kits-and-production/) |
| `Projects` | Mənfəətini ölçmək istədiyiniz işlər | – | | [Bölmələr və layihələr](/accountants/divisions-and-projects/) |
| `Employees` | Əmək haqqı ödədiyiniz şəxslər | – | | [İşçilər](/payroll/employees/) |
| `Payslips` | Dövr üzrə əmək haqqı | Bəli | `Employees` | [Əmək haqqı vərəqələri](/payroll/payslips/) |
| `Investments` | Saxlanılan qiymətli kağızlar | – | | [İnvestisiyalar](/assets/investments/) |
| `Fixed Assets` | Avadanlıq, nəqliyyat vasitələri, binalar | – | | [Əsas vəsaitlər və köhnəlmə](/assets/fixed-assets/) |
| `Depreciation Entries` | Hesablanmış köhnəlmə | Bəli | `Fixed Assets` | [Əsas vəsaitlər və köhnəlmə](/assets/fixed-assets/) |
| `Intangible Assets` | Proqram təminatı, lisenziyalar, qudvil | – | | [Qeyri-maddi aktivlər](/assets/intangible-assets/) |
| `Amortization Entries` | Hesablanmış amortizasiya | Bəli | `Intangible Assets` | [Qeyri-maddi aktivlər](/assets/intangible-assets/) |
| `Capital Accounts` | Sahiblərin payları | – | | [Kapital hesabları](/assets/capital-accounts/) |
| `Special Accounts` | Kreditlər, depozitlər və bu kimi hesablar | – | | [Özəl hesablar](/assets/special-accounts/) |
| `Journal Entries` | Əl ilə daxil edilən debet və kreditlər | Bəli | Həmişə aktivdir | [Jurnal yazılışları](/accountants/journal-entries/) |
| `Folders` | Bir əməliyyata aid olmayan faylları qoşmaq üçün yerlər | Xeyr | | [Siyahılar və kütləvi alətlər](/customize/lists-and-bulk-tools/) |
| `Reports` | Yadda saxlanılmış hesabatlar | – | Həmişə aktivdir | [Bütün hesabatlar](/reports/all-reports/) |
| `Settings` | Qurulma | – | Həmişə aktivdir | [Bütün sazlamalar](/reference/settings/) |

«Hesablara təsir edir» sütunu tabdakı qeydlərin maliyyə hesabatlarınızdakı qalıqları dəyişib-dəyişmədiyini bildirir. «–» ilə işarələnmiş tablarda əməliyyatlar deyil, əsas qeydlər (alıcılar, mallar, aktivlər) və ya ekranlar olur.

## Tab kimi axtarılan, amma tab olmayanlar

İnsanların tab kimi axtardığı bəzi şeylər əslində sazlama və ya hesabdır:

| Nə axtarırsınız | Əslində nədir |
|---|---|
| Alıcı tərəfindən qarşılanan xərclər | `Settings` → `Billable Expenses` bölməsində aktivləşdirilən hesab |
| Qeyri-mal-material maddələri, mal-material dəstləri | `Settings` |
| Təkrarlanan əməliyyatlar | `Settings` → `Recurring Transactions` |
| Vergi kodları, valyutalar, hesablar planı | `Settings` |
| Bank qaydaları | `Settings` → `Bank Rules` |
| İstifadəçilər | Server və bulud nəşrlərində yuxarı panel |

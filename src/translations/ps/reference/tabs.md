---
title: "ټول ټبونه"
description: "مرجع: ټول ټبونه په هماغه ترتیب چې ښکاري، هر یو د څه لپاره دی، څه ته اړتیا لري، او کوم لارښود یې تشریح کوي."
sourceHash: "befda6fa3c38"
---
ټبونه د `Customize` په مرسته، چې د ټبونو د لېست لاندې دی، فعال او غیر فعال کېږي. څلور یې تل فعال وي. هغه ټب چې ریکارډونه لري، حتی که نښه یې لرې شي، بیا هم ښکاري. وګورئ: [خپل ټبونه وټاکئ](/start/tabs/).

| ټب | څه ثبتوي | پر حسابونو اغېز کوي | څه ته اړتیا لري | لارښود |
|---|---|---|---|---|
| `Summary` | – | – | تل فعال | [د «خلاصه» ټب](/reports/summary/) |
| `Bank and Cash Accounts` | بانکي حسابونه، نغدي صندوقونه، کارتونه | – | | [بانکي او نغدي حسابونه](/banking/bank-accounts/) |
| `Receipts` | ترلاسه شوې پیسې | هو | `Bank and Cash Accounts` | [ترلاسي او تادیې](/banking/receipts-and-payments/) |
| `Payments` | ورکړل شوې پیسې | هو | `Bank and Cash Accounts` | [ترلاسي او تادیې](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | هغه پیسې چې ستاسو د حسابونو ترمنځ لېږدول شوې | هو | `Bank and Cash Accounts` | [د حسابونو ترمنځ لېږدونه](/banking/transfers/) |
| `Bank Reconciliations` | د صورت حساب هغه بیلانسونه چې پرتله ورسره کېږي | نه | `Bank and Cash Accounts` | [بانکي تطبیق](/banking/reconciliation/) |
| `Expense Claims` | هغه لګښتونه چې چا له خپل جېب څخه ورکړي | هو | | [د لګښت ادعاوې](/purchases/expense-claims/) |
| `Customers` | هغه کسان چې تاسو پرې په پور پلور کوئ | – | | [پېرودونکي](/sales/customers/) |
| `Sales Quotes` | پېرودونکو ته وړاندیزونه | نه | `Customers` | [د بیې وړاندیزونه او فرمایشونه](/sales/quotes-and-orders/) |
| `Sales Orders` | د پېرودونکو فرمایشونه | نه | `Customers` | [د بیې وړاندیزونه او فرمایشونه](/sales/quotes-and-orders/) |
| `Sales Invoices` | پېرودونکو ته انوایسونه | هو | `Customers` | [د پلور انوایسونه](/sales/sales-invoices/) |
| `Credit Notes` | د پېرودونکو د پورونو کمول | هو | `Sales Invoices` | [د کریډټ یادداشتونه او د پیسو بېرته ورکول](/sales/credit-notes/) |
| `Late Payment Fees` | پر هغو انوایسونو فیسونه چې موده یې تېره شوې | هو | `Sales Invoices` | [د ناوخته تادیې فیسونه او د وختي تادیې تخفیفونه](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | هغه توکي چې پېرودونکو ته سپارل شوي | نه | `Customers` | [تحویل لیکونه](/sales/delivery-notes/) |
| `Billable Time` | هغه ساعتونه چې انوایس به یې ورکړل شي | هو | `Sales Invoices` | [د بل وړ وخت او لګښتونه](/sales/billable-time/) |
| `Withholding Tax Receipts` | د پېرودونکو له خوا د مالیې تصدیق لیکونه | هو | `Sales Invoices` | [موضوعي مالیه](/tax/withholding-tax/) |
| `Suppliers` | هغه کسان چې تاسو ترې په پور پېرود کوئ | – | | [عرضه کوونکي](/purchases/suppliers/) |
| `Purchase Quotes` | د عرضه کوونکو وړاندیزونه | نه | `Suppliers` | [فرمایشونه او د مال ترلاسه کول](/purchases/purchase-orders/) |
| `Purchase Orders` | عرضه کوونکو ته ستاسو فرمایشونه | نه | `Suppliers` | [فرمایشونه او د مال ترلاسه کول](/purchases/purchase-orders/) |
| `Purchase Invoices` | د عرضه کوونکو انوایسونه | هو | `Suppliers` | [د پېرود انوایسونه](/purchases/purchase-invoices/) |
| `Debit Notes` | د هغه څه کمول چې تاسو یې پوروړي یاست | هو | `Purchase Invoices` | [ډیبټ نوټونه](/purchases/debit-notes/) |
| `Goods Receipts` | رارسېدلي توکي | نه | `Suppliers` | [فرمایشونه او د مال ترلاسه کول](/purchases/purchase-orders/) |
| `Inventory Items` | هغه مالونه چې تاسو یې په موجودي کې ساتئ | – | | [د موجودۍ اساسات](/inventory/basics/) |
| `Inventory Transfers` | هغه موجودي چې د ځایونو ترمنځ لېږدول شوې | نه | `Inventory Items` | [ځایونه، لېږدونه او د موجودۍ له حسابه ایستل](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | هغه موجودي چې ورکه شوې یا کارول شوې | هو | `Inventory Items` | [ځایونه، لېږدونه او د موجودۍ له حسابه ایستل](/inventory/locations-and-write-offs/) |
| `Production Orders` | تولید شوي توکي | هو | `Inventory Items` | [کټونه او د تولید فرمایشونه](/inventory/kits-and-production/) |
| `Projects` | هغه کارونه چې ګټه یې اندازه کوئ | – | | [شعبې او پروژې](/accountants/divisions-and-projects/) |
| `Employees` | هغه کسان چې تاسو معاش ورکوئ | – | | [کارمندان](/payroll/employees/) |
| `Payslips` | د یوې دورې معاش | هو | `Employees` | [د معاش پاڼې](/payroll/payslips/) |
| `Investments` | ساتل شوي بهادار اسناد | – | | [پانګونې](/assets/investments/) |
| `Fixed Assets` | تجهیزات، موټرونه، ودانۍ | – | | [ثابتې شتمنۍ](/assets/fixed-assets/) |
| `Depreciation Entries` | حساب شوی استهلاک | هو | `Fixed Assets` | [ثابتې شتمنۍ](/assets/fixed-assets/) |
| `Intangible Assets` | سافټویر، جوازونه، سرقفلي | – | | [غیر مادي شتمنۍ](/assets/intangible-assets/) |
| `Amortization Entries` | حساب شوی امورټیزیشن | هو | `Intangible Assets` | [غیر مادي شتمنۍ](/assets/intangible-assets/) |
| `Capital Accounts` | د مالکانو ونډې | – | | [د سرمایې حسابونه](/assets/capital-accounts/) |
| `Special Accounts` | پورونه، امانتونه او دې ته ورته | – | | [خاص حسابونه](/assets/special-accounts/) |
| `Journal Entries` | لاسي ډیبټونه او کریډټونه | هو | تل فعال | [جرنل اندراجونه](/accountants/journal-entries/) |
| `Folders` | هغه ځایونه چې داسې فایلونه پکې ضمیمه کېږي چې په یوې معاملې پورې اړه نه لري | نه | | [لېستونه او ډله ییزې وسیلې](/customize/lists-and-bulk-tools/) |
| `Reports` | خوندي شوي راپورونه | – | تل فعال | [ټول راپورونه](/reports/all-reports/) |
| `Settings` | تنظیمول | – | تل فعال | [ټول تنظیمات](/reference/settings/) |

«پر حسابونو اغېز کوي» دا ښيي چې ایا د ټب ریکارډونه ستاسو په مالي صورت حسابونو کې بیلانسونه بدلوي که نه. هغه ټبونه چې «–» ورته لیکل شوی، اساسي ریکارډونه (پېرودونکي، توکي، شتمنۍ) یا سکرینونه لري، نه معاملې.

## هلته چې ټب په اصل کې ټب نه دی

ځینې شیان چې خلک یې د ټب په توګه لټوي، په اصل کې تنظیمات یا حسابونه دي:

| څه لټوئ | دا دی |
|---|---|
| د بل وړ لګښتونه | یو حساب، چې په `Settings` → `Billable Expenses` کې فعالېږي |
| غیر موجودي توکي، د موجودۍ کټونه | `Settings` |
| تکرارېدونکې معاملې | `Settings` → `Recurring Transactions` |
| ټیکس کوډونه، اسعار، د حسابونو چارټ | `Settings` |
| بانکي قاعدې | `Settings` → `Bank Rules` |
| کارنان | پورتنۍ پټه، په سرور او کلاوډ نسخو کې |

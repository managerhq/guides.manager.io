---
title: "ہر ٹیب"
description: "حوالہ: تمام ٹیب اسی ترتیب میں جس میں وہ نظر آتے ہیں، ہر ایک کس کام کا ہے، اسے کس چیز کی ضرورت ہے، اور کون سی گائیڈ اس کی وضاحت کرتی ہے۔"
sourceHash: "befda6fa3c38"
---
ٹیب `Customize` کے ذریعے فعال اور غیر فعال کیے جاتے ہیں، جو ٹیبز کی فہرست کے نیچے ہے۔ چار ٹیب ہمیشہ فعال رہتے ہیں۔ جس ٹیب میں ریکارڈ موجود ہوں وہ نشان ہٹانے کے بعد بھی نظر آتا رہتا ہے۔ دیکھیں [اپنے ٹیبز چنیں](/start/tabs/)۔

| ٹیب | کیا درج ہوتا ہے | کھاتوں پر اثر | کس کی ضرورت ہے | گائیڈ |
|---|---|---|---|---|
| `Summary` | – | – | ہمیشہ فعال | [“خلاصہ” ٹیب](/reports/summary/) |
| `Bank and Cash Accounts` | بینک اکاؤنٹس، نقدی کے گلّے، کارڈ | – | | [بینک اور نقدی اکاؤنٹس](/banking/bank-accounts/) |
| `Receipts` | وصول ہونے والی رقم | ہاں | `Bank and Cash Accounts` | [رسیدیں اور ادائیگیاں](/banking/receipts-and-payments/) |
| `Payments` | ادا کی گئی رقم | ہاں | `Bank and Cash Accounts` | [رسیدیں اور ادائیگیاں](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | آپ کے اپنے اکاؤنٹس کے درمیان منتقل کی گئی رقم | ہاں | `Bank and Cash Accounts` | [کھاتوں کے درمیان منتقلیاں](/banking/transfers/) |
| `Bank Reconciliations` | اسٹیٹمنٹ کے بیلنس جن سے موازنہ کیا جائے | نہیں | `Bank and Cash Accounts` | [بینک مصالحت](/banking/reconciliation/) |
| `Expense Claims` | وہ اخراجات جو کسی نے اپنی جیب سے ادا کیے | ہاں | | [اخراجات کے دعوے](/purchases/expense-claims/) |
| `Customers` | وہ لوگ جنہیں آپ ادھار پر بیچتے ہیں | – | | [گاہک](/sales/customers/) |
| `Sales Quotes` | گاہکوں کو دی گئی پیشکشیں | نہیں | `Customers` | [تخمینے اور آرڈر](/sales/quotes-and-orders/) |
| `Sales Orders` | گاہکوں کے آرڈر | نہیں | `Customers` | [تخمینے اور آرڈر](/sales/quotes-and-orders/) |
| `Sales Invoices` | گاہکوں کے نام بل | ہاں | `Customers` | [فروخت کی انوائسز](/sales/sales-invoices/) |
| `Credit Notes` | گاہکوں کے ذمے رقوم میں کمی | ہاں | `Sales Invoices` | [کریڈٹ نوٹ اور رقم کی واپسی](/sales/credit-notes/) |
| `Late Payment Fees` | زائد المیعاد انوائسز پر عائد فیسیں | ہاں | `Sales Invoices` | [تاخیر سے ادائیگی کی فیس اور جلد ادائیگی کی رعایت](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | گاہکوں کے حوالے کیا گیا سامان | نہیں | `Customers` | [ڈیلیوری نوٹ](/sales/delivery-notes/) |
| `Billable Time` | وہ گھنٹے جن کی انوائس بنانی ہے | ہاں | `Sales Invoices` | [قابلِ بل وقت اور اخراجات](/sales/billable-time/) |
| `Withholding Tax Receipts` | گاہکوں سے ملنے والے ٹیکس سرٹیفکیٹ | ہاں | `Sales Invoices` | [ودہولڈنگ ٹیکس](/tax/withholding-tax/) |
| `Suppliers` | وہ لوگ جن سے آپ ادھار پر خریدتے ہیں | – | | [فراہم کنندگان](/purchases/suppliers/) |
| `Purchase Quotes` | فراہم کنندگان کی پیشکشیں | نہیں | `Suppliers` | [آرڈرز اور سامان وصولی کی رسیدیں](/purchases/purchase-orders/) |
| `Purchase Orders` | فراہم کنندگان کو دیے گئے آپ کے آرڈر | نہیں | `Suppliers` | [آرڈرز اور سامان وصولی کی رسیدیں](/purchases/purchase-orders/) |
| `Purchase Invoices` | فراہم کنندگان کے بل | ہاں | `Suppliers` | [خریداری کی انوائسز](/purchases/purchase-invoices/) |
| `Debit Notes` | اس رقم میں کمی جو آپ نے دینی ہے | ہاں | `Purchase Invoices` | [ڈیبٹ نوٹ](/purchases/debit-notes/) |
| `Goods Receipts` | پہنچنے والا سامان | نہیں | `Suppliers` | [آرڈرز اور سامان وصولی کی رسیدیں](/purchases/purchase-orders/) |
| `Inventory Items` | وہ مال جو آپ اسٹاک میں رکھتے ہیں | – | | [انوینٹری کی بنیادی باتیں](/inventory/basics/) |
| `Inventory Transfers` | ایک مقام سے دوسرے مقام پر منتقل کیا گیا اسٹاک | نہیں | `Inventory Items` | [مقامات، منتقلیاں اور رائٹ آف](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | ضائع یا استعمال ہو جانے والا اسٹاک | ہاں | `Inventory Items` | [مقامات، منتقلیاں اور رائٹ آف](/inventory/locations-and-write-offs/) |
| `Production Orders` | تیار کیا گیا مال | ہاں | `Inventory Items` | [کٹس اور پیداواری آرڈر](/inventory/kits-and-production/) |
| `Projects` | وہ کام جن کا نفع ناپنا ہے | – | | [ڈویژن اور پروجیکٹ](/accountants/divisions-and-projects/) |
| `Employees` | وہ لوگ جنہیں آپ تنخواہ دیتے ہیں | – | | [ملازمین](/payroll/employees/) |
| `Payslips` | کسی مدت کی تنخواہ | ہاں | `Employees` | [تنخواہ کی پرچیاں](/payroll/payslips/) |
| `Investments` | آپ کے پاس موجود سیکیورٹیز | – | | [سرمایہ کاری](/assets/investments/) |
| `Fixed Assets` | سازوسامان، گاڑیاں، عمارتیں | – | | [فکسڈ اثاثے](/assets/fixed-assets/) |
| `Depreciation Entries` | چارج کی گئی فرسودگی | ہاں | `Fixed Assets` | [فکسڈ اثاثے](/assets/fixed-assets/) |
| `Intangible Assets` | سافٹ ویئر، لائسنس، گڈوِل | – | | [غیر مادی اثاثے](/assets/intangible-assets/) |
| `Amortization Entries` | چارج کی گئی امورٹائزیشن | ہاں | `Intangible Assets` | [غیر مادی اثاثے](/assets/intangible-assets/) |
| `Capital Accounts` | مالکان کے حصے | – | | [سرمایہ کھاتے](/assets/capital-accounts/) |
| `Special Accounts` | قرضے، ڈپازٹ اور اسی طرح کی چیزیں | – | | [خصوصی کھاتے](/assets/special-accounts/) |
| `Journal Entries` | ہاتھ سے درج کیے گئے ڈیبٹ اور کریڈٹ | ہاں | ہمیشہ فعال | [جرنل اندراجات](/accountants/journal-entries/) |
| `Folders` | ان فائلوں کو منسلک کرنے کی جگہیں جن کا تعلق کسی ایک لین دین سے نہیں | نہیں | | [فہرستیں اور اجتماعی ٹولز](/customize/lists-and-bulk-tools/) |
| `Reports` | محفوظ کی گئی رپورٹیں | – | ہمیشہ فعال | [تمام رپورٹیں](/reports/all-reports/) |
| `Settings` | سیٹ اپ | – | ہمیشہ فعال | [ہر ترتیب](/reference/settings/) |

“کھاتوں پر اثر” یہ بتاتا ہے کہ آیا اس ٹیب کے ریکارڈ آپ کے مالیاتی گوشواروں کے بیلنس بدلتے ہیں۔ جن ٹیبز پر “–” لگا ہے ان میں بنیادی ریکارڈ (گاہک، آئٹمز، اثاثے) یا اسکرینیں ہوتی ہیں، لین دین نہیں۔

## جہاں ٹیب دراصل ٹیب نہیں

کچھ چیزیں جنہیں لوگ ٹیب سمجھ کر ڈھونڈتے ہیں، دراصل ترتیبات یا کھاتے ہیں:

| آپ کیا ڈھونڈ رہے ہیں | وہ دراصل کیا ہے |
|---|---|
| قابلِ بل اخراجات | ایک کھاتہ، جو `Settings` → `Billable Expenses` میں فعال کیا جاتا ہے |
| غیر انوینٹری آئٹمز، انوینٹری کٹس | `Settings` |
| بار بار ہونے والے لین دین | `Settings` → `Recurring Transactions` |
| ٹیکس کوڈز، کرنسیاں، کھاتہ جات کا نقشہ | `Settings` |
| بینک کے قواعد | `Settings` → `Bank Rules` |
| صارفین | اوپر کی پٹی، سرور اور کلاؤڈ ایڈیشنز میں |

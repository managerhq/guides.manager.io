---
title: "همه زبانه‌ها"
description: "مرجع: همه زبانه‌ها به ترتیبی که نمایش داده می‌شوند، کاربرد هر کدام، آنچه لازم دارد و راهنمایی که آن را توضیح می‌دهد."
sourceHash: "befda6fa3c38"
---
زبانه‌ها با `Customize`، زیر فهرست زبانه‌ها، فعال و غیرفعال می‌شوند. چهار زبانه همیشه فعال‌اند. زبانه‌ای که رکورد دارد، حتی اگر علامتش برداشته شود، همچنان دیده می‌شود. [زبانه‌های خود را انتخاب کنید](/start/tabs/) را ببینید.

| زبانه | چه چیزی را ثبت می‌کند | بر حساب‌ها اثر دارد | نیاز دارد به | راهنما |
|---|---|---|---|---|
| `Summary` | – | – | همیشه فعال | [زبانه «خلاصه وضعیت»](/reports/summary/) |
| `Bank and Cash Accounts` | حساب‌های بانکی، صندوق‌های نقدی، کارت‌ها | – | | [حساب‌های بانکی و نقدی](/banking/bank-accounts/) |
| `Receipts` | پول دریافت‌شده | بله | `Bank and Cash Accounts` | [رسیدها و پرداخت‌ها](/banking/receipts-and-payments/) |
| `Payments` | پول پرداخت‌شده | بله | `Bank and Cash Accounts` | [رسیدها و پرداخت‌ها](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | پولی که بین حساب‌های خودتان جابه‌جا شده است | بله | `Bank and Cash Accounts` | [انتقال بین حساب‌ها](/banking/transfers/) |
| `Bank Reconciliations` | مانده‌های صورت‌حساب که باید با آن‌ها مقایسه شود | خیر | `Bank and Cash Accounts` | [مغایرت‌گیری بانکی](/banking/reconciliation/) |
| `Expense Claims` | هزینه‌هایی که کسی از جیب خودش پرداخته است | بله | | [مطالبه هزینه](/purchases/expense-claims/) |
| `Customers` | کسانی که به‌صورت نسیه به آن‌ها می‌فروشید | – | | [مشتریان](/sales/customers/) |
| `Sales Quotes` | پیشنهادهای قیمت به مشتریان | خیر | `Customers` | [پیش‌فاکتورها و سفارش‌ها](/sales/quotes-and-orders/) |
| `Sales Orders` | سفارش‌های مشتریان | خیر | `Customers` | [پیش‌فاکتورها و سفارش‌ها](/sales/quotes-and-orders/) |
| `Sales Invoices` | صورت‌حساب‌هایی که برای مشتریان صادر می‌کنید | بله | `Customers` | [فاکتورهای فروش](/sales/sales-invoices/) |
| `Credit Notes` | کاهش بدهی مشتریان | بله | `Sales Invoices` | [یادداشت‌های بستانکار و استرداد وجه](/sales/credit-notes/) |
| `Late Payment Fees` | مبالغی که بابت فاکتورهای سررسیدگذشته مطالبه می‌شود | بله | `Sales Invoices` | [هزینه دیرکرد و تخفیف پرداخت زودهنگام](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | کالاهای تحویل‌شده به مشتریان | خیر | `Customers` | [یادداشت‌های تحویل](/sales/delivery-notes/) |
| `Billable Time` | ساعت‌هایی که باید فاکتور شوند | بله | `Sales Invoices` | [زمان و هزینه‌های قابل پرداخت](/sales/billable-time/) |
| `Withholding Tax Receipts` | گواهی‌های مالیاتی دریافتی از مشتریان | بله | `Sales Invoices` | [مالیات تکلیفی](/tax/withholding-tax/) |
| `Suppliers` | کسانی که به‌صورت نسیه از آن‌ها می‌خرید | – | | [تأمین‌کنندگان](/purchases/suppliers/) |
| `Purchase Quotes` | پیشنهادهای قیمت تأمین‌کنندگان | خیر | `Suppliers` | [سفارش‌ها و رسیدهای کالا](/purchases/purchase-orders/) |
| `Purchase Orders` | سفارش‌های شما به تأمین‌کنندگان | خیر | `Suppliers` | [سفارش‌ها و رسیدهای کالا](/purchases/purchase-orders/) |
| `Purchase Invoices` | صورت‌حساب‌های تأمین‌کنندگان | بله | `Suppliers` | [فاکتورهای خرید](/purchases/purchase-invoices/) |
| `Debit Notes` | کاهش آنچه بدهکارید | بله | `Purchase Invoices` | [یادداشت‌های بدهی](/purchases/debit-notes/) |
| `Goods Receipts` | کالاهای رسیده | خیر | `Suppliers` | [سفارش‌ها و رسیدهای کالا](/purchases/purchase-orders/) |
| `Inventory Items` | کالاهایی که در انبار نگه می‌دارید | – | | [مبانی موجودی کالا](/inventory/basics/) |
| `Inventory Transfers` | کالایی که بین مکان‌ها جابه‌جا شده است | خیر | `Inventory Items` | [مکان‌ها، انتقال‌ها و کسر موجودی](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | کالای ازدست‌رفته یا مصرف‌شده | بله | `Inventory Items` | [مکان‌ها، انتقال‌ها و کسر موجودی](/inventory/locations-and-write-offs/) |
| `Production Orders` | کالاهای تولیدشده | بله | `Inventory Items` | [بسته‌ها و سفارش‌های تولید](/inventory/kits-and-production/) |
| `Projects` | کارهایی که می‌خواهید سودشان را بسنجید | – | | [بخش‌ها و پروژه‌ها](/accountants/divisions-and-projects/) |
| `Employees` | کسانی که به آن‌ها حقوق می‌دهید | – | | [کارکنان](/payroll/employees/) |
| `Payslips` | حقوق یک دوره | بله | `Employees` | [فیش‌های حقوق](/payroll/payslips/) |
| `Investments` | اوراق بهاداری که در اختیار دارید | – | | [سرمایه‌گذاری‌ها](/assets/investments/) |
| `Fixed Assets` | تجهیزات، وسایل نقلیه، ساختمان‌ها | – | | [دارایی‌های ثابت](/assets/fixed-assets/) |
| `Depreciation Entries` | استهلاک ثبت‌شده | بله | `Fixed Assets` | [دارایی‌های ثابت](/assets/fixed-assets/) |
| `Intangible Assets` | نرم‌افزار، پروانه‌ها، سرقفلی | – | | [دارایی‌های نامشهود](/assets/intangible-assets/) |
| `Amortization Entries` | استهلاک ثبت‌شده دارایی‌های نامشهود | بله | `Intangible Assets` | [دارایی‌های نامشهود](/assets/intangible-assets/) |
| `Capital Accounts` | سهم مالکان | – | | [حساب‌های سرمایه](/assets/capital-accounts/) |
| `Special Accounts` | وام‌ها، سپرده‌ها و مانند آن‌ها | – | | [حساب‌های ویژه](/assets/special-accounts/) |
| `Journal Entries` | بدهکارها و بستانکارهای دستی | بله | همیشه فعال | [سندهای روزنامه](/accountants/journal-entries/) |
| `Folders` | جاهایی برای ضمیمه کردن فایل‌هایی که به یک تراکنش مشخص تعلق ندارند | خیر | | [فهرست‌ها و ابزارهای دسته‌ای](/customize/lists-and-bulk-tools/) |
| `Reports` | گزارش‌های ذخیره‌شده | – | همیشه فعال | [همه گزارش‌ها](/reports/all-reports/) |
| `Settings` | راه‌اندازی | – | همیشه فعال | [همه تنظیمات](/reference/settings/) |

ستون «بر حساب‌ها اثر دارد» می‌گوید که آیا رکوردهای آن زبانه مانده‌های صورت‌های مالی شما را تغییر می‌دهند یا نه. زبانه‌هایی که با «–» مشخص شده‌اند اطلاعات پایه (مشتریان، اقلام، دارایی‌ها) یا صفحه‌ها را در خود دارند، نه تراکنش‌ها را.

## جایی که زبانه در واقع زبانه نیست

بعضی چیزها که افراد در میان زبانه‌ها دنبالشان می‌گردند، تنظیم یا حساب هستند:

| دنبال چه هستید | در واقع چیست |
|---|---|
| هزینه‌های قابل پرداخت | یک حساب، که در `Settings` → `Billable Expenses` فعال می‌شود |
| اقلام غیرموجودی، بسته‌های موجودی | `Settings` |
| تراکنش‌های تکراری | `Settings` → `Recurring Transactions` |
| کدهای مالیاتی، ارزها، ساختار حساب‌ها | `Settings` |
| قواعد بانکی | `Settings` → `Bank Rules` |
| کاربران | نوار بالا، در نسخه سرور و نسخه ابری |

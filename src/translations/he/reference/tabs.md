---
title: "כל הלשוניות"
description: "מדריך עזר: כל הלשוניות לפי סדר הופעתן, למה כל אחת משמשת, מה נדרש לה והמדריך שמסביר אותה."
sourceHash: "befda6fa3c38"
---
את הלשוניות מפעילים ומכבים באמצעות `Customize`, מתחת לרשימת הלשוניות. ארבע מהן מופעלות תמיד. לשונית שיש בה רשומות נשארת גלויה גם כשהסימון שלה מוסר. ראו [בחירת הלשוניות](/start/tabs/).

| לשונית | מה נרשם בה | משפיעה על חשבונות | נדרש | מדריך |
|---|---|---|---|---|
| `Summary` | – | – | מופעלת תמיד | [הלשונית סיכום](/reports/summary/) |
| `Bank and Cash Accounts` | חשבונות בנק, קופות מזומנים, כרטיסים | – | | [חשבונות בנק ומזומנים](/banking/bank-accounts/) |
| `Receipts` | כסף שהתקבל | כן | `Bank and Cash Accounts` | [קבלות ותשלומים](/banking/receipts-and-payments/) |
| `Payments` | כסף ששולם | כן | `Bank and Cash Accounts` | [קבלות ותשלומים](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | כסף שהועבר בין החשבונות שלכם | כן | `Bank and Cash Accounts` | [העברות בין חשבונות](/banking/transfers/) |
| `Bank Reconciliations` | יתרות מדפי הבנק להשוואה | לא | `Bank and Cash Accounts` | [התאמת בנק](/banking/reconciliation/) |
| `Expense Claims` | הוצאות שמישהו שילם מכיסו | כן | | [תביעות הוצאות](/purchases/expense-claims/) |
| `Customers` | מי שאתם מוכרים להם באשראי | – | | [לקוחות](/sales/customers/) |
| `Sales Quotes` | הצעות ללקוחות | לא | `Customers` | [הצעות מחיר והזמנות](/sales/quotes-and-orders/) |
| `Sales Orders` | הזמנות של לקוחות | לא | `Customers` | [הצעות מחיר והזמנות](/sales/quotes-and-orders/) |
| `Sales Invoices` | חשבונות ללקוחות | כן | `Customers` | [חשבוניות מכירה](/sales/sales-invoices/) |
| `Credit Notes` | הפחתות של חובות לקוחות | כן | `Sales Invoices` | [הודעות זיכוי והחזרים](/sales/credit-notes/) |
| `Late Payment Fees` | חיובים על חשבוניות שמועד פירעונן עבר | כן | `Sales Invoices` | [דמי איחור והנחות לתשלום מוקדם](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | סחורה שנמסרה ללקוחות | לא | `Customers` | [תעודות משלוח](/sales/delivery-notes/) |
| `Billable Time` | שעות לחיוב בחשבונית | כן | `Sales Invoices` | [זמן והוצאות לחיוב](/sales/billable-time/) |
| `Withholding Tax Receipts` | אישורי ניכוי מס מלקוחות | כן | `Sales Invoices` | [ניכוי מס במקור](/tax/withholding-tax/) |
| `Suppliers` | מי שאתם קונים מהם באשראי | – | | [ספקים](/purchases/suppliers/) |
| `Purchase Quotes` | הצעות מספקים | לא | `Suppliers` | [הזמנות וקבלות סחורה](/purchases/purchase-orders/) |
| `Purchase Orders` | ההזמנות שלכם מספקים | לא | `Suppliers` | [הזמנות וקבלות סחורה](/purchases/purchase-orders/) |
| `Purchase Invoices` | חשבונות מספקים | כן | `Suppliers` | [חשבוניות רכישה](/purchases/purchase-invoices/) |
| `Debit Notes` | הפחתות של מה שאתם חייבים | כן | `Purchase Invoices` | [הודעות חיוב](/purchases/debit-notes/) |
| `Goods Receipts` | סחורה שהגיעה | לא | `Suppliers` | [הזמנות וקבלות סחורה](/purchases/purchase-orders/) |
| `Inventory Items` | סחורה שאתם מחזיקים במלאי | – | | [יסודות המלאי](/inventory/basics/) |
| `Inventory Transfers` | מלאי שהועבר בין מיקומים | לא | `Inventory Items` | [מיקומים, העברות ומחיקות מלאי](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | מלאי שאבד או נוצל | כן | `Inventory Items` | [מיקומים, העברות ומחיקות מלאי](/inventory/locations-and-write-offs/) |
| `Production Orders` | סחורה שיוצרה | כן | `Inventory Items` | [ערכות והזמנות ייצור](/inventory/kits-and-production/) |
| `Projects` | עבודות שרוצים למדוד את הרווח מהן | – | | [חטיבות ופרויקטים](/accountants/divisions-and-projects/) |
| `Employees` | מי שאתם משלמים להם שכר | – | | [עובדים](/payroll/employees/) |
| `Payslips` | שכר לתקופה | כן | `Employees` | [תלושי שכר](/payroll/payslips/) |
| `Investments` | ניירות ערך מוחזקים | – | | [השקעות](/assets/investments/) |
| `Fixed Assets` | ציוד, כלי רכב, מבנים | – | | [נכסים קבועים](/assets/fixed-assets/) |
| `Depreciation Entries` | פחת שנזקף | כן | `Fixed Assets` | [נכסים קבועים](/assets/fixed-assets/) |
| `Intangible Assets` | תוכנות, רישיונות, מוניטין | – | | [נכסים בלתי מוחשיים](/assets/intangible-assets/) |
| `Amortization Entries` | הפחתה שנזקפה | כן | `Intangible Assets` | [נכסים בלתי מוחשיים](/assets/intangible-assets/) |
| `Capital Accounts` | חלקם של הבעלים בעסק | – | | [חשבונות הון](/assets/capital-accounts/) |
| `Special Accounts` | הלוואות, פיקדונות וכדומה | – | | [חשבונות מיוחדים](/assets/special-accounts/) |
| `Journal Entries` | רישומי חובה וזכות ידניים | כן | מופעלת תמיד | [פקודות יומן](/accountants/journal-entries/) |
| `Folders` | מקומות לצרף אליהם קבצים שאינם שייכים לעסקה מסוימת | לא | | [רשימות וכלים לפעולות מרובות](/customize/lists-and-bulk-tools/) |
| `Reports` | דוחות שמורים | – | מופעלת תמיד | [כל הדוחות](/reports/all-reports/) |
| `Settings` | הגדרת המערכת | – | מופעלת תמיד | [כל ההגדרות](/reference/settings/) |

העמודה "משפיעה על חשבונות" מציינת אם רשומות בלשונית משנות יתרות בדוחות הכספיים שלכם. לשוניות שמסומנות "–" מכילות רשומות אב (לקוחות, פריטים, נכסים) או מסכים, לא עסקאות.

## כשמה שמחפשים אינו לשונית

יש דברים שמחפשים בתור לשוניות, אבל הם הגדרות או חשבונות:

| מה מחפשים | מה זה |
|---|---|
| הוצאות לחיוב לקוחות | חשבון, שמפעילים תחת `Settings` → `Billable Expenses` |
| פריטים שאינם במלאי, ערכות מלאי | `Settings` |
| עסקאות חוזרות | `Settings` → `Recurring Transactions` |
| קודי מס, מטבעות, מפתח החשבונות | `Settings` |
| כללי בנק | `Settings` → `Bank Rules` |
| משתמשים | הסרגל העליון, במהדורת השרת ובמהדורת הענן |

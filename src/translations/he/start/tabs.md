---
title: "בחירת הלשוניות"
description: "לעסק חדש יש ארבע לשוניות. את האחרות מפעילים לפי הצורך. באילו לבחור בסוגי עסקים נפוצים."
sourceHash: "6e2cf40a48ff"
---
Manager יודע לעשות הרבה, ורוב העסקים צריכים רק חלק מזה. לכן עסק חדש מציג ארבע לשוניות שנמצאות שם תמיד:

- `Summary`: המצב הכספי והרווח שלכם במבט אחד.
- `Journal Entries`: לתיקונים ולהתאמות חשבונאיות.
- `Reports`: כל הדוחות.
- `Settings`: האופן שבו העסק מוגדר.

כל השאר מופעל דרך `Customize`.

## הפעלה וכיבוי של לשוניות

1. לחצו על `Customize` מתחת ללשוניות שמימין.
2. סמנו את הלשוניות הרצויות.
3. לחצו על `Update`.

חלק מהלשוניות מופיעות ברשימה רק אחרי שמסמנים את הלשונית שהן תלויות בה. הלשוניות `Receipts` ו-`Payments` דורשות את `Bank and Cash Accounts`. הלשונית `Sales Invoices` דורשת את `Customers`. הלשונית `Credit Notes` דורשת את `Sales Invoices`.

כיבוי של לשונית לעולם אינו מוחק דבר. לשונית שיש בה רשומות נשארת גלויה גם אם מבטלים את הסימון שלה.

## הצעות לפי סוג העסק

| אתם | התחילו בלשוניות האלה |
|---|---|
| פרילנסר או יועץ | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. ראו [עסק שירותים של אדם אחד](/start/service-business/) |
| חנות שמוכרת במזומן | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| עסק מסחרי או סיטונאי | כל הנ״ל ועוד `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| עסק עם עובדים | הוסיפו את `Employees` ואת `Payslips` |
| עסק עם ציוד או כלי רכב | הוסיפו את `Fixed Assets` ואת `Depreciation Entries` |
| שותפות, או בעלים יחיד שמכניס ומוציא כסף | הוסיפו את `Capital Accounts` |

התחילו בקטן. אפשר להוסיף לשונית בכל עת, והרשומות הקודמות אינן מושפעות.

פחות לשוניות פירושן גם תוכנה פשוטה יותר בכל מקום אחר. החשבונות, הדוחות, ההגדרות ושדות הטופס ששייכים ללשונית מופיעים רק כשהלשונית מופעלת.

## לשוניות שאולי אינכם צריכים

| לשונית | אפשר להסתדר בלעדיה אם |
|---|---|
| `Customers`, `Sales Invoices` | כולם משלמים לכם במקום. רשמו קבלה והקלידו את שם הקונה |
| `Suppliers`, `Purchase Invoices` | אתם משלמים על כל דבר ברגע הקנייה, גם אם המוכר נותן לכם חשבונית. רשמו תשלום |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | אינכם צריכים את הניירת. אף אחת מהן אינה משנה את החשבונות שלכם |
| `Inter Account Transfers` | יש לכם חשבון בנק או מזומנים אחד בלבד |
| `Inventory Transfers` | כל המלאי נמצא במקום אחד |
| `Production Orders` | אתם קונים מוכן כל מה שאתם מוכרים |
| `Employees`, `Payslips` | מישהו אחר מכין לכם את השכר ואתם רושמים רק את הסיכומים |
| `Capital Accounts` | העסק הוא חברה עם בעלי מניות. ראו [חשבונות הון](/assets/capital-accounts/) |

## כל הלשוניות

| לשונית | למה היא משמשת | דורשת |
|---|---|---|
| `Summary` | מאזן ורווח והפסד במסך אחד | מופעלת תמיד |
| `Bank and Cash Accounts` | חשבונות הבנק, הקופות וכרטיסי האשראי שלכם | |
| `Receipts` | כסף שהתקבל | `Bank and Cash Accounts` |
| `Payments` | כסף ששולם | `Bank and Cash Accounts` |
| `Inter Account Transfers` | כסף שהועבר בין החשבונות שלכם | `Bank and Cash Accounts` |
| `Bank Reconciliations` | בדיקת הרישומים שלכם מול דפי הבנק | `Bank and Cash Accounts` |
| `Expense Claims` | הוצאות של העסק שמישהו שילם מכיסו | |
| `Customers` | אנשים ועסקים שאתם מוכרים להם באשראי | |
| `Sales Quotes` | הצעות שאתם שולחים ללקוחות | `Customers` |
| `Sales Orders` | הזמנות שלקוחות ביצעו | `Customers` |
| `Sales Invoices` | חשבוניות שאתם שולחים ללקוחות | `Customers` |
| `Credit Notes` | הפחתות של מה שלקוח חייב | `Sales Invoices` |
| `Late Payment Fees` | חיובים על חשבוניות שמועד פירעונן עבר | `Sales Invoices` |
| `Delivery Notes` | סחורה שנמסרה ללקוחות | `Customers` |
| `Billable Time` | שעות עבודה עבור לקוחות, לחיוב בחשבונית בהמשך | `Sales Invoices` |
| `Withholding Tax Receipts` | אישורים על מס שלקוחות ניכו במקור מתשלומים | `Sales Invoices` |
| `Suppliers` | אנשים ועסקים שאתם קונים מהם באשראי | |
| `Purchase Quotes` | הצעות שאתם מקבלים או מבקשים מספקים | `Suppliers` |
| `Purchase Orders` | הזמנות שאתם מבצעים אצל ספקים | `Suppliers` |
| `Purchase Invoices` | חשבוניות שאתם מקבלים מספקים | `Suppliers` |
| `Debit Notes` | הפחתות של מה שאתם חייבים לספק | `Purchase Invoices` |
| `Goods Receipts` | סחורה שהגיעה מספקים | `Suppliers` |
| `Inventory Items` | סחורה שאתם קונים, מייצרים ומוכרים | |
| `Inventory Transfers` | מלאי שהועבר בין מיקומים | `Inventory Items` |
| `Inventory Write-offs` | מלאי שאבד, ניזוק או נוצל | `Inventory Items` |
| `Production Orders` | הפיכת חומרים למוצרים מוגמרים | `Inventory Items` |
| `Projects` | הכנסות ועלויות של עבודות בודדות | |
| `Employees` | האנשים שאתם משלמים להם שכר | |
| `Payslips` | מה שכל עובד השתכר בתקופת שכר | `Employees` |
| `Investments` | מניות וניירות ערך אחרים שהעסק מחזיק | |
| `Fixed Assets` | ציוד, כלי רכב, מבנים | |
| `Depreciation Entries` | הבלאי השנתי של נכסים קבועים | `Fixed Assets` |
| `Intangible Assets` | תוכנה, רישיונות, פטנטים | |
| `Amortization Entries` | ההפחתה השנתית של נכסים בלתי מוחשיים | `Intangible Assets` |
| `Capital Accounts` | חלקו של כל אחד מהבעלים בעסק | |
| `Special Accounts` | הלוואות, פיקדונות וחשבונות אחרים שצריך רבים מהם | |
| `Journal Entries` | רישומי חובה וזכות ידניים | מופעלת תמיד |
| `Folders` | קיבוץ רשומות שקשורות זו לזו | |
| `Reports` | כל הדוחות | מופעלת תמיד |
| `Settings` | הגדרת העסק | מופעלת תמיד |

כל לשונית מוסברת במדריך משלה. לקישורים ראו [כל הלשוניות](/reference/tabs/).

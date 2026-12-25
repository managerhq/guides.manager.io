---
title: "הקמת העסק האמיתי"
navTitle: "רשימת הקמה"
description: "רשימת תיוג להקמת עסק אמיתי ב-Manager, בסדר שמצריך הכי מעט עבודה חוזרת."
sourceHash: "f716d3b98d47"
---
עברו על הרשימה הזו פעם אחת. רוב השלבים לוקחים דקה. כל שלב מקשר למדריך שמסביר אותו.

## לפני שמזינים משהו

| שלב | היכן | מדריך |
|---|---|---|
| הזינו את שם העסק, הכתובת והלוגו | `Settings` → `Business Details` | [התקנה ויצירת עסק](/start/install/) |
| הגדירו את מטבע הבסיס | `Settings` → `Currencies` → `Base Currency` | [הגדרת מטבעות](/currencies/setup/) |
| הגדירו את תבניות התאריך והמספר | `Settings` → `Date & Number Format` | |
| הפעילו את הלשוניות שאתם צריכים | `Customize` | [בחירת הלשוניות](/start/tabs/) |
| התקינו את הגדרות המס של המדינה שלכם, אם יש כאלה | `Extensions` בסרגל העליון | [הרחבות](/customize/extensions/) |

## בניית השלד

| שלב | היכן | מדריך |
|---|---|---|
| צרו חשבונות הכנסות והוצאות | `Settings` → `Chart of Accounts` | [מפתח החשבונות](/accountants/chart-of-accounts/) |
| צרו קודי מס, אם אתם גובים מס או מקזזים אותו | `Settings` → `Tax Codes` | [קודי מס](/tax/tax-codes/) |
| הוסיפו חשבונות בנק ומזומנים | `Bank and Cash Accounts` | [חשבונות בנק ומזומנים](/banking/bank-accounts/) |
| הוסיפו את הבעלים | `Capital Accounts` | [חשבונות הון](/assets/capital-accounts/) |
| הוסיפו לקוחות וספקים | `Customers`, `Suppliers` | [לקוחות](/sales/customers/), [ספקים](/purchases/suppliers/) |
| הוסיפו פריטי מלאי, אם אתם מחזיקים מלאי | `Inventory Items` | [יסודות המלאי](/inventory/basics/) |
| הוסיפו עובדים ורכיבי תלוש שכר, אם יש לכם עובדים | `Employees`, `Settings` → `Payslip Items` | [עובדים](/payroll/employees/) |
| הוסיפו נכסים קבועים | `Fixed Assets` | [נכסים קבועים](/assets/fixed-assets/) |

## הכנסת מצב הפתיחה

דלגו על החלק הזה אם העסק חדש לגמרי.

בחרו תאריך התחלה, בדרך כלל היום הראשון של שנת כספים או של חודש. אחר כך הזינו את מה שהיה לעסק ואת מה שהיה חייב ביום שלפניו.

| שלב | היכן |
|---|---|
| יתרות בנק | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| חשבוניות לקוחות שטרם שולמו | הזינו כל אחת ב-`Sales Invoices` עם התאריך המקורי שלה |
| חשבוניות ספקים שטרם שולמו | הזינו כל אחת ב-`Purchase Invoices` עם התאריך המקורי שלה |
| כמויות המלאי ועלותו | `Settings` → `Starting Balances` → `Inventory Items` |
| נכסים קבועים: עלות ופחת שנצבר עד כה | `Settings` → `Starting Balances` → `Fixed Assets` |
| הלוואות, יתרות הבעלים ושאר חשבונות המאזן | `Settings` → `Starting Balances` |

ההוראות המלאות נמצאות במדריך [יתרות פתיחה](/accountants/starting-balances/).

## מסמכים שנראים כמו שצריך

| שלב | היכן | מדריך |
|---|---|---|
| הפעילו מספור אוטומטי לחשבוניות ותנאי תשלום כברירת מחדל | `Form Defaults` בלשונית `Sales Invoices` | [רשימות וכלים לפעולות מרובות](/customize/lists-and-bulk-tools/) |
| הוסיפו הוראות תשלום לחשבוניות | `Settings` → `Footers` | [ערכות עיצוב וכותרות תחתונות](/customize/themes-and-footers/) |
| הגדירו דוא״ל | `Settings` → `Email Settings` | [דוא״ל](/customize/email/) |

## הגנה על העבודה שלכם

| שלב | מדריך |
|---|---|
| צרו גיבוי, והחליטו באיזו תדירות תיצרו גיבוי | [גיבוי ושחזור](/admin/backup/) |
| במהדורת השרת או הענן, הוסיפו משתמשים וקבעו מה מותר לכל אחד לעשות | [משתמשים והרשאות](/admin/users-and-permissions/) |

## בדיקה

פתחו את הלשונית `Summary`.

- האם `Cash & cash equivalents` שווה לסך יתרות הבנק האמיתיות שלכם בתאריך ההתחלה, בתוספת או בניכוי מה שהזנתם מאז?
- האם `Accounts receivable` ו-`Accounts payable` תואמים את מה שהלקוחות חייבים לכם ואת מה שאתם חייבים לספקים?
- האם יש שורה בשם `Suspense`? אם כן, לחצו עליה ותקנו את מה שיש בה. ראו [חשבון המעבר](/accountants/suspense/).

---
title: "Усі вкладки"
description: "Довідник: усі вкладки в тому порядку, у якому вони показуються, для чого призначена кожна, що їй потрібно, і посібник, який її пояснює."
sourceHash: "befda6fa3c38"
---
Вкладки вмикаються й вимикаються за допомогою `Customize`, під списком вкладок. Чотири ввімкнені завжди. Вкладка, на якій є записи, залишається видимою, навіть якщо позначку з неї знято. Див. [Виберіть свої вкладки](/start/tabs/).

| Вкладка | Що на ній записують | Впливає на рахунки | Потребує | Посібник |
|---|---|---|---|---|
| `Summary` | – | – | Увімкнена завжди | [Вкладка «Підсумок»](/reports/summary/) |
| `Bank and Cash Accounts` | Банківські рахунки, каси, картки | – | | [Банківські та готівкові рахунки](/banking/bank-accounts/) |
| `Receipts` | Отримані гроші | Так | `Bank and Cash Accounts` | [Отримання та платежі](/banking/receipts-and-payments/) |
| `Payments` | Сплачені гроші | Так | `Bank and Cash Accounts` | [Отримання та платежі](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Гроші, переказані між вашими рахунками | Так | `Bank and Cash Accounts` | [Перекази між рахунками](/banking/transfers/) |
| `Bank Reconciliations` | Залишки за виписками, з якими звіряють облік | Ні | `Bank and Cash Accounts` | [Банківська звірка](/banking/reconciliation/) |
| `Expense Claims` | Витрати, які хтось оплатив особисто | Так | | [Авансові звіти](/purchases/expense-claims/) |
| `Customers` | Ті, кому ви продаєте з відстроченням оплати | – | | [Клієнти](/sales/customers/) |
| `Sales Quotes` | Пропозиції клієнтам | Ні | `Customers` | [Пропозиції та замовлення](/sales/quotes-and-orders/) |
| `Sales Orders` | Замовлення клієнтів | Ні | `Customers` | [Пропозиції та замовлення](/sales/quotes-and-orders/) |
| `Sales Invoices` | Рахунки клієнтам | Так | `Customers` | [Видаткові накладні](/sales/sales-invoices/) |
| `Credit Notes` | Зменшення боргів клієнтів | Так | `Sales Invoices` | [Кредитні ноти та повернення коштів](/sales/credit-notes/) |
| `Late Payment Fees` | Нарахування за простроченими накладними | Так | `Sales Invoices` | [Пеня за прострочення та знижки за ранню оплату](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Товари, передані клієнтам | Ні | `Customers` | [Пакувальні листи](/sales/delivery-notes/) |
| `Billable Time` | Години, на які слід виставити накладні | Так | `Sales Invoices` | [Оплачуваний час і відшкодовувані витрати](/sales/billable-time/) |
| `Withholding Tax Receipts` | Довідки про утриманий податок від клієнтів | Так | `Sales Invoices` | [Утримуваний податок](/tax/withholding-tax/) |
| `Suppliers` | Ті, у кого ви купуєте з відстроченням оплати | – | | [Постачальники](/purchases/suppliers/) |
| `Purchase Quotes` | Пропозиції від постачальників | Ні | `Suppliers` | [Замовлення та отримання товарів](/purchases/purchase-orders/) |
| `Purchase Orders` | Ваші замовлення постачальникам | Ні | `Suppliers` | [Замовлення та отримання товарів](/purchases/purchase-orders/) |
| `Purchase Invoices` | Рахунки від постачальників | Так | `Suppliers` | [Прибуткові накладні](/purchases/purchase-invoices/) |
| `Debit Notes` | Зменшення того, що ви винні | Так | `Purchase Invoices` | [Дебетові меморандуми](/purchases/debit-notes/) |
| `Goods Receipts` | Товари, що надійшли | Ні | `Suppliers` | [Замовлення та отримання товарів](/purchases/purchase-orders/) |
| `Inventory Items` | Товари, які ви тримаєте на складі | – | | [Основи обліку запасів](/inventory/basics/) |
| `Inventory Transfers` | Запаси, переміщені між місцями зберігання | Ні | `Inventory Items` | [Місця зберігання, переміщення та списання](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Втрачені або використані запаси | Так | `Inventory Items` | [Місця зберігання, переміщення та списання](/inventory/locations-and-write-offs/) |
| `Production Orders` | Виготовлені товари | Так | `Inventory Items` | [Комплекти та виробничі замовлення](/inventory/kits-and-production/) |
| `Projects` | Роботи, за якими вимірюється прибуток | – | | [Підрозділи та проєкти](/accountants/divisions-and-projects/) |
| `Employees` | Люди, яким ви платите | – | | [Працівники](/payroll/employees/) |
| `Payslips` | Оплата праці за період | Так | `Employees` | [Зарплатні відомості](/payroll/payslips/) |
| `Investments` | Цінні папери, якими ви володієте | – | | [Інвестиції](/assets/investments/) |
| `Fixed Assets` | Обладнання, транспортні засоби, будівлі | – | | [Основні засоби](/assets/fixed-assets/) |
| `Depreciation Entries` | Нарахована амортизація основних засобів | Так | `Fixed Assets` | [Основні засоби](/assets/fixed-assets/) |
| `Intangible Assets` | Програмне забезпечення, ліцензії, гудвіл | – | | [Нематеріальні активи](/assets/intangible-assets/) |
| `Amortization Entries` | Нарахована амортизація нематеріальних активів | Так | `Intangible Assets` | [Нематеріальні активи](/assets/intangible-assets/) |
| `Capital Accounts` | Частки власників | – | | [Рахунки капіталу](/assets/capital-accounts/) |
| `Special Accounts` | Позики, депозити тощо | – | | [Спеціальні рахунки](/assets/special-accounts/) |
| `Journal Entries` | Дебет і кредит, введені вручну | Так | Увімкнена завжди | [Проводки](/accountants/journal-entries/) |
| `Folders` | Місця для файлів, які не стосуються однієї конкретної транзакції | Ні | | [Списки та пакетні інструменти](/customize/lists-and-bulk-tools/) |
| `Reports` | Збережені звіти | – | Увімкнена завжди | [Усі звіти](/reports/all-reports/) |
| `Settings` | Налаштування | – | Увімкнена завжди | [Усі налаштування](/reference/settings/) |

Стовпець «Впливає на рахунки» показує, чи змінюють записи на вкладці залишки у вашій фінансовій звітності. Вкладки, позначені «–», містять довідкові записи (клієнти, товари, активи) або екрани, а не транзакції.

## Коли вкладка насправді не вкладка

Дещо з того, що люди шукають серед вкладок, насправді є налаштуваннями або рахунками:

| Що ви шукаєте | Що це |
|---|---|
| Відшкодовувані витрати | Рахунок, що вмикається в розділі `Settings` → `Billable Expenses` |
| Нескладські позиції, комплекти товарів | `Settings` |
| Повторювані транзакції | `Settings` → `Recurring Transactions` |
| Податкові коди, валюти, план рахунків | `Settings` |
| Банківські правила | `Settings` → `Bank Rules` |
| Користувачі | Верхня панель, у серверному і хмарному виданнях |

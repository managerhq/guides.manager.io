---
title: "Все вкладки"
description: "Справочник: все вкладки в том порядке, в каком они показаны, для чего нужна каждая, что ей требуется и какое руководство её объясняет."
sourceHash: "befda6fa3c38"
---
Вкладки включаются и выключаются с помощью `Customize` под списком вкладок. Четыре включены всегда. Вкладка, в которой есть записи, остаётся видимой, даже если флажок с неё снят. См. [Выберите нужные вкладки](/start/tabs/).

| Вкладка | Что в ней записывается | Влияет на счета | Что нужно | Руководство |
|---|---|---|---|---|
| `Summary` | – | – | Включена всегда | [Вкладка «Сводка»](/reports/summary/) |
| `Bank and Cash Accounts` | Банковские счета, кассы, карты | – | | [Банковские и наличные счета](/banking/bank-accounts/) |
| `Receipts` | Полученные деньги | Да | `Bank and Cash Accounts` | [Входящие и исходящие платежи](/banking/receipts-and-payments/) |
| `Payments` | Уплаченные деньги | Да | `Bank and Cash Accounts` | [Входящие и исходящие платежи](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Деньги, перемещённые между вашими счетами | Да | `Bank and Cash Accounts` | [Переводы между счетами](/banking/transfers/) |
| `Bank Reconciliations` | Остатки по выпискам для сверки | Нет | `Bank and Cash Accounts` | [Банковская сверка](/banking/reconciliation/) |
| `Expense Claims` | Расходы, оплаченные кем-то из личных средств | Да | | [Авансовые отчёты](/purchases/expense-claims/) |
| `Customers` | Те, кому вы продаёте в кредит | – | | [Покупатели](/sales/customers/) |
| `Sales Quotes` | Предложения покупателям | Нет | `Customers` | [Предложения и заказы](/sales/quotes-and-orders/) |
| `Sales Orders` | Заказы покупателей | Нет | `Customers` | [Предложения и заказы](/sales/quotes-and-orders/) |
| `Sales Invoices` | Счета покупателям | Да | `Customers` | [Счета-фактуры](/sales/sales-invoices/) |
| `Credit Notes` | Уменьшения долгов покупателей | Да | `Sales Invoices` | [Списания с продаж и возврат денег](/sales/credit-notes/) |
| `Late Payment Fees` | Начисления по просроченным счетам | Да | `Sales Invoices` | [Пени за просрочку и скидки за ранний платёж](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Товары, переданные покупателям | Нет | `Customers` | [Расходные накладные](/sales/delivery-notes/) |
| `Billable Time` | Часы, на которые нужно выставить счёт | Да | `Sales Invoices` | [Учёт времени и возмещаемые расходы](/sales/billable-time/) |
| `Withholding Tax Receipts` | Подтверждения об удержании налога от покупателей | Да | `Sales Invoices` | [Удерживаемый налог](/tax/withholding-tax/) |
| `Suppliers` | Те, у кого вы покупаете в кредит | – | | [Поставщики](/purchases/suppliers/) |
| `Purchase Quotes` | Предложения от поставщиков | Нет | `Suppliers` | [Заказы и товарные накладные](/purchases/purchase-orders/) |
| `Purchase Orders` | Ваши заказы поставщикам | Нет | `Suppliers` | [Заказы и товарные накладные](/purchases/purchase-orders/) |
| `Purchase Invoices` | Счета от поставщиков | Да | `Suppliers` | [Счета от поставщиков](/purchases/purchase-invoices/) |
| `Debit Notes` | Уменьшения вашего долга | Да | `Purchase Invoices` | [Долговые извещения](/purchases/debit-notes/) |
| `Goods Receipts` | Поступившие товары | Нет | `Suppliers` | [Заказы и товарные накладные](/purchases/purchase-orders/) |
| `Inventory Items` | Товары, которые вы держите на складе | – | | [Основы учёта товаров](/inventory/basics/) |
| `Inventory Transfers` | Запасы, перемещённые между складами | Нет | `Inventory Items` | [Склады, перемещения и списания](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Утраченные или израсходованные запасы | Да | `Inventory Items` | [Склады, перемещения и списания](/inventory/locations-and-write-offs/) |
| `Production Orders` | Произведённые товары | Да | `Inventory Items` | [Комплекты и производственные ордера](/inventory/kits-and-production/) |
| `Projects` | Работы, по которым измеряется прибыль | – | | [Подразделения и проекты](/accountants/divisions-and-projects/) |
| `Employees` | Люди, которым вы платите | – | | [Сотрудники](/payroll/employees/) |
| `Payslips` | Оплата труда за период | Да | `Employees` | [Расчётные листки](/payroll/payslips/) |
| `Investments` | Имеющиеся ценные бумаги | – | | [Инвестиции](/assets/investments/) |
| `Fixed Assets` | Оборудование, транспорт, здания | – | | [Основные средства и амортизация](/assets/fixed-assets/) |
| `Depreciation Entries` | Начисленная амортизация | Да | `Fixed Assets` | [Основные средства и амортизация](/assets/fixed-assets/) |
| `Intangible Assets` | Программное обеспечение, лицензии, деловая репутация | – | | [Нематериальные активы](/assets/intangible-assets/) |
| `Amortization Entries` | Начисленная амортизация | Да | `Intangible Assets` | [Нематериальные активы](/assets/intangible-assets/) |
| `Capital Accounts` | Доли владельцев | – | | [Счета движения капитала](/assets/capital-accounts/) |
| `Special Accounts` | Займы, депозиты и тому подобное | – | | [Специальные счета](/assets/special-accounts/) |
| `Journal Entries` | Дебет и кредит, введённые вручную | Да | Включена всегда | [Бухгалтерские проводки](/accountants/journal-entries/) |
| `Folders` | Места для файлов, которые не относятся к одной определённой операции | Нет | | [Списки и пакетные инструменты](/customize/lists-and-bulk-tools/) |
| `Reports` | Сохранённые отчёты | – | Включена всегда | [Все отчёты](/reports/all-reports/) |
| `Settings` | Настройка | – | Включена всегда | [Все настройки](/reference/settings/) |

Столбец «Влияет на счета» показывает, меняют ли записи на вкладке остатки в вашей финансовой отчётности. Вкладки с пометкой «–» содержат справочные записи (покупатели, товары, активы) или экраны, а не операции.

## Когда то, что вы ищете, не является вкладкой

Некоторые вещи, которые ищут среди вкладок, на самом деле являются настройками или счетами:

| Что вы ищете | Что это |
|---|---|
| Возмещаемые расходы | Счёт, который включается в разделе `Settings` → `Billable Expenses` |
| Нетоварные элементы, комплекты товаров | `Settings` |
| Повторяющиеся транзакции | `Settings` → `Recurring Transactions` |
| Коды налогов, валюты, план счетов | `Settings` |
| Банковские правила | `Settings` → `Bank Rules` |
| Пользователи | Верхняя панель, в серверной и облачной версиях |

---
title: "Сите јазичиња"
description: "Преглед: сите јазичиња по редоследот по кој се појавуваат, за што служи секое, што му е потребно и водичот што го објаснува."
sourceHash: "befda6fa3c38"
---
Јазичињата се вклучуваат и исклучуваат со `Customize`, под списокот со јазичиња. Четири се секогаш вклучени. Јазиче што содржи записи останува видливо дури и кога не е штиклирано. Видете [Изберете ги вашите јазичиња](/start/tabs/).

| Јазиче | Што евидентира | Влијае на сметките | Потребно е | Водич |
|---|---|---|---|---|
| `Summary` | – | – | Секогаш вклучено | [Јазичето „Резиме“](/reports/summary/) |
| `Bank and Cash Accounts` | Банковни сметки, благајни, картички | – | | [Банковни и готовински сметки](/banking/bank-accounts/) |
| `Receipts` | Примени пари | Да | `Bank and Cash Accounts` | [Приливи и одливи](/banking/receipts-and-payments/) |
| `Payments` | Платени пари | Да | `Bank and Cash Accounts` | [Приливи и одливи](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Пари префрлени меѓу вашите сметки | Да | `Bank and Cash Accounts` | [Преноси помеѓу сметки](/banking/transfers/) |
| `Bank Reconciliations` | Салда од изводи со кои се врши споредба | Не | `Bank and Cash Accounts` | [Банкарско усогласување](/banking/reconciliation/) |
| `Expense Claims` | Трошоци што некој ги платил лично | Да | | [Барања за трошоци](/purchases/expense-claims/) |
| `Customers` | Лица на кои им продавате на одложено плаќање | – | | [Купувачи](/sales/customers/) |
| `Sales Quotes` | Понуди до купувачи | Не | `Customers` | [Понуди и нарачки](/sales/quotes-and-orders/) |
| `Sales Orders` | Нарачки од купувачи | Не | `Customers` | [Понуди и нарачки](/sales/quotes-and-orders/) |
| `Sales Invoices` | Фактури до купувачи | Да | `Customers` | [Излезни фактури](/sales/sales-invoices/) |
| `Credit Notes` | Намалувања на долговите на купувачите | Да | `Sales Invoices` | [Книжни одобрувања и враќање пари](/sales/credit-notes/) |
| `Late Payment Fees` | Камати на задоцнети фактури | Да | `Sales Invoices` | [Камати за задоцнето плаќање и попусти](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Стоки предадени на купувачи | Не | `Customers` | [Испратници](/sales/delivery-notes/) |
| `Billable Time` | Часови за фактурирање | Да | `Sales Invoices` | [Наплатливо време и трошоци](/sales/billable-time/) |
| `Withholding Tax Receipts` | Даночни потврди од купувачи | Да | `Sales Invoices` | [Задржан данок](/tax/withholding-tax/) |
| `Suppliers` | Лица од кои купувате на одложено плаќање | – | | [Добавувачи](/purchases/suppliers/) |
| `Purchase Quotes` | Понуди од добавувачи | Не | `Suppliers` | [Нарачки и приемници](/purchases/purchase-orders/) |
| `Purchase Orders` | Вашите нарачки за набавка | Не | `Suppliers` | [Нарачки и приемници](/purchases/purchase-orders/) |
| `Purchase Invoices` | Фактури од добавувачи | Да | `Suppliers` | [Влезни фактури](/purchases/purchase-invoices/) |
| `Debit Notes` | Намалувања на она што го должите | Да | `Purchase Invoices` | [Книжни задолжувања](/purchases/debit-notes/) |
| `Goods Receipts` | Пристигнати стоки | Не | `Suppliers` | [Нарачки и приемници](/purchases/purchase-orders/) |
| `Inventory Items` | Стоки што ги држите на залиха | – | | [Основи на залихите](/inventory/basics/) |
| `Inventory Transfers` | Залихи преместени меѓу локации | Не | `Inventory Items` | [Локации, преноси и отписи](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Изгубени или потрошени залихи | Да | `Inventory Items` | [Локации, преноси и отписи](/inventory/locations-and-write-offs/) |
| `Production Orders` | Произведени стоки | Да | `Inventory Items` | [Комплети и налози за производство](/inventory/kits-and-production/) |
| `Projects` | Работи за кои се мери добивката | – | | [Оддели и проекти](/accountants/divisions-and-projects/) |
| `Employees` | Лица на кои им исплаќате плата | – | | [Работници](/payroll/employees/) |
| `Payslips` | Плата за еден период | Да | `Employees` | [Извештаи за плата](/payroll/payslips/) |
| `Investments` | Хартии од вредност што ги поседувате | – | | [Инвестиции](/assets/investments/) |
| `Fixed Assets` | Опрема, возила, згради | – | | [Материјални средства](/assets/fixed-assets/) |
| `Depreciation Entries` | Пресметана депрецијација на материјални средства | Да | `Fixed Assets` | [Материјални средства](/assets/fixed-assets/) |
| `Intangible Assets` | Софтвер, лиценци, гудвил | – | | [Нематеријални средства](/assets/intangible-assets/) |
| `Amortization Entries` | Пресметана амортизација на нематеријални средства | Да | `Intangible Assets` | [Нематеријални средства](/assets/intangible-assets/) |
| `Capital Accounts` | Удели на сопствениците | – | | [Капитални сметки](/assets/capital-accounts/) |
| `Special Accounts` | Заеми, депозити и слично | – | | [Специјални сметки](/assets/special-accounts/) |
| `Journal Entries` | Рачни книжења на должи и побарува | Да | Секогаш вклучено | [Книжења во дневникот](/accountants/journal-entries/) |
| `Folders` | Места за приложување датотеки што не припаѓаат на една трансакција | Не | | [Листи и групни алатки](/customize/lists-and-bulk-tools/) |
| `Reports` | Зачувани извештаи | – | Секогаш вклучено | [Сите извештаи](/reports/all-reports/) |
| `Settings` | Поставување | – | Секогаш вклучено | [Сите поставки](/reference/settings/) |

Колоната „Влијае на сметките“ кажува дали записите на јазичето ги менуваат салдата во вашите финансиски извештаи. Јазичињата означени со „–“ содржат матични записи (купувачи, ставки, средства) или екрани, а не трансакции.

## Кога јазичето не е јазиче

Некои работи што луѓето ги бараат како јазичиња всушност се поставки или сметки:

| Што барате | Што е тоа |
|---|---|
| Наплатливи трошоци | Сметка, се вклучува во `Settings` → `Billable Expenses` |
| Ставки за купување или продавање, групи на инвентар | `Settings` |
| Повторувачки трансакции | `Settings` → `Recurring Transactions` |
| Даночни стапки, валути, сметковен план | `Settings` |
| Банковни правила | `Settings` → `Bank Rules` |
| Корисници | Горната лента, во серверското издание и изданието во облак |

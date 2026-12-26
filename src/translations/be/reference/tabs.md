---
title: "Усе ўкладкі"
description: "Даведнік: усе ўкладкі ў тым парадку, у якім яны паказаны, для чаго кожная прызначана, што ёй патрэбна, і кіраўніцтва, дзе пра яе расказана."
sourceHash: "befda6fa3c38"
---
Укладкі ўключаюцца і выключаюцца праз `Customize`, пад спісам укладак. Чатыры ўключаны заўсёды. Укладка, на якой ёсць запісы, застаецца бачнай, нават калі з яе зняты сцяжок. Гл. [Выберыце свае ўкладкі](/start/tabs/).

| Укладка | Што на ёй запісваецца | Уплывае на рахункі | Што патрэбна | Кіраўніцтва |
|---|---|---|---|---|
| `Summary` | – | – | Уключана заўсёды | [Укладка «Зводка»](/reports/summary/) |
| `Bank and Cash Accounts` | Банкаўскія рахункі, касы, карткі | – | | [Банкаўскія і гатоўкавыя рахункі](/banking/bank-accounts/) |
| `Receipts` | Атрыманыя грошы | Так | `Bank and Cash Accounts` | [Квітанцыі і плацяжы](/banking/receipts-and-payments/) |
| `Payments` | Выплачаныя грошы | Так | `Bank and Cash Accounts` | [Квітанцыі і плацяжы](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Грошы, пераведзеныя паміж вашымі рахункамі | Так | `Bank and Cash Accounts` | [Пераводы паміж рахункамі](/banking/transfers/) |
| `Bank Reconciliations` | Сальда па выпісках, з якімі звяраецца ўлік | Не | `Bank and Cash Accounts` | [Банкаўская зверка](/banking/reconciliation/) |
| `Expense Claims` | Выдаткі, якія нехта аплаціў з уласных грошай | Так | | [Авансавыя справаздачы](/purchases/expense-claims/) |
| `Customers` | Тыя, каму вы прадаяце з адтэрміноўкай плацяжу | – | | [Кліенты](/sales/customers/) |
| `Sales Quotes` | Прапановы кліентам | Не | `Customers` | [Камерцыйныя прапановы і заказы на продаж](/sales/quotes-and-orders/) |
| `Sales Orders` | Заказы кліентаў | Не | `Customers` | [Камерцыйныя прапановы і заказы на продаж](/sales/quotes-and-orders/) |
| `Sales Invoices` | Рахункі, выстаўленыя кліентам | Так | `Customers` | [Рахункі-фактуры па продажах](/sales/sales-invoices/) |
| `Credit Notes` | Памяншэнні запазычанасці кліентаў | Так | `Sales Invoices` | [Крэдытныя ноты і вяртанне грошай](/sales/credit-notes/) |
| `Late Payment Fees` | Пеня па пратэрмінаваных рахунках-фактурах | Так | `Sales Invoices` | [Пеня за пратэрміноўку і зніжкі за датэрміновую аплату](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Тавары, перададзеныя кліентам | Не | `Customers` | [Накладныя](/sales/delivery-notes/) |
| `Billable Time` | Гадзіны, на якія трэба выставіць рахунак | Так | `Sales Invoices` | [Час для аплаты і выдаткі да кампенсацыі](/sales/billable-time/) |
| `Withholding Tax Receipts` | Пацвярджэнні ўтрыманага падатку ад кліентаў | Так | `Sales Invoices` | [Утрыманы падатак](/tax/withholding-tax/) |
| `Suppliers` | Тыя, у каго вы купляеце з адтэрміноўкай плацяжу | – | | [Пастаўшчыкі](/purchases/suppliers/) |
| `Purchase Quotes` | Прапановы ад пастаўшчыкоў | Не | `Suppliers` | [Заказы і таварныя распіскі](/purchases/purchase-orders/) |
| `Purchase Orders` | Вашы заказы пастаўшчыкам | Не | `Suppliers` | [Заказы і таварныя распіскі](/purchases/purchase-orders/) |
| `Purchase Invoices` | Рахункі ад пастаўшчыкоў | Так | `Suppliers` | [Рахункі-фактуры па набыцці](/purchases/purchase-invoices/) |
| `Debit Notes` | Памяншэнні вашай запазычанасці | Так | `Purchase Invoices` | [Дэбетавыя ноты](/purchases/debit-notes/) |
| `Goods Receipts` | Тавары, якія паступілі | Не | `Suppliers` | [Заказы і таварныя распіскі](/purchases/purchase-orders/) |
| `Inventory Items` | Тавары, якія вы трымаеце на складзе | – | | [Асновы ўліку запасаў](/inventory/basics/) |
| `Inventory Transfers` | Запасы, перамешчаныя паміж месцамі захоўвання | Не | `Inventory Items` | [Месцы захоўвання, перамяшчэнні і спісанні](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Страчаныя або выкарыстаныя запасы | Так | `Inventory Items` | [Месцы захоўвання, перамяшчэнні і спісанні](/inventory/locations-and-write-offs/) |
| `Production Orders` | Вырабленыя тавары | Так | `Inventory Items` | [Наборы і заказы на вытворчасць](/inventory/kits-and-production/) |
| `Projects` | Работы, па якіх вымяраецца прыбытак | – | | [Падраздзяленні і праекты](/accountants/divisions-and-projects/) |
| `Employees` | Людзі, якім вы плаціце зарплату | – | | [Супрацоўнікі](/payroll/employees/) |
| `Payslips` | Зарплата за перыяд | Так | `Employees` | [Разліковыя лісткі](/payroll/payslips/) |
| `Investments` | Каштоўныя паперы, якімі вы валодаеце | – | | [Інвестыцыі](/assets/investments/) |
| `Fixed Assets` | Абсталяванне, транспартныя сродкі, будынкі | – | | [Асноўныя сродкі і амартызацыя](/assets/fixed-assets/) |
| `Depreciation Entries` | Налічаная амартызацыя асноўных сродкаў | Так | `Fixed Assets` | [Асноўныя сродкі і амартызацыя](/assets/fixed-assets/) |
| `Intangible Assets` | Праграмнае забеспячэнне, ліцэнзіі, гудвіл | – | | [Нематэрыяльныя актывы](/assets/intangible-assets/) |
| `Amortization Entries` | Налічаная амартызацыя нематэрыяльных актываў | Так | `Intangible Assets` | [Нематэрыяльныя актывы](/assets/intangible-assets/) |
| `Capital Accounts` | Долі ўласнікаў | – | | [Рахункі капіталу](/assets/capital-accounts/) |
| `Special Accounts` | Пазыкі, дэпазіты і падобнае | – | | [Спецыяльныя рахункі](/assets/special-accounts/) |
| `Journal Entries` | Ручныя дэбетавыя і крэдытавыя запісы | Так | Уключана заўсёды | [Запісы ў часопісе](/accountants/journal-entries/) |
| `Folders` | Месцы, куды можна далучаць файлы, якія не адносяцца да адной пэўнай транзакцыі | Не | | [Спісы і пакетныя інструменты](/customize/lists-and-bulk-tools/) |
| `Reports` | Захаваныя справаздачы | – | Уключана заўсёды | [Усе справаздачы](/reports/all-reports/) |
| `Settings` | Наладжванне | – | Уключана заўсёды | [Усе налады](/reference/settings/) |

Слупок «Уплывае на рахункі» паказвае, ці змяняюць запісы на ўкладцы сальда ў вашай фінансавай справаздачнасці. Укладкі, пазначаныя «–», змяшчаюць даведачныя запісы (кліентаў, пазіцыі, актывы) або экраны, а не транзакцыі.

## Калі ўкладка зусім не ўкладка

Некаторыя рэчы, якія людзі шукаюць сярод укладак, на самай справе з'яўляюцца наладамі або рахункамі:

| Што вы шукаеце | Што гэта |
|---|---|
| Выдаткі да кампенсацыі | Рахунак, які ўключаецца ў `Settings` → `Billable Expenses` |
| Нескладскія пазіцыі, наборы тавараў | `Settings` |
| Паўторныя транзакцыі | `Settings` → `Recurring Transactions` |
| Коды падатку, валюты, план рахункаў | `Settings` |
| Банкаўскія правілы | `Settings` → `Bank Rules` |
| Карыстальнікі | Верхняя панэль, у сервернай і воблачнай версіях |

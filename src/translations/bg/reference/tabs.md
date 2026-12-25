---
title: "Всички раздели"
description: "Справочник: всички раздели в реда, в който се показват, за какво служи всеки, какво изисква и кое ръководство го обяснява."
sourceHash: "befda6fa3c38"
---
Разделите се включват и изключват с `Customize`, под списъка с раздели. Четири са винаги включени. Раздел, който съдържа записи, остава видим дори когато отметката му е премахната. Вижте [Изберете своите раздели](/start/tabs/).

| Раздел | Записва | Променя сметки | Изисква | Ръководство |
|---|---|---|---|---|
| `Summary` | – | – | Винаги включен | [Раздел „Обобщение“](/reports/summary/) |
| `Bank and Cash Accounts` | Банкови сметки, каси, карти | – | | [Банкови и парични сметки](/banking/bank-accounts/) |
| `Receipts` | Получени пари | Да | `Bank and Cash Accounts` | [Разписки и плащания](/banking/receipts-and-payments/) |
| `Payments` | Платени пари | Да | `Bank and Cash Accounts` | [Разписки и плащания](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Пари, прехвърлени между вашите сметки | Да | `Bank and Cash Accounts` | [Трансфери между сметки](/banking/transfers/) |
| `Bank Reconciliations` | Салда по извлечения, с които да сверявате | Не | `Bank and Cash Accounts` | [Банково съгласуване](/banking/reconciliation/) |
| `Expense Claims` | Разходи, платени лично от някого | Да | | [Искания за разходи](/purchases/expense-claims/) |
| `Customers` | Хора, на които продавате с отложено плащане | – | | [Клиенти](/sales/customers/) |
| `Sales Quotes` | Оферти към клиенти | Не | `Customers` | [Оферти и поръчки](/sales/quotes-and-orders/) |
| `Sales Orders` | Поръчки от клиенти | Не | `Customers` | [Оферти и поръчки](/sales/quotes-and-orders/) |
| `Sales Invoices` | Фактури към клиенти | Да | `Customers` | [Издадени фактури](/sales/sales-invoices/) |
| `Credit Notes` | Намаления на задълженията на клиенти | Да | `Sales Invoices` | [Кредитни ноти и възстановяване на суми](/sales/credit-notes/) |
| `Late Payment Fees` | Такси върху просрочени фактури | Да | `Sales Invoices` | [Такси за закъснение и отстъпки за ранно плащане](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Стоки, предадени на клиенти | Не | `Customers` | [Приемно-предавателни протоколи](/sales/delivery-notes/) |
| `Billable Time` | Часове за фактуриране | Да | `Sales Invoices` | [Фактурируемо време и разходи](/sales/billable-time/) |
| `Withholding Tax Receipts` | Данъчни удостоверения от клиенти | Да | `Sales Invoices` | [Удържан данък](/tax/withholding-tax/) |
| `Suppliers` | Хора, от които купувате с отложено плащане | – | | [Доставчици](/purchases/suppliers/) |
| `Purchase Quotes` | Оферти от доставчици | Не | `Suppliers` | [Поръчки и приемане на стоки](/purchases/purchase-orders/) |
| `Purchase Orders` | Вашите поръчки към доставчици | Не | `Suppliers` | [Поръчки и приемане на стоки](/purchases/purchase-orders/) |
| `Purchase Invoices` | Фактури от доставчици | Да | `Suppliers` | [Получени фактури](/purchases/purchase-invoices/) |
| `Debit Notes` | Намаления на това, което дължите | Да | `Purchase Invoices` | [Дебитни бележки](/purchases/debit-notes/) |
| `Goods Receipts` | Пристигнали стоки | Не | `Suppliers` | [Поръчки и приемане на стоки](/purchases/purchase-orders/) |
| `Inventory Items` | Стоки, които държите на склад | – | | [Основи на материалните запаси](/inventory/basics/) |
| `Inventory Transfers` | Запаси, преместени между местоположения | Не | `Inventory Items` | [Местоположения, трансфери и отписвания](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Изгубени или изразходвани запаси | Да | `Inventory Items` | [Местоположения, трансфери и отписвания](/inventory/locations-and-write-offs/) |
| `Production Orders` | Произведени стоки | Да | `Inventory Items` | [Комплекти и производствени поръчки](/inventory/kits-and-production/) |
| `Projects` | Работи, чиято печалба искате да измервате | – | | [Отдели и проекти](/accountants/divisions-and-projects/) |
| `Employees` | Хора, на които плащате заплата | – | | [Служители](/payroll/employees/) |
| `Payslips` | Заплата за даден период | Да | `Employees` | [Фишове за заплати](/payroll/payslips/) |
| `Investments` | Притежавани ценни книжа | – | | [Инвестиции](/assets/investments/) |
| `Fixed Assets` | Оборудване, превозни средства, сгради | – | | [Дълготрайни активи](/assets/fixed-assets/) |
| `Depreciation Entries` | Начислена амортизация | Да | `Fixed Assets` | [Дълготрайни активи](/assets/fixed-assets/) |
| `Intangible Assets` | Софтуер, лицензи, търговска репутация | – | | [Нематериални активи](/assets/intangible-assets/) |
| `Amortization Entries` | Начислена амортизация на нематериални активи | Да | `Intangible Assets` | [Нематериални активи](/assets/intangible-assets/) |
| `Capital Accounts` | Дялове на собствениците | – | | [Капиталови сметки](/assets/capital-accounts/) |
| `Special Accounts` | Заеми, депозити и други подобни | – | | [Специални сметки](/assets/special-accounts/) |
| `Journal Entries` | Ръчно въведени дебити и кредити | Да | Винаги включен | [Записи в дневника](/accountants/journal-entries/) |
| `Folders` | Места за прикачване на файлове, които не се отнасят към една определена транзакция | Не | | [Списъци и инструменти за групова обработка](/customize/lists-and-bulk-tools/) |
| `Reports` | Запазени отчети | – | Винаги включен | [Всички отчети](/reports/all-reports/) |
| `Settings` | Настройка | – | Винаги включен | [Всички настройки](/reference/settings/) |

Колоната „Променя сметки“ показва дали записите в раздела променят салда във вашите финансови отчети. Разделите, отбелязани с „–“, съдържат основни данни (клиенти, артикули, активи) или екрани, а не транзакции.

## Когато търсеното не е раздел

Някои неща, които хората търсят като раздели, са настройки или сметки:

| Търсите | То е |
|---|---|
| Фактурируеми разходи | Сметка, която се включва в `Settings` → `Billable Expenses` |
| Артикули извън инвентара, комплекти | `Settings` |
| Повтарящи се транзакции | `Settings` → `Recurring Transactions` |
| Данъчни кодове, валути, сметкоплан | `Settings` |
| Банкови правила | `Settings` → `Bank Rules` |
| Потребители | Горната лента, в сървърното и облачното издание |

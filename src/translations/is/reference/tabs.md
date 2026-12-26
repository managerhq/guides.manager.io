---
title: "Allir flipar"
description: "Uppflettiefni: allir flipar í þeirri röð sem þeir birtast, til hvers hver þeirra er, hvað hann þarf og leiðbeiningarnar sem útskýra hann."
sourceHash: "befda6fa3c38"
---
Kveikt og slökkt er á flipum með `Customize`, fyrir neðan flipalistann. Fjórir eru alltaf virkir. Flipi sem geymir færslur sést áfram þótt hakið sé tekið af honum. Sjá [Veldu flipana þína](/start/tabs/).

| Flipi | Skráir | Hefur áhrif á lykla | Þarf | Leiðbeiningar |
|---|---|---|---|---|
| `Summary` | – | – | Alltaf virkur | [Flipinn Samantekt](/reports/summary/) |
| `Bank and Cash Accounts` | Bankareikninga, sjóði, kort | – | | [Banka- og reiðufjárreikningar](/banking/bank-accounts/) |
| `Receipts` | Peninga sem berast | Já | `Bank and Cash Accounts` | [Innborganir og greiðslur](/banking/receipts-and-payments/) |
| `Payments` | Peninga sem eru greiddir | Já | `Bank and Cash Accounts` | [Innborganir og greiðslur](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Peninga sem eru færðir milli reikninga þinna | Já | `Bank and Cash Accounts` | [Millifærslur milli reikninga](/banking/transfers/) |
| `Bank Reconciliations` | Stöður bankayfirlita til að stemma af við | Nei | `Bank and Cash Accounts` | [Bankaafstemming](/banking/reconciliation/) |
| `Expense Claims` | Kostnað sem einhver greiddi úr eigin vasa | Já | | [Útgjaldakröfur](/purchases/expense-claims/) |
| `Customers` | Þá sem þú selur í reikning | – | | [Viðskiptamenn](/sales/customers/) |
| `Sales Quotes` | Tilboð til viðskiptamanna | Nei | `Customers` | [Tilboð og pantanir](/sales/quotes-and-orders/) |
| `Sales Orders` | Pantanir viðskiptamanna | Nei | `Customers` | [Tilboð og pantanir](/sales/quotes-and-orders/) |
| `Sales Invoices` | Reikninga til viðskiptamanna | Já | `Customers` | [Sölureikningar](/sales/sales-invoices/) |
| `Credit Notes` | Lækkanir á skuldum viðskiptamanna | Já | `Sales Invoices` | [Kreditreikningar og endurgreiðslur](/sales/credit-notes/) |
| `Late Payment Fees` | Gjöld á reikninga sem eru komnir fram yfir gjalddaga | Já | `Sales Invoices` | [Dráttarvextir og staðgreiðsluafsláttur](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Vörur sem eru afhentar viðskiptamönnum | Nei | `Customers` | [Afhendingarseðlar](/sales/delivery-notes/) |
| `Billable Time` | Tíma sem á að reikningsfæra | Já | `Sales Invoices` | [Útseldur tími og endurrukkaður kostnaður](/sales/billable-time/) |
| `Withholding Tax Receipts` | Skattstaðfestingar frá viðskiptamönnum | Já | `Sales Invoices` | [Afdráttarskattur](/tax/withholding-tax/) |
| `Suppliers` | Þá sem þú kaupir af í reikning | – | | [Birgjar](/purchases/suppliers/) |
| `Purchase Quotes` | Tilboð frá birgjum | Nei | `Suppliers` | [Pantanir og móttökuseðlar](/purchases/purchase-orders/) |
| `Purchase Orders` | Pantanir þínar hjá birgjum | Nei | `Suppliers` | [Pantanir og móttökuseðlar](/purchases/purchase-orders/) |
| `Purchase Invoices` | Reikninga frá birgjum | Já | `Suppliers` | [Innkaupareikningar](/purchases/purchase-invoices/) |
| `Debit Notes` | Lækkanir á því sem þú skuldar | Já | `Purchase Invoices` | [Debetreikningar](/purchases/debit-notes/) |
| `Goods Receipts` | Vörur sem hafa borist | Nei | `Suppliers` | [Pantanir og móttökuseðlar](/purchases/purchase-orders/) |
| `Inventory Items` | Vörur sem þú átt á lager | – | | [Grunnatriði birgða](/inventory/basics/) |
| `Inventory Transfers` | Birgðir sem eru færðar milli staðsetninga | Nei | `Inventory Items` | [Staðsetningar, tilfærslur og rýrnun](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Birgðir sem hafa glatast eða verið notaðar | Já | `Inventory Items` | [Staðsetningar, tilfærslur og rýrnun](/inventory/locations-and-write-offs/) |
| `Production Orders` | Vörur sem eru framleiddar | Já | `Inventory Items` | [Sett og framleiðslupantanir](/inventory/kits-and-production/) |
| `Projects` | Verk sem þú vilt mæla hagnað af | – | | [Víddir og verkefni](/accountants/divisions-and-projects/) |
| `Employees` | Fólk sem þú greiðir laun | – | | [Starfsmenn](/payroll/employees/) |
| `Payslips` | Laun fyrir tímabil | Já | `Employees` | [Launaseðlar](/payroll/payslips/) |
| `Investments` | Verðbréf í þinni eigu | – | | [Fjárfestingar](/assets/investments/) |
| `Fixed Assets` | Tæki, ökutæki, byggingar | – | | [Rekstrarfjármunir](/assets/fixed-assets/) |
| `Depreciation Entries` | Færðar afskriftir | Já | `Fixed Assets` | [Rekstrarfjármunir](/assets/fixed-assets/) |
| `Intangible Assets` | Hugbúnað, leyfi, viðskiptavild | – | | [Óefnislegar eignir](/assets/intangible-assets/) |
| `Amortization Entries` | Færðar afskriftir óefnislegra eigna | Já | `Intangible Assets` | [Óefnislegar eignir](/assets/intangible-assets/) |
| `Capital Accounts` | Hlut eigenda | – | | [Eigendareikningar](/assets/capital-accounts/) |
| `Special Accounts` | Lán, tryggingarfé og þess háttar | – | | [Sérreikningar](/assets/special-accounts/) |
| `Journal Entries` | Handvirkar debet- og kreditfærslur | Já | Alltaf virkur | [Dagbókarfærslur](/accountants/journal-entries/) |
| `Folders` | Staði til að hengja við skrár sem tilheyra ekki einni tiltekinni færslu | Nei | | [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/) |
| `Reports` | Vistaðar skýrslur | – | Alltaf virkur | [Allar skýrslur](/reports/all-reports/) |
| `Settings` | Uppsetningu | – | Alltaf virkur | [Allar stillingar](/reference/settings/) |

„Hefur áhrif á lykla“ segir til um hvort færslur á flipanum breyta stöðum í reikningsskilunum þínum. Flipar sem eru merktir „–“ geyma stofngögn (viðskiptamenn, vörur, eignir) eða skjái, ekki færslur.

## Þegar flipinn er ekki flipi

Sumt sem fólk leitar að sem flipa er í raun stilling eða lykill:

| Þú leitar að | Það er |
|---|---|
| Endurrukkaður kostnaður | Lykill sem kveikt er á undir `Settings` → `Billable Expenses` |
| Utanbirgðavörur, birgðasett | `Settings` |
| Endurteknar færslur | `Settings` → `Recurring Transactions` |
| Skattkóðar (á skjánum „VSK%“), gjaldmiðlar, lyklarammi | `Settings` |
| Bankareglur | `Settings` → `Bank Rules` |
| Notendur | Efsta stikan, í netþjóns- og skýjaútgáfunum |

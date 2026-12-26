---
title: "Veldu flipana þína"
description: "Nýtt fyrirtæki hefur fjóra flipa. Kveiktu á hinum eftir því sem þú þarft þá. Hverja er gott að velja fyrir algengar tegundir fyrirtækja."
sourceHash: "6e2cf40a48ff"
---
Manager getur margt og flest fyrirtæki þurfa aðeins hluta af því. Þess vegna sýnir nýtt fyrirtæki fjóra flipa sem eru alltaf til staðar:

- `Summary`: fjárhagsstaða þín og hagnaður í hnotskurn.
- `Journal Entries`: fyrir bókhaldslegar leiðréttingar.
- `Reports`: allar skýrslur.
- `Settings`: hvernig fyrirtækið er sett upp.

Á öllu öðru er kveikt með `Customize`.

## Kveikt og slökkt á flipum

1. Smelltu á `Customize` undir flipunum vinstra megin.
2. Hakaðu við flipana sem þú vilt.
3. Smelltu á `Update`.

Sumir flipar birtast ekki í listanum fyrr en þú hefur hakað við þann sem þeir byggja á. `Receipts` og `Payments` þurfa `Bank and Cash Accounts`. `Sales Invoices` þarf `Customers`. `Credit Notes` þarf `Sales Invoices`.

Það eyðir aldrei neinu að slökkva á flipa. Flipi sem geymir færslur er áfram sýnilegur þótt þú takir hakið af honum.

## Tillögur eftir tegund fyrirtækis

| Þú ert | Byrjaðu með þessa flipa |
|---|---|
| Verktaki eða ráðgjafi | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Sjá [Þjónustufyrirtæki einyrkja](/start/service-business/) |
| Verslun sem selur gegn staðgreiðslu | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` (innkaupareikningar) |
| Verslunar- eða heildsölufyrirtæki | Ofangreint ásamt `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Fyrirtæki með starfsfólk | Bættu við `Employees` og `Payslips` |
| Fyrirtæki með búnað eða ökutæki | Bættu við `Fixed Assets` og `Depreciation Entries` |
| Sameignarfélag, eða einn eigandi sem leggur inn fé og tekur út | Bættu við `Capital Accounts` |

Byrjaðu smátt. Þú getur bætt við flipa hvenær sem er og það hefur engin áhrif á eldri færslur.

Færri flipar þýða líka einfaldara forrit alls staðar annars staðar. Lyklarnir, skýrslurnar, stillingarnar og reitirnir sem tilheyra flipa birtast ekki fyrr en kveikt er á honum.

## Flipar sem þú þarft kannski ekki

| Flipi | Þú kemst af án hans ef |
|---|---|
| `Customers`, `Sales Invoices` | Allir staðgreiða þér. Skráðu innborgun og sláðu inn nafn kaupandans |
| `Suppliers`, `Purchase Invoices` | Þú greiðir fyrir allt um leið og þú kaupir það, jafnvel þótt seljandinn afhendi þér reikning. Skráðu greiðslu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Þú þarft ekki pappírana. Ekkert af þessu breytir bókhaldinu þínu |
| `Inter Account Transfers` | Þú ert með einn banka- eða reiðufjárreikning |
| `Inventory Transfers` | Allar birgðir eru á einum stað |
| `Production Orders` | Þú kaupir allt sem þú selur tilbúið |
| `Employees`, `Payslips` | Einhver annar sér um launavinnsluna fyrir þig og þú skráir aðeins samtölurnar |
| `Capital Accounts` | Fyrirtækið er félag með hluthöfum. Sjá [Eigendareikningar](/assets/capital-accounts/) |

## Allir flipar

| Flipi | Til hvers hann er | Þarf |
|---|---|---|
| `Summary` | Efnahagsreikningur og rekstrarreikningur á einum skjá | Alltaf á |
| `Bank and Cash Accounts` | Bankareikningar þínir, sjóðir og kreditkort | |
| `Receipts` | Peningar sem þú færð | `Bank and Cash Accounts` |
| `Payments` | Peningar sem þú greiðir | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Peningar fluttir milli þinna eigin reikninga | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Samanburður á skráningu þinni og bankayfirlitum | `Bank and Cash Accounts` |
| `Expense Claims` | Kostnaður rekstrarins sem einhver greiddi úr eigin vasa | |
| `Customers` | Fólk og fyrirtæki sem þú selur í reikning | |
| `Sales Quotes` | Tilboð sem þú sendir viðskiptamönnum | `Customers` |
| `Sales Orders` | Pantanir sem viðskiptamenn hafa lagt inn | `Customers` |
| `Sales Invoices` | Reikningar sem þú sendir viðskiptamönnum | `Customers` |
| `Credit Notes` | Lækkun á því sem viðskiptamaður skuldar | `Sales Invoices` |
| `Late Payment Fees` | Gjöld á reikninga sem komnir eru fram yfir gjalddaga | `Sales Invoices` |
| `Delivery Notes` | Vörur afhentar viðskiptamönnum | `Customers` |
| `Billable Time` | Tímar unnir fyrir viðskiptamenn, til að reikningsfæra síðar | `Sales Invoices` |
| `Withholding Tax Receipts` | Kvittanir fyrir skatti sem viðskiptamenn héldu eftir af greiðslum | `Sales Invoices` |
| `Suppliers` | Fólk og fyrirtæki sem þú kaupir af í reikning | |
| `Purchase Quotes` | Tilboð sem þú færð eða óskar eftir frá birgjum | `Suppliers` |
| `Purchase Orders` | Pantanir sem þú leggur inn hjá birgjum | `Suppliers` |
| `Purchase Invoices` | Reikningar sem þú færð frá birgjum | `Suppliers` |
| `Debit Notes` | Lækkun á því sem þú skuldar birgi | `Purchase Invoices` |
| `Goods Receipts` | Vörur sem bárust frá birgjum | `Suppliers` |
| `Inventory Items` | Vörur sem þú kaupir, framleiðir og selur | |
| `Inventory Transfers` | Birgðir fluttar milli staðsetninga | `Inventory Items` |
| `Inventory Write-offs` | Birgðir sem hafa tapast, skemmst eða verið notaðar | `Inventory Items` |
| `Production Orders` | Hráefni breytt í fullunnar vörur | `Inventory Items` |
| `Projects` | Tekjur og kostnaður einstakra verka | |
| `Employees` | Fólkið sem þú greiðir laun | |
| `Payslips` | Það sem hver starfsmaður vann sér inn á launatímabili | `Employees` |
| `Investments` | Hlutabréf og önnur verðbréf í eigu fyrirtækisins | |
| `Fixed Assets` | Búnaður, ökutæki, byggingar | |
| `Depreciation Entries` | Árlegt slit rekstrarfjármuna | `Fixed Assets` |
| `Intangible Assets` | Hugbúnaður, leyfi, einkaleyfi | |
| `Amortization Entries` | Árleg gjaldfærsla óefnislegra eigna | `Intangible Assets` |
| `Capital Accounts` | Hlutur hvers eiganda í fyrirtækinu | |
| `Special Accounts` | Lán, tryggingarfé og aðrir reikningar sem þú þarft marga af | |
| `Journal Entries` | Handvirkar debet- og kreditfærslur | Alltaf á |
| `Folders` | Flokkun skyldra færslna | |
| `Reports` | Allar skýrslur | Alltaf á |
| `Settings` | Uppsetning | Alltaf á |

Hver flipi er útskýrður í sínum eigin leiðbeiningum. Tenglana finnurðu í [Allir flipar](/reference/tabs/).

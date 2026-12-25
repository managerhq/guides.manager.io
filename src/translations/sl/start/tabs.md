---
title: "Izberite svoje zavihke"
description: "Novo podjetje ima štiri zavihke. Druge vklopite, ko jih potrebujete. Katere izbrati za običajne vrste podjetij."
sourceHash: "6e2cf40a48ff"
---
Manager zmore veliko, večina podjetij pa potrebuje le del tega. Zato novo podjetje pokaže štiri zavihke, ki so vedno prisotni:

- `Summary`: vaš finančni položaj in dobiček na en pogled.
- `Journal Entries`: za računovodske popravke.
- `Reports`: vsa poročila.
- `Settings`: kako je podjetje nastavljeno.

Vse drugo vklopite z gumbom `Customize`.

## Vklapljanje in izklapljanje zavihkov

1. Kliknite `Customize` pod zavihki na levi.
2. Označite zavihke, ki jih želite.
3. Kliknite `Update`.

Nekateri zavihki se na seznamu pojavijo šele, ko označite tistega, od katerega so odvisni. `Receipts` in `Payments` potrebujeta `Bank and Cash Accounts`. `Sales Invoices` potrebuje `Customers`. `Credit Notes` potrebuje `Sales Invoices`.

Z izklopom zavihka se nikoli nič ne izbriše. Zavihek, v katerem so zapisi, ostane viden, tudi če ga odznačite.

## Predlogi po vrsti podjetja

| Kdo ste | Začnite s temi zavihki |
|---|---|
| Samostojni strokovnjak ali svetovalec | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Glejte [Storitveno podjetje ene osebe](/start/service-business/) |
| Trgovina, ki prodaja za gotovino | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Trgovsko ali veleprodajno podjetje | Zgornji in še `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Podjetje z zaposlenimi | Dodajte `Employees` in `Payslips` |
| Podjetje z opremo ali vozili | Dodajte `Fixed Assets` in `Depreciation Entries` |
| Družba več družbenikov ali edini lastnik, ki denar vlaga in dviguje | Dodajte `Capital Accounts` |

Začnite z malo. Zavihek lahko dodate kadar koli in to ne vpliva na prejšnje zapise.

Manj zavihkov pomeni tudi preprostejši program povsod drugod. Konti, poročila, nastavitve in polja na obrazcih, ki spadajo k zavihku, se prikažejo šele, ko je zavihek vklopljen.

## Zavihki, ki jih morda ne potrebujete

| Zavihek | Brez njega gre, če |
|---|---|
| `Customers`, `Sales Invoices` | Vam vsi plačajo takoj. Vnesite prejem in vpišite ime kupca |
| `Suppliers`, `Purchase Invoices` | Vse plačate ob nakupu, tudi če vam prodajalec izroči račun. Vnesite plačilo |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Teh papirjev ne potrebujete. Nobeden od njih ne spremeni vaših kontov |
| `Inter Account Transfers` | Imate en sam bančni ali gotovinski račun |
| `Inventory Transfers` | Je vsa zaloga na enem mestu |
| `Production Orders` | Vse, kar prodajate, kupite že izdelano |
| `Employees`, `Payslips` | Plače vam obračunava nekdo drug, vi pa vnašate samo skupne zneske |
| `Capital Accounts` | Je podjetje družba z delničarji ali družbeniki. Glejte [Kapitalski računi](/assets/capital-accounts/) |

## Vsi zavihki

| Zavihek | Čemu je namenjen | Potrebuje |
|---|---|---|
| `Summary` | Bilanca stanja in izkaz poslovnega izida na enem zaslonu | Vedno vklopljen |
| `Bank and Cash Accounts` | Vaši bančni računi, blagajne, kreditne kartice | |
| `Receipts` | Prejeti denar | `Bank and Cash Accounts` |
| `Payments` | Plačani denar | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Denar, prenesen med vašimi računi | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Primerjava vaših evidenc z bančnimi izpiski | `Bank and Cash Accounts` |
| `Expense Claims` | Stroški podjetja, ki jih je nekdo plačal iz svojega žepa | |
| `Customers` | Osebe in podjetja, ki jim prodajate z odlogom plačila | |
| `Sales Quotes` | Ponudbe, ki jih pošiljate strankam | `Customers` |
| `Sales Orders` | Naročila, ki so jih oddale stranke | `Customers` |
| `Sales Invoices` | Računi, ki jih pošiljate strankam | `Customers` |
| `Credit Notes` | Zmanjšanja zneska, ki ga dolguje stranka | `Sales Invoices` |
| `Late Payment Fees` | Nadomestila za zamudo pri zapadlih računih | `Sales Invoices` |
| `Delivery Notes` | Blago, izročeno strankam | `Customers` |
| `Billable Time` | Ure, opravljene za stranke, ki jih boste zaračunali pozneje | `Sales Invoices` |
| `Withholding Tax Receipts` | Potrdila o davku, ki so ga stranke odtegnile od plačil | `Sales Invoices` |
| `Suppliers` | Osebe in podjetja, pri katerih kupujete z odlogom plačila | |
| `Purchase Quotes` | Ponudbe, ki jih prejmete ali zahtevate od dobaviteljev | `Suppliers` |
| `Purchase Orders` | Naročila, ki jih oddate dobaviteljem | `Suppliers` |
| `Purchase Invoices` | Računi, ki jih prejmete od dobaviteljev | `Suppliers` |
| `Debit Notes` | Zmanjšanja zneska, ki ga dolgujete dobavitelju | `Purchase Invoices` |
| `Goods Receipts` | Blago, ki je prispelo od dobaviteljev | `Suppliers` |
| `Inventory Items` | Blago, ki ga kupujete, izdelujete in prodajate | |
| `Inventory Transfers` | Zaloga, premaknjena med skladišči | `Inventory Items` |
| `Inventory Write-offs` | Izgubljena, poškodovana ali porabljena zaloga | `Inventory Items` |
| `Production Orders` | Predelava materiala v končne izdelke | `Inventory Items` |
| `Projects` | Prihodki in stroški posameznih poslov | |
| `Employees` | Ljudje, ki jim izplačujete plačo | |
| `Payslips` | Koliko je vsak zaposleni zaslužil v plačilnem obdobju | `Employees` |
| `Investments` | Delnice in drugi vrednostni papirji, ki jih ima podjetje | |
| `Fixed Assets` | Oprema, vozila, zgradbe | |
| `Depreciation Entries` | Letna obraba opredmetenih sredstev | `Fixed Assets` |
| `Intangible Assets` | Programska oprema, licence, patenti | |
| `Amortization Entries` | Letno trošenje neopredmetenih sredstev | `Intangible Assets` |
| `Capital Accounts` | Delež vsakega lastnika v podjetju | |
| `Special Accounts` | Posojila, varščine in drugi konti, ki jih potrebujete veliko | |
| `Journal Entries` | Ročne knjižbe v breme in v dobro | Vedno vklopljen |
| `Folders` | Združevanje povezanih zapisov | |
| `Reports` | Vsa poročila | Vedno vklopljen |
| `Settings` | Nastavitve | Vedno vklopljen |

Vsak zavihek je razložen v svojem vodniku. Povezave so v vodniku [Vsi zavihki](/reference/tabs/).

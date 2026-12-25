---
title: "Vali oma vahekaardid"
description: "Uuel ettevõttel on neli vahekaarti. Ülejäänud lülita sisse siis, kui neid vaja läheb. Millised valida levinumate ettevõtteliikide puhul."
sourceHash: "6e2cf40a48ff"
---
Manager oskab palju ja enamik ettevõtteid vajab sellest ainult osa. Seepärast on uuel ettevõttel näha neli vahekaarti, mis on alati olemas:

- `Summary`: sinu finantsseisund ja kasum ühe pilguga.
- `Journal Entries`: raamatupidamislike korrigeerimiste jaoks.
- `Reports`: kõik aruanded.
- `Settings`: kuidas ettevõte on seadistatud.

Kõik muu lülitatakse sisse nupuga `Customize`.

## Vahekaartide sisse- ja väljalülitamine

1. Klõpsa vasakul vahekaartide all nupul `Customize`.
2. Märgi vahekaardid, mida soovid.
3. Klõpsa nuppu `Update`.

Mõni vahekaart ilmub loendisse alles pärast seda, kui oled märkinud vahekaardi, millest see sõltub. `Receipts` ja `Payments` vajavad vahekaarti `Bank and Cash Accounts`. `Sales Invoices` vajab vahekaarti `Customers`. `Credit Notes` vajab vahekaarti `Sales Invoices`.

Vahekaardi väljalülitamine ei kustuta kunagi midagi. Vahekaart, millel on kirjeid, jääb nähtavale ka siis, kui eemaldad sellelt märke.

## Soovitused ettevõtte liigi järgi

| Sa oled | Alusta nende vahekaartidega |
|---|---|
| Vabakutseline või konsultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Vaata [Ühe inimese teenindusettevõte](/start/service-business/) |
| Pood, mis müüb kohe tasumisega | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Kaubandus- või hulgimüügiettevõte | Eelnevad ja lisaks `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Töötajatega ettevõte | Lisa `Employees` ja `Payslips` |
| Seadmete või sõidukitega ettevõte | Lisa `Fixed Assets` ja `Depreciation Entries` |
| Seltsing või ainuomanik, kes paneb raha ettevõttesse ja võtab seda välja | Lisa `Capital Accounts` |

Alusta väikeselt. Vahekaardi saad lisada igal ajal ja varasemaid kirjeid see ei mõjuta.

Vähem vahekaarte tähendab ka lihtsamat programmi kõikjal mujal. Vahekaardi juurde kuuluvad kontod, aruanded, seaded ja vormiväljad ilmuvad alles siis, kui vahekaart on sisse lülitatud.

## Vahekaardid, mida sul ei pruugi vaja minna

| Vahekaart | Saad ilma selleta hakkama, kui |
|---|---|
| `Customers`, `Sales Invoices` | Kõik maksavad sulle kohe. Sisesta laekumine ja kirjuta ostja nimi |
| `Suppliers`, `Purchase Invoices` | Sa maksad kõige eest ostmise ajal, isegi kui müüja annab sulle arve. Sisesta tasumine |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Sa ei vaja neid dokumente. Ükski neist ei muuda sinu kontosid |
| `Inter Account Transfers` | Sul on üksainus panga- või kassakonto |
| `Inventory Transfers` | Kogu laovaru on ühes kohas |
| `Production Orders` | Sa ostad kõik, mida müüd, valmiskujul |
| `Employees`, `Payslips` | Palgaarvestust teeb sinu eest keegi teine ja sina sisestad ainult kogusummad |
| `Capital Accounts` | Ettevõte on äriühing, millel on osanikud või aktsionärid. Vaata [Kapitalikontod](/assets/capital-accounts/) |

## Kõik vahekaardid

| Vahekaart | Milleks see on | Vajab |
|---|---|---|
| `Summary` | Bilanss ja kasumiaruanne ühel ekraanil | Alati sees |
| `Bank and Cash Accounts` | Sinu pangakontod, kassad, krediitkaardid | |
| `Receipts` | Laekunud raha | `Bank and Cash Accounts` |
| `Payments` | Makstud raha | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Raha liigutamine sinu enda kontode vahel | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Sinu kirjete võrdlemine pangaväljavõtetega | `Bank and Cash Accounts` |
| `Expense Claims` | Ettevõtte kulud, mille keegi maksis oma taskust | |
| `Customers` | Inimesed ja ettevõtted, kellele sa müüd maksetähtajaga | |
| `Sales Quotes` | Pakkumised, mille sa klientidele saadad | `Customers` |
| `Sales Orders` | Klientide esitatud tellimused | `Customers` |
| `Sales Invoices` | Arved, mille sa klientidele saadad | `Customers` |
| `Credit Notes` | Kliendi võla vähendamised | `Sales Invoices` |
| `Late Payment Fees` | Tasud tähtaja ületanud arvete eest | `Sales Invoices` |
| `Delivery Notes` | Klientidele üle antud kaubad | `Customers` |
| `Billable Time` | Klientide heaks töötatud tunnid, mille eest esitad arve hiljem | `Sales Invoices` |
| `Withholding Tax Receipts` | Tõendid maksu kohta, mille kliendid on maksetelt kinni pidanud | `Sales Invoices` |
| `Suppliers` | Inimesed ja ettevõtted, kellelt sa ostad maksetähtajaga | |
| `Purchase Quotes` | Pakkumised, mille sa tarnijatelt saad või neilt küsid | `Suppliers` |
| `Purchase Orders` | Tellimused, mille sa tarnijatele esitad | `Suppliers` |
| `Purchase Invoices` | Arved, mille sa tarnijatelt saad | `Suppliers` |
| `Debit Notes` | Tarnijale võlgnetava summa vähendamised | `Purchase Invoices` |
| `Goods Receipts` | Tarnijatelt saabunud kaubad | `Suppliers` |
| `Inventory Items` | Kaubad, mida sa ostad, valmistad ja müüd | |
| `Inventory Transfers` | Laovaru liigutamine asukohtade vahel | `Inventory Items` |
| `Inventory Write-offs` | Kadunud, kahjustatud või ära kasutatud laovaru | `Inventory Items` |
| `Production Orders` | Materjalide muutmine valmistoodanguks | `Inventory Items` |
| `Projects` | Üksikute tööde tulud ja kulud | |
| `Employees` | Inimesed, kellele sa palka maksad | |
| `Payslips` | Mida iga töötaja palgaperioodil teenis | `Employees` |
| `Investments` | Aktsiad ja muud väärtpaberid, mis ettevõttel on | |
| `Fixed Assets` | Seadmed, sõidukid, hooned | |
| `Depreciation Entries` | Põhivarade iga-aastane kulumine | `Fixed Assets` |
| `Intangible Assets` | Tarkvara, litsentsid, patendid | |
| `Amortization Entries` | Immateriaalsete varade iga-aastane ärakasutamine | `Intangible Assets` |
| `Capital Accounts` | Iga omaniku osa ettevõttes | |
| `Special Accounts` | Laenud, tagatisrahad ja muud kontod, mida vajad mitu | |
| `Journal Entries` | Käsitsi sisestatud deebet- ja kreeditkanded | Alati sees |
| `Folders` | Seotud kirjete rühmitamine | |
| `Reports` | Kõik aruanded | Alati sees |
| `Settings` | Seadistus | Alati sees |

Iga vahekaarti selgitatakse selle oma juhendis. Linkide jaoks vaata [Kõik vahekaardid](/reference/tabs/).

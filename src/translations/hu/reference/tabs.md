---
title: "Minden lap"
description: "Referencia: az összes lap a megjelenés sorrendjében, azzal együtt, hogy mire való, mi kell hozzá, és melyik útmutató magyarázza el."
sourceHash: "befda6fa3c38"
---
A lapokat a lapok listája alatti `Customize` gombbal lehet be- és kikapcsolni. Négy mindig be van kapcsolva. Az a lap, amelyen vannak tételek, akkor is látható marad, ha nincs bejelölve. Lásd: [A lapok kiválasztása](/start/tabs/).

| Lap | Mit rögzít | Hat a számlákra | Mi kell hozzá | Útmutató |
|---|---|---|---|---|
| `Summary` | – | – | Mindig be van kapcsolva | [Az Összesítés lap](/reports/summary/) |
| `Bank and Cash Accounts` | Bankszámlák, házipénztárak, kártyák | – | | [Bankszámlák és készpénzszámlák](/banking/bank-accounts/) |
| `Receipts` | Beérkezett pénz | Igen | `Bank and Cash Accounts` | [Pénzbevételek és kifizetések](/banking/receipts-and-payments/) |
| `Payments` | Kifizetett pénz | Igen | `Bank and Cash Accounts` | [Pénzbevételek és kifizetések](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | A saját számlái között mozgatott pénz | Igen | `Bank and Cash Accounts` | [Számlák közötti átutalások](/banking/transfers/) |
| `Bank Reconciliations` | Kivonategyenlegek, amelyekkel az egyeztetés történik | Nem | `Bank and Cash Accounts` | [Banki egyeztetés](/banking/reconciliation/) |
| `Expense Claims` | Valaki által saját pénzből kifizetett költségek | Igen | | [Költségelszámolások](/purchases/expense-claims/) |
| `Customers` | Akiknek halasztott fizetéssel értékesít | – | | [Ügyfelek](/sales/customers/) |
| `Sales Quotes` | Árajánlatok az ügyfeleknek | Nem | `Customers` | [Árajánlatok és rendelések](/sales/quotes-and-orders/) |
| `Sales Orders` | Az ügyfelek rendelései | Nem | `Customers` | [Árajánlatok és rendelések](/sales/quotes-and-orders/) |
| `Sales Invoices` | Az ügyfeleknek kiállított számlák | Igen | `Customers` | [Értékesítési számlák](/sales/sales-invoices/) |
| `Credit Notes` | Az ügyfelek tartozásának csökkentései | Igen | `Sales Invoices` | [Jóváírások és visszatérítések](/sales/credit-notes/) |
| `Late Payment Fees` | A lejárt számlák után felszámított díjak | Igen | `Sales Invoices` | [Késedelmi díjak és korai fizetési kedvezmények](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Az ügyfeleknek átadott áruk | Nem | `Customers` | [Szállítólevelek](/sales/delivery-notes/) |
| `Billable Time` | Számlázandó órák | Igen | `Sales Invoices` | [Számlázható idő és költségek](/sales/billable-time/) |
| `Withholding Tax Receipts` | Az ügyfelektől kapott adóigazolások | Igen | `Sales Invoices` | [Forrásadó](/tax/withholding-tax/) |
| `Suppliers` | Akiktől halasztott fizetéssel vásárol | – | | [Beszállítók](/purchases/suppliers/) |
| `Purchase Quotes` | A beszállítók árajánlatai | Nem | `Suppliers` | [Megrendelések és áruátvételek](/purchases/purchase-orders/) |
| `Purchase Orders` | Az Ön megrendelései a beszállítóknál | Nem | `Suppliers` | [Megrendelések és áruátvételek](/purchases/purchase-orders/) |
| `Purchase Invoices` | A beszállítók számlái | Igen | `Suppliers` | [Beszerzési számlák](/purchases/purchase-invoices/) |
| `Debit Notes` | Az Ön tartozásának csökkentései | Igen | `Purchase Invoices` | [Terhelési értesítők](/purchases/debit-notes/) |
| `Goods Receipts` | Megérkezett áruk | Nem | `Suppliers` | [Megrendelések és áruátvételek](/purchases/purchase-orders/) |
| `Inventory Items` | Raktáron tartott áruk | – | | [A készletkezelés alapjai](/inventory/basics/) |
| `Inventory Transfers` | Helyszínek között mozgatott készlet | Nem | `Inventory Items` | [Leltárhelyek, átvitelek és leírások](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Elveszett vagy felhasznált készlet | Igen | `Inventory Items` | [Leltárhelyek, átvitelek és leírások](/inventory/locations-and-write-offs/) |
| `Production Orders` | Legyártott áruk | Igen | `Inventory Items` | [Készletcsomagok és gyártási megrendelések](/inventory/kits-and-production/) |
| `Projects` | Munkák, amelyeknek a nyereségét mérni szeretné | – | | [Részlegek és projektek](/accountants/divisions-and-projects/) |
| `Employees` | Akiknek bért fizet | – | | [Alkalmazottak](/payroll/employees/) |
| `Payslips` | Egy időszak bére | Igen | `Employees` | [Bérelszámolások](/payroll/payslips/) |
| `Investments` | Birtokolt értékpapírok | – | | [Befektetések](/assets/investments/) |
| `Fixed Assets` | Berendezések, járművek, épületek | – | | [Befektetett eszközök](/assets/fixed-assets/) |
| `Depreciation Entries` | Elszámolt értékcsökkenés | Igen | `Fixed Assets` | [Befektetett eszközök](/assets/fixed-assets/) |
| `Intangible Assets` | Szoftverek, licencek, goodwill | – | | [Immateriális javak](/assets/intangible-assets/) |
| `Amortization Entries` | Elszámolt amortizáció | Igen | `Intangible Assets` | [Immateriális javak](/assets/intangible-assets/) |
| `Capital Accounts` | A tulajdonosok részesedései | – | | [Tőkeszámlák](/assets/capital-accounts/) |
| `Special Accounts` | Hitelek, letétek és hasonlók | – | | [Különleges számlák](/assets/special-accounts/) |
| `Journal Entries` | Kézzel megadott tartozik és követel tételek | Igen | Mindig be van kapcsolva | [Naplóbejegyzések](/accountants/journal-entries/) |
| `Folders` | Hely azoknak a fájloknak a csatolására, amelyek nem egyetlen tranzakcióhoz tartoznak | Nem | | [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/) |
| `Reports` | Mentett beszámolók | – | Mindig be van kapcsolva | [Minden beszámoló](/reports/all-reports/) |
| `Settings` | Beállítás | – | Mindig be van kapcsolva | [Minden beállítás](/reference/settings/) |

A „Hat a számlákra” oszlop azt mutatja, hogy a lap tételei megváltoztatják-e a pénzügyi kimutatásokban szereplő egyenlegeket. A „–” jelű lapok törzsadatokat (ügyfeleket, cikkeket, eszközöket) vagy képernyőket tartalmaznak, nem tranzakciókat.

## Amikor a lap nem is lap

Néhány dolog, amit sokan a lapok között keresnek, valójában beállítás vagy számla:

| Amit keres | Ami valójában |
|---|---|
| Számlázható költségek | Számla, amelyet itt lehet bekapcsolni: `Settings` → `Billable Expenses` |
| Nem készletcikkek, készletcsomagok | `Settings` |
| Ismétlődő tranzakciók | `Settings` → `Recurring Transactions` |
| Adókódok, pénznemek, számlatükör | `Settings` |
| Banki szabályok | `Settings` → `Bank Rules` |
| Felhasználók | A felső sáv, a szerveres és a felhős kiadásban |

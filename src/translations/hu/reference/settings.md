---
title: "Minden beállítás"
description: "Referencia: minden, ami a Beállítások lapon található, a megjelenítés sorrendjében, azzal együtt, hogy mire való, és melyik útmutató magyarázza el."
sourceHash: "6cd77df801e3"
---
A `Settings` lap ábécérendben mutatja a csempéket. A használatban lévők felül vannak; azok, amelyeket még nem használt, halványan, egy vonal alatt jelennek meg. Némelyik csak akkor látszik, ha be van kapcsolva az a lap, amelytől függ.

| Beállítás | Mire való | Mi kell hozzá | Útmutató |
|---|---|---|---|
| `Access Tokens` | Titkos kulcsok, amelyekkel más szoftverek használhatják az API-t | | [Az API](/admin/api/) |
| `Bank Rules` | Szabályok, amelyek kategorizálják az importált banki tranzakciókat | `Receipts` vagy `Payments` | [Banki szabályok](/banking/bank-rules/) |
| `Billable Expenses` | Bekapcsolja az ügyfeleknek továbbszámlázandó költségek követését | `Customers` | [Számlázható idő és költségek](/sales/billable-time/) |
| `Business Details` | A bizonylatokra nyomtatott név, cím és logó | | [Telepítés és cég létrehozása](/start/install/) |
| `Capital subaccounts` | Kategóriák az egyes tőkeszámlákon belül, például a tulajdonosi kivét | `Capital Accounts` | [Tőkeszámlák](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | A pénzforgalmi kimutatás csoportjai | `Bank and Cash Accounts` | [Pénzügyi kimutatások](/reports/financial-statements/) |
| `Chart of Accounts` | A számlái, a csoportok és az összesítő sorok | | [Számlatükör](/accountants/chart-of-accounts/) |
| `Control Accounts` | További ellenőrzőszámlák az analitikus nyilvántartások megbontására a mérlegben | Az érintett lap | [Ellenőrzőszámlák](/accountants/control-accounts/) |
| `Currencies` | Alappénznem, külföldi pénznemek, árfolyamok | | [Pénznemek beállítása](/currencies/setup/) |
| `Custom Buttons` | Gombok, amelyek egy kiválasztott képernyőn megnyitnak egy bővítményt | | [Bővítmények](/customize/extensions/) |
| `Custom Fields` | Saját mezők az űrlapokon | | [Egyéni mezők](/customize/custom-fields/) |
| `Customer Portals` | Online hozzáférés az ügyfélnek a saját bizonylataihoz | `Customers` | [Ügyfelek](/sales/customers/) |
| `Date & Number Format` | A dátumok, az időpontok és a számok megjelenítése; a hét első napja | | [Telepítés és cég létrehozása](/start/install/) |
| `Divisions` | Fióktelepek vagy osztályok, amelyekről külön beszámoló készül | | [Részlegek és projektek](/accountants/divisions-and-projects/) |
| `Email Settings` | Levelezőszerver és e-mail-sablonok | | [E-mail](/customize/email/) |
| `Expense Claim Payers` | Az alkalmazottakon és a tulajdonosokon kívüli személyek, akik saját pénzükből fizetnek ki költségeket | `Expense Claims` | [Költségelszámolások](/purchases/expense-claims/) |
| `Footers` | Szövegblokkok a bizonylatok aljára | | [Témák és láblécek](/customize/themes-and-footers/) |
| `Forecasts` | Előre jelzett bevételek és költségek ismétlődési gyakorisággal és növekedési ütemmel, a `Forecast Profit & Loss Statement` beszámolóhoz | | [Pénzügyi kimutatások](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | Cikkekből álló csomagok, amelyeket egyetlen sorként értékesítenek | `Inventory Items` | [Készletcsomagok és gyártási megrendelések](/inventory/kits-and-production/) |
| `Inventory Locations` | A helyek, ahol a készletet tárolják | | [Leltárhelyek, átvitelek és leírások](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | Dátumhoz kötött egységköltségek az értékesítés költségének megállapításához; `Inventory Cost Correction` | `Inventory Items` | [Készletértékelés](/inventory/costing/) |
| `Investment Market Prices` | Dátumhoz kötött árak a befektetések értékeléséhez | | [Befektetések](/assets/investments/) |
| `Lock Date` | Megvédi a lezárt időszakokat a módosítástól | | [Zárolás dátuma](/accountants/lock-date/) |
| `Non-inventory Items` | Újra felhasználható sortételek szolgáltatásokhoz és díjakhoz | | [Értékesítési számlák](/sales/sales-invoices/) |
| `Obsolete Features` | Funkciók, amelyek csak azért maradtak meg, hogy a régi cégek tovább működjenek | | – |
| `Payslip Items` | Bevételek, levonások és hozzájárulások | `Payslips` | [Bérelszámolások](/payroll/payslips/) |
| `Recurring Transactions` | Sablonok az ismétlődő bizonylatokhoz | | [Ismétlődő tranzakciók](/customize/recurring-transactions/) |
| `Starting Balances` | Nyitóegyenlegek, ha másik rendszerről tér át | | [Nyitóegyenlegek](/accountants/starting-balances/) |
| `Tax Codes` | A sorokra alkalmazott adókulcsok | | [Adókódok](/tax/tax-codes/) |
| `Themes` | A nyomtatott bizonylatok elrendezései | | [Témák és láblécek](/customize/themes-and-footers/) |
| `User Permissions` | Mit tehetnek az egyes korlátozott felhasználók ebben a cégben | Szerveres vagy felhős kiadás | [Felhasználók és jogosultságok](/admin/users-and-permissions/) |
| `Web Services` | Árfolyamok letöltése | | [Pénznemek beállítása](/currencies/setup/) |
| `Withholding tax` | Bekapcsolja a forrásadó-követelést és a fizetendő forrásadót | | [Forrásadó](/tax/withholding-tax/) |

## Beállítások, amelyek máshol találhatók

| Amit keres | Hol van |
|---|---|
| Mely lapok látszanak | `Customize`, a lapok listája alatt |
| Az új tételek alapértelmezett értékei | `Form Defaults`, minden lista alján |
| Mely oszlopokat mutatja egy lista | `Edit columns`, minden lista alján |
| Az `Summary` lapon megjelenített időszak | `Edit` az `Summary` lapon |
| Felhasználók és jelszavak | `Users` a felső sávon |
| Nyelv, sötét mód | A felső sáv |
| Az adatmappa (asztali kiadás) | A `File` menü |
| A cég átnevezése | `Rename`, a cég neve mellett |
| Biztonsági mentések | `Backup`, a cég jobb felső sarkában |

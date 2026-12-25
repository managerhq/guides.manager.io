---
title: "A lapok kiválasztása"
description: "Egy új cégnek négy lapja van. A többit akkor kapcsolja be, amikor szüksége lesz rá. Mit érdemes választani a gyakori vállalkozástípusokhoz."
sourceHash: "6e2cf40a48ff"
---
A Manager sok mindent tud, és a legtöbb vállalkozásnak ennek csak egy része kell. Ezért egy új cég négy lapot mutat, amelyek mindig megvannak:

- `Summary`: a pénzügyi helyzete és az eredménye egy pillantásra.
- `Journal Entries`: könyvelési helyesbítésekhez.
- `Reports`: az összes beszámoló.
- `Settings`: a cég beállításai.

Minden mást a `Customize` gombbal kapcsolhat be.

## Lapok be- és kikapcsolása

1. Kattintson a bal oldalon, a lapok alatt a `Customize` gombra.
2. Jelölje be a kívánt lapokat.
3. Kattintson a `Update` gombra.

Egyes lapok csak azután jelennek meg a listában, hogy bejelölte azt, amelyiktől függenek. A `Receipts` és a `Payments` laphoz a `Bank and Cash Accounts` lap kell. Az `Sales Invoices` laphoz az `Customers` lap kell. A `Credit Notes` laphoz az `Sales Invoices` lap kell.

Egy lap kikapcsolása soha nem töröl semmit. Az a lap, amelyen vannak tételek, akkor is látható marad, ha megszünteti a bejelölését.

## Javaslatok vállalkozástípus szerint

| Ön | Ezekkel a lapokkal kezdjen |
|---|---|
| Szabadúszó vagy tanácsadó | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Lásd: [Egyszemélyes szolgáltató vállalkozás](/start/service-business/) |
| Készpénzért értékesítő bolt | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Kereskedő vagy nagykereskedő cég | A fentiek, továbbá `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Alkalmazottakat foglalkoztató cég | Vegye hozzá ezeket: `Employees` és `Payslips` |
| Gépekkel vagy járművekkel rendelkező cég | Vegye hozzá ezeket: `Fixed Assets` és `Depreciation Entries` |
| Társas vállalkozás, vagy egyedüli tulajdonos, aki pénzt tesz be és vesz ki | Vegye hozzá ezt: `Capital Accounts` |

Kezdje kicsiben. Lapot bármikor hozzáadhat, és ez a korábbi tételeket nem érinti.

A kevesebb lap egyúttal mindenhol máshol is egyszerűbb programot jelent. A laphoz tartozó számlák, beszámolók, beállítások és űrlapmezők csak akkor jelennek meg, ha a lap be van kapcsolva.

## Lapok, amelyekre talán nincs szüksége

| Lap | Megvan nélküle, ha |
|---|---|
| `Customers`, `Sales Invoices` | Mindenki azonnal fizet Önnek. Rögzítsen pénzbevételt, és írja be a vevő nevét |
| `Suppliers`, `Purchase Invoices` | Mindent a vásárláskor kifizet, akkor is, ha az eladó számlát ad. Rögzítsen kifizetést |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Nincs szüksége a papírmunkára. Egyikük sem változtat a könyvelésén |
| `Inter Account Transfers` | Egyetlen bankszámlája vagy készpénzszámlája van |
| `Inventory Transfers` | A teljes készlet egy helyen van |
| `Production Orders` | Mindent készen vásárol, amit elad |
| `Employees`, `Payslips` | A bérszámfejtést más végzi, és Ön csak a végösszegeket rögzíti |
| `Capital Accounts` | A vállalkozás részvényesekkel vagy tagokkal rendelkező társaság. Lásd: [Tőkeszámlák](/assets/capital-accounts/) |

## Az összes lap

| Lap | Mire való | Mi kell hozzá |
|---|---|---|
| `Summary` | Mérleg és eredménykimutatás egy képernyőn | Mindig be van kapcsolva |
| `Bank and Cash Accounts` | A bankszámlái, pénztárai, hitelkártyái | |
| `Receipts` | Beérkezett pénz | `Bank and Cash Accounts` |
| `Payments` | Kifizetett pénz | `Bank and Cash Accounts` |
| `Inter Account Transfers` | A saját számlái között mozgatott pénz | `Bank and Cash Accounts` |
| `Bank Reconciliations` | A nyilvántartásai összevetése a bankszámlakivonatokkal | `Bank and Cash Accounts` |
| `Expense Claims` | Üzleti költségek, amelyeket valaki a saját zsebéből fizetett ki | |
| `Customers` | Személyek és cégek, akiknek halasztott fizetéssel értékesít | |
| `Sales Quotes` | Árajánlatok, amelyeket az ügyfeleknek küld | `Customers` |
| `Sales Orders` | Az ügyfelek által leadott rendelések | `Customers` |
| `Sales Invoices` | Számlák, amelyeket az ügyfeleknek küld | `Customers` |
| `Credit Notes` | Az ügyfél tartozásának csökkentései | `Sales Invoices` |
| `Late Payment Fees` | A lejárt számlákra felszámított díjak | `Sales Invoices` |
| `Delivery Notes` | Az ügyfeleknek átadott áruk | `Customers` |
| `Billable Time` | Az ügyfeleknek ledolgozott órák, későbbi számlázásra | `Sales Invoices` |
| `Withholding Tax Receipts` | Igazolások arról az adóról, amelyet az ügyfelek a kifizetésekből levontak | `Sales Invoices` |
| `Suppliers` | Személyek és cégek, akiktől halasztott fizetéssel vásárol | |
| `Purchase Quotes` | Árajánlatok, amelyeket a beszállítóktól kap vagy kér | `Suppliers` |
| `Purchase Orders` | Megrendelések, amelyeket a beszállítóknál ad le | `Suppliers` |
| `Purchase Invoices` | Számlák, amelyeket a beszállítóktól kap | `Suppliers` |
| `Debit Notes` | A beszállítóval szembeni tartozásának csökkentései | `Purchase Invoices` |
| `Goods Receipts` | A beszállítóktól megérkezett áruk | `Suppliers` |
| `Inventory Items` | Áruk, amelyeket vásárol, gyárt és elad | |
| `Inventory Transfers` | Leltárhelyek között mozgatott készlet | `Inventory Items` |
| `Inventory Write-offs` | Elveszett, megsérült vagy felhasznált készlet | `Inventory Items` |
| `Production Orders` | Alapanyagok átalakítása késztermékké | `Inventory Items` |
| `Projects` | Az egyes munkák bevételei és költségei | |
| `Employees` | Akiknek bért fizet | |
| `Payslips` | Amit az egyes alkalmazottak egy bérfizetési időszakban kerestek | `Employees` |
| `Investments` | Részvények és más értékpapírok, amelyeket a cég birtokol | |
| `Fixed Assets` | Gépek, berendezések, járművek, épületek | |
| `Depreciation Entries` | A befektetett eszközök évenkénti elhasználódása | `Fixed Assets` |
| `Intangible Assets` | Szoftverek, licencek, szabadalmak | |
| `Amortization Entries` | Az immateriális javak évenkénti elhasználódása | `Intangible Assets` |
| `Capital Accounts` | Az egyes tulajdonosok részesedése a cégben | |
| `Special Accounts` | Kölcsönök, letétek és más számlák, amelyekből sok kell | |
| `Journal Entries` | Kézzel rögzített tartozik és követel tételek | Mindig be van kapcsolva |
| `Folders` | Az összetartozó tételek csoportosítása | |
| `Reports` | Az összes beszámoló | Mindig be van kapcsolva |
| `Settings` | Beállítás | Mindig be van kapcsolva |

Minden lapot saját útmutató ismertet. A hivatkozásokat itt találja: [Minden lap](/reference/tabs/).

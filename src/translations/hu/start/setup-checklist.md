---
title: "Beállítás éles használatra"
navTitle: "Beállítási ellenőrzőlista"
description: "Ellenőrzőlista egy valódi cég beállításához a Managerben, abban a sorrendben, amely a legkevesebb utólagos javítással jár."
sourceHash: "f716d3b98d47"
---
Menjen végig egyszer ezen a listán. A legtöbb lépés egy percig tart. Mindegyik mellett ott a hivatkozás az útmutatóra, amely elmagyarázza.

## Mielőtt bármit rögzítene

| Lépés | Hol | Útmutató |
|---|---|---|
| Adja meg a cég nevét, címét és logóját | `Settings` → `Business Details` | [Telepítés és cég létrehozása](/start/install/) |
| Állítsa be az alappénznemet | `Settings` → `Currencies` → `Base Currency` | [Pénznemek beállítása](/currencies/setup/) |
| Állítsa be a dátum- és számformátumot | `Settings` → `Date & Number Format` | |
| Kapcsolja be a szükséges lapokat | `Customize` | [A lapok kiválasztása](/start/tabs/) |
| Telepítse az országa adóbeállításait, ha vannak | `Extensions` a felső sávban | [Bővítmények](/customize/extensions/) |

## Építse fel a vázat

| Lépés | Hol | Útmutató |
|---|---|---|
| Hozza létre a bevétel- és költségszámlákat | `Settings` → `Chart of Accounts` | [Számlatükör](/accountants/chart-of-accounts/) |
| Hozza létre az adókódokat, ha adót számít fel vagy igényel vissza | `Settings` → `Tax Codes` | [Adókódok](/tax/tax-codes/) |
| Vegye fel a bankszámlákat és a készpénzszámlákat | `Bank and Cash Accounts` | [Bankszámlák és készpénzszámlák](/banking/bank-accounts/) |
| Vegye fel a tulajdonosokat | `Capital Accounts` | [Tőkeszámlák](/assets/capital-accounts/) |
| Vegye fel az ügyfeleket és a beszállítókat | `Customers`, `Suppliers` | [Ügyfelek](/sales/customers/), [Beszállítók](/purchases/suppliers/) |
| Vegye fel a készletcikkeket, ha tart készletet | `Inventory Items` | [A készletkezelés alapjai](/inventory/basics/) |
| Vegye fel az alkalmazottakat és a bérelszámolás-tételeket, ha vannak munkatársai | `Employees`, `Settings` → `Payslip Items` | [Alkalmazottak](/payroll/employees/) |
| Vegye fel a befektetett eszközöket | `Fixed Assets` | [Befektetett eszközök](/assets/fixed-assets/) |

## Vigye be a nyitó helyzetet

Ha a vállalkozás vadonatúj, ezt hagyja ki.

Válasszon kezdőnapot, általában egy üzleti év vagy egy hónap első napját. Ezután rögzítse, mije volt a cégnek és mivel tartozott az azt megelőző napon.

| Lépés | Hol |
|---|---|
| Bankszámlaegyenlegek | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Kifizetetlen ügyfélszámlák | Rögzítse mindegyiket az `Sales Invoices` lapon, az eredeti dátumával |
| Kifizetetlen beszállítói számlák | Rögzítse mindegyiket a `Purchase Invoices` lapon, az eredeti dátumával |
| Készletmennyiségek és bekerülési érték | `Settings` → `Starting Balances` → `Inventory Items` |
| Befektetett eszközök: bekerülési érték és az eddigi értékcsökkenés | `Settings` → `Starting Balances` → `Fixed Assets` |
| Kölcsönök, a tulajdonosok egyenlegei és más mérlegszámlák | `Settings` → `Starting Balances` |

A részletes útmutatást a [Nyitóegyenlegek](/accountants/starting-balances/) című útmutatóban találja.

## Állítsa be a bizonylatok megjelenését

| Lépés | Hol | Útmutató |
|---|---|---|
| Kapcsolja be az automatikus számlaszámozást és az alapértelmezett fizetési feltételeket | `Form Defaults` az `Sales Invoices` lapon | [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/) |
| Tegyen fizetési tudnivalókat a számlákra | `Settings` → `Footers` | [Témák és láblécek](/customize/themes-and-footers/) |
| Állítsa be az e-mailt | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Védje a munkáját

| Lépés | Útmutató |
|---|---|
| Készítsen biztonsági mentést, és döntse el, milyen gyakran fog készíteni | [Biztonsági mentés és visszaállítás](/admin/backup/) |
| A szerver- vagy a felhőkiadásban vegyen fel felhasználókat, és állítsa be, ki mit tehet | [Felhasználók és jogosultságok](/admin/users-and-permissions/) |

## Ellenőrizze

Nyissa meg az `Summary` lapot.

- Megegyezik-e a `Cash & cash equivalents` összege a valódi bankszámlaegyenlegeinek a kezdőnapi összegével, hozzáadva vagy levonva azt, amit azóta rögzített?
- Megfelel-e a `Accounts receivable` és a `Accounts payable` annak, amivel az ügyfelek Önnek, illetve Ön a beszállítóknak tartozik?
- Van-e `Suspense` sor? Ha igen, kattintson rá, és javítsa ki, ami benne van. Lásd: [A Függő számla](/accountants/suspense/).

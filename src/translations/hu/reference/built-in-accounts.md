---
title: "Beépített számlák"
description: "Referencia: minden számla, amelyet a Manager magától hoz létre, hol található, mitől jelenik meg és mire való."
sourceHash: "1efad2ad0ded"
---
A Manager akkor veszi fel a számlákat a [számlatükörbe](/accountants/chart-of-accounts/), amikor Ön használni kezdi az egyes funkciókat. Átnevezheti őket, számlaszámot adhat nekik, és másik csoportba helyezheti őket. Törölni nem tudja őket, amíg használatban van az a funkció, amelyhez kellenek. Amikor már nincs, a számlák eltűnnek.

## Mérleg: eszközök

| Számla | Mikor jelenik meg | Mit tartalmaz |
|---|---|---|
| `Cash & cash equivalents` | Felvesz egy bankszámlát vagy készpénzszámlát | Az összes bankszámla és készpénzszámla együttes egyenlegét |
| `Accounts receivable` | Felvesz egy ügyfelet | Amivel az ügyfelek tartoznak Önnek |
| `Inventory on hand` | Felvesz egy készletcikket | A tulajdonában lévő készlet bekerülési értékét |
| `Negative inventory clearing` | Felvesz egy készletcikket | Azoknak a cikkeknek a költségét, amelyeknek a tulajdonban lévő mennyisége nulla vagy negatív. Rendes körülmények között üres |
| `Fixed assets, at cost` | Felvesz egy befektetett eszközt | Amennyit a befektetett eszközökért fizetett |
| `Fixed assets, accumulated depreciation` | Felvesz egy befektetett eszközt | Az eddig elszámolt értékcsökkenést (negatív összeg) |
| `Intangible assets, at cost` | Felvesz egy immateriális eszközt | Amennyit az immateriális javakért fizetett |
| `Intangible assets, accumulated amortization` | Felvesz egy immateriális eszközt | Az eddig elszámolt amortizációt |
| `Investments` | Felvesz egy befektetést | A befektetéseket piaci értéken |
| `Special Accounts` | Felvesz egy különleges számlát | Az alapértelmezett ellenőrzőszámlához tartozó különleges számlák együttes egyenlegét |
| `Billable time` | Számlázható időt rögzít | Az elvégzett, de még ki nem számlázott munkát |
| `Billable expenses` | Bekapcsolja a számlázható költségeket | Az ügyfelekre továbbhárítandó költségeket |
| `Withholding tax receivable` | Bekapcsolja itt: `Settings` → `Withholding tax` | Az ügyfelek által visszatartott adót, amelyről még nem érkezett igazolás |
| `Withholding tax` | Rögzít egy forrásadó-igazolást | Az igazolt forrásadót, amelyet beszámíthat |

## Mérleg: kötelezettségek

| Számla | Mikor jelenik meg | Mit tartalmaz |
|---|---|---|
| `Accounts payable` | Felvesz egy beszállítót | Amivel Ön tartozik a beszállítóknak |
| `Tax payable` | Felvesz egy adókulccsal rendelkező adókódot, amely az alapértelmezett számlára könyvel | A beszedett és a megfizetett adó különbözetét: amivel az adóhatóságnak tartozik |
| `Employee clearing account` | Felvesz egy alkalmazottat | Amivel Ön tartozik az alkalmazottaknak, vagy ők Önnek |
| `Expense claims` | Felvesz egy költségelszámolási kifizetőt | Amivel azoknak tartozik, akik a vállalkozás költségeit saját pénzükből fizették ki |
| `Withholding tax payable` | Bekapcsolja itt: `Settings` → `Withholding tax` | A beszállítóktól visszatartott adót, amellyel az adóhatóságnak tartozik |
| `Interdivisional loan` | Felvesz egy részleget | Amivel a részlegek egymásnak tartoznak. A vállalkozás egészére nézve nulla |

## Mérleg: saját tőke

| Számla | Mikor jelenik meg | Mit tartalmaz |
|---|---|---|
| `Retained earnings` | Mindig | Az eddigi teljes nyereséget és veszteséget, valamint a nyitóegyenlegek ellentételezését és a közvetlen könyveléseket |
| `Capital Accounts` | Felvesz egy tőkeszámlát | A tulajdonosok részesedését |
| `Inter Account Transfers` | Felvesz egy bankszámlát vagy készpénzszámlát | Elszámolószámla azokhoz az átutalásokhoz, amelyeket külön kifizetésként és pénzbevételként rögzítettek. Nullának kell lennie |
| `Suspense` | Mindig, de csak akkor látszik, ha van egyenlege | Azokat az összegeket, amelyeket a Manager nem tudott hová könyvelni. Nullának kell lennie |

## Eredménykimutatás: bevételek

| Számla | Mikor jelenik meg | Mit tartalmaz |
|---|---|---|
| `Inventory - sales` | Felvesz egy készletcikket | A készletcikkek értékesítését |
| `Billable time - invoiced` | Számlázható időt rögzít | A kiszámlázott időt |
| `Billable time - movement` | Számlázható időt rögzít | A rögzített idő és a kiszámlázott vagy leírt idő különbözetét |
| `Billable expenses - invoiced` | Bekapcsolja a számlázható költségeket | A továbbszámlázott költségeket |
| `Late payment fees` | Késedelmi díjat rögzít | Az ügyfeleknek felszámított díjakat |
| `Investment gains (losses)` | Felvesz egy befektetést | A befektetések piaci értékének változását |

## Eredménykimutatás: költségek

| Számla | Mikor jelenik meg | Mit tartalmaz |
|---|---|---|
| `Inventory - cost` | Felvesz egy készletcikket | Az eladott készletcikkek bekerülési értékét |
| Leltár veszteségleírásai | Készletleírást rögzít | A leírt készlet bekerülési értékét |
| `Billable expenses - cost` | Bekapcsolja a számlázható költségeket | A továbbszámlázott költségek bekerülési értékét |
| `Fixed assets - depreciation` | Felvesz egy befektetett eszközt | Az időszak értékcsökkenését |
| `Fixed assets - loss on disposal` | Kivezet egy befektetett eszközt | A kivezetett eszközök könyv szerinti értékét az eladási bevétellel csökkentve |
| `Intangible assets - amortization` | Felvesz egy immateriális eszközt | Az időszak amortizációját |
| `Intangible assets - loss on disposal` | Kivezet egy immateriális eszközt | A kivezetett immateriális javak könyv szerinti értékét az eladási bevétellel csökkentve |
| `Foreign exchange gains (losses)` | Felvesz egy külföldi pénznemet | A realizált és a nem realizált árfolyamnyereséget és -veszteséget |
| `Rounding expense` | Egy értékesítési számlán a `Rounding` beállítást használja | A kerekítési különbözeteket |

## Ellenőrzőszámlák és egyéni változataik

A fenti mérlegszámlák közül sok ellenőrzőszámla, vagyis gyűjtőszámla: egyetlen sor, amely egy analitikus nyilvántartást összesít. Mindegyik fajtából többet is létrehozhat a `Settings` → `Control Accounts` alatt, és tételeket rendelhet hozzájuk. Amikor már semmi sem használja az alapértelmezettet, az eltűnik. Lásd: [Ellenőrzőszámlák](/accountants/control-accounts/).

## Számlák, amelyeket Ön hoz létre

Minden más: a szolgáltatások árbevételszámlái, minden szokásos költség, a hitelek, a jegyzett tőke, az időbeli elhatárolások és az előlegek. Lásd: [Számlatükör](/accountants/chart-of-accounts/).

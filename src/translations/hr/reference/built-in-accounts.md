---
title: "Ugrađena konta"
description: "Pregled: svaki konto koji Manager sam otvara, gdje se nalazi, zbog čega se pojavljuje i čemu služi."
sourceHash: "1efad2ad0ded"
---
Manager dodaje konta u vaš [kontni plan](/accountants/chart-of-accounts/) kako počinjete koristiti pojedine mogućnosti. Možete ih preimenovati, dodijeliti im šifru i premjestiti ih u drugu grupu. Ne možete ih izbrisati dok se koristi mogućnost kojoj su potrebni. Nestaju kada se ona više ne koristi.

## Bilanca: imovina

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Cash & cash equivalents` | Dodate bankovni ili gotovinski račun | Zbroj svih bankovnih i gotovinskih računa |
| `Accounts receivable` | Dodate kupca | Ono što vam kupci duguju |
| `Inventory on hand` | Dodate artikl | Trošak nabave zaliha koje su u vašem vlasništvu |
| `Negative inventory clearing` | Dodate artikl | Trošak vezan uz artikle čija je količina u vlasništvu nula ili negativna. Obično je prazan |
| `Fixed assets, at cost` | Dodate osnovno sredstvo | Ono što ste platili za osnovna sredstva |
| `Fixed assets, accumulated depreciation` | Dodate osnovno sredstvo | Do danas obračunatu amortizaciju (negativan iznos) |
| `Intangible assets, at cost` | Dodate nematerijalnu imovinu | Ono što ste platili za nematerijalnu imovinu |
| `Intangible assets, accumulated amortization` | Dodate nematerijalnu imovinu | Do danas obračunatu amortizaciju |
| `Investments` | Dodate investiciju | Investicije po tržišnoj vrijednosti |
| `Special Accounts` | Dodate analitički konto | Zbroj analitičkih konta na zadanom sintetičkom kontu |
| `Billable time` | Evidentirate vrijeme za naplatu | Obavljeni rad koji još nije fakturiran |
| `Billable expenses` | Uključite naplative troškove | Troškove koje ćete prefakturirati kupcima |
| `Withholding tax receivable` | Uključite ga u `Settings` → `Withholding tax` | Porez koji su kupci odbili, a za koji još čekate potvrde |
| `Withholding tax` | Evidentirate potvrdu o porezu po odbitku | Potvrđeni porez po odbitku koji možete iskoristiti |

## Bilanca: obveze

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Accounts payable` | Dodate dobavljača | Ono što dugujete dobavljačima |
| `Tax payable` | Dodate poreznu stopu sa stopom, na zadanom kontu | Obračunati porez umanjen za plaćeni porez: ono što dugujete poreznoj upravi |
| `Employee clearing account` | Dodate zaposlenika | Ono što dugujete zaposlenicima ili oni vama |
| `Expense claims` | Dodate platitelja troškova | Ono što dugujete osobama koje su platile troškove poslovanja |
| `Withholding tax payable` | Uključite ga u `Settings` → `Withholding tax` | Porez koji ste odbili dobavljačima i dugujete poreznoj upravi |
| `Interdivisional loan` | Dodate odjel | Ono što odjeli duguju jedan drugome. Za tvrtku u cjelini saldo je nula |

## Bilanca: kapital

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Retained earnings` | Uvijek | Svu dobit i gubitak do danas te protustavke početnih stanja i izravna knjiženja |
| `Capital Accounts` | Dodate kapitalni račun | Udjele vlasnika |
| `Inter Account Transfers` | Dodate bankovni ili gotovinski račun | Prolazni konto za prijenose evidentirane kao zasebna isplata i uplata. Saldo treba biti nula |
| `Suspense` | Uvijek, ali se prikazuje samo kada ima saldo | Iznose koje Manager nije mogao rasporediti. Saldo treba biti nula |

## Račun dobiti i gubitka: prihodi

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Inventory - sales` | Dodate artikl | Prodaju artikala |
| `Billable time - invoiced` | Evidentirate vrijeme za naplatu | Fakturirano vrijeme |
| `Billable time - movement` | Evidentirate vrijeme za naplatu | Evidentirano vrijeme umanjeno za fakturirano ili otpisano vrijeme |
| `Billable expenses - invoiced` | Uključite naplative troškove | Prefakturirane troškove |
| `Late payment fees` | Evidentirate naknadu za zakašnjelo plaćanje | Naknade zaračunane kupcima |
| `Investment gains (losses)` | Dodate investiciju | Promjenu tržišne vrijednosti investicija |

## Račun dobiti i gubitka: rashodi

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Inventory - cost` | Dodate artikl | Trošak nabave prodanih artikala |
| Otpis trgovačke robe | Evidentirate otpis zaliha | Trošak nabave otpisanih zaliha |
| `Billable expenses - cost` | Uključite naplative troškove | Trošak prefakturiranih izdataka |
| `Fixed assets - depreciation` | Dodate osnovno sredstvo | Amortizaciju razdoblja |
| `Fixed assets - loss on disposal` | Rashodujete ili prodate osnovno sredstvo | Knjigovodstvenu vrijednost otuđenih sredstava umanjenu za primitke od prodaje |
| `Intangible assets - amortization` | Dodate nematerijalnu imovinu | Amortizaciju razdoblja |
| `Intangible assets - loss on disposal` | Rashodujete ili prodate nematerijalnu imovinu | Knjigovodstvenu vrijednost otuđene nematerijalne imovine umanjenu za primitke od prodaje |
| `Foreign exchange gains (losses)` | Dodate stranu valutu | Tečajne razlike, ostvarene i neostvarene |
| `Rounding expense` | Koristite `Rounding` na izlaznom računu | Razlike zbog zaokruživanja |

## Sintetička konta i njihove prilagođene inačice

Mnoga gore navedena bilančna konta su sintetička konta: jedna stavka koja zbraja analitičku evidenciju. Od svake vrste možete otvoriti dodatna u `Settings` → `Control Accounts` i dodijeliti im zapise. Kada zadani konto više ništa ne koristi, on nestaje. Pogledajte [Sintetička konta](/accountants/control-accounts/).

## Konta koja otvarate sami

Sve ostalo: vaša konta prihoda od usluga, svaki uobičajeni rashod, zajmovi, temeljni kapital, obračunati troškovi i unaprijed plaćeni troškovi. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

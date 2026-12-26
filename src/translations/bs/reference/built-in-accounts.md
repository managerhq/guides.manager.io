---
title: "Ugrađena konta"
description: "Pregled: svaki konto koji Manager sam otvara, gdje se nalazi, zbog čega se pojavljuje i čemu služi."
sourceHash: "1efad2ad0ded"
---
Manager dodaje konta u vaš [kontni plan](/accountants/chart-of-accounts/) kako počinjete koristiti pojedine funkcije. Možete ih preimenovati, dodijeliti im šifru i premjestiti ih u drugu grupu. Ne možete ih obrisati dok se koristi funkcija kojoj su potrebna. Nestaju kada se ona više ne koristi.

## Bilans stanja: imovina

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Cash & cash equivalents` | Dodate bankovni ili gotovinski račun | Zbir svih bankovnih i gotovinskih računa |
| `Accounts receivable` | Dodate kupca | Ono što vam kupci duguju |
| `Inventory on hand` | Dodate artikal zalihe | Nabavnu vrijednost zaliha koje posjedujete |
| `Negative inventory clearing` | Dodate artikal zalihe | Trošak vezan za artikle čija je količina u vlasništvu nula ili negativna. Obično je prazan |
| `Fixed assets, at cost` | Dodate stalno sredstvo | Ono što ste platili za stalna sredstva |
| `Fixed assets, accumulated depreciation` | Dodate stalno sredstvo | Do sada obračunatu amortizaciju (negativan iznos) |
| `Intangible assets, at cost` | Dodate nematerijalnu imovinu | Ono što ste platili za nematerijalnu imovinu |
| `Intangible assets, accumulated amortization` | Dodate nematerijalnu imovinu | Do sada obračunatu amortizaciju |
| `Investments` | Dodate investiciju | Investicije po tržišnoj vrijednosti |
| `Special Accounts` | Dodate posebni račun | Zbir posebnih računa na zadanom kontrolnom računu |
| `Billable time` | Evidentirate naplativo vrijeme | Obavljeni rad koji još nije fakturisan |
| `Billable expenses` | Uključite naplative troškove | Troškove koje ćete prefakturisati kupcima |
| `Withholding tax receivable` | Uključite ga u `Settings` → `Withholding tax` | Porez koji su kupci odbili, dok čekate potvrde |
| `Withholding tax` | Evidentirate potvrdu o porezu po odbitku | Potvrđeni porez po odbitku koji možete iskoristiti |

## Bilans stanja: obaveze

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Accounts payable` | Dodate dobavljača | Ono što dugujete dobavljačima |
| `Tax payable` | Dodate šifru poreza sa stopom, na zadanom kontu | Naplaćeni porez umanjen za plaćeni porez: ono što dugujete poreznoj upravi |
| `Employee clearing account` | Dodate zaposlenika | Ono što dugujete zaposlenicima ili oni vama |
| `Expense claims` | Dodate platioca zahtjeva za nadoknadu troškova | Ono što dugujete osobama koje su platile troškove poslovanja |
| `Withholding tax payable` | Uključite ga u `Settings` → `Withholding tax` | Porez koji ste odbili dobavljačima i dugujete ga poreznoj upravi |
| `Interdivisional loan` | Dodate diviziju | Ono što divizije duguju jedna drugoj. Za firmu u cjelini saldo je nula |

## Bilans stanja: kapital

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Retained earnings` | Uvijek | Svu dosadašnju dobit i gubitak, uz protustavke početnih stanja i direktna knjiženja |
| `Capital Accounts` (konta kapitala) | Dodate konto kapitala | Udjele vlasnika |
| `Inter Account Transfers` | Dodate bankovni ili gotovinski račun | Prelazni račun za prijenose evidentirane kao zasebne isplate i priznanice. Trebao bi biti nula |
| `Suspense` (prolazni konto) | Uvijek, ali se prikazuje samo kada ima saldo | Iznose koje Manager nije mogao rasporediti. Trebao bi biti nula |

## Bilans uspjeha: prihodi

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Inventory - sales` | Dodate artikal zalihe | Prodaju artikala zaliha |
| `Billable time - invoiced` | Evidentirate naplativo vrijeme | Fakturisano vrijeme |
| `Billable time - movement` | Evidentirate naplativo vrijeme | Evidentirano vrijeme umanjeno za fakturisano ili otpisano vrijeme |
| `Billable expenses - invoiced` | Uključite naplative troškove | Prefakturisane troškove |
| `Late payment fees` | Evidentirate naknadu za kašnjenje plaćanja | Naknade zaračunate kupcima |
| `Investment gains (losses)` | Dodate investiciju | Promjenu tržišne vrijednosti investicija |

## Bilans uspjeha: rashodi

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Inventory - cost` | Dodate artikal zalihe | Nabavnu vrijednost prodatih artikala zaliha |
| Otpisi zaliha | Evidentirate otpis zaliha | Nabavnu vrijednost otpisanih zaliha |
| `Billable expenses - cost` | Uključite naplative troškove | Trošak prefakturisanih troškova |
| `Fixed assets - depreciation` | Dodate stalno sredstvo | Amortizaciju za period |
| `Fixed assets - loss on disposal` | Rashodujete stalno sredstvo | Knjigovodstvenu vrijednost rashodovanih sredstava, umanjenu za prihod od prodaje |
| `Intangible assets - amortization` | Dodate nematerijalnu imovinu | Amortizaciju za period |
| `Intangible assets - loss on disposal` | Rashodujete nematerijalnu imovinu | Knjigovodstvenu vrijednost rashodovane nematerijalne imovine, umanjenu za prihod od prodaje |
| `Foreign exchange gains (losses)` | Dodate stranu valutu | Kursne dobitke i gubitke, realizovane i nerealizovane |
| `Rounding expense` | Koristite `Rounding` na prodajnoj fakturi | Razlike od zaokruživanja |

## Kontrolni računi i njihove prilagođene verzije

Mnoga od gore navedenih konta bilansa stanja su kontrolni računi: jedna stavka koja zbraja cijelu pomoćnu knjigu. Pod `Settings` → `Control Accounts` možete otvoriti još kontrolnih računa svake vrste i dodijeliti im zapise. Kada zadani više ništa ne koristi, on nestaje. Pogledajte [Kontrolni računi](/accountants/control-accounts/).

## Konta koja sami otvarate

Sve ostalo: vaša konta prihoda od usluga, svaki uobičajeni rashod, krediti, dionički kapital, razgraničenja i avansi. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

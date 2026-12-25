---
title: "Ugrađena konta"
description: "Pregled: svaki konto koji Manager sam otvara, gde se nalazi, zbog čega se pojavljuje i čemu služi."
sourceHash: "1efad2ad0ded"
---
Manager dodaje konta u vaš [kontni okvir](/accountants/chart-of-accounts/) kako počinjete da koristite pojedine funkcije. Možete da ih preimenujete, da im dodelite šifru i da ih premestite u drugu grupu. Ne možete da ih obrišete dok se koristi funkcija kojoj su potrebna. Kada se ona više ne koristi, konta nestaju.

## Bilans stanja: imovina

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Cash & cash equivalents` | Dodate bankarski ili gotovinski račun | Zbir svih bankarskih i gotovinskih računa |
| `Accounts receivable` | Dodate kupca | Ono što vam kupci duguju |
| `Inventory on hand` | Dodate stavku zaliha | Nabavnu vrednost zaliha koje posedujete |
| `Negative inventory clearing` | Dodate stavku zaliha | Vrednost vezanu za stavke čija je količina u vlasništvu nula ili negativna. Obično je prazan |
| `Fixed assets, at cost` | Dodate stalno sredstvo | Ono što ste platili za stalnu imovinu |
| `Fixed assets, accumulated depreciation` | Dodate stalno sredstvo | Do sada obračunatu amortizaciju (negativan iznos) |
| `Intangible assets, at cost` | Dodate nematerijalno sredstvo | Ono što ste platili za nematerijalnu imovinu |
| `Intangible assets, accumulated amortization` | Dodate nematerijalno sredstvo | Do sada obračunatu amortizaciju |
| `Investments` | Dodate investiciju | Investicije po tržišnoj vrednosti |
| `Special Accounts` | Dodate posebni račun | Zbir posebnih računa na podrazumevanom kontrolnom računu |
| `Billable time` | Evidentirate naplativo vreme | Obavljeni rad koji još nije fakturisan |
| `Billable expenses` | Uključite naplative troškove | Troškove koji će biti prefakturisani kupcima |
| `Withholding tax receivable` | Uključite ga u `Settings` → `Withholding tax` | Porez koji su kupci odbili, dok čekate potvrde |
| `Withholding tax` | Evidentirate potvrdu o porezu po odbitku | Potvrđeni porez po odbitku koji možete da iskoristite |

## Bilans stanja: obaveze

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Accounts payable` | Dodate dobavljača | Ono što dugujete dobavljačima |
| `Tax payable` | Dodate poresku šifru sa stopom, na podrazumevanom kontu | Naplaćeni porez umanjen za plaćeni porez: ono što dugujete poreskoj upravi |
| `Employee clearing account` | Dodate zaposlenog | Ono što dugujete zaposlenima ili oni duguju vama |
| `Expense claims` | Dodate drugo lice koje plaća troškove | Ono što dugujete licima koja su platila troškove poslovanja |
| `Withholding tax payable` | Uključite ga u `Settings` → `Withholding tax` | Porez koji ste odbili dobavljačima i dugujete poreskoj upravi |
| `Interdivisional loan` | Dodate ogranak | Ono što ogranci duguju jedni drugima. Za preduzeće kao celinu zbir je nula |

## Bilans stanja: kapital

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Retained earnings` | Uvek | Celokupnu dobit i gubitak do danas, uz protivstavke početnih stanja i direktna knjiženja |
| `Capital Accounts` | Dodate račun kapitala | Uloge vlasnika |
| `Inter Account Transfers` | Dodate bankarski ili gotovinski račun | Prelazni račun za transfere evidentirane kao zasebne isplate i uplate. Treba da bude na nuli |
| `Suspense` | Uvek, ali se prikazuje samo kada ima saldo | Iznose koje Manager nije mogao da rasporedi. Treba da bude na nuli |

## Bilans uspeha: prihodi

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Inventory - sales` | Dodate stavku zaliha | Prodaju stavki zaliha |
| `Billable time - invoiced` | Evidentirate naplativo vreme | Fakturisano vreme |
| `Billable time - movement` | Evidentirate naplativo vreme | Evidentirano vreme umanjeno za fakturisano ili otpisano vreme |
| `Billable expenses - invoiced` | Uključite naplative troškove | Prefakturisane troškove |
| `Late payment fees` | Evidentirate naknadu za kašnjenje uplate | Naknade zaračunate kupcima |
| `Investment gains (losses)` | Dodate investiciju | Promenu tržišne vrednosti investicija |

## Bilans uspeha: troškovi

| Konto | Pojavljuje se kada | Sadrži |
|---|---|---|
| `Inventory - cost` | Dodate stavku zaliha | Nabavnu vrednost prodatih stavki zaliha |
| Otpis Zaliha | Evidentirate otpis zaliha | Nabavnu vrednost otpisanih zaliha |
| `Billable expenses - cost` | Uključite naplative troškove | Trošak prefakturisanih izdataka |
| `Fixed assets - depreciation` | Dodate stalno sredstvo | Amortizaciju za period |
| `Fixed assets - loss on disposal` | Otuđite stalno sredstvo | Knjigovodstvenu vrednost otuđenih sredstava, umanjenu za prihod od prodaje |
| `Intangible assets - amortization` | Dodate nematerijalno sredstvo | Amortizaciju za period |
| `Intangible assets - loss on disposal` | Otuđite nematerijalno sredstvo | Knjigovodstvenu vrednost otuđene nematerijalne imovine, umanjenu za prihod od prodaje |
| `Foreign exchange gains (losses)` | Dodate stranu valutu | Kursne dobitke i gubitke, realizovane i nerealizovane |
| `Rounding expense` | Upotrebite opciju `Rounding` na izlaznoj fakturi | Razlike nastale zaokruživanjem |

## Kontrolni računi i njihove prilagođene verzije

Mnoga od gore navedenih konta bilansa stanja jesu kontrolni računi: jedan red koji sabira celu pomoćnu knjigu. Možete da otvorite još konta svake vrste u `Settings` → `Control Accounts` i da im dodelite zapise. Kada podrazumevani konto više ništa ne koristi, on nestaje. Pogledajte [Kontrolni računi](/accountants/control-accounts/).

## Konta koja sami otvarate

Sve ostalo: vaša konta prihoda od usluga, svi uobičajeni troškovi, krediti, osnovni kapital, pasivna i aktivna vremenska razgraničenja. Pogledajte [Kontni okvir](/accountants/chart-of-accounts/).

---
title: "Porez po odbitku"
description: "Kad kupci moraju ustegnuti dio onoga što vam duguju i uplatiti ga državi ili kad vi isto morate učiniti dobavljačima."
sourceHash: "342a3184fd9f"
---
U nekim državama platitelj računa mora ustegnuti određeni postotak i uplatiti ga poreznoj upravi u ime dobavljača. Dobavljač prima manje novca i dobiva potvrdu na temelju koje taj porez može iskoristiti kao već plaćeni porez.

To nije isto što i porez na promet, PDV ili GST, koji se obrađuju [poreznim stopama](/tax/tax-codes/). Ako porez po odbitku kod vas ne postoji, preskočite ovu stranicu.

Nije isto ni što i porez koji se odbija od plaće zaposlenika, a koji je obustava na [obračunskoj listi](/payroll/payslips/).

Manager podržava oba smjera.

| Smjer | Tko usteže | Postavka |
|---|---|---|
| Potraživanje | Vaši kupci ustežu od onoga što vam plaćaju | `Withholding tax receivable` |
| Obveza | Vi ustežete od onoga što plaćate dobavljačima | `Withholding tax payable` |

## Uključivanje

Idite na `Settings` → `Withholding tax` i označite jedno ili oboje. Svaka postavka dodaje svoj konto bilance i potvrdni okvir `Withholding tax` na računima.

Porez po odbitku evidentira se samo na računima. Uplatnica ili isplatnica nema takav potvrdni okvir, pa se prodaja s porezom po odbitku mora unijeti kao izlazni račun, čak i ako je plaćena odmah.

## Kad kupci ustežu od vas

### Na računu

Na izlaznom računu označite `Withholding tax` i unesite postotak u polje `Rate` ili iznos u polje `Amount`.

Vrijednost iz polja `Rate` primjenjuje se na ukupan iznos računa, zajedno s porezom na promet, PDV-om ili GST-om na njemu. Ako je vaše pravilo drukčije, na primjer postotak od iznosa prije poreza ili različite stope za različite retke, sami izračunajte iznos i unesite ga u polje `Amount`.

Ukupan iznos računa ostaje nepromijenjen. Ustegnuti dio izdvaja se iz onoga što vam kupac duguje i prenosi na zaseban saldo, koji se također vodi po kupcu: `Withholding tax receivable`.

::: example
Račun na 1,000. Kupac mora ustegnuti 10%.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca (kupac) | 900.00 | |
| Potraživanja za porez po odbitku (kupac) | 100.00 | |
| Prodaja | | 1,000.00 |

Kupac vam plaća 900 i račun je plaćen u cijelosti.
:::

Kartica `Customers` ima stupac `Withholding tax receivable`, koji pokazuje koliko je svaki kupac ustegnuo, a za što još nije dostavio potvrdu.

[Odobrenje](/sales/credit-notes/) ima isti potvrdni okvir `Withholding tax`. Koristite ga kad odobravate račun na kojem je porez bio ustegnut, tako da se smanji i ustegnuti iznos.

### Kad stigne potvrda

Kupac vam daje potvrdu kojom dokazuje da je 100 uplatio poreznoj upravi.

Najbrže je s kartice `Customers`: kliknite iznos tog kupca u stupcu `Withholding tax receivable`, a zatim `New Receipt`. Kupac je već upisan. Unesite `Date`, `Amount` i `Description`, primjerice broj potvrde.

Ili gumbom `Customize` uključite karticu `Withholding Tax Receipts` i kliknite `New Withholding Tax Receipt`. Kartica navodi sve potvrde koje ste evidentirali.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Porez po odbitku | 100.00 | |
| Potraživanja za porez po odbitku (kupac) | | 100.00 |

`Withholding tax` je imovina: porez koji je već plaćen u vaše ime i koji možete prebiti sa svojom poreznom obvezom. Konto se pojavljuje čim evidentirate prvi primitak poreza po odbitku.

### Kad taj porez iskoristite u poreznoj prijavi

Već plaćeni porez priznaje se u poreznoj prijavi, a ne u Manageru. Nakon toga iskorišteni iznos zatvorite [temeljnicom](/accountants/journal-entries/) koja konto `Withholding tax` knjiži na potražnoj strani. Koji konto ide na dugovnu stranu ovisi o tome čiji je porez time plaćen:

| Porez je | Duguje |
|---|---|
| Porez tvrtke, primjerice porez na dobit | Konto troška poreza ili porezne obveze koji se time smanjuje |
| Osobni porez na dohodak vlasnika, kao kod obrtnika ili ortaštva | Kapitalni račun vlasnika, kao isplata vlasniku |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Porez na dobit | 100.00 | |
| Porez po odbitku | | 100.00 |

Vaš će vam računovođa reći što vrijedi za vas.

## Kad vi ustežete od dobavljača

### Na ulaznom računu

Unesite ulazni račun u punom iznosu troška, s uobičajenim kontima i poreznim stopama. Zatim označite `Withholding tax` i unesite stopu ili iznos. Ustegnuti porez nije vaš trošak: trošak ostaje u punom iznosu, a smanjuje se samo ono što dugujete dobavljaču.

::: example
Račun dobavljača na 2,000. Morate ustegnuti 5%.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Konzultantske usluge | 2,000.00 | |
| Obveze prema dobavljačima (dobavljač) | | 1,900.00 |
| Plaćanje poreza po odbitku (dobavljač) | | 100.00 |

Dobavljaču plaćate 1,900.
:::

Kartica `Suppliers` ima stupac `Withholding tax payable`.

### Uplata poreznoj upravi

Na kartici `Suppliers` kliknite iznos tog dobavljača u stupcu `Withholding tax payable`, a zatim `New Payment`. Isplatnica se otvara s redom na kojem su već upisani konto `Withholding tax payable`, dobavljač i iznos duga. Odaberite bankovni račun i spremite.

Možete krenuti i s kartice `Payments`: u retku odaberite konto `Withholding tax payable`, a zatim dobavljača.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Plaćanje poreza po odbitku (dobavljač) | 100.00 | |
| Novac i novčani ekvivalenti | | 100.00 |

Time se ne mijenja ono što dugujete dobavljaču. Preostalih 1,900 platite mu kao i obično.

Ako dobavljačima morate izdati potvrdu ili ih navesti u prijavi, zaslon koji se otvara klikom na iznos u stupcu `Withholding tax payable` navodi svaki ustegnuti i uplaćeni iznos za tog dobavljača.

## Što treba provjeriti u vašoj državi

Stope, plaćanja koja su obuhvaćena, primjenjuje li se postotak prije ili nakon poreza na promet te izgled potvrda ovise o vašoj državi. Pitajte svog računovođu ili poreznu upravu, a kad izračun nije jednostavan postotak od računa, umjesto polja `Rate` ispunite polje `Amount`.

---
title: "Porez po odbitku"
description: "Kada kupci moraju da zadrže deo onoga što vam duguju i uplate ga državi, ili kada vi to isto morate da uradite dobavljačima."
sourceHash: "342a3184fd9f"
---
U nekim zemljama platilac fakture mora da zadrži određeni procenat i uplati ga poreskom organu u ime dobavljača. Dobavljač dobija manje novca i potvrdu na osnovu koje taj porez koristi kao poreski kredit.

To se razlikuje od poreza na promet, PDV-a ili GST-a, koji se vode pomoću [poreskih šifara](/tax/tax-codes/). Ako porez po odbitku ne postoji tamo gde poslujete, preskočite ovu stranicu.

Razlikuje se i od poreza koji se odbija od zarada zaposlenih, a koji je odbitak na [platnoj listi](/payroll/payslips/).

Manager podržava oba smera.

| Smer | Ko zadržava porez | Podešavanje |
|---|---|---|
| Potraživanje | Vaši kupci zadržavaju deo onoga što vam plaćaju | `Withholding tax receivable` |
| Obaveza | Vi zadržavate deo onoga što plaćate dobavljačima | `Withholding tax payable` |

## Uključivanje

Idite na `Settings` → `Withholding tax` i označite jedno ili oba. Svako dodaje svoj konto bilansa stanja i polje za potvrdu `Withholding tax` na fakturama.

Porez po odbitku evidentira se samo na fakturama. Uplata i isplata nemaju takvo polje za potvrdu, pa se prodaja sa porezom po odbitku mora uneti kao izlazna faktura, čak i ako je plaćena odmah.

## Kada kupci zadržavaju porez od vas

### Na fakturi

Na izlaznoj fakturi označite `Withholding tax` i unesite stopu u procentima u polje `Rate` ili iznos u polje `Amount`. Manager oba polja prikazuje istom rečju: prvo je stopa u procentima, drugo novčani iznos.

Stopa iz polja `Rate` primenjuje se na ukupan iznos fakture, uključujući porez na promet, PDV ili GST na njoj. Ako je vaše pravilo drugačije, na primer procenat od iznosa pre poreza ili različite stope za različite redove, sami izračunajte iznos i unesite ga u polje `Amount`.

Ukupan iznos fakture ostaje isti. Zadržani deo se izdvaja iz onoga što vam kupac duguje i prenosi na poseban saldo, koji se takođe vodi po kupcu: `Withholding tax receivable`.

::: example
Faktura na 1,000. Kupac mora da zadrži 10%.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja (kupac) | 900.00 | |
| Potraživanja poreza po odbitku (kupac) | 100.00 | |
| Prodaja - učinaka | | 1,000.00 |

Kupac vam plaća 900 i faktura je plaćena u celosti.
:::

Tab `Customers` ima kolonu `Withholding tax receivable`, koja pokazuje koliko je svaki kupac zadržao, a za šta još nije dostavio potvrdu.

[Knjižno odobrenje](/sales/credit-notes/) ima isto polje za potvrdu `Withholding tax`. Koristite ga kada knjižnim odobrenjem umanjujete fakturu na kojoj je bio zadržan porez, da bi se smanjio i zadržani iznos.

### Kada stigne potvrda

Kupac vam daje potvrdu koja dokazuje da je tih 100 uplatio poreskom organu.

Najbrži način je sa taba `Customers`: kliknite na iznos tog kupca u koloni `Withholding tax receivable`, a zatim na `New Receipt`. Kupac je već popunjen. Unesite `Date`, `Amount` i `Description`, na primer broj potvrde.

Ili uključite tab `Withholding Tax Receipts` pomoću opcije `Customize` i kliknite na `New Withholding Tax Receipt`. Tab navodi sve potvrde koje ste evidentirali.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Porez po odbitku | 100.00 | |
| Potraživanja poreza po odbitku (kupac) | | 100.00 |

`Withholding tax` je imovina: porez koji je već plaćen u vaše ime i koji možete da prebijete sa sopstvenom poreskom obavezom. Konto se pojavljuje kada evidentirate prvu potvrdu o porezu po odbitku.

### Kada kredit iskoristite u poreskoj prijavi

Poreski kredit se koristi u poreskoj prijavi, a ne u Manageru. Posle toga iskorišćeni iznos uklonite [nalogom za knjiženje](/accountants/journal-entries/) kojim se odobrava konto `Withholding tax`. Šta se zadužuje zavisi od toga čiji je porez time plaćen:

| Porez je | Zadužuje se |
|---|---|
| Porez preduzeća, na primer porez na dobit | Konto poreskog troška ili poreske obaveze koji se time smanjuje |
| Lični porez na dohodak vlasnika, kao kod preduzetnika ili ortačkog društva | Račun kapitala vlasnika, kao lično podizanje |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Trošak poreza na dobit | 100.00 | |
| Porez po odbitku | | 100.00 |

Vaš računovođa će vam reći šta važi u vašem slučaju.

## Kada vi zadržavate porez dobavljačima

### Na ulaznoj fakturi

Unesite ulaznu fakturu u punom iznosu troška, sa uobičajenim kontima i poreskim šiframa. Zatim označite `Withholding tax` i unesite stopu ili iznos. Zadržani porez nije vaš trošak: trošak ostaje u punom iznosu, a smanjuje se samo ono što dugujete dobavljaču.

::: example
Faktura dobavljača na 2,000. Morate da zadržite 5%.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Konsultantske usluge | 2,000.00 | |
| Računi Obaveza (dobavljač) | | 1,900.00 |
| Plaćanje poreze po odbitku (dobavljač) | | 100.00 |

Dobavljaču plaćate 1,900.
:::

Tab `Suppliers` ima kolonu `Withholding tax payable`.

### Uplata poreskom organu

Na tabu `Suppliers` kliknite na iznos tog dobavljača u koloni `Withholding tax payable`, a zatim na `New Payment`. Isplata se otvara sa već popunjenim redom za `Withholding tax payable`, dobavljačem i iznosom koji dugujete. Izaberite bankarski račun i sačuvajte.

Možete poći i od taba `Payments`: u redu izaberite konto `Withholding tax payable`, a zatim dobavljača.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Plaćanje poreze po odbitku (dobavljač) | 100.00 | |
| Gotovina i Gotovinski Ekvivalenti | | 100.00 |

Time se ne menja ono što dugujete dobavljaču. Preostalih 1,900 platite mu kao i obično.

Ako dobavljačima morate da izdate potvrdu ili da ih navedete u prijavi, ekran iza svakog iznosa u koloni `Withholding tax payable` navodi sve zadržane i uplaćene iznose za tog dobavljača.

## Šta treba proveriti u svojoj zemlji

Stope, plaćanja na koja se porez odnosi, da li se procenat primenjuje pre ili posle poreza na promet i kako potvrde izgledaju, sve to zavisi od vaše zemlje. Pitajte svog računovođu ili poreski organ, a kada obračun nije običan procenat od fakture, unesite iznos u polje `Amount` umesto stope u polje `Rate`.

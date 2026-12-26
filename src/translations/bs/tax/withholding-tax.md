---
title: "Porez po odbitku"
description: "Kada kupci moraju zadržati dio onoga što vam duguju i uplatiti ga državi, ili kada vi to isto morate učiniti dobavljačima."
sourceHash: "342a3184fd9f"
---
U nekim zemljama platilac fakture mora zadržati određeni procenat i uplatiti ga poreznoj upravi u ime dobavljača. Dobavljač prima manje novca i dobija potvrdu na osnovu koje taj porez može iskoristiti kao porezni kredit.

To se razlikuje od poreza na promet, PDV-a ili GST-a, koji se vode pomoću [šifara poreza](/tax/tax-codes/). Ako tamo gdje poslujete porez po odbitku ne postoji, preskočite ovu stranicu.

Razlikuje se i od poreza koji se odbija od plata zaposlenika, a koji je odbitak na [platnoj listi](/payroll/payslips/).

Manager podržava oba smjera.

| Smjer | Ko zadržava | Postavka |
|---|---|---|
| Potraživanje | Vaši kupci zadržavaju od onoga što vam plaćaju | `Withholding tax receivable` |
| Obaveza | Vi zadržavate od onoga što plaćate dobavljačima | `Withholding tax payable` |

## Uključivanje

Idite na `Settings` → `Withholding tax` i označite jedno ili oboje. Svaka opcija dodaje svoj konto bilansa stanja i polje za potvrdu `Withholding tax` na fakturama.

Porez po odbitku evidentira se samo na fakturama. Priznanica ili isplata nema takvo polje za potvrdu, pa se prodaja koja uključuje porez po odbitku mora unijeti kao prodajna faktura, čak i ako je plaćena odmah.

## Kada kupci zadržavaju porez od vas

### Na fakturi

Na prodajnoj fakturi označite `Withholding tax` i unesite `Rate` u procentima ili `Amount`.

`Rate` se primjenjuje na ukupan iznos fakture, uključujući porez na promet, PDV ili GST na njoj. Ako je vaše pravilo drugačije, na primjer procenat od iznosa prije poreza ili različite stope za različite redove, sami izračunajte iznos i unesite ga u polje `Amount`.

Ukupan iznos fakture se ne mijenja. Zadržani dio se izdvaja iz onoga što vam kupac duguje i prenosi na poseban saldo, koji se također vodi po kupcu: `Withholding tax receivable`.

::: example
Faktura na 1,000. Kupac mora zadržati 10%.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja (kupac) | 900.00 | |
| Potraživanje za zadržani porez (kupac) | 100.00 | |
| Prodaja | | 1,000.00 |

Kupac vam plaća 900 i faktura je plaćena u cijelosti.
:::

Kartica `Customers` ima kolonu `Withholding tax receivable`, koja pokazuje koliko je svaki kupac zadržao, a za šta još nije dostavio potvrdu.

[Knjižno odobrenje](/sales/credit-notes/) ima isto polje za potvrdu `Withholding tax`. Koristite ga kada odobravate fakturu na kojoj je bio zadržan porez, tako da se smanji i zadržani iznos.

### Kada stigne potvrda

Kupac vam daje potvrdu koja dokazuje da je iznos od 100 uplatio poreznoj upravi.

Najbrži put je s kartice `Customers`: kliknite na iznos tog kupca u koloni `Withholding tax receivable`, a zatim na `New Receipt`. Kupac je već popunjen. Unesite `Date`, `Amount` i `Description`, na primjer broj potvrde.

Ili uključite karticu `Withholding Tax Receipts` pomoću `Customize` i kliknite na `New Withholding Tax Receipt`. Kartica navodi sve potvrde koje ste evidentirali.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Porez po odbitku | 100.00 | |
| Potraživanje za zadržani porez (kupac) | | 100.00 |

`Withholding tax` je imovina: porez koji je već plaćen u vaše ime i koji možete prebiti sa svojom poreznom obavezom. Konto se pojavljuje čim evidentirate prvu potvrdu o porezu po odbitku.

### Kada porezni kredit iskoristite u poreznoj prijavi

Porezni kredit se ostvaruje u poreznoj prijavi, a ne u Manageru. Nakon toga iznos koji ste iskoristili zatvorite [unosom u dnevnik](/accountants/journal-entries/) koji odobrava `Withholding tax`. Šta ćete zadužiti zavisi od toga čiji je porez time plaćen:

| Porez je | Zadužite |
|---|---|
| Porez firme, na primjer porez na dobit | Konto poreznog rashoda ili porezne obaveze koji se time smanjuje |
| Lični porez na dohodak vlasnika, kao kod samostalnog preduzetnika ili ortačkog društva | Konto kapitala vlasnika, kao povlačenje |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Trošak poreza na dobit | 100.00 | |
| Porez po odbitku | | 100.00 |

Vaš računovođa će vam reći šta od toga vrijedi za vas.

## Kada vi zadržavate porez dobavljačima

### Na računu nabavke

Unesite račun nabavke u punom iznosu troška, s uobičajenim kontima i šiframa poreza. Zatim označite `Withholding tax` i unesite stopu ili iznos. Zadržani porez nije vaš rashod: rashod ostaje u punom iznosu, a smanjuje se samo ono što dugujete dobavljaču.

::: example
Račun dobavljača na 2,000. Morate zadržati 5%.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Konsultantske usluge | 2,000.00 | |
| Obaveze (dobavljač) | | 1,900.00 |
| Plaćanje poreza po odbitku (dobavljač) | | 100.00 |

Dobavljaču plaćate 1,900.
:::

Kartica `Suppliers` ima kolonu `Withholding tax payable`.

### Uplata poreznoj upravi

Na kartici `Suppliers` kliknite na iznos tog dobavljača u koloni `Withholding tax payable`, a zatim na `New Payment`. Isplata se otvara s redom na kojem su `Withholding tax payable`, dobavljač i dugovani iznos već popunjeni. Odaberite bankovni račun i sačuvajte.

Možete krenuti i s kartice `Payments` (isplate): na redu odaberite konto `Withholding tax payable`, a zatim dobavljača.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Plaćanje poreza po odbitku (dobavljač) | 100.00 | |
| Novac i novčani ekvivalenti | | 100.00 |

To ne mijenja ono što dugujete dobavljaču. Preostalih 1,900 platite mu kao i obično.

Ako dobavljačima morate izdati potvrdu ili ih navesti u prijavi, ekran iza svakog iznosa u koloni `Withholding tax payable` navodi svaki iznos koji je za tog dobavljača zadržan i uplaćen.

## Šta treba provjeriti u svojoj zemlji

Stope, koja su plaćanja obuhvaćena, da li se procenat primjenjuje prije ili poslije poreza na promet i kako potvrde izgledaju, sve to zavisi od vaše zemlje. Pitajte svog računovođu ili poreznu upravu, a kada obračun nije jednostavan procenat od fakture, unesite `Amount` umjesto `Rate`.

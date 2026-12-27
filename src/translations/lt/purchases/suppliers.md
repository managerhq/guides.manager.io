---
title: "Tiekėjai"
description: "Pridėkite įmones, iš kurių perkate skolon, ir sekite, kiek kiekvienai esate skolingi."
sourceHash: "d66bb6988759"
---
Tiekėjas programoje Manager yra tas, kas jums siunčia sąskaitas faktūras, kurias apmokate vėliau. Tiekėjo įrašo nereikia tam, už ką sumokate iš karto: užregistruokite [mokėjimą](/banking/receipts-and-payments/) ir įrašykite pavadinimą.

Skirtuką `Suppliers` įjunkite spustelėję `Customize`.

## Tiekėjo pridėjimas

Atidarykite `Suppliers`, spustelėkite `New Supplier`, užpildykite formą ir spustelėkite `Create`.

| Laukas | Ką jis daro |
|---|---|
| `Name` | Tiekėjo pavadinimas |
| `Code` | Neprivaloma. Galite įvesti jį vietoj pavadinimo |
| `Credit limit` | Didžiausia suma, kurią tiekėjas leidžia jums būti skolingiems. Manager rodo, kiek dar liko |
| `Currency` | Rodoma, jei naudojate užsienio valiutas. Tada šio tiekėjo užsakymai, sąskaitos faktūros ir debetiniai dokumentai yra ta valiuta |
| `Address` | Spausdinamas pirkimų užsakymuose |
| `Email` | Naudojamas, kai pirkimų užsakymą siunčiate el. paštu |
| `Division` | Rodoma, jei naudojate skyrius |
| `Control account` | Rodoma, jei tiekėjams sukūrėte savo sumines sąskaitas |
| `Inactive` | Paslepia tiekėją sąrašuose |

Tiekėjo, turinčio operacijų, ištrinti negalima, nes operacijos netektų savo tiekėjo. Vietoj to pažymėkite `Inactive`. Neaktyvūs tiekėjai lieka sąrašo `Suppliers` apačioje, išblukinti, ir ten galite juos redaguoti bei vėl nuimti žymėjimą.

`Code` praverčia ne tik greitam įvedimui: jis padeda atskirti du tiekėjus tuo pačiu pavadinimu arba du vienos įmonės užsakymų skyrius, kuriuos sukūrėte kaip atskirus tiekėjus. Jei apie tiekėją norite įrašyti ką nors kita, pavyzdžiui, kontaktinį asmenį, pridėkite [pasirinktinį lauką](/customize/custom-fields/).

## Kaip skaityti sąrašą

| Stulpelis | Reikšmė |
|---|---|
| `Accounts payable` | Kiek šiuo metu esate skolingi tiekėjui, jo valiuta. Spustelėkite, kad pamatytumėte operacijas |
| `Status` | `Paid`, kai likutis lygus nuliui, `Unpaid`, kai esate skolingi jūs, `Overpaid`, kai skolingas tiekėjas |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Prekės, už kurias tiekėjas išrašė sąskaitą faktūrą, bet kurios dar neatvyko |
| `Qty awaiting invoice` | Prekės, kurios atvyko, bet už kurias tiekėjas sąskaitos faktūros dar neišrašė |
| `Withholding tax payable` | Mokestis, kurį išskaičiavote iš mokėjimų tiekėjui ir dar esate skolingi mokesčių administratoriui |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Kiek yra kiekvienos rūšies dokumentų. Spustelėkite, kad juos pamatytumėte |

Stulpelio `Accounts payable` bendra suma yra jūsų balanso eilutė `Accounts payable`.

## Tiekėjų ataskaitos ir skolų senėjimas

| Ataskaita | Ką rodo |
|---|---|
| `Aged Payables` | Neapmokėtas tiekėjų sąskaitas faktūras pagal tai, kiek jos pradelstos. Naudokite ją mokėjimams planuoti |
| `Supplier Summary` | Kiekvieno tiekėjo likutį laikotarpio pradžioje, sąskaitų faktūrų sumą, apmokėtą sumą ir likutį laikotarpio pabaigoje |
| `Supplier Statements (Unpaid Invoices)` | Vieno tiekėjo neapmokėtas sąskaitas faktūras |
| `Supplier Statements (Transactions)` | Visas operacijas su vienu tiekėju per laikotarpį, kad galėtumėte sutikrinti su jo atsiųsta ataskaita |

Tiekėjų ataskaitos skirtos jums patiems. Tiekėjui jos siunčiamos retai.

Ataskaitoje `Supplier Statements (Transactions)` debetas ir kreditas rodomi jūsų skolos požiūriu: sąskaita faktūra yra kreditas, nes ji didina skolą, o mokėjimas yra debetas.

Ataskaitoje yra tik tai, kas buvo įrašyta per `Accounts payable`. Sąskaitos faktūros, kurią apmokėjote paprastu mokėjimu į išlaidų sąskaitą, joje nėra, net jei lauke `Payee` pasirinkote tiekėją.

## Kai tiekėjų visai nereikia

Jei kiekvieną sąskaitą faktūrą apmokate vos ją gavę, galite apsieiti be `Suppliers` ir `Purchase Invoices` ir kiekvieną sąskaitą faktūrą registruoti kaip mokėjimą į išlaidų sąskaitą. Nebematysite, kiek esate skolingi, bet ilgai skolingi ir nebūnate.

Abu būdus galite derinti: sąskaitos faktūros tiekėjams, kurie parduoda jums skolon, o paprasti mokėjimai parduotuvei, komunalinių paslaugų įmonėms ir viskam, kas perkama kortele. Atminkite, kad paprastas mokėjimas nepanaudoja avanso ar kredito, kurį turite pas tiekėją, ir neįtraukiamas į to tiekėjo istoriją. Tam įveskite pirkimo sąskaitą faktūrą ir ją apmokėkite.

Tiekėjus ir pirkimo sąskaitas faktūras naudokite, kai:

- sąskaitas faktūras apmokate praėjus kuriam laikui po to, kai jas gaunate,
- norite, kad išlaidos būtų priskirtos tam mėnesiui, kuriam jos priklauso, o ne tam, kurį sumokate,
- atsargas perkate skolon arba
- jums reikia sąrašo, kiek ir kam esate skolingi.

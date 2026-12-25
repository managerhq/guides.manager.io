---
title: "Transakcie v cudzej mene"
description: "Faktúry, príjmy, platby a prevody v cudzej mene vrátane úhrady zahraničnej faktúry z bankového účtu v domácej mene."
sourceHash: "0b6732fe6993"
---
Transakcia v cudzej mene sa zadáva rovnako ako každá iná, len s jedným alebo dvoma poľami navyše. Ktoré polia sa objavia, závisí od mien toho, čoho sa transakcia týka.

## Rovnaká mena na oboch stranách

Zákazník v eurách platí na váš bankový účet v eurách. Dodávateľ v eurách dostáva zaplatené z neho.

Doklad je v eurách. Hore sa objaví pole `Exchange rate`.

- Nechajte ho prázdne a Manager doplní najnovší kurz z vašej tabuľky `Exchange Rates` platný k dátumu dokladu alebo skôr.
- Alebo napíšte skutočný kurz.

Kurz sa uloží na doklade a zostáva pri ňom. Neskoršia zmena tabuľky uložené doklady nemení.

To isté platí pre faktúry: predajná faktúra zákazníkovi v eurách je v eurách a má pole `Exchange rate`.

## Rôzne meny: pole Suma v mene

Často sú obe strany v rôznych menách. Zákazník v eurách zaplatí a peniaze pristanú na vašom dolárovom bankovom účte ako doláre.

Keď účet v riadku patrí niekomu, koho mena sa líši od meny dokladu, objaví sa v tomto riadku ďalšie pole, označené kódom tej druhej meny. Nazvime ho **suma v mene**.

Zadáte potom obe sumy, čo je presne ten údaj, ktorý máte na bankovom výpise a na faktúre:

| Pole | Čo zadať |
|---|---|
| Suma riadka | Čo sa pohlo na bankovom účte, v mene bankového účtu |
| Suma v mene | Čo sa tým uhrádza, v mene zákazníka alebo dodávateľa |

Výmenný kurz vyplýva z týchto dvoch súm. Nikdy ho nemusíte počítať.

Pole sa objavuje v riadkoch na účty `Accounts receivable`, `Accounts payable`, `Employee clearing account`, na špeciálne účty a bankové účty.

### Príklad: faktúra v eurách uhradená na dolárový účet

Zákazníkovi v eurách ste fakturovali 1,000 EUR. Banka vám pripíše 1,150 USD.

V príjme:

- `Received in`: bankový účet v USD.
- Riadok: `Accounts receivable` → zákazník → faktúra.
- Suma: 1,150.00.
- Suma v mene (EUR): 1,000.00.

Faktúra je úplne uhradená, v eurách. Váš bankový účet stúpol o 1,150 dolárov.

### Príklad: úhrada dodávateľovi v eurách z dolárového účtu

Faktúra dodávateľa je na 2,000 EUR. Banka vám z účtu odpíše 2,240 USD.

V platbe:

- `Paid from`: bankový účet v USD.
- Riadok: `Accounts payable` → dodávateľ → faktúra.
- Suma: 2,240.00.
- Suma v mene (EUR): 2,000.00.

### Príklad: zákazník v domácej mene platí na účet v cudzej mene

Dolárový zákazník uhradí 500 USD zo svojej faktúry na váš účet v eurách, na ktorý sa pripíše 455 EUR.

- `Received in`: bankový účet v EUR. Suma: 455.00.
- Suma v mene (USD): 500.00.

### Ak necháte sumu v mene prázdnu

Manager sumu prepočíta podľa tabuľky `Exchange Rates` k dátumu dokladu. Výsledok sa s faktúrou málokedy zhoduje presne, takže na nej zostane malý zostatok. Sumu v mene zadajte vždy, keď ju poznáte.

## Prevody medzi vlastnými účtami

Pri [prevode medzi účtami](/banking/transfers/) v rôznych menách sa pri poli `Received in` objaví druhé pole `Amount`. Zadajte, čo z jedného účtu odišlo a čo na druhý prišlo.

| Účty | Čo zadávate |
|---|---|
| Domáca mena ↔ cudzia mena | Obe sumy. Kurz z nich vyplýva |
| Cudzia mena ↔ iná cudzia mena | Obe sumy a k tomu `Exchange rate` pre menu účtu, z ktorého sa platí, aby bolo možné prevod oceniť v domácej mene |

## Bankové poplatky a marža banky

Kurz vašej banky je zvyčajne horší než trhový kurz a banka si môže účtovať poplatok. Zaznamenajte, čo sa skutočne stalo: sumu, ktorá na váš účet naozaj prišla alebo z neho odišla. Marža banky skončí na účte `Foreign exchange gains (losses)` bez akejkoľvek práce navyše. Samostatný poplatok uvedený na výpise je samostatná platba, alebo druhý riadok tej istej platby, na účet bankových poplatkov.

## Účtovné zápisy a nároky na výdavky

Tieto dva doklady majú vlastné pole `Currency`. Vyberte cudziu menu a všetky sumy na doklade budú v nej, prepočítané kurzom, ktorý je na doklade v poli `Exchange rate`.

## Zásoby a dlhodobý majetok kúpené v cudzej mene

Zásoby a dlhodobý majetok sa vždy vedú v domácej mene. Zahraničná nákupná faktúra sa prepočíta vlastným výmenným kurzom a táto hodnota v domácej mene sa stane obstarávacou cenou položky. Neskôr sa nepreceňuje. Dbajte na to, aby bol výmenný kurz na takejto faktúre správny, lebo určuje vašu obstarávaciu cenu.

## Tlač zahraničnej faktúry so súčtom v domácej mene

Na predajnej faktúre zahraničnému zákazníkovi zaškrtnite `Total amount in base currency`, ak chcete vytlačiť súčet aj vo vlastnej mene. Niektoré daňové úrady to vyžadujú.

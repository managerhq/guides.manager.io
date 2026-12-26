---
title: "Tikrosios įmonės paruošimas"
navTitle: "Paruošimo kontrolinis sąrašas"
description: "Kontrolinis sąrašas tikrai įmonei paruošti programoje Manager – tokia tvarka, kad kuo mažiau tektų perdaryti."
sourceHash: "f716d3b98d47"
---
Pereikite šį sąrašą vieną kartą. Dauguma žingsnių užtrunka minutę. Prie kiekvieno yra nuoroda į jį paaiškinantį vadovą.

## Prieš ką nors įvesdami

| Žingsnis | Kur | Vadovas |
|---|---|---|
| Įveskite įmonės pavadinimą, adresą ir logotipą | `Settings` → `Business Details` | [Diegimas ir įmonės kūrimas](/start/install/) |
| Nustatykite pagrindinę valiutą | `Settings` → `Currencies` → `Base Currency` | [Valiutų nustatymas](/currencies/setup/) |
| Nustatykite datos ir skaičių formatus | `Settings` → `Date & Number Format` | |
| Įjunkite reikalingus skirtukus | `Customize` | [Pasirinkite skirtukus](/start/tabs/) |
| Įdiekite savo šalies mokesčių nustatymus, jei tokie yra | `Extensions` viršutinėje juostoje | [Plėtiniai](/customize/extensions/) |

## Sukurkite pagrindą

| Žingsnis | Kur | Vadovas |
|---|---|---|
| Sukurkite pajamų ir išlaidų sąskaitas | `Settings` → `Chart of Accounts` | [Sąskaitų planas](/accountants/chart-of-accounts/) |
| Sukurkite mokesčių kodus, jei mokestį skaičiuojate klientams arba jį atskaitote | `Settings` → `Tax Codes` | [Mokesčių kodai](/tax/tax-codes/) |
| Pridėkite banko ir grynųjų pinigų sąskaitas | `Bank and Cash Accounts` | [Banko ir grynųjų pinigų sąskaitos](/banking/bank-accounts/) |
| Pridėkite savininkus | `Capital Accounts` | [Kapitalo sąskaitos](/assets/capital-accounts/) |
| Pridėkite klientus ir tiekėjus | `Customers`, `Suppliers` | [Klientai](/sales/customers/), [Tiekėjai](/purchases/suppliers/) |
| Pridėkite atsargų prekes, jei laikote atsargas | `Inventory Items` | [Atsargų pagrindai](/inventory/basics/) |
| Pridėkite darbuotojus ir algalapio įrašus, jei turite darbuotojų | `Employees`, `Settings` → `Payslip Items` | [Darbuotojai](/payroll/employees/) |
| Pridėkite ilgalaikį turtą | `Fixed Assets` | [Ilgalaikis turtas](/assets/fixed-assets/) |

## Perkelkite pradinę būklę

Praleiskite šią dalį, jei įmonė visiškai nauja.

Pasirinkite pradžios datą, paprastai pirmąją finansinių metų arba mėnesio dieną. Tada įveskite, ką įmonė turėjo ir kiek buvo skolinga dieną prieš tai.

| Žingsnis | Kur |
|---|---|
| Banko likučiai | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Neapmokėtos klientų sąskaitos faktūros | Kiekvieną įveskite skirtuke `Sales Invoices` su pirmine jos data |
| Neapmokėtos tiekėjų sąskaitos faktūros | Kiekvieną įveskite skirtuke `Purchase Invoices` su pirmine jos data |
| Atsargų kiekiai ir savikaina | `Settings` → `Starting Balances` → `Inventory Items` |
| Ilgalaikis turtas: įsigijimo savikaina ir iki šiol sukauptas nusidėvėjimas | `Settings` → `Starting Balances` → `Fixed Assets` |
| Paskolos, savininkų likučiai ir kitos balanso sąskaitos | `Settings` → `Starting Balances` |

Išsamias instrukcijas rasite vadove [Pradiniai likučiai](/accountants/starting-balances/).

## Sutvarkykite dokumentų išvaizdą

| Žingsnis | Kur | Vadovas |
|---|---|---|
| Įjunkite automatinį sąskaitų faktūrų numeravimą ir numatytuosius apmokėjimo terminus | `Form Defaults` skirtuke `Sales Invoices` | [Sąrašai ir masiniai įrankiai](/customize/lists-and-bulk-tools/) |
| Pridėkite prie sąskaitų faktūrų mokėjimo nurodymus | `Settings` → `Footers` | [Temos ir poraštės](/customize/themes-and-footers/) |
| Nustatykite el. paštą | `Settings` → `Email Settings` | [El. paštas](/customize/email/) |

## Apsaugokite savo darbą

| Žingsnis | Vadovas |
|---|---|
| Padarykite atsarginę kopiją ir nuspręskite, kaip dažnai ją darysite | [Atsarginės kopijos ir atkūrimas](/admin/backup/) |
| Serverio arba debesijos leidime pridėkite naudotojus ir nustatykite, ką kiekvienas gali daryti | [Naudotojai ir teisės](/admin/users-and-permissions/) |

## Patikrinkite

Atidarykite skirtuką `Summary`.

- Ar `Cash & cash equivalents` lygu visų jūsų tikrųjų banko likučių pradžios dieną sumai, pridėjus arba atėmus tai, ką įvedėte nuo tada?
- Ar `Accounts receivable` ir `Accounts payable` atitinka tai, kiek jums skolingi klientai ir kiek jūs skolingi tiekėjams?
- Ar yra eilutė `Suspense`? Jei taip, spustelėkite ją ir sutvarkykite tai, kas joje yra. Žr. [Tranzitinė sąskaita](/accountants/suspense/).

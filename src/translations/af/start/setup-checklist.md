---
title: "Stel regtig op"
navTitle: "Opstellingskontrolelys"
description: "'n Kontrolelys om 'n werklike besigheid in Manager op te stel, in die volgorde wat die minste oordoenwerk veroorsaak."
sourceHash: "f716d3b98d47"
---
Werk een keer deur hierdie lys. Die meeste stappe neem 'n minuut. Elkeen skakel na die gids wat dit verduidelik.

## Voordat jy enigiets invoer

| Stap | Waar | Gids |
|---|---|---|
| Voer die besigheid se naam, adres en logo in | `Settings` → `Business Details` | [Installeer en skep 'n besigheid](/start/install/) |
| Stel die basisgeldeenheid | `Settings` → `Currencies` → `Base Currency` | [Stel geldeenhede op](/currencies/setup/) |
| Stel datum- en getalformate | `Settings` → `Date & Number Format` | |
| Skakel die oortjies aan wat jy nodig het | `Customize` | [Kies jou oortjies](/start/tabs/) |
| Installeer jou land se belastingopstelling, as daar een bestaan | `Extensions` op die boonste balk | [Uitbreidings](/customize/extensions/) |

## Bou die raamwerk

| Stap | Waar | Gids |
|---|---|---|
| Skep inkomste- en uitgawerekeninge | `Settings` → `Chart of Accounts` | [Tabel van rekeninge](/accountants/chart-of-accounts/) |
| Skep belastingkodes, as jy belasting hef of terugeis | `Settings` → `Tax Codes` | [Belastingkodes](/tax/tax-codes/) |
| Voeg bank- en kontantrekeninge by | `Bank and Cash Accounts` | [Bank- en kontantrekeninge](/banking/bank-accounts/) |
| Voeg die eienaars by | `Capital Accounts` | [Kapitaalrekeninge](/assets/capital-accounts/) |
| Voeg kliënte en verskaffers by | `Customers`, `Suppliers` | [Kliënte](/sales/customers/), [Verskaffers](/purchases/suppliers/) |
| Voeg voorraaditems by, as jy voorraad hou | `Inventory Items` | [Grondbeginsels van voorraad](/inventory/basics/) |
| Voeg werknemers en betaalstrokie-items by, as jy personeel het | `Employees`, `Settings` → `Payslip Items` | [Werknemers](/payroll/employees/) |
| Voeg vaste bates by | `Fixed Assets` | [Vaste bates](/assets/fixed-assets/) |

## Bring jou openingsposisie in

Slaan dit oor as die besigheid splinternuut is.

Kies 'n begindatum, gewoonlik die eerste dag van 'n finansiële jaar of van 'n maand. Voer dan in wat die besigheid op die dag daarvoor gehad en geskuld het.

| Stap | Waar |
|---|---|
| Banksaldo's | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Onbetaalde kliëntefakture | Voer elkeen in `Sales Invoices` in met sy oorspronklike datum |
| Onbetaalde verskaffersfakture | Voer elkeen in `Purchase Invoices` in met sy oorspronklike datum |
| Voorraadhoeveelhede en -koste | `Settings` → `Starting Balances` → `Inventory Items` |
| Vaste bates: koste en waardevermindering tot dusver | `Settings` → `Starting Balances` → `Fixed Assets` |
| Lenings, eienaars se saldo's en ander balansstaatrekeninge | `Settings` → `Starting Balances` |

Volledige instruksies is in [Beginsaldo's](/accountants/starting-balances/).

## Laat dokumente reg lyk

| Stap | Waar | Gids |
|---|---|---|
| Skakel outomatiese faktuurnommers en verstek-betalingsterme aan | `Form Defaults` op die oortjie `Sales Invoices` | [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/) |
| Voeg betalingsinstruksies by fakture | `Settings` → `Footers` | [Temas en voetskrifte](/customize/themes-and-footers/) |
| Stel e-pos op | `Settings` → `Email Settings` | [E-pos](/customize/email/) |

## Beskerm jou werk

| Stap | Gids |
|---|---|
| Maak 'n rugsteun, en besluit hoe gereeld jy een gaan maak | [Rugsteun en herstel](/admin/backup/) |
| Voeg in die bediener- of wolk-edisie gebruikers by en stel wat elkeen mag doen | [Gebruikers en toestemmings](/admin/users-and-permissions/) |

## Gaan dit na

Maak die oortjie `Summary` oop.

- Is `Cash & cash equivalents` gelyk aan die totaal van jou werklike banksaldo's op die begindatum, plus of minus wat jy sedertdien ingevoer het?
- Stem `Accounts receivable` en `Accounts payable` ooreen met wat kliënte jou skuld en wat jy verskaffers skuld?
- Is daar 'n lyn `Suspense`? Indien wel, klik daarop en maak reg wat daarin is. Sien [Die Opskort-rekening](/accountants/suspense/).

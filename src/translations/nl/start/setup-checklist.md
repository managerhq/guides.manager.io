---
title: "Inrichten voor het echte werk"
navTitle: "Checklist voor de inrichting"
description: "Een checklist om een echt bedrijf in Manager in te richten, in de volgorde waarbij je het minst hoeft over te doen."
sourceHash: "f716d3b98d47"
---
Loop deze lijst één keer door. De meeste stappen kosten een minuut. Bij elke stap staat een link naar de handleiding die hem uitlegt.

## Voordat je iets invoert

| Stap | Waar | Handleiding |
|---|---|---|
| Vul de naam, het adres en het logo van het bedrijf in | `Settings` → `Business Details` | [Installeren en een bedrijf aanmaken](/start/install/) |
| Stel de basisvaluta in | `Settings` → `Currencies` → `Base Currency` | [Valuta instellen](/currencies/setup/) |
| Stel de datum- en getalnotatie in | `Settings` → `Date & Number Format` | |
| Zet de tabbladen aan die je nodig hebt | `Customize` | [Kies je tabbladen](/start/tabs/) |
| Installeer de belastinginstellingen voor jouw land, als die bestaan | `Extensions` in de bovenste balk | [Uitbreidingen](/customize/extensions/) |

## Het raamwerk opzetten

| Stap | Waar | Handleiding |
|---|---|---|
| Maak opbrengsten- en kostenrekeningen aan | `Settings` → `Chart of Accounts` | [Rekeningschema](/accountants/chart-of-accounts/) |
| Maak btw-tarieven aan, als je belasting berekent of terugvraagt | `Settings` → `Tax Codes` | [Btw-tarieven](/tax/tax-codes/) |
| Voeg bank- en kasrekeningen toe | `Bank and Cash Accounts` | [Bank- en kasrekeningen](/banking/bank-accounts/) |
| Voeg de eigenaren toe | `Capital Accounts` | [Kapitaalrekeningen](/assets/capital-accounts/) |
| Voeg klanten en leveranciers toe | `Customers`, `Suppliers` | [Klanten](/sales/customers/), [Leveranciers](/purchases/suppliers/) |
| Voeg voorraadartikelen toe, als je voorraad houdt | `Inventory Items` | [Basisprincipes van voorraad](/inventory/basics/) |
| Voeg werknemers en loonstrookitems toe, als je personeel hebt | `Employees`, `Settings` → `Payslip Items` | [Werknemers](/payroll/employees/) |
| Voeg vaste activa toe | `Fixed Assets` | [Vaste activa](/assets/fixed-assets/) |

## Je beginpositie invoeren

Sla dit over als het bedrijf gloednieuw is.

Kies een begindatum, meestal de eerste dag van een boekjaar of van een maand. Voer daarna in wat het bedrijf op de dag daarvoor bezat en schuldig was.

| Stap | Waar |
|---|---|
| Banksaldi | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Onbetaalde facturen aan klanten | Voer elke factuur in bij `Sales Invoices`, met de oorspronkelijke datum |
| Onbetaalde facturen van leveranciers | Voer elke factuur in bij `Purchase Invoices`, met de oorspronkelijke datum |
| Voorraadaantallen en kostprijs | `Settings` → `Starting Balances` → `Inventory Items` |
| Vaste activa: aanschafwaarde en afschrijving tot nu toe | `Settings` → `Starting Balances` → `Fixed Assets` |
| Leningen, saldi van de eigenaren en andere balansrekeningen | `Settings` → `Starting Balances` |

De volledige instructies staan in [Beginsaldi](/accountants/starting-balances/).

## Documenten er goed uit laten zien

| Stap | Waar | Handleiding |
|---|---|---|
| Zet automatische factuurnummers en standaardbetalingstermijnen aan | `Form Defaults` op het tabblad `Sales Invoices` | [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/) |
| Zet betaalinstructies op je facturen | `Settings` → `Footers` | [Sjablonen en voetteksten](/customize/themes-and-footers/) |
| Stel e-mail in | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Je werk beschermen

| Stap | Handleiding |
|---|---|
| Maak een back-up en bepaal hoe vaak je er een gaat maken | [Back-up maken en terugzetten](/admin/backup/) |
| Voeg in de server- of cloudeditie gebruikers toe en stel in wat ieder mag doen | [Gebruikers en rechten](/admin/users-and-permissions/) |

## Controleren

Open het tabblad `Summary`.

- Is `Cash & cash equivalents` gelijk aan het totaal van je echte banksaldi op de begindatum, plus of min wat je sindsdien hebt ingevoerd?
- Komen `Accounts receivable` en `Accounts payable` overeen met wat klanten jou schuldig zijn en wat jij leveranciers schuldig bent?
- Staat er een regel `Suspense`? Zo ja, klik erop en herstel wat erin staat. Zie [De Tussenrekening](/accountants/suspense/).

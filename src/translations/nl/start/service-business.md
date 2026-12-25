---
title: "Een dienstverlenende eenmanszaak inrichten"
navTitle: "Een dienstverlenende eenmanszaak"
description: "Een inrichting voor freelancers, consultants, vakmensen en andere zelfstandigen die hun tijd verkopen. Welke tabbladen je aanzet, welke rekeningen je aanmaakt en wat je weglaat."
sourceHash: "dbb04d141310"
---
Deze inrichting past bij je als je voor jezelf werkt en diensten verkoopt: een accountant, een advocaat, een consultant, een loodgieter, een timmerman, een reparateur, een ontwerper, een ontwikkelaar. Je houdt geen voorraad, hebt geen werknemers, betaalt dingen meestal op het moment dat je ze koopt en hebt geen vennoten.

Je wilt offertes maken, factureren, per opdracht tijd en kosten vastleggen, belasting berekenen als dat moet, en zien wat je hebt verdiend. Alles hieronder kost je ongeveer een half uur.

## 1. Maak het bedrijf aan

Maak het aan en vul je gegevens en logo in: zie [Installeren en een bedrijf aanmaken](/start/install/).

## 2. Zet de tabbladen aan

Klik op `Customize` en vink deze aan.

| Tabblad | Waarom |
|---|---|
| `Bank and Cash Accounts` | Elk bedrijf heeft ten minste één plek nodig waar het geld is, al is het je eigen broekzak |
| `Receipts`, `Payments` | Inkomend en uitgaand geld |
| `Customers`, `Sales Invoices` | Om klanten te factureren en te zien wie je nog moet betalen |
| `Capital Accounts` | Om vast te leggen welk geld je in het bedrijf stort en eruit opneemt |

Voeg deze alleen toe als ze voor jou van toepassing zijn.

| Tabblad of instelling | Voeg toe als |
|---|---|
| `Sales Quotes` | Klanten een offerte, prijsopgave of voorstel verwachten voordat je begint |
| `Billable Time` | Je per uur rekent. Zie [Factureerbare tijd en factureerbare kosten](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Je materialen of andere kosten voor een klant voorschiet en die doorberekent |
| `Expense Claims` | Je zakelijke kosten vaak met privégeld betaalt. Zie [Onkostendeclaraties](/purchases/expense-claims/) |
| `Inter Account Transfers` | Je meer dan één bank- of kasrekening hebt en daartussen geld overboekt |
| `Fixed Assets` | Je apparatuur, gereedschap of een voertuig bezit waarop je afschrijft. Zie [Vaste activa](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Je op rekening koopt en de facturen van leveranciers later betaalt |

Twijfel je over een tabblad, laat het dan uit. Je kunt het toevoegen op de dag dat je het nodig hebt.

## 3. Voeg je bankrekening toe

Voeg elke rekening toe die het bedrijf gebruikt: zie [Bank- en kasrekeningen](/banking/bank-accounts/). Een zakelijke creditcard en een kleine kas voeg je op dezelfde manier toe.

## 4. Maak je rekeningen aan

Ga naar `Settings` → `Chart of Accounts` en maak de opbrengsten- en kostenrekeningen aan die je nodig hebt. Houd de lijst kort.

| Soort | Voorbeelden |
|---|---|
| Opbrengsten | “Honoraria”, of “Werk op uurbasis” en “Werk tegen vaste prijs” als je die apart wilt zien. “Overige opbrengsten” voor wat er af en toe bij komt |
| Kosten | “Huur”, “Telefoon en internet”, “Reiskosten”, “Gereedschap en apparatuur”, “Verzekeringen”, “Advieskosten”, “Bankkosten” |

::: tip Sluit aan op je belastingaangifte
Kijk naar de kostencategorieën op de belastingaangifte die je als zelfstandige indient, en noem je kostenrekeningen daarnaar. Aan het eind van het jaar kun je de cijfers zo overnemen.
:::

De rekeningen die tabbladen nodig hebben, voegt Manager toe wanneer je het tabblad voor het eerst gebruikt: `Accounts receivable` bij je eerste factuur, `Billable time` bij je eerste tijdregistratie. Je kunt ze een andere naam geven, maar niet verwijderen zolang ze in gebruik zijn. Voor een enige eigenaar betekent `Retained earnings` gewoon de winst die je in het bedrijf hebt laten zitten. Je mag de rekening een andere naam geven, bijvoorbeeld “Eigen vermogen van de eigenaar”. Zie [Rekeningschema](/accountants/chart-of-accounts/).

## 5. Voeg jezelf toe als eigenaar

Open `Capital Accounts` en voeg één kapitaalrekening op je eigen naam toe. Geld dat je stort, is een ontvangst op die rekening. Geld dat je voor jezelf opneemt, is een betaling vanaf die rekening. Geen van beide is een opbrengst of een kostenpost. Zie [Kapitaalrekeningen](/assets/capital-accounts/).

## 6. Belasting, als je die berekent

Moet je over je diensten btw, sales tax of GST berekenen, maak dan vóór je eerste factuur de btw-tarieven aan onder `Settings` → `Tax Codes`: zie [Btw-tarieven](/tax/tax-codes/). Kijk eerst bij `Extensions` in de bovenste balk of er een inrichting voor jouw land bestaat. Zijn je diensten niet belast, sla dit dan over; de belastingvelden zitten je dan niet in de weg.

## 7. Zorg dat facturen er goed uitzien

- Stel automatische factuurnummers en je gebruikelijke betalingstermijn in met `Form Defaults` op het tabblad `Sales Invoices`.
- Zet je bankgegevens en betaalinstructies in een voettekst: zie [Sjablonen en voetteksten](/customize/themes-and-footers/).
- Stel [e-mail](/customize/email/) in, zodat je facturen vanuit Manager kunt versturen.

## Van dag tot dag

| Wat er gebeurt | Wat je vastlegt |
|---|---|
| Een klant vraagt om een prijs | Een verkoopofferte. Als de klant akkoord gaat, maak je met `Copy to` de factuur |
| Je werkt per uur | Factureerbare tijd, terwijl je bezig bent. Factureer die wanneer je de klant een rekening stuurt |
| Je rondt een opdracht af | Een verkoopfactuur |
| De klant betaalt | Een ontvangst op de factuur. Zie [Betaald krijgen](/sales/getting-paid/) |
| Je koopt iets voor het bedrijf vanaf de zakelijke rekening | Een betaling, op de kostenrekening |
| Je koopt iets voor het bedrijf met je eigen geld | Een onkostendeclaratie met jezelf bij `Paid by` |
| Je koopt materialen voor de opdracht van één klant | Een betaling op `Billable expenses`, met de klant gekozen |
| Je neemt geld op voor jezelf | Een betaling op je kapitaalrekening |

## Houd het eenvoudig

- Als elke klant ter plekke betaalt en niemand een factuur nodig heeft, kun je `Customers` en `Sales Invoices` weglaten en elke verkoop als ontvangst vastleggen.
- Begin je halverwege een jaar, of stap je over van andere software, voer dan je beginpositie in: zie [Inrichten voor het echte werk](/start/setup-checklist/).
- Weet je niet zeker hoe iets zich zal gedragen? Probeer het eerst in een [testbedrijf](/start/practice-business/).

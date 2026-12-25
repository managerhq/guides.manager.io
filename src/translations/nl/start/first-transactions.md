---
title: "Je eerste transacties"
description: "Een rondleiding van een half uur. Voeg een bankrekening toe, leg een betaling en een ontvangst vast, factureer een klant, krijg betaald en lees het resultaat af op het tabblad Overzicht."
sourceHash: "a1d2e2c4a81c"
---
In deze rondleiding doorloop je met een nieuw, leeg bedrijf de dingen die de meeste bedrijven elke week doen. Gebruik gerust een testbedrijf: maak er vanuit het scherm `Businesses` een aan met de naam “Oefenen” en verwijder het na afloop. Zie [Oefenen in een testbedrijf](/start/practice-business/).

## 1. Zet de tabbladen aan

Klik op `Customize` en vink `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` en `Sales Invoices` aan. Klik op `Update`.

## 2. Voeg een bankrekening toe

1. Open `Bank and Cash Accounts` en klik op `New Bank or Cash Account`.
2. Typ in `Name` hoe je de rekening noemt, bijvoorbeeld “Zakelijke betaalrekening”.
3. Klik op `Create`.

De rekening begint op nul. Staat er op je echte rekening al geld, dan geef je dat aan Manager door onder `Settings` → `Starting Balances`. Zie [Beginsaldi](/accountants/starting-balances/). Laat het saldo voor deze rondleiding op nul staan.

Kijk nu op het tabblad `Summary`. Onder `Assets` is een nieuwe regel verschenen: `Cash & cash equivalents`. Manager heeft die rekening voor je toegevoegd.

## 3. Leg het geld vast dat de eigenaar heeft ingebracht

Van een lege rekening kun je niets uitgeven, dus leg eerst het geld van de eigenaar vast.

1. Zet met `Customize` het tabblad `Capital Accounts` aan, open het, klik op `New Capital Account`, vul de naam van de eigenaar in en klik op `Create`.
2. Open `Receipts` en klik op `New Receipt`.
3. Stel de `Date` in. Kies je bankrekening bij `Received in`.
4. Kies op de eerste regel bij `Account` de optie `Capital Accounts` en kies daarna de eigenaar.
5. Vul 5,000 in als bedrag. Klik op `Create`.

Op `Summary` staat `Cash & cash equivalents` nu op 5,000.00, en `Capital Accounts` onder `Equity` ook. De winst is nog steeds nul: het geld van de eigenaar is geen opbrengst.

## 4. Maak een kostenrekening aan en betaal een rekening

Manager wordt niet geleverd met een lijst van opbrengsten- en kostenrekeningen. Je maakt zelf de rekeningen aan die je bedrijf nodig heeft.

1. Ga naar `Settings` → `Chart of Accounts`.
2. Klik aan de kant van `Profit and Loss Statement` op `New Account`.
3. Noem de rekening “Huur” en klik op `Create`. Doe hetzelfde voor “Verkopen” en “Kantoorbenodigdheden”.

Betaal nu de huur:

1. Open `Payments` en klik op `New Payment`.
2. Stel de `Date` in en kies de bankrekening bij `Paid from`.
3. Kies bij `Payee` de optie `Other` en typ de naam van de verhuurder.
4. Kies op de regel bij `Account` de rekening `Rent` en vul 800 in.
5. Klik op `Create`.

`Summary` toont nu `Rent` 800.00 onder de kosten, een nettoverlies van 800.00 en 4,200.00 op de bank.

## 5. Factureer een klant

1. Open `Customers`, klik op `New Customer`, vul een naam in en klik op `Create`.
2. Open `Sales Invoices` en klik op `New Sales Invoice`.
3. Stel de `Issue date` in en kies de klant bij `Customer`.
4. Typ op de regel een `Description`, kies bij `Account` de rekening `Sales`, vul bij `Qty` 1 in en bij `Unit price` 1,500.
5. Klik op `Create`.

Je ziet de factuur nu zoals de klant die te zien krijgt. Gebruik `Print`, `PDF` of `Email` om de factuur te versturen.

Controleer `Summary`: `Accounts receivable` staat op 1,500.00 en `Sales` op 1,500.00. Je hebt een winst van 700.00 en het banksaldo is niet veranderd. De verkoop telt vanaf de factuurdatum, of je nu betaald bent of niet.

In de lijst `Sales Invoices` staat bij de factuur 1,500.00 onder `Balance due`.

## 6. Krijg betaald

1. Open de factuur met `View`.
2. Klik op `Copy to` en daarna op `New Receipt`.
3. Manager vult de klant, de rekening `Accounts receivable`, de factuur en het nog openstaande bedrag in. Kies de bankrekening bij `Received in` en stel de `Date` in.
4. Klik op `Create`.

De status van de factuur is nu `Paid in full`. Op `Summary` staat `Accounts receivable` weer op nul en staat er 5,700.00 op de bank. De winst is nog steeds 700.00, want door de betaling is alleen het ene actief (een vordering op je klant) omgezet in het andere (geld).

## 7. Lees het resultaat af

Je tabblad `Summary` hoort dit te tonen:

| Balans | | Winst- en Verliesrekening | |
|---|--:|---|--:|
| Liquide Middelen | 5,700.00 | Verkopen | 1,500.00 |
| Kapitaalrekeningen | 5,000.00 | Huur | 800.00 |
| Niet uitgekeerde winst | 700.00 | Nettowinst (verlies) | 700.00 |

`Retained earnings` is de naam die Manager geeft aan winst die in het bedrijf is gebleven. Die post is altijd gelijk aan alle winst tot nu toe, en daardoor is de balans in evenwicht: 5,700 aan activa, 5,000 van de eigenaar plus 700 verdiend.

Klik op een van de bedragen. Elk bedrag opent de transacties die erachter zitten.

## Wat je hebt geleerd

- Inkomend geld is een **ontvangst**. Uitgaand geld is een **betaling**. Voor elk van beide heb je een bank- of kasrekening nodig en een rekening die zegt waarvoor het geld was.
- Een **verkoopfactuur** legt opbrengsten vast op de dag dat je factureert, en een schuld van de klant aan jou. Een **ontvangst** op `Accounts receivable` lost die schuld af.
- Sommige rekeningen worden door Manager aangemaakt. Opbrengsten- en kostenrekeningen maak je zelf aan.
- `Summary` toont altijd de actuele stand. Er hoeft niets te worden doorgeboekt of afgesloten.

## Hoe nu verder

- [Inrichten voor het echte werk](/start/setup-checklist/)
- [Bank- en kasrekeningen](/banking/bank-accounts/)
- [Verkoopfacturen](/sales/sales-invoices/)
- [Boekhouden in tien minuten](/concepts/the-big-picture/), als de woorden hierboven nieuw voor je waren

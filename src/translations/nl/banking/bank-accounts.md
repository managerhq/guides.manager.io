---
title: "Bank- en kasrekeningen"
description: "Voeg je bankrekeningen, kassa's en creditcards toe en begrijp de saldi die Manager voor elk daarvan toont."
sourceHash: "cf1b30d7cb99"
---
Een bank- of kasrekening in Manager is elke plek waar het bedrijf geld bewaart: een betaalrekening, een spaarrekening, een kassa, een kleine kas, een betaaldienst zoals PayPal of een creditcard. Manager behandelt ze allemaal op dezelfde manier.

Zet het tabblad `Bank and Cash Accounts` aan via `Customize` als je dat nog niet hebt gedaan.

## Een rekening toevoegen

1. Open `Bank and Cash Accounts` en klik op `New Bank or Cash Account`.
2. Vul het formulier in en klik op `Create`.

| Veld | Wat je invult |
|---|---|
| `Name` | Hoe je de rekening noemt, bijvoorbeeld “ANZ zakelijke rekening” of “Winkelkassa” |
| `Code` | Optionele korte code |
| `Currency` | Alleen zichtbaar als je vreemde valuta hebt. Laat leeg voor je basisvaluta |
| `Division` | Alleen zichtbaar als je divisies gebruikt |
| `Control account` | Alleen zichtbaar als je eigen controlerekeningen voor bankrekeningen hebt aangemaakt. Gebruik dit veld om een creditcard als schuld te tonen: zie [Controlerekeningen](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Vink aan om het IBAN vast te leggen |
| `Can have pending transactions` | Vink aan voor rekeningen waarbij je een betaling kunt vastleggen voordat de bank die verwerkt. Hieronder uitgelegd |
| `Credit limit` | Vink aan om een limiet voor roodstand of een kaartlimiet vast te leggen |
| `Inactive` | Verbergt een opgeheven rekening in de lijsten |

Een nieuwe rekening heeft een saldo van nul. Het geld dat er al op staat, voer je in via `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Zie [Beginsaldi](/accountants/starting-balances/).

::: note Voeg alleen rekeningen toe die van het bedrijf zijn
Voeg geen privébankrekening of privékaart toe die je alleen af en toe voor het bedrijf gebruikt. Leg wat je ermee hebt gekocht vast als [onkostendeclaratie](/purchases/expense-claims/).
:::

Als je je eerste rekening toevoegt, komen er twee rekeningen in je rekeningschema bij: `Cash & cash equivalents`, die op de balans al je bank- en kasrekeningen bij elkaar optelt, en `Inter Account Transfers`, uitgelegd in [Overboekingen tussen rekeningen](/banking/transfers/).

## Geld erin, geld eruit

Op drie tabbladen leg je de mutaties op een bank- of kasrekening vast:

| Tabblad | Wat je er vastlegt |
|---|---|
| `Receipts` | Ontvangen geld |
| `Payments` | Betaald geld |
| `Inter Account Transfers` | Geld dat je van een van je rekeningen naar een andere overboekt |

Zie [Ontvangsten en betalingen](/banking/receipts-and-payments/).

## De kolommen

| Kolom | Betekenis |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Geïmporteerde transacties die nog een rekening moeten krijgen. Klik op het aantal om ze af te handelen |
| `Cleared balance` | Het totaal van de transacties die de bank heeft verwerkt. Dit hoort gelijk te zijn aan je bankafschrift |
| `Pending deposits` | Geld dat je als ontvangen hebt vastgelegd, maar dat de bank nog niet heeft verwerkt |
| `Pending withdrawals` | Betalingen die je hebt vastgelegd, maar die de bank nog niet heeft verwerkt |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Wat er op de rekening staat zodra alles is verwerkt. Dit is het saldo in je boekhouding |
| `Last Bank Reconciliation` | De datum van de laatste afstemming van de rekening |

Met `Edit columns` kies je welke kolommen je ziet.

## Lopend en verwerkt

Sommige transacties hebben tijd nodig. Je schrijft op de 28e een cheque uit en de leverancier int hem op de 4e. Je ontvangt op vrijdag kaartbetalingen en het geld staat op maandag op je rekening.

Als `Can have pending transactions` bij de rekening is aangevinkt, heeft elke ontvangst, betaling en overboeking voor die rekening een veld `Cleared`, waarin je aangeeft wanneer de bank de transactie heeft verwerkt:

| Keuze | Betekenis |
|---|---|
| `On the same date` | De bank heeft de transactie op de transactiedatum verwerkt |
| `On a later date` | Vul de datum in waarop de transactie op het bankafschrift stond. Laat de datum leeg zolang je nog wacht: de transactie is dan `Pending` |

In je boekhouding telt de transactie mee vanaf haar eigen datum. Voor de vergelijking met het bankafschrift telt ze mee vanaf de datum waarop de bank haar heeft verwerkt. Dat verschil zorgt ervoor dat [bankafstemming](/banking/reconciliation/) werkt.

Laat `Can have pending transactions` bij een kassa uitgevinkt. Contant geld is nooit lopend. Je kunt het ook uitgevinkt laten bij een bankrekening die je uitsluitend vult door afschriften te importeren: geïmporteerde transacties zijn altijd op hun eigen datum verwerkt.

### Als een lopende transactie is verwerkt

Klik op het tabblad `Bank and Cash Accounts` bij de rekening op het bedrag onder `Pending deposits` of `Pending withdrawals`. Manager toont de transacties die nog openstaan. Klik op `Edit` bij de transactie die bij de bank is aangekomen en vul de datum van het afschrift in.

## Kasrekeningen

Maak een kasrekening aan voor elke plek waar je contant geld bewaart: “Winkelkassa”, “Kleine kas”. Leg contante verkopen vast als ontvangsten in de kassa, en het afstorten van de kasopbrengst als een interne overboeking van de kassa naar de bankrekening.

Tel het contante geld regelmatig en vergelijk het met het saldo in Manager. Is er een verschil, leg dan een betaling (kastekort) of een ontvangst (kasoverschot) vast op een rekening zoals “Kasverschillen”.

## Creditcards

Een creditcard van het bedrijf is een bankrekening met een negatief saldo. Aankopen zijn betalingen vanaf de kaart, dus het saldo daalt. Terugbetalingen en het aflossen van de creditcardafrekening brengen het weer omhoog.

1. Voeg de kaart toe als bankrekening. Vink `Credit limit` aan om de limiet van de kaart vast te leggen.
2. Leg elke aankoop vast als een betaling vanaf de kaart.
3. Leg het betalen van de creditcardafrekening vast als een interne overboeking van je bankrekening naar de kaart.

Had je al een schuld op de kaart toen je met Manager begon, voer het beginsaldo dan in als een negatief bedrag.

Je kunt de kaart op twee manieren op de balans tonen. Beide zijn juist.

| Waar de kaart staat | Hoe | Handig om |
|---|---|---|
| Binnen `Cash & cash equivalents`, als aftrekpost | Doe niets. Dit is de standaard | In één oogopslag te zien hoeveel geld je overhoudt als de kaart is afgelost |
| Als schuld | Maak onder het vreemd vermogen een eigen controlerekening voor bankrekeningen aan, bijvoorbeeld met de naam “Creditcards”, en kies die bij de kaart in `Control account`. Zie [Controlerekeningen](/accountants/control-accounts/) | Apart te zien wat je hebt en wat je verschuldigd bent. Beter als je de kaart niet elke maand volledig aflost |

Op het tabblad `Bank and Cash Accounts` is het saldo van de kaart in beide gevallen negatief. Onder het vreemd vermogen op het tabblad `Summary` staat hetzelfde saldo als een positief verschuldigd bedrag.

## Afschriften importeren in plaats van typen

Als je bij je bank afschriften kunt downloaden, kun je die importeren en de regels categoriseren, in plaats van elke ontvangst en betaling met de hand in te voeren. Zie [Bankafschriften importeren](/banking/import-bank-statements/).

---
title: "Hoe Manager de boekhouding voor je bijhoudt"
navTitle: "Hoe Manager de boekhouding bijhoudt"
description: "Je legt wat er is gebeurd vast als ontvangst, betaling of factuur. Manager maakt er een dubbele boeking van. Zo hangen die twee samen."
sourceHash: "1e9c951303ec"
---
Oudere boekhoudsystemen, en de meeste leerboeken, beginnen bij het journaal: je schrijft een journaalpost en boekt die daarna door naar het grootboek. Manager werkt andersom. Je legt vast **wat er is gebeurd**, met het soort document dat een bedrijf toch al heeft, en Manager leidt de boeking daaruit af.

## Je legt documenten vast

| Wat er is gebeurd | Wat je in Manager invoert | Tabblad |
|---|---|---|
| Er is geld binnengekomen op een bank- of kasrekening | Een ontvangst | `Receipts` |
| Er is geld van een bank- of kasrekening af gegaan | Een betaling | `Payments` |
| Je hebt geld tussen je eigen rekeningen overgeboekt | Een interne overboeking | `Inter Account Transfers` |
| Je hebt een klant gefactureerd die later betaalt | Een verkoopfactuur | `Sales Invoices` |
| Een leverancier heeft je gefactureerd en je betaalt later | Een inkoopfactuur | `Purchase Invoices` |
| Je hebt een klant geld teruggegeven of verlaagd wat de klant je schuldig is | Een creditnota | `Credit Notes` |
| Een leverancier heeft verlaagd wat je schuldig bent | Een debetnota | `Debit Notes` |
| Iemand heeft zakelijke kosten uit eigen zak betaald | Een onkostendeclaratie | `Expense Claims` |
| Je hebt het loon van een werknemer berekend | Een loonstrook | `Payslips` |
| Alles wat nergens anders past | Een memoriaalboeking | `Journal Entries` |

Elk tabblad zet je pas aan wanneer je het nodig hebt. Een bedrijf dat contant verkoopt en geen voorraad heeft, gebruikt misschien `Bank and Cash Accounts`, `Receipts` en `Payments` en verder niets. Zie [Kies je tabbladen](/start/tabs/).

## Manager maakt de boekingen

Elk document heeft een vast patroon. Een paar voorbeelden, elk voor een bedrag van 100 zonder belasting:

**Een betaling voor huur vanaf de bankrekening**

| Rekening | Debet | Credit |
|---|--:|--:|
| Huur | 100.00 | |
| Liquide Middelen | | 100.00 |

**Een verkoopfactuur voor advieswerk**

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 100.00 | |
| Adviesopbrengsten | | 100.00 |

**Een ontvangst van die klant, die de factuur betaalt**

| Rekening | Debet | Credit |
|---|--:|--:|
| Liquide Middelen | 100.00 | |
| Debiteuren | | 100.00 |

Op de documenten heb je alleen gekozen “welke bankrekening”, “welke klant” en “welke opbrengsten- of kostenrekening”. De andere kant volgde uit het soort document.

De volledige lijst staat in [Wat elke transactie boekt](/reference/postings/).

## Het grootboek is altijd bijgewerkt

Manager slaat geen grootboekboekingen op. Het berekent ze uit je documenten, elke keer dat het een bedrag toont. Daar volgen drie handige dingen uit:

- **Er is geen stap “doorboeken”.** Een document werkt door in de rapporten zodra je het opslaat.
- **Bewerken herstelt alles.** Als je het bedrag, de datum of de rekening op een oude factuur wijzigt, is die wijziging in elk rapport te zien. Je hoeft niets tegen te boeken en opnieuw in te voeren.
- **Verwijderen haalt het echt weg.** Een verwijderd document laat geen spoor achter in de rekeningen.

Vanwege die vrijheid heeft Manager ook een [blokkeerdatum](/accountants/lock-date/): zodra een periode definitief is, blokkeer je die, zodat niemand er per ongeluk iets in verandert.

## Bekijk de boekingen achter elk getal

Op het tabblad `Summary` is elk saldo een link. Klik op het bedrag naast `Accounts receivable` en Manager toont wie het geld schuldig is. Klik op het saldo van een klant en je krijgt de facturen en ontvangsten waaruit het bestaat. Klik op het bedrag naast een kostenrekening en je ziet elke transactie op die rekening, met de kolommen `Debit` en `Credit`.

Als een getal er verkeerd uitziet, kom je er zo achter waarom: klik erop, en blijf klikken tot je bij het document bent.

## Rekeningen die je nooit hoeft aan te maken

Sommige rekeningen verschijnen vanzelf wanneer je een functie gaat gebruiken:

| Als je dit toevoegt | Voegt Manager deze rekening toe |
|---|---|
| Een bank- of kasrekening | `Cash & cash equivalents` |
| Een klant | `Accounts receivable` |
| Een leverancier | `Accounts payable` |
| Een voorraadartikel | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Een werknemer | `Employee clearing account` |
| Een vast actief | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Een btw-tarief | `Tax payable` |

Elk daarvan is één regel op de balans waarin veel kleinere saldi zijn opgeteld. `Accounts receivable` is het totaal dat alle klanten samen schuldig zijn; het bedrag per klant staat op het tabblad `Customers`. Accountants noemen dit **controlerekeningen**. Je kunt ze een andere naam geven en je kunt ze splitsen, maar je kunt ze niet verwijderen zolang de functie in gebruik is. Meer hierover in [Controlerekeningen](/accountants/control-accounts/).

De opbrengsten- en kostenrekeningen richt je zelf in. Zie [Rekeningschema](/accountants/chart-of-accounts/).

## Als Manager niet weet waar iets thuishoort

Als je een regel opslaat zonder een rekening te kiezen, komt het bedrag op een rekening met de naam `Suspense`. Die verschijnt alleen op het tabblad `Summary` als er iets op staat. Behandel die rekening als een takenlijst: klik op het saldo, open elke transactie en kies de juiste rekening. In een afgeronde boekhouding heeft `Suspense` geen saldo. Zie [De Tussenrekening](/accountants/suspense/).

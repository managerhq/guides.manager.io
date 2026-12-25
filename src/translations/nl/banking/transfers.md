---
title: "Overboekingen tussen rekeningen"
description: "Boek geld over tussen je eigen bank- en kasrekeningen zonder dat het eruitziet als een opbrengst of als kosten."
sourceHash: "5e8de1d3eefe"
---
Als je geld van een van je rekeningen naar een andere overboekt, wordt het bedrijf daar niet rijker of armer van. Het mag niet op de ene rekening als opbrengst en op de andere als kosten verschijnen. Manager heeft er een eigen document voor: de interne overboeking.

Veelvoorkomende overboekingen:

- Het contante geld uit de kassa afstorten bij de bank
- De kleine kas aanvullen
- Geld naar een spaarrekening overboeken
- Een creditcard aflossen
- Geld overboeken tussen een rekening in vreemde valuta en je hoofdrekening

## Een overboeking vastleggen

Zet `Inter Account Transfers` aan via `Customize`. Open het tabblad en klik op `New Inter Account Transfer`.

| Veld | Wat je invult |
|---|---|
| `Date` | De dag waarop het geld is overgeboekt |
| `Reference` | Optioneel |
| `Description` | Optioneel |
| `Paid from` | De rekening waar het geld van af is gegaan |
| `Amount` | Hoeveel |
| `Received in` | De rekening waarop het geld is binnengekomen |

Als een van beide rekeningen lopende transacties kan hebben, heeft elke kant een eigen veld `Cleared`, want het geld kan op maandag bij de ene bank weggaan en op woensdag bij de andere aankomen.

Klik op `Create`. De ene rekening daalt en de andere stijgt met hetzelfde bedrag.

Een overboeking staat niet op de tabbladen `Receipts` of `Payments`. Je ziet haar op het tabblad `Inter Account Transfers` en bij de transacties van elk van de twee rekeningen.

Door een overboeking vast te leggen, verplaats je geen geld. Je moet de overboeking nog steeds bij de bank uitvoeren, of het contante geld wegbrengen.

## Overboekingen tussen valuta

Als de twee rekeningen in verschillende valuta zijn, verschijnt er naast `Received in` een tweede `Amount`. Vul in wat van de eerste rekening af is gegaan en wat op de tweede is binnengekomen. De wisselkoers die de bank je heeft gegeven, volgt uit de twee bedragen.

Als beide rekeningen in een vreemde valuta zijn, en niet in dezelfde, verschijnt er ook een veld `Exchange rate`, zodat Manager de overboeking in je basisvaluta kan waarderen. Zie [Transacties in vreemde valuta](/currencies/transactions/).

## Overboekingen en geïmporteerde bankafschriften

Als je voor beide rekeningen afschriften importeert, komt een overboeking twee keer binnen: als betaling op het afschrift van de ene rekening en als ontvangst op dat van de andere. Als je de ene als kosten en de andere als opbrengst zou categoriseren, zouden beide fout zijn.

Categoriseer beide op de rekening `Inter Account Transfers` en kies bij elk de andere bankrekening:

| Geïmporteerde regel | Rekening | Kies daarna |
|---|---|---|
| Betaling van 2,000 vanaf de hoofdrekening | `Inter Account Transfers` | Spaarrekening |
| Ontvangst van 2,000 op de spaarrekening | `Inter Account Transfers` | Hoofdrekening |

De twee heffen elkaar op. `Inter Account Transfers` is een verrekeningsrekening: het geld loopt erdoorheen en het saldo hoort op nul uit te komen.

Importeer je maar voor een van de twee rekeningen afschriften, leg de overboeking dan met de hand vast als interne overboeking en sla de geïmporteerde regel over. Anders krijgt de andere rekening haar kant nooit.

::: warning Een saldo op Interne Overboekingen
Als `Inter Account Transfers` op het tabblad `Summary` een saldo toont, ontbreekt één kant van een overboeking: er is een betaling op deze rekening gecategoriseerd en de bijbehorende ontvangst niet, of de bedragen verschillen. Klik op het saldo om de transacties te zien en zoek de transactie zonder tegenhanger.
:::

Een [bankregel](/banking/bank-rules/) kan dit voor je doen. Bijvoorbeeld: omschrijving bevat `TRANSFER TO SAVINGS`, rekening `Inter Account Transfers`.

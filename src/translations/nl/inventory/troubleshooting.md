---
title: "Voorraadproblemen en hoe je ze oplost"
navTitle: "Voorraadproblemen"
description: "Negatieve hoeveelheden, een kostprijs van de verkopen van nul, een saldo op Negatieve voorraad afboeking en hoeveelheden die nooit dalen."
sourceHash: "2d39c5898243"
---
De meeste voorraadproblemen hebben een van deze drie oorzaken: documenten die in de verkeerde volgorde zijn ingevoerd, het selectievakje “Fungeert tevens als”, of eenheidskosten die niet actueel zijn. Deze pagina geeft per symptoom de oplossing.

## Aanwezige hoeveelheid daalt nooit (of stijgt nooit)

**Symptoom.** Je verkoopt al maanden en `Qty on hand` is niet veranderd. `Qty to deliver` is groot.

**Oorzaak.** Op je verkoopfacturen is `Also acts as delivery note` niet aangevinkt en je voert geen pakbonnen in. Hetzelfde aan de inkoopkant: `Qty to receive` is groot omdat op inkoopfacturen `Also acts as goods receipt` niet is aangevinkt.

**Oplossing.**

1. Vink voor de toekomst het vakje aan in `Form Defaults` op de tabbladen `Sales Invoices` en `Purchase Invoices`.
2. Gebruik voor bestaande facturen `Batch Update` op die tabbladen om het vakje op alle facturen tegelijk aan te vinken. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## De kostprijs van de verkopen is nul, of de winst lijkt te hoog

**Symptoom.** `Inventory - cost` is nul of veel te laag. `Inventory Profit Margin` toont een marge van bijna 100%.

**Oorzaak.** De artikelen hebben geen eenheidskosten, of de eenheidskosten zijn niet actueel.

**Oplossing.** Voer `Inventory Cost Correction` uit: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, daarna `Apply Changes`. Zie [Kostprijs van de voorraad](/inventory/costing/).

## Aantal in eigendom of Aanwezige hoeveelheid is negatief

**Symptoom.** Een hoeveelheid is lager dan nul en staat in rood.

**Oorzaak.** Volgens je administratie heb je meer verkocht of geleverd dan je ooit hebt ingekocht of ontvangen. Manager laat dit toe, omdat de verkoop in de praktijk vaak vóór de inkoop wordt ingevoerd. Gebruikelijke redenen:

| Reden | Oplossing |
|---|---|
| De inkoop is nog niet ingevoerd | Voer hem in |
| De inkoop heeft een datum na de verkoop | Corrigeer de datum |
| De inkoop is onder een ander artikel ingevoerd | Bewerk de inkoop en kies het juiste artikel |
| Een verkoop is dubbel ingevoerd | Verwijder het duplicaat |
| Er was al voorraad voordat je Manager ging gebruiken | Voer een beginsaldo in voor het artikel |
| Eenheden komen niet overeen: per doos ingekocht, per stuk verkocht | Gebruik consequent één eenheid, of reken om met een productieorder |

Klik op de hoeveelheid om de transacties in datumvolgorde te zien en te vinden waar ze voor het eerst negatief werd.

::: note Contante verkoop van goederen die je nog niet hebt
Een ontvangst haalt de goederen altijd meteen van het schap. Als je een betaling aanneemt voor iets wat niet op voorraad is, wordt het artikel negatief, en er verschijnt niets in `Qty to deliver` om je eraan te herinneren dat de klant nog wacht. Houd zelf bij wat je nog moet leveren. Of leg de verkoop vast als een verkoopfactuur zonder `Also acts as delivery note`, met een ontvangst op die factuur: de goederen staan dan in `Qty to deliver` tot je ze overhandigt.
:::

## Een saldo op Negatieve voorraad afboeking

**Symptoom.** Een rekening met de naam `Negative inventory clearing` toont een saldo op het tabblad `Summary`.

**Wat het is.** Als het aantal in eigendom van een artikel nul of negatief is, ligt er niets op het schap dat `Inventory on hand` kan waarderen. Een kostenbedrag dat nog aan het artikel hangt, wordt dan in `Negative inventory clearing` getoond, zodat `Inventory on hand` altijd alleen de waarde toont van voorraad die werkelijk van jou is.

Een saldo daar betekent: deze artikelen hebben een aantal van nul of minder, en hun kosten zijn nog niet rechtgezet.

**Oplossing.**

1. Klik op het saldo. Manager toont de betrokken artikelen.
2. Pak de oorzaak aan: meestal een ontbrekende of te laat gedateerde inkoop, zoals in de tabel hierboven.
3. Klik op `Recalculate` om `Inventory Cost Correction` uit te voeren.

Zodra het artikel weer voorraad heeft en de kosten opnieuw zijn berekend, verdwijnt het saldo vanzelf.

Als er een klein bedrag overblijft voor een artikel dat je niet meer voert, staat op hetzelfde scherm een knop `New Journal Entry`. Die maakt een boeking klaar die de geselecteerde saldi overbrengt naar `Inventory - cost`.

## Totale kosten op het tabblad Voorraad Artikelen sluit niet aan op de balans

**Controleer.**

- `Negative inventory clearing`: bedragen daar zitten niet in `Inventory on hand`.
- Eigen controlerekeningen: artikelen die aan een andere controlerekening zijn toegewezen, staan op een andere regel van de balans.
- Datums: het tabblad toont de stand van vandaag; je balans kan voor een andere datum zijn.

`Reports` → `Inventory Value Summary` sluit per artikel de beginwaarde, de mutaties en de eindwaarde op elkaar aan.

## De gemiddelde kostprijs van een artikel lijkt niet te kloppen

Klik op `Total cost` of `Qty owned` van het artikel om elke transactie met het bijbehorende bedrag te zien.

| Wat je ziet | Betekenis |
|---|---|
| Een inkoop met een aantal en geen bedrag, of met een bedrag en geen aantal | Een regel die verkeerd is ingevoerd. Bewerk het document |
| Een inkoop in vreemde valuta met een vreemde waarde | De wisselkoers op die factuur is onjuist |
| Een inkoopfactuur met prijzen inclusief belasting en zonder btw-tarief | Er is belasting in de kostprijs terechtgekomen |
| Verkopen met sterk uiteenlopende eenheidskosten op dicht bij elkaar liggende datums | Eenheidskosten zijn met de hand ingevoerd, of er had al lang een correctie moeten plaatsvinden. Voer `Inventory Cost Correction` uit |

## Ik heb een oude inkoop gewijzigd en de kostprijs van de verkopen is niet veranderd

Eenheidskosten worden alleen bijgewerkt wanneer je `Inventory Cost Correction` uitvoert. Voer die uit.

Als de periode is geblokkeerd, worden de eenheidskosten daarin niet gewijzigd. Zie [Blokkeerdatum](/accountants/lock-date/).

## Ik kan een voorraadartikel niet verwijderen

Het wordt op ten minste één document gebruikt. Manager toont welke. Vink in plaats daarvan `Inactive` aan bij het artikel: het verdwijnt uit de lijsten en de geschiedenis blijft bewaard.

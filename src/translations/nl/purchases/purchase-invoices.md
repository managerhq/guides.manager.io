---
title: "Inkoopfacturen"
description: "Voer de facturen in die leveranciers je sturen, zodat de kosten op de juiste datum meetellen en je weet wat je verschuldigd bent."
sourceHash: "508da6b0f6c5"
---
Een inkoopfactuur is een factuur van een leverancier die je later betaalt. Je maakt haar niet zelf: dat doet de leverancier. Je voert haar in Manager in, zodat je boekhouding de kosten en de schuld laat zien.

::: note Ter plekke betaald? Je hebt geen inkoopfactuur nodig
Als je betaalt op het moment dat je koopt, is er geen schuld om vast te leggen. Voer in plaats daarvan een betaling in en kies op de regel de kostenrekening of het artikel: zie [De rekening kiezen](/banking/receipts-and-payments/#choosing-the-account). De uitzondering is een aankoop met bronbelasting: die moet een factuur zijn, ook als er meteen wordt betaald.
:::

Schakel `Suppliers` en `Purchase Invoices` in via `Customize`.

## Een inkoopfactuur invoeren

Open `Purchase Invoices` en klik op `New Purchase Invoice`.

| Veld | Wat je invult |
|---|---|
| `Issue date` | De datum die op de factuur van de leverancier staat |
| `Due date` | `Immediate`, `Net` een aantal dagen, of `By` een datum |
| `Reference` | Het factuurnummer van de leverancier |
| `Supplier` | Van wie de factuur komt |
| `Purchase Quote`, `Purchase Order` | Optionele koppelingen |
| `Description` | Optioneel |

De regels:

| Kolom | Wat je invult |
|---|---|
| `Item` | Een voorraadartikel of niet-voorraadartikel, als je die gebruikt. Niet-voorraadartikelen werken ook voor inkopen: geef er een voor iets wat je regelmatig koopt een inkooprekening en een prijs onder `Settings` → `Non-inventory Items`, dan wordt de regel ingevuld zodra je het artikel kiest |
| `Account` | Wat de aankoop was: een kostenrekening, of een actiefpost zoals `Fixed assets, at cost` |
| `Description` | Optionele toelichting |
| `Qty`, `Unit price` | Aantal en prijs per stuk |
| `Discount` | Als de kortingskolom is ingeschakeld |
| `Tax Code` | De btw op de regel, als je die kunt terugvragen |
| `Project`, `Division` | Als je die gebruikt |

Opties onder de regels:

| Optie | Wat ze doet |
|---|---|
| `Amounts are tax inclusive` | De prijzen die je hebt ingetypt, zijn inclusief btw |
| `Freight-in` | Telt verzendkosten en vergelijkbare kosten op bij de kostprijs van de voorraadartikelen op de factuur. Zie [Kostprijs van de voorraad](/inventory/costing/). Als de verzending wordt gefactureerd door iemand anders dan de leverancier van de goederen, zie [Vracht die een ander in rekening brengt](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Als je belasting moet inhouden wanneer je deze leverancier betaalt |
| `Also acts as goods receipt` | Voor voorraadartikelen: de goederen zijn samen met deze factuur binnengekomen. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/) |
| `Closed invoice` | Verbergt de factuur in lijsten waarin je een factuur kiest |

Klik op `Create`.

::: warning De nummers van de leverancier of je eigen nummers, niet allebei
In `Reference` kun je het factuurnummer van de leverancier zetten, of je vinkt `Automatic reference` aan en laat Manager de facturen nummeren. Automatisch nummeren neemt het hoogste nummer dat al is gebruikt en telt er één bij op. Eén enkel factuurnummer van een leverancier, zoals 884213, maakt het volgende automatische nummer dus 884214. Kies één methode en houd je eraan.
:::

Voor een factuur die lijkt op een eerdere, open je de eerdere factuur en klik je op `Clone`. Als je een inkooporder had gemaakt, open je die en gebruik je `Copy to` → `New Purchase Invoice`. Zie [Inkoopoffertes, inkooporders en goederenontvangsten](/purchases/purchase-orders/).

::: tip Voeg het origineel toe
Voeg na het opslaan vanuit het weergavescherm een scan of foto van de factuur van de leverancier toe als bijlage. Je kunt haar dan altijd terugvinden, en je accountant kan haar bekijken zonder erom te vragen.
:::

## Wat de factuur met je rekeningen doet

Een factuur voor 500 aan reparaties plus 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Reparaties en onderhoud | 500.00 | |
| Af te dragen BTW | 50.00 | |
| Crediteuren (de leverancier) | | 550.00 |

De btw die je hebt betaald, verlaagt wat je de belastingdienst verschuldigd bent. Daarom wordt ze gedebiteerd op `Tax payable`.

Als een regel een voorraadartikel bevat, gaat het bedrag naar `Inventory on hand` in plaats van naar een kostenrekening. Het worden kosten wanneer de goederen worden verkocht.

## Welke rekening je kiest

| De factuur is voor | Rekening |
|---|---|
| Lopende kosten: huur, stroom, telefoon, reparaties | De kostenrekening |
| Handelsgoederen die je als voorraad bijhoudt | Kies het voorraadartikel op de regel |
| Apparatuur, voertuigen, meubilair | `Fixed assets, at cost`, en daarna het activum. Maak het activum eerst aan op het tabblad `Fixed Assets` |
| Iets wat je doorberekent aan een klant | `Billable expenses`, en daarna de klant. Zie [Factureerbare tijd en kosten](/sales/billable-time/) |
| Kosten voor toekomstige maanden, zoals een jaarpremie voor een verzekering | Een actiefrekening “Vooruitbetaalde kosten”, die je maand voor maand laat vrijvallen met een [memoriaalboeking](/accountants/journal-entries/) |

## Statussen

Dezelfde als bij verkoopfacturen, maar dan van jouw kant gezien:

| Status | Betekenis |
|---|---|
| `Coming due` | Onbetaald, nog niet vervallen |
| `Overdue` | Onbetaald, de vervaldatum is verstreken |
| `Paid in full` | Er staat niets meer open |
| `Overpaid` | Je hebt meer betaald dan het factuurtotaal |

Betalen komt aan bod in [Leveranciers betalen](/purchases/paying-suppliers/).

### Een factuur met de status Te veel betaald

`Overpaid` bij een factuur betekent dat er meer op is afgeboekt dan het factuurtotaal. Klik op het bedrag bij `Balance due` van de factuur om elke transactie te zien die eraan is toegewezen. De oorzaak is meestal een van deze:

| Oorzaak | Oplossing |
|---|---|
| De betaling is met een verkeerd bedrag ingevoerd | Bewerk de betaling |
| De betaling is aan de verkeerde factuur toegewezen | Bewerk de betaling en kies de juiste factuur |
| Je hebt echt te veel betaald | Bewerk de betaling en splits haar in twee regels: één voor het factuurtotaal met de factuur gekozen, één voor het teveel met `Invoice` op `Automatic`. Het teveel gaat naar de andere onbetaalde facturen van de leverancier, de oudste vervaldatum eerst, of blijft als tegoed staan voor de volgende factuur |
| Er kwam een debetnota nadat de factuur was betaald | Vraag het geld terug en boek de ontvangst op de factuur, of bewerk de debetnota en maak het veld `Purchase Invoice` leeg, zodat het tegoed blijft staan voor de volgende factuur |

Laat de leverancier weten wat je wilt: geld terug, of het tegoed laten staan.

## Als jouw totaal een cent afwijkt van dat van de leverancier

Manager berekent korting en btw regel voor regel en rondt elke regel af. Sommige leveranciers tellen eerst de regels op en passen de korting of de btw daarna één keer toe. De twee methoden kunnen een cent of twee verschillen.

::: example
Twee regels van 11.55 en 24.59 met 3% korting.

- Regel voor regel: 11.20 + 23.85 = **35.05**
- Over het totaal: 36.14 × 0.97 = 35.0558, afgerond **35.06**
:::

Jouw factuur moet gelijk zijn aan die van de leverancier, anders sluiten het overzicht van de leverancier en jouw `Accounts payable` nooit op elkaar aan. Gebruik in dit geval geen kortingspercentage. Kies een van deze twee:

- typ de prijzen na korting in bij `Unit price` en tel de ontbrekende cent bij een ervan op, of
- zet de kolom `Discount` op `Exact amount` en vul kortingen in die samen op het bedrag van de leverancier uitkomen.

Welke regel de cent krijgt, maakt niet uit.

Komt het verschil door de btw, vink dan `Amounts are tax inclusive` aan en vul de prijzen inclusief btw van de factuur van de leverancier in.

## Facturen die terugkomen

Huur, abonnementen en leasetermijnen kun je instellen als terugkerende inkoopfacturen onder `Settings` → `Recurring Transactions`. Zie [Terugkerende transacties](/customize/recurring-transactions/).

## Snel veel facturen invoeren

Met `Batch Create` op het tabblad `Purchase Invoices` kun je rijen uit een spreadsheet plakken. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

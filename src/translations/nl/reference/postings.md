---
title: "Wat elke transactie boekt"
description: "Naslag: de debet- en creditboekingen die Manager uit elk soort document afleidt, inclusief de effecten van btw, voorraad en vreemde valuta."
sourceHash: "68c539744401"
---
Manager slaat documenten op en leidt het grootboek daaruit af. Deze pagina laat zien wat elk document boekt. Gebruik haar om het effect van een document te voorspellen, om een cijfer te verklaren, of wanneer je software schrijft die via de [API](/admin/api/) documenten aanmaakt.

Afspraken:

- **Dr** is een debetboeking, **Cr** een creditboeking.
- Boekingen krijgen de datum van het document, tenzij anders vermeld.
- “De rekening van de regel” is de rekening die op de regel is gekozen, of de rekening die volgt uit het artikel op de regel.
- Controlerekeningen worden altijd samen met hun subrekening geboekt: de klant, de leverancier, de werknemer, het actief enzovoort.
- Bedragen worden naar de basisvaluta omgerekend tegen de wisselkoers van het document.

## Documenten die niets boeken

Deze leggen voornemens of fysieke bewegingen vast. Ze veranderen nooit het saldo van een rekening.

| Document | Effect |
|---|---|
| Verkoopofferte, inkoopofferte | Geen |
| Verkooporder | `Qty reserved` |
| Inkooporder | `Qty on order` |
| Pakbon | `Qty on hand` omlaag. `Qty to deliver` omlaag, of `Qty to invoice` omhoog als de goederen nog niet zijn gefactureerd |
| Goederenontvangst | `Qty on hand` omhoog. `Qty to receive` omlaag, of `Qty awaiting invoice` omhoog als de goederen nog niet zijn gefactureerd |
| Voorraadverplaatsing | `Qty on hand` verschuift tussen locaties |

Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## Bank en kas

### Ontvangst

| | Rekening |
|---|---|
| Dr | De bank- of kasrekening (binnen `Cash & cash equivalents`), voor het totaal |
| Cr | De rekening van de regel, voor het nettobedrag van elke regel |
| Cr | De rekening van het btw-tarief (normaal `Tax payable`), voor de btw op elke regel |

Extra effecten:

- Een regel met een voorraadartikel is een contante verkoop: ze boekt ook het paar boekingen voor de kostprijs van de omzet dat onder Verkoopfactuur staat, en verlaagt `Qty on hand` en `Qty owned`.
- Een regel zonder rekening wordt geboekt op `Suspense`.
- Met `Fixed total` wordt elk verschil tussen het totaal en de regels geboekt op `Suspense`.

### Betaling

| | Rekening |
|---|---|
| Dr | De rekening van de regel, voor het nettobedrag van elke regel |
| Dr | De rekening van het btw-tarief, voor de btw op elke regel |
| Cr | De bank- of kasrekening, voor het totaal |

Een regel met een voorraadartikel debiteert `Inventory on hand` en verhoogt `Qty on hand` en `Qty owned`.

### Interne overboeking

| | Rekening |
|---|---|
| Dr | De bankrekening waarop het geld binnenkomt |
| Cr | De bankrekening waarvan is betaald |

De twee bankrekeningen worden rechtstreeks geboekt. De rekening `Inter Account Transfers` wordt alleen gebruikt wanneer een overboeking als aparte betaling en ontvangst is vastgelegd, die elk op deze rekening zijn geboekt: zie [Overboekingen tussen rekeningen](/banking/transfers/).

### Bankafstemming

Boekt niets. Ze vergelijkt het saldo van een afschrift met de door de bank verwerkte transacties.

## Verkoop

### Verkoopfactuur

| | Rekening |
|---|---|
| Dr | `Accounts receivable` (klant, deze factuur), voor het totaal |
| Cr | De rekening van de regel, voor het nettobedrag van elke regel. Bij een voorraadartikel: `Inventory - sales`, of de eigen opbrengstenrekening van het artikel |
| Cr | De rekening van het btw-tarief, voor de btw |

Voor elke regel met een voorraadartikel bovendien:

| | Rekening | Bedrag |
|---|---|---|
| Dr | `Inventory - cost`, of de eigen kostenrekening van het artikel | Aantal × de eenheidskosten van het artikel op de factuurdatum |
| Cr | `Inventory on hand` | Hetzelfde |

Opties:

| Optie | Boeking |
|---|---|
| `Rounding` | Het afrondingsverschil naar `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (klant), Cr `Accounts receivable`, voor het ingehouden bedrag |

Hoeveelheden: `Qty owned` omlaag. `Qty to deliver` omhoog, of `Qty on hand` omlaag als `Also acts as delivery note` is aangevinkt. Als de goederen vóór de factuur zijn geleverd, gaat `Qty to invoice` omlaag en verandert `Qty to deliver` niet.

### Creditnota

Het omgekeerde van een verkoopfactuur.

| | Rekening |
|---|---|
| Dr | De rekening van de regel, netto |
| Dr | De rekening van het btw-tarief, btw |
| Cr | `Accounts receivable` (klant; de gekozen factuur, of automatisch gekoppeld) |

Voor voorraadartikelen: Dr `Inventory on hand`, Cr `Inventory - cost`, tegen de eenheidskosten op de datum van de creditnota.

### Toeslag voor te late betaling

| | Rekening |
|---|---|
| Dr | `Accounts receivable` (klant, de factuur) |
| Cr | `Late payment fees` |

### Factureerbare tijd

| Wanneer | Dr | Cr |
|---|---|---|
| Ingevoerd | `Billable time` (klant) | `Billable time - movement` |
| Gefactureerd, op de factuurdatum | `Billable time - movement` | `Billable time` (klant) |
| | (en de factuurregel crediteert `Billable time - invoiced`) | |
| Afgeboekt, op de datum van afboeking | `Billable time - movement` | `Billable time` (klant) |

### Ontvangst van bronbelasting

| | Rekening |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (klant) |

## Inkoop

### Inkoopfactuur

| | Rekening |
|---|---|
| Dr | De rekening van de regel, netto. Bij een voorraadartikel: `Inventory on hand` |
| Dr | De rekening van het btw-tarief, btw |
| Cr | `Accounts payable` (leverancier, deze factuur), voor het totaal |

Opties:

| Optie | Boeking |
|---|---|
| `Freight-in` | Het vrachtbedrag wordt naar verhouding van hun waarde over de voorraadregels verdeeld |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (leverancier) |

Hoeveelheden: `Qty owned` omhoog. `Qty to receive` omhoog, of `Qty on hand` omhoog als `Also acts as goods receipt` is aangevinkt. Als de goederen vóór de factuur zijn ontvangen, gaat `Qty awaiting invoice` omlaag en verandert `Qty to receive` niet.

### Debetnota

Het omgekeerde van een inkoopfactuur: Dr `Accounts payable`; Cr de rekening van de regel of `Inventory on hand`; Cr btw.

### Onkostendeclaratie

| | Rekening |
|---|---|
| Dr | De rekening van de regel, netto |
| Dr | De rekening van het btw-tarief, btw |
| Cr | Hangt af van `Paid by`: een werknemer → `Employee clearing account`; een kapitaalrekening → `Capital Accounts`; een declaratiebetaler → `Expense claims` |

## Salarisadministratie

### Loonstrook

| | Rekening | Bedrag |
|---|---|---|
| Dr | De kostenrekening van elke verdienste | Verdiensten |
| Cr | De rekening van elke inhouding | Inhoudingen |
| Cr | `Employee clearing account` (werknemer) | Nettoloon = verdiensten − inhoudingen |
| Dr | De kostenrekening van elke bijdrage | Bijdragen |
| Cr | De schuldrekening van elke bijdrage | Bijdragen |

## Activa

### Afschrijvingsboeking vaste activa

| | Rekening |
|---|---|
| Dr | `Fixed assets - depreciation`, of de eigen kostenrekening van het actief |
| Cr | `Fixed assets, accumulated depreciation` (actief) |

### Afschrijvingsboeking immateriële vaste activa

| | Rekening |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (actief) |

### Desinvestering van een vast of immaterieel vast actief

Geen document: de boeking volgt uit het aanvinken van het selectievakje voor desinvestering bij het actief. Op de datum van desinvestering:

| | Rekening | Bedrag |
|---|---|---|
| Dr | Cumulatieve afschrijving (actief) | Cumulatieve afschrijving |
| Dr | `Fixed assets - loss on disposal`, of de gekozen rekening | Boekwaarde |
| Cr | `Fixed assets, at cost` (actief) | Aanschafprijs |

Een verkoopopbrengst die op de aanschafprijs van het actief is geboekt, met een datum op of vóór de datum van desinvestering, verlaagt het bedrag dat naar het boekverlies gaat. Zie [Vaste activa](/assets/fixed-assets/).

## Voorraad

### Afschrijving van voorraad

| | Rekening | Bedrag |
|---|---|---|
| Dr | De gekozen rekening voor de afschrijving (standaard: de kostenrekening Afschrijvingen Voorraad) | Aantal × eenheidskosten op die datum |
| Cr | `Inventory on hand` | Hetzelfde |

### Productieorder

| | Rekening | Bedrag |
|---|---|---|
| Cr | `Inventory on hand`, voor elk materiaal | Aantal × eenheidskosten |
| Cr | Elke toegevoegde kostenrekening voor kosten buiten de voorraad | Het ingevoerde bedrag |
| Dr | `Inventory on hand`, voor het eindproduct | Het totaal van het bovenstaande |

### Eenheidskosten

De “eenheidskosten” hierboven zijn telkens de vermelding van het artikel in `Settings` → `Inventory Unit Costs` met de laatste datum op of vóór de transactiedatum. Is er geen vermelding, dan is de kostprijs nul. Zie [Kostprijs van de voorraad](/inventory/costing/).

## Memoriaalboeking

Precies de ingevoerde debet- en creditbedragen, plus btw-regels waar een btw-tarief is gebruikt. Een verschil doordat de boeking niet in evenwicht is, wordt geboekt op `Suspense`.

## Beginsaldi

Elk beginsaldo wordt op zijn eigen rekening geboekt en krijgt zijn tegenboeking op `Retained earnings`. Beginsaldi komen vóór alle gedateerde transacties. Zie [Beginsaldi](/accountants/starting-balances/).

## Btw

| Op de regel | Boeking |
|---|---|
| Bedrag exclusief btw | Netto naar de rekening van de regel; de btw wordt erbij geteld en geboekt op de rekening van het btw-tarief |
| Bedrag inclusief btw | Btw = bedrag ÷ (100 + percentage) × percentage, uit het bedrag gehaald; de rest naar de rekening van de regel |
| Tarief met `Reverse charged` | De btw wordt twee keer geboekt, debet en credit, en komt per saldo op nul uit |
| Tarief met `Pass-through (100%)` | Het hele regelbedrag naar de rekening van het btw-tarief |
| Een tarief met meerdere percentages | Elk onderdeel naar zijn eigen rekening |

## Boekingen die Manager bij het rapporteren toevoegt

Deze worden niet opgeslagen en horen niet bij een document. Ze worden telkens opnieuw berekend wanneer een rapport wordt opgesteld.

| Boeking | Wat ze doet | Zie |
|---|---|---|
| Winst naar eigen vermogen | Elke boeking op een opbrengsten- of kostenrekening telt op de balans ook mee in `Retained earnings` | [Jaareinde](/accountants/year-end/) |
| Herwaardering van vreemde valuta | Herrekent elk saldo in vreemde valuta tegen de laatste koers op of vóór de rapportdatum; het verschil gaat naar `Foreign exchange gains (losses)` | [Valutawinsten en -verliezen](/currencies/gains-and-losses/) |
| Herwaardering van beleggingen | Herrekent elke belegging tegen aantal × laatste marktprijs; het verschil gaat naar `Investment gains (losses)` | [Beleggingen](/assets/investments/) |
| Negatieve voorraad | Verplaatst de waarde van artikelen met een aantal in eigendom van nul of minder van `Inventory on hand` naar `Negative inventory clearing` | [Voorraadproblemen](/inventory/troubleshooting/) |
| Automatische koppeling aan facturen | Verrekent ontvangsten, betalingen en creditnota's die geen factuur noemen met facturen, in volgorde van vervaldatum | [Betaald krijgen](/sales/getting-paid/) |
| Kasbasis | Wanneer een rapport `Cash basis` gebruikt: haalt het onbetaalde deel van de opbrengsten, de kosten en de btw van elke factuur weg | [Winst is geen geld](/concepts/profit-vs-cash/) |
| Inter-divisionele lening | Brengt elke divisie in evenwicht wanneer een transactie meerdere divisies raakt | [Divisies en projecten](/accountants/divisions-and-projects/) |

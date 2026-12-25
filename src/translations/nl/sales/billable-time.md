---
title: "Factureerbare tijd en factureerbare kosten"
navTitle: "Factureerbare tijd en kosten"
description: "Leg gewerkte uren en kosten die je voor een klant hebt betaald direct vast en factureer ze later in één stap."
sourceHash: "ae06c467bf8b"
---
Als je per uur rekent, of kosten voor een klant voorschiet en die doorberekent, heb je een plek nodig om die bedragen te verzamelen totdat je factureert. Manager heeft er voor elk een.

## Factureerbare tijd

### Instellen

Schakel `Billable Time` in met `Customize`. Heeft een klant een vast uurtarief, vul dat dan in bij de klant onder `Autofill` → `Billable Time` → `Hourly rate`.

### Tijd vastleggen

Open `Billable Time` en klik op `New Billable Time`.

| Veld | Wat je invult |
|---|---|
| `Date` | De dag waarop het werk is gedaan |
| `Customer` | Voor wie het was |
| `Description` | Wat er is gedaan. Dit wordt de tekst op de factuurregel |
| `Hourly rate` | Wordt ingevuld vanuit de klant |
| `Hours`, `Minutes` | De bestede tijd |
| `Status` | Begint als `Uninvoiced`. Blijf ervan af: bij het factureren verandert de status vanzelf |

Factureerbare tijd is een registratie van werk dat je in rekening gaat brengen. Het is geen prikklok: er zijn geen begin- en eindtijden en de uren gaan niet naar loonstroken.

Wil je vastleggen wie het werk heeft gedaan of wat voor werk het was, voeg dan [eigen velden](/customize/custom-fields/) toe aan factureerbare tijd, bijvoorbeeld de naam van een medewerker of een lijst met soorten diensten. Je kunt ze als kolommen op het tabblad tonen en erop zoeken en sorteren.

### Factureren

1. Open het tabblad `Customers`. De kolom `Uninvoiced` toont per klant de waarde van de tijd die nog niet is gefactureerd.
2. Klik op het bedrag. Manager toont de boekingen.
3. Vink aan welke je wilt factureren en klik op `New Sales Invoice`.

Manager maakt een factuur met een regel voor elke boeking en zet die boekingen op `Invoiced`. Bij elke boeking staat nu op welke factuur ze is gekomen.

De factuur is een gewone factuur. Kies `Edit` om andere regels toe te voegen, een prijs te wijzigen of korting te geven voordat je de factuur verstuurt. Begin bij de lijst `Uninvoiced` en voeg de andere regels daarna toe: op een factuur zit geen knop om tijd binnen te halen.

### Minder in rekening brengen dan je hebt vastgelegd

| Wanneer | Wat je doet |
|---|---|
| Vóór het factureren, je gaat het nooit factureren | Bewerk de boeking en zet `Status` op `Written-off` |
| Vóór het factureren, je gaat een deel factureren | Bewerk de boeking en verlaag de tijd of het tarief |
| Tijdens het factureren | Bewerk de nieuwe factuur en verlaag de prijs of vul op de regel iets in bij `Discount` |
| Na het factureren | Een [creditnota](/sales/credit-notes/) met een regel op `Billable time - invoiced`, waarbij je de factuur kiest. Kan de klant gewoon niet betalen, boek de vordering dan af: zie [Memoriaalboekingen](/accountants/journal-entries/) |

### Statussen

| Status | Betekenis |
|---|---|
| `Uninvoiced` | Vastgelegd en wacht op facturering |
| `Invoiced` | Staat op een verkoopfactuur |
| `Written-off` | Wordt niet gefactureerd. Bewerk de boeking, stel de status in en de datum waarop je ervan hebt afgezien |

### Wat het in je boekhouding doet

::: accountant
Factureerbare tijd wordt als opbrengst verantwoord op het moment dat het werk wordt gedaan, niet op het moment van factureren.

Als een boeking van 300 wordt vastgelegd:

| Rekening | Debet | Credit |
|---|--:|--:|
| Factureerbare tijd (activa) | 300.00 | |
| Factureerbare tijd - mutatie (opbrengsten) | | 300.00 |

Bij het factureren wordt die boeking op de factuurdatum teruggeboekt en crediteert de factuurregel `Billable time - invoiced`:

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 300.00 | |
| Factureerbare tijd - gefactureerd (opbrengsten) | | 300.00 |
| Factureerbare tijd - mutatie (opbrengsten) | 300.00 | |
| Factureerbare tijd (activa) | | 300.00 |

Over de twee stappen samen is de opbrengst per saldo 300, verantwoord op het moment dat het werk werd gedaan. `Billable time` op de balans is je nog niet gefactureerde onderhanden werk. Een afboeking boekt de eerste boeking terug op de datum van afboeking.

Wijzig je de prijs op de factuur, dan verandert alleen de regel `Billable time - invoiced`. De terugboeking is altijd voor de vastgelegde 300. Factureer je de tijd voor 250, dan komt de opbrengst uit op 250: de eerder verantwoorde 300, min 300 teruggeboekt, plus 250 gefactureerd.
:::

In gewone woorden: niet-gefactureerde tijd staat als bezitting op je tabblad `Summary` en telt al mee als opbrengst.

`Reports` → `Billable Time Summary` geeft totalen per klant.

## Factureerbare kosten

Factureerbare kosten zijn kosten die je voor een klant betaalt en aan die klant gaat doorberekenen: een koerier, leges, materiaal voor de opdracht van de klant.

### Instellen

Ga naar `Settings` → `Billable Expenses` en vink `Enabled` aan. Manager voegt de rekening `Billable expenses` toe.

### Kosten vastleggen

Als je de betaling, inkoopfactuur of onkostendeclaratie voor de kosten vastlegt, kies dan `Billable expenses` als rekening op de regel en kies daarna bij `Customer` de klant.

De kosten zijn op dit moment geen kosten van jou. Ze staan op de balans als een bedrag dat je nog terugkrijgt.

Hetzelfde kan op een regel van een memoriaalboeking. Ook een [debetnota](/purchases/debit-notes/) van de leverancier voor kosten die je factureerbaar had gemaakt, gaat naar `Billable expenses` en dezelfde klant. Ze verschijnt als een negatief bedrag om door te berekenen.

::: note Btw over de kosten
- **Btw die je kunt terugvragen** (btw of GST over je inkopen): gebruik het btw-tarief op de inkoopregel zoals gewoonlijk. De btw gaat naar je btw-rekening en alleen de nettokosten worden factureerbaar.
- **Btw die je niet kunt terugvragen**: gebruik geen btw-tarief en vul de volledige prijs in. De btw is onderdeel van de kosten die je doorberekent.
:::

### Factureren

De kosten verschijnen in dezelfde kolom `Uninvoiced` op het tabblad `Customers`, naast factureerbare tijd. Klik op het bedrag, vink de kosten aan en klik op `New Sales Invoice`.

::: accountant
Bij het factureren crediteert de factuurregel `Billable expenses - invoiced` (opbrengsten) en worden de oorspronkelijke kosten overgeboekt van de actiefpost `Billable expenses` naar `Billable expenses - cost` (kosten). De winst- en verliesrekening toont de doorberekening en de kosten ervan dan op aparte regels.
:::

Staat er in de lijst een negatief bedrag van een debetnota, vink dat dan samen aan met de kosten waar het bij hoort. Anders bereken je de klant de volledige kosten door en houd je de creditering van de leverancier zelf.

### Opslag en afslag

De factuurregel begint met de kostprijs. Wijzig de prijs op de factuur als je er een marge bovenop zet of besluit een deel van de kosten zelf te dragen. Alleen het bedrag dat naar `Billable expenses - invoiced` gaat, verandert. Het bedrag dat naar `Billable expenses - cost` wordt overgeboekt, is altijd wat je hebt betaald. Het verschil tussen de twee rekeningen is dus je winst of verlies op doorberekeningen.

::: example
Je hebt 350 betaald voor materiaal voor een klant en factureert dat voor 400. `Billable expenses - invoiced` toont 400, `Billable expenses - cost` toont 350 en de winst is 50.
:::

### Kosten die je niet terugkrijgt

| Wanneer | Wat je doet |
|---|---|
| Vóór het factureren | Bewerk de betaling of inkoopfactuur en wijzig de rekening op de regel van `Billable expenses` in een gewone kostenrekening. Het worden je eigen kosten |
| Tijdens het factureren | Verlaag de prijs of vul op de factuurregel iets in bij `Discount`. Met 100% korting geef je de kosten weg |
| Na het factureren | Een [creditnota](/sales/credit-notes/) met een regel op `Billable expenses - invoiced`. Die verlaagt wat de klant je schuldig is en laat de kosten zoals ze waren. `Billable expenses` zelf kun je op een creditnota niet kiezen |

### Kosten met de hand op een factuur zetten

De lijst `Uninvoiced` is de veilige route. Typ je de doorberekening zelf op een factuur, kies dan `Billable expenses - invoiced` als rekening op de regel. Vertel Manager daarna bij welke kosten ze hoort:

- **De kosten waren al vastgelegd.** Bewerk de betaling of inkoopfactuur. Wijzig op de regel `Billable expenses` het veld `Invoice` van `Uninvoiced` in die verkoopfactuur.
- **De kosten komen later.** Kies bij het vastleggen `Billable expenses`, de klant en bij `Invoice` die verkoopfactuur.

::: warning
Sla je dit over, dan blijven de kosten in `Billable expenses` staan alsof ze nog gefactureerd moeten worden. Je activa en je winst zijn dan allebei te hoog weergegeven totdat je de koppeling legt.
:::

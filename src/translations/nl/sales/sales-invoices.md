---
title: "Verkoopfacturen"
description: "Maak een factuur aan, begrijp elke optie op het formulier en lees de statussen van facturen."
sourceHash: "dc61139d94e2"
---
Een verkoopfactuur vertelt een klant wat die je schuldig is en wanneer het betaald moet zijn. In je boekhouding doet de factuur op de factuurdatum twee dingen: de opbrengst wordt vastgelegd, en er wordt vastgelegd dat de klant je iets schuldig is.

::: note Ter plekke betaald? Je hebt geen factuur nodig
Een factuur is voor een klant die later betaalt. Betaalt de klant op het moment van de verkoop, leg dan in plaats daarvan een ontvangst vast en kies op de regel je verkooprekening of het artikel: zie [Een contante verkoop](/banking/receipts-and-payments/#a-cash-sale). De uitzondering is een verkoop met bronbelasting: die moet een factuur zijn, ook als er meteen wordt betaald.
:::

Schakel `Customers` en `Sales Invoices` in met `Customize`.

## Een factuur aanmaken

Open `Sales Invoices` en klik op `New Sales Invoice`.

### Het bovenste deel van het formulier

| Veld | Wat je invult |
|---|---|
| `Issue date` | De datum van de factuur. De opbrengst telt vanaf deze datum |
| `Due date` | `Immediate`, `Net` een aantal dagen na de factuurdatum, of `By` een vaste datum |
| `Reference` | Het factuurnummer. Vink `Automatic reference` aan en Manager gebruikt het eerstvolgende nummer na het hoogste dat al is gebruikt. Van bestaande referenties worden alleen de cijfers gelezen, dus vermijd bij automatische nummering voorvoegsels als INV-: zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Aan wie je factureert. De betalingstermijn en het factuuradres van de klant worden ingevuld |
| `Sales Quote`, `Sales Order` | Optionele koppelingen met de offerte of order waaruit deze factuur is voortgekomen. Zichtbaar nadat je een klant hebt gekozen |
| `Billing address` | Uit de klantgegevens. Je kunt het voor deze factuur wijzigen |
| `Exchange rate` | Alleen voor klanten met een vreemde valuta |
| `Description` | Optionele kop voor de hele factuur |

### De regels

| Kolom | Wat je invult |
|---|---|
| `Item` | Een voorraadartikel, niet-voorraadartikel of pakket. Als je er een kiest, worden de beschrijving, de prijs, de rekening en het btw-tarief ingevuld |
| `Account` | De opbrengstenrekening voor de regel. Ingevuld als je een artikel hebt gekozen |
| `Description` | Wat je in rekening brengt |
| `Qty` | Het aantal |
| `Unit price` | De prijs per stuk |
| `Discount` | Zichtbaar als je de kortingskolom aanzet. Een percentage of een bedrag |
| `Tax Code` | Zichtbaar zodra je btw-tarieven hebt |
| `Project`, `Division` | Zichtbaar als je ze gebruikt |

Regeltotaal = `Qty` × `Unit price` − `Discount`. Klik op `Add line` voor meer regels.

Een korting die je in de kolom `Discount` invult, wordt niet op een eigen rekening geboekt. De korting maakt de regel kleiner, zodat er minder opbrengst wordt vastgelegd, precies alsof je een lagere prijs had ingetypt. Wil je de verleende kortingen als apart bedrag in je boekhouding zien, voeg dan in plaats daarvan een aparte regel toe: kies een rekening zoals “Verleende kortingen”, omschrijf de korting en vul die in als negatief bedrag bij `Unit price`.

Je hebt geen artikelen nodig. Voor een eenvoudig bedrijf typ je een beschrijving, kies je je verkooprekening en vul je een prijs in. Artikelen besparen typewerk als je vaak hetzelfde verkoopt: zie [Niet-voorraadartikelen](#non-inventory-items) hieronder.

### De opties

Onder de regels staat een lijst met selectievakjes. Elk vakje zet voor deze factuur een functie aan.

| Optie | Wat het doet |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Toont die kolommen |
| `Amounts are tax inclusive` | De prijzen die je hebt ingetypt zijn al inclusief btw. Uitgevinkt komt de btw erbovenop |
| `Rounding` | Rondt het factuurtotaal af. Het verschil gaat naar `Rounding expense` |
| `Withholding tax` | Voor klanten die belasting moeten inhouden als ze je betalen. Zie [Bronbelasting](/tax/withholding-tax/) |
| `Early payment discount` | Biedt een korting aan bij betaling binnen een aantal dagen |
| `Late payment fees` | Brengt bij te late betaling een maandelijks percentage in rekening. Zie [Toeslagen voor te late betaling en kortingen voor vroege betaling](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Drukt bij facturen in vreemde valuta het totaal ook in je eigen valuta af |
| `Custom title` | Vervangt het woord “Factuur” bovenaan, bijvoorbeeld door “Btw-factuur” |
| `Custom theme` | Gebruikt een andere opmaak. Zie [Sjablonen en voetteksten](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Laat die weg op de afgedrukte factuur |
| `Show item images`, `Show tax amount column` | Voegt ze toe aan de afgedrukte factuur |
| `Also acts as delivery note` | Voor facturen met voorraadartikelen: met deze factuur verlaten de goederen je voorraad. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/) |
| `Footers` | Tekst onderaan, zoals bankgegevens |
| `Closed invoice` | Op bestaande facturen. Verbergt de factuur in lijsten waarin je een factuur kiest |

Klik op `Create`. Je ziet de voltooide factuur.

::: tip Stel het één keer in
Vink je op elke factuur dezelfde opties aan, stel ze dan in als standaardwaarden. Klik in de lijst `Sales Invoices` op `Form Defaults`, vul het formulier in zoals een nieuwe factuur moet beginnen en klik op `Update`. Automatische nummering, betalingstermijn en voetteksten zijn de gebruikelijke. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).
:::

## Beginnen vanuit een bestaand document

Je hoeft een factuur zelden helemaal zelf in te typen.

| Uitgangspunt | Hoe |
|---|---|
| Een eerdere factuur voor hetzelfde | Open de factuur en klik op `Clone` |
| Een offerte, order of pakbon | Open het document en kies `Copy to` → `New Sales Invoice`. Zie [Offertes en orders](/sales/quotes-and-orders/) |
| Een inkoopfactuur voor goederen die je doorverkoopt | Open de inkoopfactuur en kies `Copy to` → `New Sales Invoice`. De regels worden overgenomen tegen je verkoopprijzen. Kies de klant |
| Factureerbare tijd en kosten | Vanuit de kolom `Uninvoiced` op het tabblad `Customers`. Zie [Factureerbare tijd en kosten](/sales/billable-time/) |

::: tip Een oude prijs actualiseren
Een gedupliceerde of gekopieerde factuur neemt de prijzen over van het document waaruit die is gemaakt. Heb je de prijs van een artikel sindsdien gewijzigd, maak dan het veld `Item` op de regel leeg en kies hetzelfde artikel opnieuw. Manager vult de huidige prijs van het artikel in, samen met de gebruikelijke beschrijving, het gebruikelijke aantal en het gebruikelijke btw-tarief, dus controleer die daarna. Dit werkt op elk formulier met artikelen.
:::

## De factuur versturen

Vanuit het weergavescherm van de factuur:

- `Print` drukt de factuur af.
- `PDF` downloadt de factuur.
- `Email` verstuurt de factuur als pdf-bijlage, zodra [e-mail](/customize/email/) is ingesteld.

## Wat de factuur in je boekhouding doet

Een factuur van 1,000 plus 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren (de klant) | 1,100.00 | |
| Verkopen | | 1,000.00 |
| Af te dragen BTW | | 100.00 |

Staan er voorraadartikelen op de regels, dan gaat de kostprijs van die goederen op dezelfde datum van `Inventory on hand` naar `Inventory - cost`. Zie [Kostprijs van de voorraad](/inventory/costing/).

## Statussen

De kolom `Status` vertelt je hoe elke factuur ervoor staat.

| Status | Betekenis |
|---|---|
| `Coming due` | Niet betaald, en de vervaldatum is nog niet verstreken |
| `Overdue` | Niet betaald, en de vervaldatum is verstreken |
| `Paid in full` | Er hoeft niets meer betaald te worden |
| `Overpaid` | Er is op de factuur meer ontvangen dan het totaal ervan |

`Balance due` toont wat er nog openstaat. Klik erop om de betalingen en crediteringen te zien die met de factuur zijn verrekend. Met `Days to Due Date` en `Days overdue` kun je op urgentie sorteren.

Het vastleggen van betalingen komt aan bod in [Betaald krijgen](/sales/getting-paid/).

## Een factuur wijzigen of annuleren

- **Een fout, voordat de klant er iets mee heeft gedaan:** kies `Edit` en verbeter de factuur.
- **De klant heeft de factuur al:** laat de factuur staan en maak een [creditnota](/sales/credit-notes/), zodat jouw administratie en die van de klant dezelfde documenten bevatten.
- **Per ongeluk aangemaakt:** `Edit` en daarna `Delete`. Een factuur waarop een betaling is geboekt, kun je pas verwijderen nadat de betaling is gewijzigd.

Valt de datum van de factuur in een geblokkeerde periode, zie dan [Blokkeerdatum](/accountants/lock-date/).

## Niet-voorraadartikelen

Factureer je vaak dezelfde diensten, maak ze dan één keer aan onder `Settings` → `Non-inventory Items`. Elk artikel heeft een naam, een standaardbeschrijving, een verkoopprijs, een opbrengstenrekening en een btw-tarief. Als je het artikel op een regel kiest, worden ze allemaal ingevuld.

Een niet-voorraadartikel heeft geen voorraadaantal en geen kostprijs. Gebruik voor goederen die je op voorraad houdt [voorraadartikelen](/inventory/basics/).

## Facturen die terugkeren

Voor een klant aan wie je elke maand hetzelfde bedrag factureert, stel je een terugkerende verkoopfactuur in onder `Settings` → `Recurring Transactions`, of open je een bestaande factuur en gebruik je `Copy to` → `New Recurring Sales Invoice`. Zie [Terugkerende transacties](/customize/recurring-transactions/).

## Nuttige rapporten

| Rapport | Toont |
|---|---|
| `Aged Receivables` | Onbetaalde facturen naar ouderdom |
| `Sales Invoice Totals by Customer` | Aan wie je in een periode het meest hebt verkocht |
| `Sales Invoice Totals by Item` | Waarvan je het meest hebt verkocht |
| `Sales Invoice Totals by Custom Field` | Verkopen gegroepeerd op een veld van jezelf, zoals verkoper |

De drie rapporten met totalen tellen alleen verkoopfacturen. Een verkoop die als ontvangst zonder factuur is vastgelegd, staat er niet in, dus hun totalen kunnen lager zijn dan je verkooprekeningen.

`Sales Invoice Totals by Custom Field` kan groeperen op een eigen veld op de factuur, op de factuurregel, bij de klant, bij het voorraadartikel of bij het niet-voorraadartikel. Daarmee beantwoord je de meeste vragen: verkopen per verkoper (een veld op de factuur), per land (een veld bij de klant), per merk (een veld bij het artikel). Verkopen waarbij het veld leeg is, worden in het rapport weggelaten. Zie [Eigen velden](/customize/custom-fields/).

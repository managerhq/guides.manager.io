---
title: "Leveranciers betalen"
description: "Boek de betaling van inkoopfacturen, deelbetalingen, vooruitbetalingen en verrekeningen."
sourceHash: "f6985db32757"
---
Wanneer je de factuur van een leverancier betaalt, boek je een betaling op `Accounts payable`. De kosten zijn al meegeteld toen je de inkoopfactuur invoerde. De betaling mag dus niet nog een keer op een kostenrekening terechtkomen.

## De snelle manier

1. Open de inkoopfactuur met `View`.
2. Klik op `Copy to` → `New Payment`.
3. Manager vult de leverancier, de rekening, de factuur en het openstaande bedrag in. Stel de `Date` in en kies de rekening bij `Paid from`.
4. Klik op `Create`.

## De lange manier

Op een nieuwe betaling:

1. `Payee`: `Supplier`, en kies de leverancier.
2. Op de regel, `Account`: `Accounts payable`. Kies daarna de `Supplier`, en de `Invoice` of laat dat veld op `Automatic` staan.
3. Vul het bedrag in.

## Wat de betaling doet

| Rekening | Debet | Credit |
|---|--:|--:|
| Crediteuren (de leverancier) | 550.00 | |
| Liquide Middelen (de bankrekening) | | 550.00 |

## Meerdere facturen in één betaling

Voeg per factuur een regel toe, of gebruik één regel met `Invoice` op `Automatic`. Automatisch toewijzen werkt net als bij klanten: het geld gaat naar de onbetaalde facturen van de leverancier, in volgorde van vervaldatum. Zie [Betaald krijgen](/sales/getting-paid/) voor de regel en een voorbeeld dat je zelf kunt uitproberen.

Wil je alles betalen wat je één leverancier verschuldigd bent, met elke factuur apart genoemd? Open dan `Reports` → `Supplier Statements (Unpaid Invoices)`, bekijk het overzicht van de leverancier en klik op `Copy to` → `New Payment`. De betaling heeft één regel voor elke onbetaalde factuur. Verwijder de regels die je niet betaalt, kies de rekening bij `Paid from` en klik op `Create`.

## Deelbetalingen

Vul in wat je hebt betaald. Op de factuur blijft voor de rest een `Balance due` staan.

## Vooruitbetalen

Sommige leveranciers willen een aanbetaling voordat ze leveren.

1. Boek een betaling op `Accounts payable` → de leverancier, zonder factuur.
2. De status van de leverancier wordt `Overpaid`: de leverancier is je goederen of het geld verschuldigd.
3. Wanneer de factuur binnenkomt en je die invoert, wordt de aanbetaling er automatisch mee verrekend.

Op de aanbetaling:

- Kies geen `Item`, ook niet als de aanbetaling voor voorraad is. Er is nog niets gekocht. De goederen worden geboekt door de inkoopfactuur.
- Laat `Tax Code` leeg, tenzij de aanbetaling zelf volgens jouw belastingregels belast is. Vraag het je accountant als je het niet zeker weet.

Dezelfde aanpak past bij een aanbetaling voor een hotel, een vooruitbetaling aan een nutsbedrijf of een borg die je als huurder aan een verhuurder betaalt, zolang de leverancier je later een factuur stuurt. De aanbetaling wordt alleen verbruikt door een inkoopfactuur. Bij een gewone betaling op een kostenrekening blijft ze gewoon staan.

## Korting voor snelle betaling

Een leverancier biedt 5% korting als je binnen 10 dagen betaalt. Je maakt er gebruik van. De korting is een prijsverlaging, en dat moet je Manager laten weten, anders blijft 5% van de factuur onbetaald.

Een factuur voor 300.00 plus 10% btw komt op 330.00. Je betaalt 313.50. De korting is 16.50.

**Met een debetnota.** Voer een [debetnota](/purchases/debit-notes/) in voor de leverancier en kies de factuur bij `Purchase Invoice`:

- Regel: dezelfde kostenrekening als op de factuur, of een aparte rekening zoals “Ontvangen kortingen” als je wilt zien hoeveel je bespaart. `Unit price` 16.50, hetzelfde `Tax Code`, en `Amounts are tax inclusive` aangevinkt.

Het openstaande bedrag van de factuur daalt naar 313.50. Betaal dat bedrag.

| Rekening | Debet | Credit |
|---|--:|--:|
| Crediteuren (de leverancier) | 16.50 | |
| De kostenrekening | | 15.00 |
| Af te dragen BTW | | 1.50 |

**Zonder debetnota.** Zet de korting op de betaling zelf, als tweede regel met een negatief bedrag:

| Regel | Rekening | BTW-tarief | Bedrag |
|---|---|---|--:|
| 1 | `Accounts payable` → de leverancier → de factuur | | 330.00 |
| 2 | De kostenrekening | 10% | −16.50 |

De betaling komt in totaal op 313.50, de factuur is volledig betaald en de boekingen zijn hetzelfde.

Had de factuur regels met verschillende btw-percentages, gebruik dan één kortingsregel per percentage.

::: warning Verlaagt de korting ook de btw?
Op de meeste plaatsen verlaagt een korting voor snelle betaling de prijs, en dus ook de btw die je kunt terugvragen, zoals hierboven. Op sommige plaatsen niet. Laat het btw-tarief dan weg op de kortingsregel. Ga na welke regel bij jou geldt.
:::

## Een leverancier geeft je een tegoed

Als de leverancier verlaagt wat je verschuldigd bent, voer je een [debetnota](/purchases/debit-notes/) in. Als de leverancier geld terugstuurt, boek je een ontvangst van de leverancier op `Accounts payable`.

## Verrekenen met een klantsaldo

Als dezelfde partij zowel klant als leverancier is en jullie afspreken de twee saldi met elkaar te verrekenen, gebruik je een memoriaalboeking:

| Rekening | Debet | Credit |
|---|--:|--:|
| Crediteuren → de leverancier | 300.00 | |
| Debiteuren → de klant | | 300.00 |

## Plannen wat je betaalt

`Reports` → `Aged Payables` toont de onbetaalde facturen naar ouderdom. Sorteer op het tabblad `Purchase Invoices` op `Due date` of `Days overdue`.

## Betalingen die via een bankimport binnenkomen

Als je via internetbankieren betaalt en het bankafschrift importeert, komt de betaling niet-gecategoriseerd binnen. Categoriseer haar op `Accounts payable` → de leverancier. Voor leveranciers die je regelmatig betaalt, kan een [bankregel](/banking/bank-rules/) dat voor je doen.

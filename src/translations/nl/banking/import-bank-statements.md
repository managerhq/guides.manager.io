---
title: "Bankafschriften importeren"
description: "Download een afschriftbestand bij je bank, importeer het en maak van de regels gecategoriseerde ontvangsten en betalingen."
sourceHash: "620e975c6a2b"
---
In plaats van elke ontvangst en betaling in te typen, kun je een bestand bij je bank downloaden en Manager ze laten aanmaken. Daarna vertel je Manager waarvoor elke transactie was.

## 1. Download een bestand bij je bank

Zoek in je internetbankieren naar “exporteren” of “transacties downloaden”. Kies een van deze formaten als de bank ze aanbiedt:

| Formaat | Bestandsextensie | Opmerkingen |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Betrouwbaar |
| QIF | `.qif` | Betrouwbaar |
| MT940 | `.sta`, `.swi`, `.940` | Betrouwbaar |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Betrouwbaar |
| IIF | `.iif` | Betrouwbaar |
| CSV | `.csv` | Werkt als het bestand een rij met kolomkoppen heeft. Zie hieronder |

Afschriften in pdf kun je niet importeren.

### Als je CSV gebruikt

Een CSV-bestand is een eenvoudige tabel, en elke bank deelt die anders in. Manager heeft nodig:

- Een eerste rij met kolomkoppen.
- Een datumkolom, met als kop bijvoorbeeld ``Date`` of ``Transaction Date``.
- Een bedragkolom, met als kop bijvoorbeeld ``Amount``. Of twee kolommen, ``Debit`` en ``Credit``.
- Eventueel ``Description``, ``Payee`` en ``Reference``.

Heeft het bestand van je bank andere kolomkoppen, open het dan in een spreadsheetprogramma, wijzig de koppen en sla het opnieuw op als CSV.

Een CSV-bestand zegt niet of 03/04 3 april of 4 maart is. Manager leidt dat af uit alle datums in het bestand. Een bestand dat alleen de eerste twaalf dagen van een maand bevat, geeft Manager geen enkel houvast. Controleer de datums dus nadat je zo'n bestand hebt geïmporteerd. Gebruik CSV alleen als je bank geen van de andere formaten aanbiedt.

## 2. Importeren

1. Open `Bank and Cash Accounts`.
2. Klik op `Import bank statement`.
3. Kies de bankrekening en het bestand. Klik op `Next`.
4. Manager toont een samenvatting: het saldo ervoor en erna, hoeveel transacties worden geïmporteerd en hoeveel er zijn herkend als al geïmporteerd.
5. Klik op `Import`.

Je kunt ook vanuit een rekening beginnen: klik op het bedrag bij `Cleared balance` en daarna op `Import bank statement`. De rekening is dan al gekozen.

Geld dat binnenkomt, wordt een ontvangst. Geld dat eruit gaat, wordt een betaling. Elke transactie wordt zonder rekening aangemaakt en is dus **niet gecategoriseerd**.

Elke transactie krijgt de datum, de omschrijving en de referentie van het afschrift, en geldt als verwerkt op haar eigen datum. Wie heeft betaald, of wie is betaald, blijft leeg, want een afschrift zegt niet of een naam een klant, een leverancier of geen van beide is. Vul `Paid by` of `Payee` in met een bankregel, of door de transactie te bewerken.

### Overlappende afschriften zijn geen probleem

Heeft een regel in het bestand dezelfde datum en hetzelfde bedrag als een verwerkte transactie die al op die bankrekening staat, dan beschouwt Manager haar als al geïmporteerd en slaat haar over. Je kunt dus elke week “de laatste 30 dagen” downloaden zonder dat er dubbele transacties ontstaan.

Dezelfde controle kan, in zeldzame gevallen, een regel overslaan die geen duplicaat is. Als op dezelfde dag twee verschillende transacties met hetzelfde bedrag zijn verwerkt en je er één al met de hand had ingevoerd, kan Manager niet weten welke van de twee bij welke regel in het bestand hoort. Controleer het aantal transacties dat als al geïmporteerd is herkend voordat je op `Import` klikt, en vergelijk daarna `Cleared balance` met het afschrift.

### Blokkeerdatum

Regels met een datum op of vóór de [blokkeerdatum](/accountants/lock-date/) worden overgeslagen.

## 3. Categoriseren

Na een import toont het tabblad `Bank and Cash Accounts` aantallen onder `Uncategorized Receipts` en `Uncategorized Payments`. Totdat je ze afhandelt, staan hun bedragen op de rekening `Suspense`.

Klik op een aantal. Manager toont de niet gecategoriseerde transacties van die rekening.

Voor elke regel zijn er drie mogelijkheden:

| Situatie | Wat je doet |
|---|---|
| Er is een bankregel van toepassing | Manager toont de rekening die de regel voorstelt. Vink de rij aan |
| Er is geen regel van toepassing en dit soort transactie komt vaker terug | Maak vanuit de rij een regel aan. De omschrijving van de regel op het afschrift is al voor je ingevuld. Zie [Bankregels](/banking/bank-rules/) |
| Een eenmalige transactie | Open de transactie met `Edit` en kies de rekening |

Heb je de rijen aangevinkt waarvan het voorstel klopt, klik dan op `Batch Update`. Manager past de voorgestelde rekeningen op al die rijen tegelijk toe.

Herhaal dit voor de betalingen.

## 4. Bijzondere regels afhandelen

Sommige regels zijn geen gewone opbrengsten of kosten.

| Regel op het afschrift | Hoe je haar categoriseert |
|---|---|
| Een klant betaalt een factuur | `Accounts receivable` → de klant. Laat de factuur op automatisch staan, of kies haar |
| Je betaalt de factuur van een leverancier | `Accounts payable` → de leverancier |
| Een overboeking naar of van een andere rekening van jou | `Inter Account Transfers`. Zie [Overboekingen tussen rekeningen](/banking/transfers/) |
| Betaald loon | `Employee clearing account` → de werknemer |
| Privéopnamen of stortingen van de eigenaar | `Capital Accounts` → de eigenaar |
| Eén storting voor meerdere facturen | Bewerk de ontvangst en voeg per factuur een regel toe |

::: warning Leg het niet twee keer vast
Als je voor een betaling van een klant al met de hand een ontvangst hebt ingevoerd, en dezelfde betaling daarna met een andere datum in een import binnenkomt, staat ze er twee keer in. Voer voor een bepaalde rekening betalingen met de hand in óf vertrouw op imports. Doe je allebei, zorg dan dat de verwerkingsdatum en het bedrag van de met de hand ingevoerde transactie gelijk zijn aan het afschrift, zodat Manager de regel herkent als al geïmporteerd.
:::

::: tip Importeren bespaart typen, niet controleren
Lees door wat er is geïmporteerd en hoe het is gecategoriseerd. Een regel kan van toepassing zijn op een transactie waaraan je niet dacht toen je de regel schreef.
:::

## 5. Het saldo controleren

Vergelijk na het categoriseren `Cleared balance` van de rekening met het eindsaldo op je bankafschrift. Ze horen gelijk te zijn. Leg dat daarna formeel vast met een [bankafstemming](/banking/reconciliation/).

## Een import ongedaan maken

Heb je het verkeerde bestand geïmporteerd, of op de verkeerde rekening, open dan `History` rechtsboven in het bedrijf en maak de import daar ongedaan. Of gebruik `Batch Delete` op de tabbladen `Receipts` en `Payments` om de transacties te verwijderen die de import heeft aangemaakt.

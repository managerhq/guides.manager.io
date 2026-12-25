---
title: "Memoriaalboekingen"
description: "Wanneer je een memoriaalboeking gebruikt, wanneer niet, hoe je het formulier invult, en veelvoorkomende correcties met uitgewerkte voorbeelden."
sourceHash: "f523927e0799"
---
Een memoriaalboeking is de enige plek in Manager waar je zelf debet- en creditbedragen intypt. Ze is bedoeld voor correcties waarvoor geen ander document bestaat.

## Wanneer je er een gebruikt, en wanneer niet

Gebruik het speciaal daarvoor gemaakte tabblad als dat er is. Dat geeft je nummering, statussen, overzichten en rapporten die een memoriaalboeking niet biedt.

| Gebruik geen memoriaalboeking voor | Gebruik in plaats daarvan |
|---|---|
| Ontvangen of betaald geld | `Receipts`, `Payments` |
| Geld verplaatsen tussen je eigen rekeningen | `Inter Account Transfers` |
| Verkopen en inkopen op rekening | `Sales Invoices`, `Purchase Invoices` |
| Lonen | `Payslips` |
| Afschrijvingen | `Depreciation Entries` |
| Voorraadverliezen | `Inventory Write-offs` |
| Beginsaldi | `Settings` → `Starting Balances` |

Gebruik een memoriaalboeking voor:

- Nog te betalen en vooruitbetaalde kosten aan het einde van een periode
- Het corrigeren van een bedrag dat op de verkeerde rekening is gezet, als je het oorspronkelijke document niet kunt bewerken
- Het toedelen van winst aan de kapitaalrekeningen van vennoten
- Het vaststellen van dividend
- Het vastleggen van rente die bij een lening is bijgeschreven
- Het afboeken van een oninbare vordering
- Herrubriceringen tussen balansrekeningen

## Het formulier invullen

Open `Journal Entries` en klik op `New Journal Entry`.

| Veld | Wat je invult |
|---|---|
| `Date` | De datum waarop de correctie betrekking heeft |
| `Reference` | Een nummer. Vink `Automatic reference` aan om Manager de boekingen voor je te laten nummeren |
| `Narration` | Waarom de boeking wordt gemaakt. Schrijf het voor degene die het over twee jaar leest |
| `Currency` | Alleen als de boeking in een vreemde valuta luidt |

Elke regel heeft:

| Kolom | Wat je invult |
|---|---|
| `Account` | De rekening. Controlerekeningen vragen om de klant, de leverancier, de werknemer, het activum enzovoort |
| `Description` | Optionele details voor de regel |
| `Debit` of `Credit` | Het bedrag, aan één kant |
| `Tax Code` | Alleen als de regel in btw-rapporten moet verschijnen. Zie [Regels met een btw-tarief](#lines-with-a-tax-code) |
| `Project`, `Division` | Als je ze gebruikt en de rekening ze toelaat |

Klik op `Add line` voor meer regels. Een boeking heeft er minstens twee nodig.

**Debet moet gelijk zijn aan credit.** Manager toont het verschil als `Out of balance` terwijl je werkt. In de lijst toont een kolom `Status` de waarde `Balanced` of `Unbalanced`. Een eventueel verschil in een boeking die niet in evenwicht is, wordt geboekt op `Suspense`, zodat de boekhouding als geheel toch in evenwicht blijft.

Opties onder de regels:

- `Column` → `Item`, `Description`, `Qty`: extra kolommen, voor boekingen die voorraadartikelen verplaatsen, zoals [het bijboeken van voorraad die je vindt](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: of regels met een btw-tarief in btw-rapporten als verkopen of als inkopen tellen.
- `Cash transaction for cash flow statement purposes`: vink dit aan als de boeking voor een geldbeweging staat.

### Regels met een btw-tarief

Op een memoriaalboeking is een bedrag met een btw-tarief altijd het bedrag **inclusief** btw. Manager splitst het: het nettodeel gaat naar de rekening op de regel en het btw-deel gaat naar de btw-rekening, aan dezelfde kant. Regels zonder btw-tarief worden volledig geboekt.

Zodra een regel een btw-tarief heeft, verschijnt `For tax purposes, this is`. Kies `sale or sale adjustment` of `purchase or purchase adjustment`, zodat de btw aan de juiste kant van je btw-rapporten terechtkomt.

::: example Kosten met btw overboeken naar een vast activum
Een rek voor een nieuwe vrachtwagen kostte 100.00 inclusief 10% btw en is als autokosten geboekt, waarbij de btw is teruggevraagd. Je accountant besluit dat de volledige 100.00, inclusief btw, bij de aanschafprijs van de vrachtwagen hoort en dat de btw niet kan worden teruggevraagd.

| Rekening | BTW-tarief | Debet | Credit |
|---|---|--:|--:|
| Vaste Activa - Aanschafprijs → de vrachtwagen | | 100.00 | |
| Autokosten | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. De aanschafprijs van de vrachtwagen stijgt met 100.00. De kosten dalen met 90.91, het bedrag dat er oorspronkelijk op was geboekt, en de teruggevraagde btw van 9.09 wordt teruggedraaid.
:::

## Uitgewerkte voorbeelden

De bedragen zijn voorbeelden. Rekeningnamen die niet tot de ingebouwde rekeningen van Manager horen, zijn rekeningen die je zelf zou aanmaken.

### Nog te betalen kosten boeken

Elektriciteit die in december is verbruikt, 400, wordt in januari gefactureerd.

| Rekening | Debet | Credit |
|---|--:|--:|
| Elektriciteit | 400.00 | |
| Nog te betalen kosten | | 400.00 |

Met datum 31 december. Wanneer de rekening in januari binnenkomt, boek je de inkoopfactuur op “Nog te betalen kosten” in plaats van op `Electricity`.

### Vooruitbetaalde kosten boeken

Je hebt op 1 oktober 1,200 betaald voor een jaar verzekering en de betaling op “Vooruitbetaalde kosten” geboekt. Op 31 december zijn er drie maanden verbruikt.

| Rekening | Debet | Credit |
|---|--:|--:|
| Verzekeringen | 300.00 | |
| Vooruitbetaalde kosten | | 300.00 |

### Een oninbare vordering afboeken

Een klant zal factuur 1042 van 950 nooit betalen.

| Rekening | Debet | Credit |
|---|--:|--:|
| Oninbare vorderingen | 950.00 | |
| Debiteuren → de klant → factuur 1042 | | 950.00 |

De factuur wordt daarna als betaald getoond. De opbrengst blijft staan waar ze oorspronkelijk is geboekt, zodat je omzetcijfers de verkoop nog steeds tonen, en de kosten op “Oninbare vorderingen” heffen haar op.

Afboeken is voor geld dat je niet kunt innen. Geretourneerde goederen, prijsverlagingen en terugbetalingen onder garantie zijn [creditnota's](/sales/credit-notes/), geen oninbare vorderingen.

**Als er op de factuur btw zat**, hangt de boeking af van je btw-regels. Vraag je accountant welke regel geldt. Neem een factuur van 350.00 plus 10% btw, samen 385.00.

*De btw blijft verschuldigd, ook al ben je nooit betaald.* Boek de volledige 385.00 af zonder btw-tarief. De 35.00 aan btw wordt onderdeel van je verlies.

| Rekening | Debet | Credit |
|---|--:|--:|
| Oninbare vorderingen | 385.00 | |
| Debiteuren → de klant → de factuur | | 385.00 |

*De btw kan worden teruggevraagd.* Voer dezelfde bedragen in, zet het btw-tarief van de factuur op de regel “Oninbare vorderingen” en zet `For tax purposes, this is` op `sale or sale adjustment`. Manager boekt 350.00 op “Oninbare vorderingen” en haalt 35.00 van `Tax payable` af.

| Rekening | BTW-tarief | Debet | Credit |
|---|---|--:|--:|
| Oninbare vorderingen | 10% | 385.00 | |
| Debiteuren → de klant → de factuur | | | 385.00 |

**Als de klant toch nog betaalt**, verwijder de afboeking dan niet. Maak de omgekeerde boeking op de dag dat je het hoort: debiteer `Accounts receivable` voor de klant en de factuur, crediteer “Oninbare vorderingen”, met hetzelfde btw-tarief als je er een had gebruikt. De factuur is weer onbetaald en je boekt de ontvangst er op de gebruikelijke manier op af.

### Verrekenen wat een klant je schuldig is met wat jij die klant schuldig bent

Een bedrijf is zowel je klant als je leverancier. Het is jou 1,000 schuldig op een verkoopfactuur en jij bent het 200 schuldig op een inkoopfactuur. Jullie spreken af het ene met het andere te verrekenen.

| Rekening | Debet | Credit |
|---|--:|--:|
| Crediteuren → de leverancier → de inkoopfactuur | 200.00 | |
| Debiteuren → de klant → de verkoopfactuur | | 200.00 |

Het bedrag is het kleinste van de twee saldi. De inkoopfactuur wordt als betaald getoond en op de verkoopfactuur staat nog 800 open.

Gaat het om meerdere facturen, laat `Invoice` dan op beide regels op `Automatic` staan. Manager boekt het bedrag eerst af op de facturen met de vroegste vervaldatum.

Een memoriaalboeking is een interne vastlegging waarbij je de andere partij niets toestuurt. Leg de verrekening dus schriftelijk met die partij vast. Wissel je liever documenten uit, stuur de partij dan als klant een [creditnota](/sales/credit-notes/) en voer voor haar als leverancier een [debetnota](/purchases/debit-notes/) in, elk voor het bedrag dat wordt verrekend.

### Rente bijschrijven bij een lening

De bank heeft 85 rente bij het saldo van je lening geteld.

| Rekening | Debet | Credit |
|---|--:|--:|
| Rentelasten | 85.00 | |
| Banklening | | 85.00 |

### Winst verdelen over vennoten

De winst over het jaar van 60,000 wordt gelijk verdeeld over twee vennoten.

| Rekening | Debet | Credit |
|---|--:|--:|
| Niet uitgekeerde winst | 60,000.00 | |
| Kapitaalrekeningen → Vennoot A → Winstverdeling | | 30,000.00 |
| Kapitaalrekeningen → Vennoot B → Winstverdeling | | 30,000.00 |

Zie [Kapitaalrekeningen](/assets/capital-accounts/).

### Dividend vaststellen

| Rekening | Debet | Credit |
|---|--:|--:|
| Niet uitgekeerde winst | 10,000.00 | |
| Te betalen dividend | | 10,000.00 |

De latere uitbetaling is een betaling die je op “Te betalen dividend” boekt.

## Terugkerende memoriaalboekingen

Voor een boeking die je elke maand maakt, zoals het laten vrijvallen van een vooruitbetaling, stel je een terugkerende memoriaalboeking in onder `Settings` → `Recurring Transactions`. Zie [Terugkerende transacties](/customize/recurring-transactions/).

## Een boeking terugdraaien

Manager heeft geen knop “terugdraaien”. Om nog te betalen kosten in de volgende periode terug te boeken, open je de boeking met `View`, klik je op `Clone`, wijzig je de datum en wissel je de debet- en creditbedragen om.

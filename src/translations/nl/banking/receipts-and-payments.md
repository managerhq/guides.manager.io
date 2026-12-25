---
title: "Ontvangsten en betalingen"
description: "Leg vast welk geld binnenkomt en welk geld eruit gaat. Elk veld van de formulieren, met de meest voorkomende gevallen uitgewerkt."
sourceHash: "1afc8d0c0824"
---
Een **ontvangst** legt vast dat er geld op een bank- of kasrekening binnenkomt. Een **betaling** legt vast dat er geld van een bank- of kasrekening af gaat. Samen dekken ze het grootste deel van wat een klein bedrijf vastlegt.

De twee formulieren zijn elkaars spiegelbeeld. Deze handleiding beschrijft daarom de ontvangst en geeft aan waar de betaling afwijkt.

## Een ontvangst vastleggen

Open `Receipts` en klik op `New Receipt`.

| Veld | Wat je invult |
|---|---|
| `Date` | De dag waarop het geld is ontvangen |
| `Reference` | Optioneel: een ontvangstnummer of de referentie van het bankafschrift |
| `Paid by` | Wie heeft betaald: `Customer`, `Supplier` of `Other`. Bij `Other` kun je een willekeurige naam intypen |
| `Received in` | De bank- of kasrekening waarop het geld is binnengekomen |
| `Cleared` | Alleen bij rekeningen die lopende transacties kunnen hebben. Zie [Bank- en kasrekeningen](/banking/bank-accounts/) |
| `Description` | Optionele samenvatting van de hele ontvangst |

Dan de regels. Elke regel zegt waarvoor een deel van het geld bestemd was.

| Kolom | Wat je invult |
|---|---|
| `Item` | Optioneel. Een voorraadartikel of niet-voorraadartikel. Vult de rest van de regel in |
| `Account` | Waarvoor het geld bestemd was |
| `Description` | Optionele toelichting |
| `Qty`, `Unit price` | Zichtbaar als je die kolommen aanzet. Anders is er alleen één `Amount` |
| `Tax Code` | Zichtbaar zodra je btw-tarieven hebt |
| `Project`, `Division` | Zichtbaar als je ze gebruikt en de rekening ze toestaat |

Klik op `Add line` om één ontvangst over meerdere rekeningen te verdelen. Klik op `Create` als je klaar bent.

Bij een **betaling** wordt `Paid by` `Payee` en wordt `Received in` `Paid from`. Al het andere is hetzelfde.

## De rekening kiezen

De rekening geeft antwoord op de vraag “waarvoor was dit geld?”.

| Situatie | Rekening die je kiest |
|---|---|
| Een contante verkoop | Je opbrengstenrekening voor de omzet, of kies het voorraadartikel |
| Een klant betaalt een factuur | `Accounts receivable`, daarna de klant, daarna de factuur |
| Je betaalt de factuur van een leverancier | `Accounts payable`, daarna de leverancier, daarna de factuur |
| Je betaalt een rekening die je nooit als factuur hebt ingevoerd | De kostenrekening: huur, elektriciteit, brandstof |
| De eigenaar stort geld of neemt geld op | `Capital Accounts`, daarna de eigenaar |
| Je betaalt het loon van een werknemer | `Employee clearing account`, daarna de werknemer |
| Je koopt bedrijfsmiddelen | `Fixed assets, at cost`, daarna het activum |
| Je draagt belasting af aan de overheid | `Tax payable` |
| Een ontvangen of afgeloste lening | De rekening van de lening |
| Ontvangen bankrente, betaalde bankkosten | Een opbrengstenrekening, een kostenrekening |

Weet je niet zeker of iets wel een opbrengst of een kostenpost is, lees dan [Wat geen opbrengsten of kosten zijn](/concepts/not-income-not-expense/).

Als je `Account` leeg laat, komt het bedrag op `Suspense` te staan totdat je terugkomt en een rekening kiest.

## Btw op ontvangsten en betalingen

Bedragen op ontvangsten en betalingen worden gezien als **inclusief** btw, tenzij je iets anders aangeeft. Heb je 110 ontvangen en is het btw-tarief 10%, vul dan 110 in. Manager berekent dat 100 opbrengst is en 10 btw.

Vink `Amounts are tax exclusive` aan als de bedragen die je intypt exclusief btw zijn.

Bij facturen is het precies andersom: daar zijn bedragen exclusief btw, tenzij je `Amounts are tax inclusive` aanvinkt. Zie [Btw op transacties](/tax/tax-on-transactions/).

## Opties onder de regels

| Optie | Wat ze doet |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Voegt die kolommen toe aan de regels |
| `Amounts are tax exclusive` | De btw komt boven op de bedragen |
| `Fixed total` | Je vult het totaal in dat werkelijk via de bank is gegaan. Tellen de regels op tot een ander bedrag, dan komt het verschil op `Suspense` te staan. Handig als je het totaal kent, maar de verdeling nog niet hebt uitgezocht |
| `Custom title` | Wijzigt de titel op het afgedrukte document |
| `Footers` | Voegt tekst toe onder aan het afgedrukte document |

## Uitgewerkte voorbeelden

### Een contante verkoop

Een klant koopt goederen voor 55.00 inclusief 10% btw en betaalt contant.

- `Received in`: Winkelkassa. `Paid by`: `Other`.
- Regel: `Account` Omzet, `Tax Code` 10%, bedrag 55.00.

Manager legt 50.00 omzet en 5.00 verschuldigde btw vast.

Een contante verkoop hoeft niet met bankbiljetten en munten te zijn betaald. Het is elke verkoop waarbij de klant meteen betaalt, zodat er geen factuur nodig is. Een winkel met veel kleine verkopen kan één ontvangst invoeren voor de opbrengst van de hele dag, in plaats van één per verkoop.

::: note Wat bij een contante verkoop ontbreekt
Een ontvangst die rechtstreeks op een opbrengstenrekening of een artikel wordt geboekt, komt nooit op `Accounts receivable`. Ze verbruikt dus geen tegoed dat de klant bij je heeft, en ze staat niet op het rekeningoverzicht van de klant, ook niet als je de klant kiest in `Paid by`. Heb je een van beide nodig, maak dan een verkoopfactuur en leg de ontvangst daarop vast. Hetzelfde geldt als je met een gewone betaling bij een leverancier koopt.
:::

### Een klant betaalt een factuur

De snelle manier: open de factuur, klik op `Copy to` → `New Receipt`, kies de bankrekening en klik op `Create`. Zie [Betaald krijgen](/sales/getting-paid/).

### Eén betaling voor meerdere dingen

Je betaalt 1,340 aan een bouwmarkt: 900 aan materialen voor een klus, 240 aan gereedschap en 200 aan schoonmaakmiddelen.

- Drie regels, elk met een eigen rekening en bedrag.

Op het bankafschrift staat één afschrijving van 1,340 en in Manager ook, terwijl je kosten juist zijn verdeeld.

### Een terugbetaling van een leverancier

- `Paid by`: `Supplier`, kies de leverancier.
- Regel: dezelfde kostenrekening waarop de oorspronkelijke aankoop is geboekt. De terugbetaling verlaagt die kosten.

Was de oorspronkelijke aankoop een inkoopfactuur met een debetnota, gebruik dan `Accounts payable` en de leverancier. Zie [Debetnota's](/purchases/debit-notes/).

### Een betaling die wordt teruggedraaid

Een cheque van een klant komt onbetaald terug, of de bank draait een storting terug. Zie [Geweigerde en teruggedraaide betalingen](/banking/bounced-payments/).

## De lijsten

De lijsten `Receipts` en `Payments` tonen de datum, wanneer de bank de transactie heeft verwerkt, de referentie, wie heeft betaald of is betaald, de bankrekening, de beschrijving, de gebruikte rekeningen en het bedrag. Met `Search` vind je een transactie op bedrag, naam of referentie.

Interne overboekingen staan niet in deze lijsten. Ze hebben een eigen tabblad. Je ziet alle drie de soorten bij elkaar als je op het tabblad `Bank and Cash Accounts` op het saldo van een rekening klikt.

## Veel regels naar een andere rekening verplaatsen

`Find & recode`, onder aan de tabbladen `Receipts` en `Payments`, wijzigt de rekening of het btw-tarief van veel regels tegelijk.

1. Klik op `Find & recode`. Manager toont de ontvangstregels (of betalingsregels), met één rij per regel. Zo kun je één regel van een gesplitste transactie wijzigen zonder de andere.
2. Typ in het zoekvak om de lijst in te perken. Er wordt gezocht in de datum, bankrekening, beschrijving, rekening en het btw-tarief.
3. Vink de regels aan die je wilt wijzigen.
4. Kies onderaan de nieuwe `Account`, het nieuwe btw-tarief of beide. Wat je leeg laat, blijft zoals het is.
5. Klik op `Bulk Update`.

Regels met een artikel staan niet in de lijst, omdat het artikel hun rekening bepaalt.

::: example Eén opbrengstenrekening in drieën splitsen
Een cateraar heeft elke verkoop op één rekening “Omzet” vastgelegd. Ze wil bruiloften en privéfeesten nu apart zien. Ze hernoemt “Omzet” naar “Bedrijfscatering”, voegt twee opbrengstenrekeningen toe, zoekt in `Find & recode` de ontvangsten van bruiloften op, vinkt ze aan en verplaatst ze naar “Bruiloften”. Daarna doet ze hetzelfde voor de privéfeesten.
:::

Het is ook de snelle oplossing als een [bankregel](/banking/bank-rules/) geïmporteerde regels op de verkeerde rekening heeft gezet, of als je accountant aan het eind van het jaar besluit dat een hele groep betalingen op een andere kostenrekening thuishoort.

## Ontvangsten en betalingen die je niet zelf intypt

- **Geïmporteerde bankafschriften** maken ontvangsten en betalingen voor je aan. Zie [Bankafschriften importeren](/banking/import-bank-statements/).
- **Terugkerende** ontvangsten en betalingen, zoals huur, stel je één keer in. Zie [Terugkerende transacties](/customize/recurring-transactions/).
- **Kopieer naar** op een factuur vult een ontvangst of betaling voor die factuur in.

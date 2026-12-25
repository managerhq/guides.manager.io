---
title: "Financiële overzichten"
description: "Maak een winst- en verliesrekening, balans, geldstroomoverzicht en overzicht van mutaties in eigen vermogen, met vergelijkende kolommen."
sourceHash: "3a6493047119"
---
De financiële overzichten zijn de rapporten die je aan eigenaren, banken en de belastingdienst geeft. Je vindt ze op het tabblad `Reports` onder `Financial Statements`.

## Hoe rapporten in Manager werken

Rapporten worden opgeslagen, net als documenten.

1. Klik op de naam van een rapport. Je ziet de rapporten van die soort die je eerder hebt aangemaakt.
2. Klik op `New Report`.
3. Vul het formulier in en klik op `Create`.

Het rapport wordt telkens opnieuw berekend wanneer je het opent, zodat het altijd je actuele gegevens weergeeft. Wil je de versie van dit jaar maken, open dan die van vorig jaar, klik op `Clone` en wijzig de datums.

Wat Manager opslaat, is de definitie van het rapport: de datums, de titel, de kolommen en de opties. De cijfers slaat het niet op. Daaruit volgen twee dingen:

- Als je een opgeslagen rapport verwijdert, gaat er niets verloren. Je kunt het opnieuw aanmaken en krijgt dezelfde cijfers, want de transacties blijven onaangetast.
- Je kunt een rapport op de eerste dag van het jaar al voor het hele jaar opzetten. Telkens wanneer je het opent, toont het het jaar tot dan toe.

Op elk cijfer in een rapport kun je klikken om de transacties erachter te zien. Vanuit een rapport kun je afdrukken met `Print`, een `PDF` maken, het mailen met `Email` of met `Copy to clipboard` kopiëren om het in een spreadsheet te plakken.

## Opties die de meeste rapporten gemeen hebben

| Optie | Wat ze doet |
|---|---|
| `Title`, `Description` | De kop van het rapport |
| Kolommen | Een of meer perioden. Zie hieronder |
| `Accounting method` | `Accrual basis` of `Cash basis`. Zie [Winst is geen geld](/concepts/profit-vs-cash/) |
| `Rounding` | Rondt cijfers af, bijvoorbeeld op hele eenheden of op duizendtallen |
| `Groups to collapse` | Toont een groep rekeningen als één regel |
| `Show account codes` | Toont de codes naast de rekeningnamen |
| `Exclude zero balances` | Laat lege rekeningen weg |
| `Footer` | Tekst onderaan |

## Vergelijkende kolommen

Een rapport kan meerdere kolommen hebben. Elke kolom heeft zijn eigen datums en, in sommige rapporten, zijn eigen divisie.

Klik op `Add comparative column` om er een toe te voegen. Toepassingen:

| Je wilt | Kolommen |
|---|---|
| Dit jaar naast vorig jaar | Twee kolommen met de datums van elk jaar |
| Maand voor maand | Twaalf kolommen, één per maand |
| Vestiging voor vestiging | Eén kolom per [divisie](/accountants/divisions-and-projects/), dezelfde datums |
| Periode en cumulatief | Eén kolom voor de maand, één voor het jaar tot en met die maand |

## Winst- en Verliesrekening

Opbrengsten min kosten over een periode. Elke kolom heeft de datums `From` en `To`, optioneel een naam en optioneel een divisie.

De indeling, met subtotalen zoals de brutowinst, komt uit de winst-en-verlieskant van je [rekeningschema](/accountants/chart-of-accounts/).

Zo lees je het rapport:

| Regel | Vraag die ze beantwoordt |
|---|---|
| Omzet min kostprijs van de omzet = brutowinst | Verkoop je voor meer dan de goederen je kosten? |
| Brutowinst min bedrijfskosten | Dekt die marge de kosten om het bedrijf draaiende te houden? |
| `Net profit (loss)` | Wat er overblijft |

`Profit and Loss Statement by Group` toont de details van één groep, handig als die groep in het hoofdrapport is samengevouwen.

## Balans

Activa, vreemd vermogen en eigen vermogen op een datum. Elke kolom heeft één `Date`.

`Layout` bepaalt de opstelling:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` bevat alle winst tot en met de rapportdatum. Er is geen aparte regel “resultaat lopend boekjaar”: gebruik voor die uitsplitsing het Overzicht van Mutaties in Eigen Vermogen.

`Balance Sheet by Group` toont de details van één groep.

## Geldstroomoverzicht

Verklaart waarom het banksaldo over een periode is veranderd, in drie onderdelen:

| Onderdeel | Gebruikelijke inhoud |
|---|---|
| Operationele activiteiten | Geld van klanten, geld naar leveranciers en personeel, belasting |
| Investeringsactiviteiten | Aankoop en verkoop van apparatuur en beleggingen |
| Financieringsactiviteiten | Ontvangen en afgeloste leningen, stortingen en privéopnamen van eigenaren |

Het bestaat in twee vormen: `Direct method`, met een opsomming van ontvangen en betaald geld, en `Indirect method`, die bij de winst begint en corrigeert voor posten die geen geld zijn.

In welk onderdeel de mutaties van een rekening vallen, stel je in op de rekening, in het veld `Cash Flow Statement`. Groepen voor het overzicht maak je bij `Settings` → `Cash Flow Statement Groups`.

## Overzicht van Mutaties in Eigen Vermogen

Voor elke rekening van het eigen vermogen over een periode: saldo aan het begin, mutaties, saldo aan het einde. Voor `Retained earnings` staat de winst of het verlies over de periode op een eigen regel. Hier zie je de winst van het jaar los van die van eerdere jaren.

## Proefbalans en het grootboek

Onder `General Ledger`:

| Rapport | Toont |
|---|---|
| `Trial Balance` | Elke rekening met haar debet- of creditsaldo. Het totaal debet is gelijk aan het totaal credit |
| `General Ledger Summary` | Per rekening: beginsaldo, debetbedragen, creditbedragen, eindsaldo |
| `General Ledger Transactions` | Elke boeking, voor alle rekeningen of voor één |

Hierom vraagt een accountant of controleur.

## Overzichten op basis van cijfers die je al hebt

Soms heb je een overzicht nodig over een periode die nooit in Manager is ingevoerd: een bank vraagt om de winst- en verliesrekening van vorig jaar, of je wilt eerdere jaren als vergelijkende kolommen. Als je de totalen kent, bijvoorbeeld uit een spreadsheet, hoef je niet elke transactie in te voeren.

1. Maak één memoriaalboeking met als datum de laatste dag van de periode.
2. Crediteer elke opbrengstenrekening met haar totaal over de periode en debiteer elke kostenrekening met haar totaal.
3. Breng de boeking in evenwicht met `Retained earnings`: een debetbedrag als de periode winst opleverde.
4. Maak het rapport `Profit and Loss Statement` voor die periode. Herhaal dit voor elke eerdere periode en voeg ze toe als vergelijkende kolommen.

De balans verandert er niet door, want de winst maakt hoe dan ook deel uit van `Retained earnings`. Zie [Memoriaalboekingen](/accountants/journal-entries/).

## Begrotingen en prognoses

Onder `Forecasts` op het tabblad `Reports` staan twee rapporten. Ze werken verschillend.

### Begroting

Een begroting is een plan voor één periode dat je vergelijkt met wat er werkelijk is gebeurd. Je typt haar in het rapport zelf.

1. Klik op `Profit and Loss Statement (Actual vs Budget)` en daarna op `New Report`.
2. Vul `From` en `To` in, kies de `Accounting method`, en een `Division` als de begroting voor één divisie geldt.
3. Voeg een regel toe voor elke opbrengsten- en kostenrekening die je begroot, met bij `Amount` het bedrag voor de periode. Voer opbrengsten in als positief getal en kosten als negatief getal.
4. Vink desgewenst `Exclude zero balances` en `Round decimals` aan. Klik op `Create`.

Het rapport toont de werkelijke en de begrote cijfers voor die periode naast elkaar. Eén rapport bevat één begroting. Wil je een begroting per maand, maak dan de eerste aan, dupliceer die met `Clone` voor elke volgende maand en wijzig de datums en bedragen.

Zet eerst je [rekeningschema](/accountants/chart-of-accounts/) op: je kunt alleen begroten voor rekeningen die bestaan.

### Prognose

Een prognose berekent toekomstige opbrengsten en kosten op basis van een beginbedrag en een groeipercentage.

1. Ga naar `Settings` → `Forecasts` en klik op `New Forecast`.
2. Vul bij `Date` de datum van het eerste prognosebedrag in en kies bij `Repeat` hoe vaak het zich herhaalt, van `Every day` tot `Every year`, of `Never` voor een eenmalig bedrag.
3. Als het zich herhaalt, vul dan `Growth` in: het percentage waarmee elk bedrag groter is dan het vorige. Gebruik een negatief getal voor een daling.
4. Voeg een regel toe voor elke rekening, met bij `Amount` het beginbedrag. Opbrengsten zijn positief, kosten negatief.
5. Ga naar `Reports` → `Forecast Profit & Loss Statement` → `New Report` en voeg een kolom toe voor elke periode die je wilt zien. Dit rapport verschijnt zodra je een prognose hebt.

::: example
Een prognose met datum 1 april, `Every month`, `Growth` 5% en een omzet van 10,000 geeft 10,000 in april, 10,500 in mei en 11,025 in juni.
:::

Goed om te weten:

- **Elke prognose telt mee in elk prognoserapport.** Je kunt niet kiezen welke prognoses een rapport gebruikt. Vink `Inactive` aan bij een prognose om die buiten beschouwing te laten.
- Daar kun je je voordeel mee doen. Maak één prognose voor opbrengsten die met 5% groeien en een andere voor kosten die met 2% groeien, en het rapport voegt ze samen.
- Stem `Repeat` af op de kolommen waarover je wilt rapporteren. Voer voor maandkolommen maandbedragen in die zich herhalen met `Every month`.

Ben je tevreden over een prognose, neem de cijfers dan over in een begrotingsrapport om de werkelijke resultaten ermee te vergelijken.

## Overzichten delen

Geef rapporten een duidelijke titel en vermeld de periode. Stuur je elke maand dezelfde set, bewaar dan van elke soort één opgeslagen rapport en dupliceer het elke maand.

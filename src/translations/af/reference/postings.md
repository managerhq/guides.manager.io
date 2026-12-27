---
title: "Wat elke transaksie boek"
description: "Naslaan: die debiete en krediete wat Manager uit elke soort dokument aflei, met die uitwerking van belasting, voorraad en buitelandse geldeenhede."
sourceHash: "68c539744401"
---
Manager stoor dokumente en lei die grootboek daaruit af. Hierdie bladsy lys wat elke dokument boek. Gebruik dit om die uitwerking van 'n dokument te voorspel, om 'n syfer te verklaar, of wanneer jy sagteware skryf wat dokumente deur die [API](/admin/api/) skep.

Konvensies:

- **Dt** is 'n debiet, **Kt** 'n krediet.
- Boekings kry die datum van die dokument, tensy anders vermeld.
- “Die lyn se rekening” beteken die rekening wat op die lyn gekies is, of die rekening wat uit die item op die lyn volg.
- Kontrolerekeninge word altyd saam met hul subrekening geboek: die kliënt, verskaffer, werknemer, bate en so meer.
- Bedrae word teen die dokument se wisselkoers na die basisgeldeenheid omgereken.

## Dokumente wat niks boek nie

Hulle teken voornemens of fisiese bewegings aan. Hulle raak nooit 'n rekeningsaldo nie.

| Dokument | Uitwerking |
|---|---|
| Verkoopskwotasie, aankoopskwotasie | Geen |
| Verkoopsbestelling | `Qty reserved` |
| Aankoopsbestelling | `Qty on order` |
| Afleweringsnota | `Qty on hand` af. `Qty to deliver` af, of `Qty to invoice` op as die goedere nog nie gefaktureer is nie |
| Goedere-ontvangs | `Qty on hand` op. `Qty to receive` af, of `Qty awaiting invoice` op as die goedere nog nie gefaktureer is nie |
| Voorraadoorplasing | `Qty on hand` skuif tussen liggings |

Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

## Bank en kontant

### Kwitansie

| | Rekening |
|---|---|
| Dt | Die bank- of kontantrekening (binne `Cash & cash equivalents`), vir die totaal |
| Kt | Die lyn se rekening, vir elke lyn se netto bedrag |
| Kt | Die belastingkode se rekening (gewoonlik `Tax payable`), vir die belasting op elke lyn |

Bykomende uitwerking:

- 'n Lyn met 'n voorraaditem is 'n kontantverkoop: dit boek ook die koste-van-verkope-paar wat onder Verkoopsfaktuur gewys word, en verminder `Qty on hand` en `Qty owned`.
- 'n Lyn sonder 'n rekening word op `Suspense` geboek.
- Met `Fixed total` word enige verskil tussen die totaal en die lyne op `Suspense` geboek.

### Betaling

| | Rekening |
|---|---|
| Dt | Die lyn se rekening, vir elke lyn se netto bedrag |
| Dt | Die belastingkode se rekening, vir die belasting op elke lyn |
| Kt | Die bank- of kontantrekening, vir die totaal |

'n Lyn met 'n voorraaditem debiteer `Inventory on hand` en vermeerder `Qty on hand` en `Qty owned`.

### Oorplasing tussen rekeninge

| | Rekening |
|---|---|
| Dt | Die bankrekening waarin die geld ontvang word |
| Kt | Die bankrekening waaruit betaal word |

Die twee bankrekeninge word direk geboek. Die rekening `Inter Account Transfers` word net gebruik wanneer 'n oorplasing as 'n afsonderlike betaling en kwitansie aangeteken word wat elkeen daarop geboek is: sien [Oorplasings tussen rekeninge](/banking/transfers/).

### Bankrekonsiliasie

Boek niks nie. Dit vergelyk 'n bankstaatsaldo met die verrekende transaksies.

## Verkope

### Verkoopsfaktuur

| | Rekening |
|---|---|
| Dt | `Accounts receivable` (kliënt, hierdie faktuur), vir die totaal |
| Kt | Die lyn se rekening, vir elke lyn se netto bedrag. Vir 'n voorraaditem: `Inventory - sales`, of die item se pasgemaakte inkomsterekening |
| Kt | Die belastingkode se rekening, vir die belasting |

Vir elke lyn met 'n voorraaditem kom daar by:

| | Rekening | Bedrag |
|---|---|---|
| Dt | `Inventory - cost`, of die item se pasgemaakte uitgawerekening | Hoeveelheid × die item se eenheidskoste op die faktuurdatum |
| Kt | `Inventory on hand` | Dieselfde |

Opsies:

| Opsie | Boeking |
|---|---|
| `Rounding` | Die afrondingsverskil na `Rounding expense` |
| `Withholding tax` | Dt `Withholding tax receivable` (kliënt), Kt `Accounts receivable`, vir die bedrag wat teruggehou is |

Hoeveelhede: `Qty owned` af. `Qty to deliver` op, of `Qty on hand` af as `Also acts as delivery note` gemerk is. As die goedere voor die faktuur afgelewer is, daal `Qty to invoice` en `Qty to deliver` verander nie.

### Kredietnota

Die omgekeerde van 'n verkoopsfaktuur.

| | Rekening |
|---|---|
| Dt | Die lyn se rekening, netto |
| Dt | Die belastingkode se rekening, belasting |
| Kt | `Accounts receivable` (kliënt; die gekose faktuur, of outomaties gepaar) |

Vir voorraaditems: Dt `Inventory on hand`, Kt `Inventory - cost`, teen die eenheidskoste op die datum van die kredietnota.

### Laatbetalingsfooi

| | Rekening |
|---|---|
| Dt | `Accounts receivable` (kliënt, die faktuur) |
| Kt | `Late payment fees` |

### Faktureerbare tyd

| Wanneer | Dt | Kt |
|---|---|---|
| Ingevoer | `Billable time` (kliënt) | `Billable time - movement` |
| Gefaktureer, op die faktuurdatum | `Billable time - movement` | `Billable time` (kliënt) |
| | (en die faktuurlyn krediteer `Billable time - invoiced`) | |
| Afgeskryf, op die afskrywingsdatum | `Billable time - movement` | `Billable time` (kliënt) |

### Terughoudingsbelastingkwitansie

| | Rekening |
|---|---|
| Dt | `Withholding tax` |
| Kt | `Withholding tax receivable` (kliënt) |

## Aankope

### Aankoopsfaktuur

| | Rekening |
|---|---|
| Dt | Die lyn se rekening, netto. Vir 'n voorraaditem: `Inventory on hand` |
| Dt | Die belastingkode se rekening, belasting |
| Kt | `Accounts payable` (verskaffer, hierdie faktuur), vir die totaal |

Opsies:

| Opsie | Boeking |
|---|---|
| `Freight-in` | Die vragbedrag word by die voorraadlyne getel, in verhouding tot hul waarde |
| `Withholding tax` | Dt `Accounts payable`, Kt `Withholding tax payable` (verskaffer) |

Hoeveelhede: `Qty owned` op. `Qty to receive` op, of `Qty on hand` op as `Also acts as goods receipt` gemerk is. As die goedere voor die faktuur ontvang is, daal `Qty awaiting invoice` en `Qty to receive` verander nie.

### Debietnota

Die omgekeerde van 'n aankoopsfaktuur: Dt `Accounts payable`; Kt die lyn se rekening of `Inventory on hand`; Kt belasting.

### Uitgawe-eis

| | Rekening |
|---|---|
| Dt | Die lyn se rekening, netto |
| Dt | Die belastingkode se rekening, belasting |
| Kt | Hang af van `Paid by`: 'n werknemer → `Employee clearing account`; 'n kapitaalrekening → `Capital Accounts`; 'n uitgawe-eisbetaler → `Expense claims` |

## Betaalstaat

### Betaalstrokie

| | Rekening | Bedrag |
|---|---|---|
| Dt | Elke verdienste-item se uitgawerekening | Verdienste |
| Kt | Elke aftrekkingsitem se rekening | Aftrekkings |
| Kt | `Employee clearing account` (werknemer) | Netto besoldiging = verdienste − aftrekkings |
| Dt | Elke bydrae-item se uitgawerekening | Bydraes |
| Kt | Elke bydrae-item se lasrekening | Bydraes |

## Bates

### Waardeverminderingsinskrywing

| | Rekening |
|---|---|
| Dt | `Fixed assets - depreciation`, of die bate se pasgemaakte uitgawerekening |
| Kt | `Fixed assets, accumulated depreciation` (bate) |

### Amortisasie-inskrywing

| | Rekening |
|---|---|
| Dt | `Intangible assets - amortization` |
| Kt | `Intangible assets, accumulated amortization` (bate) |

### Vervreemding van 'n vaste of ontasbare bate

Nie 'n dokument nie: dit volg wanneer jy die vervreemdingsmerkblokkie op die bate merk. Op die vervreemdingsdatum:

| | Rekening | Bedrag |
|---|---|---|
| Dt | Opgehoopte waardevermindering (bate) | Opgehoopte waardevermindering |
| Dt | `Fixed assets - loss on disposal`, of die gekose rekening | Boekwaarde |
| Kt | `Fixed assets, at cost` (bate) | Koste |

Verkoopsopbrengs wat teen die bate se kosprysrekening geboek is, met 'n datum op of voor die vervreemdingsdatum, verminder die bedrag wat na verlies op vervreemding gaan. Sien [Vaste bates](/assets/fixed-assets/).

## Voorraad

### Voorraadafskrywing

| | Rekening | Bedrag |
|---|---|---|
| Dt | Die gekose afskrywingsrekening (verstek: die uitgawerekening vir voorraadafskrywings) | Hoeveelheid × eenheidskoste op daardie datum |
| Kt | `Inventory on hand` | Dieselfde |

### Produksiebestelling

| | Rekening | Bedrag |
|---|---|---|
| Kt | `Inventory on hand`, vir elke materiaal | Hoeveelheid × eenheidskoste |
| Kt | Elke nie-voorraadkosterekening wat bygevoeg is | Die bedrag wat ingevoer is |
| Dt | `Inventory on hand`, vir die voltooide item | Die totaal van bogenoemde |

### Eenheidskoste

Elke “eenheidskoste” hierbo is die item se inskrywing in `Settings` → `Inventory Unit Costs` met die jongste datum op of voor die transaksiedatum. Sonder 'n inskrywing is die koste nul. Sien [Voorraadkosteberekening](/inventory/costing/).

## Joernaalinskrywing

Presies die debiete en krediete wat ingevoer is, plus belastinglyne waar 'n belastingkode gebruik word. 'n Verskil wat nie balanseer nie, word op `Suspense` geboek.

## Beginsaldo's

Elke beginsaldo word op sy eie rekening geboek en kry sy teenkant uit `Retained earnings`. Beginsaldo's kom voor alle gedateerde transaksies. Sien [Beginsaldo's](/accountants/starting-balances/).

## Belasting

| Op die lyn | Boeking |
|---|---|
| Bedrag sonder belasting | Netto na die lyn se rekening; belasting word bygetel en op die belastingkode se rekening geboek |
| Bedrag met belasting ingesluit | Belasting = bedrag ÷ (100 + koers) × koers, uit die bedrag gehaal; die res na die lyn se rekening |
| Kode met `Reverse charged` | Die belasting word twee keer geboek, as 'n debiet en 'n krediet, wat netto nul gee |
| Kode met `Pass-through (100%)` | Die hele lynbedrag na die belastingkode se rekening |
| 'n Kode met veelvuldige koerse | Elke komponent na sy eie rekening |

## Inskrywings wat Manager byvoeg wanneer verslae opgestel word

Hulle word nie gestoor nie en is nie aan 'n dokument gekoppel nie. Hulle word bereken elke keer wanneer 'n verslag loop.

| Inskrywing | Wat dit doen | Sien |
|---|---|---|
| Wins na eienaarsbelang | Elke boeking op 'n inkomste- of uitgawerekening word ook by `Retained earnings` op die balansstaat getel | [Jaareinde](/accountants/year-end/) |
| Herwaardering van buitelandse geldeenhede | Herbereken elke saldo in 'n buitelandse geldeenheid teen die jongste koers op of voor die verslagdatum; die verskil gaan na `Foreign exchange gains (losses)` | [Valutawinste en -verliese](/currencies/gains-and-losses/) |
| Herwaardering van beleggings | Herbereken elke belegging teen hoeveelheid × jongste markprys; die verskil gaan na `Investment gains (losses)` | [Beleggings](/assets/investments/) |
| Negatiewe voorraad | Skuif die waarde van items waarvan die hoeveelheid in jou besit nul of negatief is, van `Inventory on hand` na `Negative inventory clearing` | [Voorraadprobleme](/inventory/troubleshooting/) |
| Outomatiese paring van fakture | Pas kwitansies, betalings en krediete wat geen faktuur noem nie, in volgorde van vervaldatum op fakture toe | [Om betaal te word](/sales/getting-paid/) |
| Kontantgrondslag | Wanneer 'n verslag `Cash basis` gebruik: verwyder die onbetaalde deel van elke faktuur se inkomste, uitgawe en belasting | [Wins is nie kontant nie](/concepts/profit-vs-cash/) |
| Interdivisionele lening | Balanseer elke afdeling wanneer 'n transaksie oor afdelings heen strek | [Afdelings en projekte](/accountants/divisions-and-projects/) |

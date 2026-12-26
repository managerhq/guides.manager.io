---
title: "Ingeboude rekeninge"
description: "Naslaan: elke rekening wat Manager self skep, waar dit staan, wat dit laat verskyn en waarvoor dit dien."
sourceHash: "1efad2ad0ded"
---
Manager voeg rekeninge by jou [tabel van rekeninge](/accountants/chart-of-accounts/) soos jy funksies begin gebruik. Jy kan hulle hernoem, 'n kode aan hulle gee en hulle na 'n ander groep skuif. Jy kan hulle nie skrap terwyl die funksie wat hulle nodig het, in gebruik is nie. Hulle verdwyn sodra dit nie meer in gebruik is nie.

## Balansstaat: bates

| Rekening | Verskyn wanneer | Bevat |
|---|---|---|
| `Cash & cash equivalents` | Jy 'n bank- of kontantrekening byvoeg | Die totaal van alle bank- en kontantrekeninge |
| `Accounts receivable` | Jy 'n kliënt byvoeg | Wat kliënte jou skuld |
| `Inventory on hand` | Jy 'n voorraaditem byvoeg | Die koste van die voorraad wat aan jou behoort |
| `Negative inventory clearing` | Jy 'n voorraaditem byvoeg | Koste wat gekoppel is aan items waarvan die hoeveelheid in jou besit nul of negatief is. Gewoonlik leeg |
| `Fixed assets, at cost` | Jy 'n vaste bate byvoeg | Wat jy vir vaste bates betaal het |
| `Fixed assets, accumulated depreciation` | Jy 'n vaste bate byvoeg | Waardevermindering wat tot op datum afgeskryf is ('n negatiewe bedrag) |
| `Intangible assets, at cost` | Jy 'n ontasbare bate byvoeg | Wat jy vir ontasbare bates betaal het |
| `Intangible assets, accumulated amortization` | Jy 'n ontasbare bate byvoeg | Amortisasie wat tot op datum afgeskryf is |
| `Investments` | Jy 'n belegging byvoeg | Beleggings teen markwaarde |
| `Special Accounts` | Jy 'n spesiale rekening byvoeg | Die totaal van die spesiale rekeninge op die verstekkontrolerekening |
| `Billable time` | Jy faktureerbare tyd aanteken | Werk wat gedoen en nog nie gefaktureer is nie |
| `Billable expenses` | Jy faktureerbare uitgawes aanskakel | Koste wat na kliënte deurgereken moet word |
| `Withholding tax receivable` | Jy dit aanskakel by `Settings` → `Withholding tax` | Belasting wat kliënte teruggehou het en waarvoor jy nog op sertifikate wag |
| `Withholding tax` | Jy 'n terughoudingsbelastingkwitansie aanteken | Gesertifiseerde terughoudingsbelasting wat jy kan eis |

## Balansstaat: laste

| Rekening | Verskyn wanneer | Bevat |
|---|---|---|
| `Accounts payable` | Jy 'n verskaffer byvoeg | Wat jy verskaffers skuld |
| `Tax payable` | Jy 'n belastingkode met 'n koers byvoeg wat die verstekrekening gebruik | Belasting gehef min belasting betaal: wat jy die belastingowerheid skuld |
| `Employee clearing account` | Jy 'n werknemer byvoeg | Wat jy werknemers skuld, of wat hulle jou skuld |
| `Expense claims` | Jy 'n uitgawe-eisbetaler byvoeg | Wat jy mense skuld wat besigheidskoste betaal het |
| `Withholding tax payable` | Jy dit aanskakel by `Settings` → `Withholding tax` | Belasting wat jy van verskaffers teruggehou het en aan die belastingowerheid skuld |
| `Interdivisional loan` | Jy 'n afdeling byvoeg | Wat afdelings mekaar skuld. Vir die besigheid as geheel is dit netto nul |

## Balansstaat: eienaarsbelang

| Rekening | Verskyn wanneer | Bevat |
|---|---|---|
| `Retained earnings` | Altyd | Alle wins en verlies tot op datum, plus die teenboekings van beginsaldo's en direkte boekings |
| `Capital Accounts` | Jy 'n kapitaalrekening byvoeg | Die eienaars se belange |
| `Inter Account Transfers` | Jy 'n bank- of kontantrekening byvoeg | 'n Verrekeningsrekening vir oorplasings wat as afsonderlike betalings en kwitansies aangeteken is. Behoort nul te wees |
| `Suspense` | Altyd, maar word net gewys wanneer dit 'n saldo het | Bedrae wat Manager nie kon plaas nie. Behoort nul te wees |

## Inkomstestaat: inkomste

| Rekening | Verskyn wanneer | Bevat |
|---|---|---|
| `Inventory - sales` | Jy 'n voorraaditem byvoeg | Verkope van voorraaditems |
| `Billable time - invoiced` | Jy faktureerbare tyd aanteken | Tyd wat gefaktureer is |
| `Billable time - movement` | Jy faktureerbare tyd aanteken | Tyd aangeteken min tyd wat gefaktureer of afgeskryf is |
| `Billable expenses - invoiced` | Jy faktureerbare uitgawes aanskakel | Uitgawes wat deurgereken is |
| `Late payment fees` | Jy 'n laatbetalingsfooi aanteken | Fooie wat van kliënte gehef is |
| `Investment gains (losses)` | Jy 'n belegging byvoeg | Verandering in die markwaarde van beleggings |

## Inkomstestaat: uitgawes

| Rekening | Verskyn wanneer | Bevat |
|---|---|---|
| `Inventory - cost` | Jy 'n voorraaditem byvoeg | Koste van voorraaditems wat verkoop is |
| Voorraad Afskrywings | Jy 'n voorraadafskrywing aanteken | Koste van voorraad wat afgeskryf is |
| `Billable expenses - cost` | Jy faktureerbare uitgawes aanskakel | Koste van uitgawes wat deurgereken is |
| `Fixed assets - depreciation` | Jy 'n vaste bate byvoeg | Waardevermindering vir die tydperk |
| `Fixed assets - loss on disposal` | Jy 'n vaste bate vervreem | Boekwaarde van bates wat vervreem is, min die opbrengs |
| `Intangible assets - amortization` | Jy 'n ontasbare bate byvoeg | Amortisasie vir die tydperk |
| `Intangible assets - loss on disposal` | Jy 'n ontasbare bate vervreem | Boekwaarde van ontasbare bates wat vervreem is, min die opbrengs |
| `Foreign exchange gains (losses)` | Jy 'n buitelandse geldeenheid byvoeg | Valutawinste en -verliese, gerealiseer en ongerealiseer |
| `Rounding expense` | Jy `Rounding` op 'n verkoopsfaktuur gebruik | Afrondingsverskille |

## Kontrolerekeninge en hul pasgemaakte weergawes

Baie van die balansstaatrekeninge hierbo is kontrolerekeninge: een lyn wat 'n hulpgrootboek optel. Jy kan onder `Settings` → `Control Accounts` nog rekeninge van elke soort skep en rekords aan hulle toewys. Sodra niks meer die verstekrekening gebruik nie, verdwyn dit. Sien [Kontrolerekeninge](/accountants/control-accounts/).

## Rekeninge wat jy self skep

Al die res: jou verkooprekeninge vir dienste, elke gewone uitgawe, lenings, aandelekapitaal, oplopings en vooruitbetalings. Sien [Tabel van rekeninge](/accountants/chart-of-accounts/).

---
title: "Belastingverslae en die betaling van belasting"
description: "Kry die syfers vir jou belastingopgawe, gaan hulle na, en teken die betaling aan die belastingowerheid aan."
navTitle: "Belastingverslae"
sourceHash: "b35b156167b0"
---
Aan die einde van elke belastingtydperk het jy twee dinge nodig: die syfers wat op die opgawe moet kom, en 'n rekord van die betaling of terugbetaling.

## Die verslae

Hulle is op die `Reports`-oortjie onder die opskrif `Tax Codes`, sodra jy 'n belastingkode het.

| Verslag | Wys | Gebruik dit vir |
|---|---|---|
| `Tax Summary` | Vir elke belastingkode: belasting ingevorder op verkope, belasting betaal op aankope, en die netto bedrag | Die hoofsyfers vir die opgawe |
| `Tax Audit` | Vir elke belastingkode: netto verkope en aankope en die belasting, met deurklik na elke transaksie | Om die syfers na te gaan en vrae daaroor te beantwoord |
| `Tax Totals` | Vir elke belastingkode en komponent: totaal voor belasting, belasting, totaal met belasting ingesluit | Opgawes wat belasbare omset vra |
| `Tax Transactions` | Elke belaste lyn in die tydperk | 'n Volledige lys, vir nagaan of uitvoer |
| `Tax Reconciliation` | Die belastingrekeninge: openingsaldo, belasting wat uit belastingkodes ontstaan, betalings en terugbetalings, sluitingsaldo | Om te bewys dat die balansstaat met jou opgawes klop |
| `Taxable Sales per Customer` | Belasbare verkope volgens kliënt gegroepeer | Opgawes wat kliënte lys |
| `Taxable Purchases per Supplier` | Belasbare aankope volgens verskaffer gegroepeer | Opgawes wat verskaffers lys |

## Skep 'n verslag

1. Klik die verslag se naam, dan `New Report`.
2. Voer die tydperk in by `From` en `To`.
3. Kies die `Accounting method`:
   - `Accrual basis`: belasting tel op die faktuurdatum.
   - `Cash basis`: belasting tel wanneer die faktuur betaal word, in verhouding tot hoeveel betaal is.
4. Klik `Create`.

Verslae word gestoor. Maak in die volgende tydperk die vorige tydperk se verslag oop, klik `Clone` en verander die datums.

## Gaan na voordat jy indien

1. **Maak die `Suspense`-rekening skoon** en kategoriseer alle ingevoerde banktransaksies. Enigiets wat nie gekategoriseer is nie, het geen belastingkode nie.
2. **Maak `Tax Audit` oop** en gaan vlugtig deur elke kode se transaksies. Soek aankope met 'n verkoopstipe kode, en groot of onbekende bedrae.
3. **Soek ontbrekende kodes.** Klik 'n inkomsterekening se saldo op `Summary` en kyk of elke lyn wat belasting moet dra, dit wel het.
4. **Rekonsilieer.** In `Tax Reconciliation` moet die sluitingsaldo van `Tax payable` die bedrag wees wat jy op die punt staan om te betaal, plus enigiets wat van vroeër tydperke onbetaal is.

## Teken die betaling aan

Wanneer jy die belastingowerheid betaal:

1. `Payments` → `New Payment`.
2. `Paid from`: jou bankrekening. `Payee`: `Other`, die belastingowerheid.
3. Lyn: `Account` `Tax payable`. Bedrag: wat jy betaal het. **Geen belastingkode nie.**

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Belasting betaalbaar | 1,850.00 | |
| Kontant en kontantekwivalente | | 1,850.00 |

'n Terugbetaling van die belastingowerheid is op dieselfde manier 'n kwitansie na `Tax payable`.

Ná die betaling behoort `Tax payable` slegs belasting te wys wat ontstaan het sedert die einde van die tydperk waarvoor jy betaal het.

## Afronding en aansuiwerings

Opgawes word dikwels tot heel eenhede afgerond. As jy 1,850 betaal en die boeke sê 1,850.37, bly die 0.37 in `Tax payable`. Maak dit skoon met 'n klein joernaalinskrywing na 'n uitgawe- of inkomsterekening.

Boetes en rente wat die belastingowerheid hef, is nie belasting nie: teken hulle teen 'n uitgawerekening aan, nie teen `Tax payable` nie.

## Sluit die tydperk

Stel ná indiening die [sluitdatum](/accountants/lock-date/) op die laaste dag van die tydperk, sodat die syfers wat jy gerapporteer het nie kan verander nie.

## Landspesifieke opgawes

Party lande se opgawes het blokkies wat nie een tot een met belastingkodes ooreenstem nie. Kyk by `Extensions` op die boonste balk vir jou land: verskeie verskaf 'n werkblad of opgawe in die amptelike uitleg. Sien [Uitbreidings](/customize/extensions/).

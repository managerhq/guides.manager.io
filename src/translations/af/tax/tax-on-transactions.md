---
title: "Belasting op transaksies"
description: "Hoe om 'n belastingkode op 'n lyn te plaas, bedrae met en sonder belasting ingesluit, en waar die merkblokkie tussen dokumente verskil."
sourceHash: "faf4d62d41a2"
---
Sodra jy ten minste een [belastingkode](/tax/tax-codes/) het, verskyn 'n `Tax Code`-kolom op die lyne van jou transaksies. Kies 'n kode op 'n lyn en Manager bereken die belasting vir daardie lyn.

## Ingesluit of uitgesluit

'n Prys kan **voor** belasting gekwoteer word (“100 plus belasting”) of **met belasting ingesluit** (“110 belasting ingesluit”). Jy sê vir Manager watter soort getal jy intik.

<div data-widget="tax"></div>

Die berekening, vir 'n bedrag van 110 teen 10%:

| Jy tik | Betekenis | Belasting | Netto | Totaal |
|---|---|--:|--:|--:|
| 110, belasting uitgesluit | 110 voor belasting | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, belasting ingesluit | 110 met belasting ingesluit | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Belasting word op elke lyn bereken en afgerond.

## Die merkblokkie verskil van dokument tot dokument

Dit vang mense uit.

| Dokument | Bedrae word hanteer as | Om dit te verander, merk |
|---|---|---|
| Verkoopskwotasies, verkoopsbestellings en verkoopsfakture; kredietnotas | Belasting **uitgesluit** | `Amounts are tax inclusive` |
| Aankoopkwotasies, aankoopsbestellings en aankoopsfakture; debietnotas | Belasting **uitgesluit** | `Amounts are tax inclusive` |
| Uitgawe-eise | Belasting **uitgesluit** | `Amounts are tax inclusive` |
| Kwitansies en betalings | Belasting **ingesluit** | `Amounts are tax exclusive` |
| Joernaalinskrywings | Belasting **ingesluit**, altyd | – |

Die redenasie: 'n faktuur word gewoonlik uit pryse voor belasting opgebou. 'n Kwitansie of betaling begin by die bedrag wat werklik in die bank beweeg het, en dit sluit belasting in.

As jy altyd op een manier werk, stel die merkblokkie in `Form Defaults` vir daardie oortjie.

::: warning Itempryse word nie omgeskakel nie
'n Verkoopprys of aankoopprys wat by 'n voorraaditem of nie-voorraaditem gestoor is, word ingevul net soos dit is. As jy die merkblokkie merk of ontmerk, word die prys nie herbereken nie. Besluit of jou itempryse belasting insluit, en stel die merkblokkie daarvolgens.
:::

## Wat geboek word

Die netto bedrag gaan na die rekening op die lyn. Die belasting gaan na die belastingkode se rekening, gewoonlik `Tax payable`.

'n Verkoop van 100 plus 10% belasting:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar | 110.00 | |
| Verkope | | 100.00 |
| Belasting betaalbaar | | 10.00 |

'n Aankoop van 100 plus 10% belasting:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Herstelwerk | 100.00 | |
| Belasting betaalbaar | 10.00 | |
| Rekeninge betaalbaar | | 110.00 |

Ná albei is `Tax payable` nul: jy het 10 ingevorder en 10 betaal.

## Lyne waar jy nie 'n belastingkode moet gebruik nie

- **Die betaling van 'n faktuur.** 'n Kwitansie- of betalingslyn na `Accounts receivable` of `Accounts payable` het geen belastingkode nie. Die belasting is op die faktuur hanteer.
- **Geld wat nie 'n verkoop of aankoop is nie:** oorplasings, lenings, die eienaar se geld, lone.
- **Betaling aan die belastingowerheid.** Dit is 'n betaling na `Tax payable` sonder 'n belastingkode.
- **Aankope waar jy nie die belasting kan terugeis nie.** Voer die volle bedrag sonder 'n belastingkode in, sodat die belasting deel van die koste word.

## Gedeeltelik private uitgawes

Wanneer 'n deel van 'n aankoop vir die eienaar se private gebruik is, kan die belasting op daardie deel gewoonlik nie teruggeëis word nie. Verdeel die aankoop in twee lyne: die besigheidsdeel met die belastingkode, en die private deel, met sy belasting ingesluit, sonder 'n belastingkode en teen die eienaar geboek.

::: example Brandstof vir 110 met 10% belasting ingesluit, waarvan die helfte privaat is
Ingevoer op 'n betaling, waar bedrae belasting insluit:

| Lyn | Rekening | Bedrag | Belastingkode |
|---|---|--:|---|
| Besigheidsdeel | Motorvoertuig uitgawes | 55.00 | GST 10% |
| Private deel | Die eienaar se kapitaalrekening, as onttrekkings | 55.00 | Geen |

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Motorvoertuig uitgawes | 50.00 | |
| Belasting betaalbaar | 5.00 | |
| Kapitaalrekeninge (eienaar) | 55.00 | |
| Kontant en kontantekwivalente | | 110.00 |

Slegs 5 van die 10 belasting word teruggeëis, en belastingverslae wys 'n aankoop van 50.
:::

Dieselfde verdeling werk op 'n aankoopsfaktuur of 'n uitgawe-eis. Vra jou rekenmeester watter deel toegelaat word.

## Belasting op joernaalinskrywings

As 'n lyn van 'n joernaalinskrywing in belastingverslae moet verskyn, gee dit 'n belastingkode. Die bedrag word hanteer asof dit belasting insluit, en Manager skei die belasting uit. Gebruik `For tax purposes, this is` om te sê of dit as 'n verkoop of 'n aankoop tel.

## Gemengde koerse op een dokument

Elke lyn het sy eie belastingkode, dus kan een faktuur lyne teen die standaardkoers, 'n verlaagde koers en die nulkoers meng.

## Die belastingkolom op gedrukte dokumente

Merk `Show tax amount column` op 'n dokument om die belasting vir elke lyn te druk. Totale vir elke belastingkode word onderaan gedruk.

## Belasting op die kontantgrondslag

As jy belasting rapporteer wanneer jy betaal word, nie wanneer jy faktureer nie, voer jy steeds alles op dieselfde manier in. Kies `Cash basis` as die `Accounting method` op die belastingverslae. Sien [Belastingverslae](/tax/tax-reports/).

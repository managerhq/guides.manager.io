---
title: "Valutawinste en -verliese"
description: "Waar die bedrag in Buitelandse valuta verdienste (verliese) vandaan kom, gerealiseer teenoor ongerealiseer, en hoe om dit na te gaan."
sourceHash: "4ab156596423"
---
As jy buitelandse saldo's hou, het jou inkomstestaat 'n lyn met die naam `Foreign exchange gains (losses)`. Jy boek nooit self daarop nie. Hierdie bladsy verduidelik hoe Manager by die bedrag uitkom.

## Die berekening

Elke keer wanneer 'n verslag vir 'n datum opgestel word, doen Manager die volgende vir elke bankrekening, kliënt, verskaffer, werknemer en spesiale rekening in 'n buitelandse geldeenheid:

1. Tel die saldo in die **buitelandse geldeenheid** tot op die verslagdatum op.
2. Tel op teen watter bedrag daardie saldo in die **basisgeldeenheid** aangeteken is, met die koers waarteen elke transaksie ingevoer is.
3. Reken die buitelandse saldo om teen die **sluitingskoers**: die jongste wisselkoers op of voor die verslagdatum.
4. Die verskil tussen 3 en 2 is die wins of verlies.

Die balansstaat wys die saldo teen die waarde volgens die sluitingskoers. Die wins of verlies gaan na `Foreign exchange gains (losses)`.

Vir 'n tydperk wys die inkomstestaat die **verandering** in daardie bedrag tussen die dag voordat die tydperk begin en die dag waarop dit eindig.

::: example
'n Eurobankrekening hou 5,000 EUR. Die euro's het aangekom toe die koers 1.08 was, dus dra die boeke hulle teen 5,400 USD.

| Verslagdatum | Sluitingskoers | Waarde op balansstaat | Wins (verlies) tot op datum |
|---|--:|--:|--:|
| 31 Maart | 1.10 | 5,500 | 100 |
| 30 April | 1.07 | 5,350 | (50) |

Die inkomstestaat vir April wys 'n verlies van 150: die beweging van +100 na −50.
:::

## Gerealiseer en ongerealiseer

| | Betekenis |
|---|---|
| **Ongerealiseer** | Die saldo is nog oop. Die wins bestaan op papier en sal met die volgende koers verander |
| **Gerealiseer** | Die saldo is vereffen of omgeskakel. Die wins is finaal |

Die inkomstestaat skei die twee **nie**. `Foreign exchange gains (losses)` is die totaal.

Om die gerealiseerde deel te sien, gebruik `Reports` → `Realized Currency Gains and Losses`. Dit lys vereffenings met hul `Acquisition cost`, `Settlement amount` en `Realized Gain`. Die ongerealiseerde deel is die bedrag op die inkomstestaat minus hierdie verslag se totaal.

::: accountant
Die verslag oor gerealiseerde winste voeg alle saldo's **per geldeenheid** saam, nie per rekening nie, en bereken die koste van elke vermindering van die poel teen die poel se gemiddelde koers. 'n Oorplasing tussen twee rekeninge in dieselfde buitelandse geldeenheid is dus nie 'n realisasie nie. As jou belastingreëls 'n ander metode vereis, soos eerste in, eerste uit per faktuur, bereken dit buite Manager.
:::

## Die koers wat die meeste saak maak: die sluitingskoers

Die balansstaatwaarde van elke buitelandse saldo hang af van die jongste wisselkoers op of voor die verslagdatum. As jou laaste eurokoers van Januarie is en jy 'n balansstaat vir Junie opstel, word euro's teen Januarie se koers waardeer.

Voordat jy verslae vir die einde van 'n tydperk opstel, voer die koers vir die tydperk se einddatum in. Sien [Stel geldeenhede op](/currencies/setup/).

As daar glad geen koers is nie, val Manager terug op die beginwisselkoers, en as daar ook nie een daarvan is nie, op 1.

## Waarom die bedrag verander wanneer ek niks verander nie

Omdat dit elke keer herbereken word. Wanneer jy 'n nuwe wisselkoers byvoeg, verander die sluitingskoers vir elke verslag met 'n datum op of ná dié van die koers. Dit is die bedoeling: so bly saldo's teen hul huidige waarde.

Verslae vir 'n vorige tydperk verander nie, tensy jy 'n koers byvoeg of wysig met 'n datum binne of voor daardie tydperk, of transaksies daarin wysig. Gebruik die [sluitdatum](/accountants/lock-date/) om dit te voorkom.

## Gaan 'n saldo na

1. Klik op `Summary` op die kontrolerekening, byvoorbeeld `Accounts receivable`.
2. Klik op die buitelandse kliënt se saldo.
3. Die transaksielys wys elke bedrag in die kliënt se geldeenheid en in die basisgeldeenheid, en die herwaardering as 'n lyn op sy eie.

'n Buitelandse saldo van nul met 'n basissaldo wat nie nul is nie, is normaal: daardie basisbedrag is die gerealiseerde wins of verlies op die vereffende transaksies.

## Algemene probleme

| Simptoom | Waarskynlike oorsaak |
|---|---|
| 'n Enorme wins of verlies | Geen wisselkoers vir die geldeenheid nie (dus is 1 gebruik), 'n koers wat onderstebo ingevoer is, of 'n dokument wat met 'n verkeerde koers gestoor is |
| 'n Faktuur wat ten volle betaal is, wys steeds 'n klein saldo | Die kwitansie het geen valutabedrag gehad nie, dus is die koers uit die tabel gebruik. Wysig die kwitansie en vul die buitelandse bedrag in |
| 'n Buitelandse bankrekening se saldo in Manager verskil van die bank s'n | Vergelyk in die **buitelandse** geldeenheid. Die basiswaarde sal nooit ooreenstem met enigiets wat die bank wys nie |
| Winste verskyn op 'n rekening wat jy dink in die basisgeldeenheid is | Die veld `Currency` daarvan is ingevul. Gaan die rekord na |

## Boek ek ooit 'n herwaarderingsjoernaal?

Nee. En moenie een boek “om veilig te wees” nie: Manager sou steeds sy eie herwaardering toepas en die wins sou twee keer getel word.

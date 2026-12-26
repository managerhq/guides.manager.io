---
title: "Faktureerbare tyd en faktureerbare uitgawes"
navTitle: "Faktureerbare tyd en uitgawes"
description: "Teken ure gewerk en koste wat jy namens 'n kliënt betaal het aan soos jy vorder, en faktureer dit later in een stap."
sourceHash: "ae06c467bf8b"
---
As jy per uur hef, of koste vir 'n kliënt betaal en dit aan hulle deurfaktureer, het jy 'n plek nodig om daardie bedrae te versamel totdat jy faktureer. Manager het een vir elk.

## Faktureerbare tyd

### Stel dit op

Skakel `Billable Time` aan met `Customize`. As 'n kliënt 'n gewone uurtarief het, voer dit by die kliënt in onder `Autofill` → `Billable Time` → `Hourly rate`.

### Teken tyd aan

Maak `Billable Time` oop en klik op `New Billable Time`.

| Veld | Wat om in te vul |
|---|---|
| `Date` | Die dag waarop die werk gedoen is |
| `Customer` | Vir wie dit was |
| `Description` | Wat gedoen is. Dit word die teks op die faktuurlyn |
| `Hourly rate` | Word vanaf die kliënt ingevul |
| `Hours`, `Minutes` | Tyd bestee |
| `Status` | Begin as `Uninvoiced`. Los dit uit: fakturering verander dit vir jou |

Faktureerbare tyd is 'n rekord van werk waarvoor jy gaan hef. Dit is nie 'n tydklok nie: dit het geen begin- en eindtye nie en voer nie betaalstrokies nie.

Om aan te teken wie die werk gedoen het of watter soort werk dit was, voeg [pasgemaakte velde](/customize/custom-fields/) by faktureerbare tyd, byvoorbeeld 'n personeellid se naam of 'n lys van dienssoorte. Hulle kan as kolomme op die oortjie gewys word, waar jy daarvolgens kan soek en sorteer.

### Faktureer dit

1. Maak die oortjie `Customers` oop. Die kolom `Uninvoiced` wys vir elke kliënt die waarde van tyd wat nog nie gefaktureer is nie.
2. Klik op die bedrag. Manager lys die inskrywings.
3. Merk dié wat gefaktureer moet word en klik op `New Sales Invoice`.

Manager skep 'n faktuur met 'n lyn vir elke inskrywing en verander daardie inskrywings na `Invoiced`. Elke inskrywing wys nou die faktuur waarop dit geplaas is.

Die faktuur is 'n gewone faktuur. `Edit` dit om ander lyne by te voeg, 'n prys te verander of 'n afslag te gee voordat jy dit stuur. Begin by die lys `Uninvoiced` en voeg die ander lyne daarna by: daar is geen knoppie op 'n faktuur om tyd in te trek nie.

### Hef minder as wat jy aangeteken het

| Wanneer | Wat om te doen |
|---|---|
| Voor fakturering, jy gaan dit nooit faktureer nie | Wysig die inskrywing en stel `Status` op `Written-off` |
| Voor fakturering, jy gaan 'n deel daarvan faktureer | Wysig die inskrywing en verminder die tyd of die tarief |
| Tydens fakturering | Wysig die nuwe faktuur en verlaag die prys of voer 'n `Discount` op die lyn in |
| Ná fakturering | 'n [Kredietnota](/sales/credit-notes/) met 'n lyn na `Billable time - invoiced`, met die faktuur gekies. As die kliënt eenvoudig nie kan betaal nie, skryf eerder die skuld af: sien [Joernaalinskrywings](/accountants/journal-entries/) |

### Statusse

| Status | Betekenis |
|---|---|
| `Uninvoiced` | Aangeteken en wag om gefaktureer te word |
| `Invoiced` | Op 'n verkoopsfaktuur |
| `Written-off` | Gaan nie gefaktureer word nie. Wysig die inskrywing, stel die status en die datum waarop jy dit opgegee het |

### Wat dit aan jou rekeninge doen

::: accountant
Faktureerbare tyd word as inkomste erken wanneer die werk gedoen word, nie wanneer dit gefaktureer word nie.

Wanneer 'n inskrywing van 300 aangeteken word:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Faktureerbare tyd (bate) | 300.00 | |
| Faktureerbare tyd - beweging (inkomste) | | 300.00 |

Wanneer dit gefaktureer word, word daardie inskrywing op die faktuurdatum omgekeer en krediteer die faktuurlyn `Billable time - invoiced`:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar | 300.00 | |
| Faktureerbare tyd - gefaktureer (inkomste) | | 300.00 |
| Faktureerbare tyd - beweging (inkomste) | 300.00 | |
| Faktureerbare tyd (bate) | | 300.00 |

Die netto inkomste oor die twee stappe is 300, erken toe die werk gedoen is. `Billable time` op die balansstaat is jou ongefaktureerde werk in proses. 'n Afskrywing keer die eerste inskrywing op die afskrywingsdatum om.

As jy die prys op die faktuur verander, verander net die lyn `Billable time - invoiced`. Die omkering is altyd vir die aangetekende 300. Faktureer die tyd teen 250 en die inkomste eindig op 250: die 300 wat vroeër erken is, minus 300 omgekeer, plus 250 gefaktureer.
:::

In gewone taal: ongefaktureerde tyd word as 'n bate op jou oortjie `Summary` gewys en tel reeds as inkomste.

`Reports` → `Billable Time Summary` gee totale per kliënt.

## Faktureerbare uitgawes

'n Faktureerbare uitgawe is 'n koste wat jy vir 'n kliënt betaal en van hulle gaan verhaal: 'n koerier, 'n indieningsfooi, materiaal vir hul werk.

### Stel dit op

Gaan na `Settings` → `Billable Expenses` en merk `Enabled`. Manager voeg die rekening `Billable expenses` by.

### Teken een aan

Wanneer jy die betaling, aankoopsfaktuur of uitgawe-eis vir die koste aanteken, kies `Billable expenses` as die rekening op die lyn en kies dan die `Customer`.

Die koste is op hierdie stadium nie 'n uitgawe van jou nie. Dit staan op die balansstaat as iets wat verhaal moet word.

Jy kan dieselfde op 'n lyn van 'n joernaalinskrywing doen. 'n [Debietnota](/purchases/debit-notes/) van die verskaffer vir 'n koste wat jy faktureerbaar gemaak het, gaan ook na `Billable expenses` en dieselfde kliënt. Dit word gewys as 'n negatiewe bedrag om deur te gee.

::: note Belasting op die koste
- **Belasting wat jy kan terugeis** (BTW of GST op jou aankope): gebruik die belastingkode op die aankooplyn soos gewoonlik. Die belasting gaan na jou belastingrekening en net die netto koste word faktureerbaar.
- **Belasting wat jy nie kan terugeis nie**: gebruik geen belastingkode nie en voer die volle prys in. Die belasting is deel van die koste wat jy deurgee.
:::

### Faktureer dit

Dit verskyn in dieselfde kolom `Uninvoiced` op die oortjie `Customers`, saam met faktureerbare tyd. Klik op die bedrag, merk die uitgawes en klik op `New Sales Invoice`.

::: accountant
By fakturering krediteer die faktuurlyn `Billable expenses - invoiced` (inkomste) en word die oorspronklike koste uit die bate `Billable expenses` na `Billable expenses - cost` (uitgawe) vrygestel. Die inkomstestaat wys dan die deurgefaktureerde bedrag en sy koste op afsonderlike lyne.
:::

As die lys 'n negatiewe bedrag van 'n debietnota bevat, merk dit saam met die koste waarop dit betrekking het. Anders faktureer jy die kliënt vir die volle koste en hou jy die verskaffer se krediet.

### Winsopslag en prysverlaging

Die faktuurlyn begin by die koste. Verander die prys op die faktuur as jy 'n marge byvoeg of besluit om 'n deel van die koste self te dra. Net die bedrag wat na `Billable expenses - invoiced` gaan, verander. Die bedrag wat na `Billable expenses - cost` vrygestel word, is altyd wat jy betaal het, dus is die verskil tussen die twee rekeninge jou wins of verlies op deurgefaktureerde koste.

::: example
Jy het 350 vir materiaal vir 'n kliënt betaal en faktureer dit teen 400. `Billable expenses - invoiced` wys 400, `Billable expenses - cost` wys 350, en die wins is 50.
:::

### 'n Koste wat jy nie gaan verhaal nie

| Wanneer | Wat om te doen |
|---|---|
| Voor fakturering | Wysig die betaling of aankoopsfaktuur en verander die rekening op die lyn van `Billable expenses` na 'n gewone uitgawerekening. Dit word jou eie uitgawe |
| Tydens fakturering | Verlaag die prys of voer 'n `Discount` op die faktuurlyn in. 'n Afslag van 100% gee die koste weg |
| Ná fakturering | 'n [Kredietnota](/sales/credit-notes/) met 'n lyn na `Billable expenses - invoiced`. Dit verminder wat die kliënt skuld en laat die koste soos dit was. Jy kan nie `Billable expenses` self op 'n kredietnota kies nie |

### Plaas 'n koste met die hand op 'n faktuur

Die lys `Uninvoiced` is die veilige roete. As jy die deurgefaktureerde koste self op 'n faktuur intik, kies `Billable expenses - invoiced` as die rekening op die lyn. Sê dan vir Manager by watter koste dit hoort:

- **Die koste is reeds aangeteken.** Wysig die betaling of aankoopsfaktuur. Verander `Invoice` op die lyn `Billable expenses` van `Uninvoiced` na daardie verkoopsfaktuur.
- **Die koste kom later.** Wanneer jy dit aanteken, kies `Billable expenses`, die kliënt, en daardie verkoopsfaktuur in `Invoice`.

::: warning
As jy dit oorslaan, bly die koste in `Billable expenses` asof dit nog gefaktureer moet word. Jou bates en jou wins is albei oorskat totdat jy dit koppel.
:::

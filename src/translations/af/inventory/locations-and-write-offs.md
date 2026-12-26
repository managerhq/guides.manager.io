---
title: "Liggings, oorplasings en afskrywings"
description: "Hou voorraad op meer as een plek by, skuif dit tussen hulle, en teken voorraad aan wat verlore, beskadig of gebruik is."
sourceHash: "83c1ffe0bb75"
---
## Voorraadliggings

As jy voorraad op meer as een plek hou, soos 'n pakhuis en 'n winkel, of twee pakhuise, of 'n bakkie, kan Manager die hoeveelheid voorhande by elkeen byhou.

### Stel liggings op

Gaan na `Settings` → `Inventory Locations`. Daar is altyd een ingeboude ligging, die verstekligging, wat jy kan hernoem. Klik `New Inventory Location` om ander by te voeg. Elkeen het 'n `Name` en 'n opsionele `Code`.

Wanneer jy jou eerste liggings byvoeg, is alles wat jy reeds het by die verstekligging. Tel wat waar is, en skuif dit dan met [voorraadoorplasings](#inventory-transfers).

Wanneer jy ophou om 'n ligging te gebruik, wysig dit en merk `Inactive`. Dit verdwyn uit die lyste en sy geskiedenis bly behoue.

### Gebruik hulle

Sodra jy meer as een ligging het, vra dokumente wat goedere fisies skuif, waar:

| Dokument | Veld |
|---|---|
| Goedere-ontvangs | `To` |
| Afleweringsnota | `From` |
| Verkoopsfaktuur met `Also acts as delivery note` | `Inventory Location` |
| Aankoopsfaktuur met `Also acts as goods receipt` | `Inventory Location` |
| Kwitansie, betaling of uitgawe-eis met 'n voorraaditem | `Inventory Location` |
| Voorraadafskrywing, produksiebestelling | `Inventory Location` |

As jy dit leeg laat, word die verstekligging gebruik.

### Sien hoeveelhede per ligging

- Klik op 'n item se `Qty on hand` op die oortjie `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Liggings geld net vir `Qty on hand`. Eienaarskap en koste word vir die item as 'n geheel bygehou: die gemiddelde koste is dieselfde, waar die item ook al is.

## Voorraadoorplasings

'n Oorplasing skuif voorraad van een ligging na 'n ander. Dit verander nie hoeveel jy besit of wat dit werd is nie, en dit raak nie jou rekeninge nie.

Skakel `Inventory Transfers` aan met `Customize`. Klik `New Inventory Transfer`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Wanneer die goedere geskuif is |
| `Reference` | Opsioneel |
| `From` | Die ligging wat hulle verlaat het |
| `To` | Die ligging waarheen hulle gegaan het |
| Lyne | `Item`, `Qty` |

`Qty on hand` verminder by die een ligging en vermeerder by die ander. Die totaal bly onveranderd.

'n Oorplasing skuif wat ook al fisies daar is, of jy dit nog besit of dit reeds aan 'n kliënt gefaktureer het.

## Voorraadafskrywings

'n Afskrywing verwyder voorraad wat weg is om 'n ander rede as 'n verkoop:

- beskadigde, vervalde of gesteelde goedere,
- 'n tekort wat in 'n voorraadtelling gevind is,
- goedere wat die besigheid self gebruik het, of wat as monsters weggegee is.

Skakel `Inventory Write-offs` aan. Klik `New Write-off`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Wanneer die verlies gebeur het of ontdek is |
| `Reference` | Opsioneel |
| `Inventory Location` | Waar die voorraad was |
| `Description` | Hoekom |
| Lyne | `Inventory Item`, `Qty` |
| `Account` | Die uitgawerekening wat die koste dra. Los dit op die verstek vir gewone verliese |
| `Tax Code` | As jou belastingreëls belasting vereis op goedere wat vir eie gebruik geneem is |
| `Project`, `Division` | As jy dit gebruik |

### Wat dit doen

`Qty on hand` en `Qty owned` verminder. Die koste van die items, teen hul eenheidskoste op daardie datum, skuif uit `Inventory on hand`.

Afskrywing van 3 eenhede met 'n eenheidskoste van 6.00:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Voorraad Afskrywings | 18.00 | |
| Voorraad op hande | | 18.00 |

### Kies 'n ander rekening

| Situasie | Rekening |
|---|---|
| Monsters wat weggegee is | 'n Uitgawerekening vir bemarking |
| Goedere wat in die kantoor gebruik is | Die toepaslike uitgawerekening |
| Voorraad wat toerusting vir die besigheid geword het | `Fixed assets, at cost`, dan die bate |
| Goedere wat die eienaar geneem het | `Capital Accounts` → die eienaar, as onttrekkings |

## Voorraad wat jy vind: byskrywing

Soms het jy meer as wat jou rekords sê: 'n telling vind ekstra eenhede, 'n verskaffer het meer afgelewer as wat gefaktureer is, of goedere wat jy afgeskryf het, daag weer op. Daar is nie 'n oortjie vir byskrywings nie. Gebruik 'n joernaalinskrywing.

1. `Journal Entries` → `New Journal Entry`.
2. Merk `Column` → `Item` en `Column` → `Qty`.
3. Kies die voorraaditem op die eerste lyn. Die rekening word `Inventory on hand`. Voer die `Qty` in wat gevind is en, as die `Debit`, die waarde van daardie eenhede.
4. Krediteer op die tweede lyn dieselfde bedrag teen die rekening wat jy vir voorraadaanpassings gebruik. Die rekening waarheen jou afskrywings gaan, is die gewone keuse, sodat winste en verliese uit tellings mekaar op een plek uitkanselleer.

Manager werk nie die waarde vir jou uit nie. Jy kies dit:

| Situasie | Waarde om te gebruik |
|---|---|
| Ekstra eenhede wat in 'n telling gevind is | Hoeveelheid × die item se huidige `Average cost`. Die gemiddelde bly dieselfde |
| Goedere wat vroeër afgeskryf is en weer opgedaag het | Die bedrag van die oorspronklike afskrywing, sodat dit presies omgekeer word |
| 'n Item wat lank laas gekoop is | Hoeveelheid × 'n huidige verskafferprys, as jou rekeningkundige reëls dit toelaat |

Byskrywing van 2 lampe teen 'n gemiddelde koste van 196.06:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Voorraad op hande (Tafellamp, hoeveelheid 2) | 392.12 | |
| Voorraad Afskrywings | | 392.12 |

Een joernaalinskrywing kan verskeie items byskryf: voeg 'n debietlyn vir elkeen by en een kredietlyn vir die totaal.

## Voorraadtellings

Tel jou voorraad gereeld: ten minste aan die einde van die jaar.

1. Voeg die kolom `Qty on hand` by die lys `Inventory Items`, en klik `Copy to clipboard` om dit as 'n tellys in 'n sigblad te plak.
2. Tel.
3. Vir elke item waar die telling **laer** is as Manager se syfer, voer 'n afskrywing vir die verskil in.
4. Vir elke item waar die telling **hoër** is, vind eers uit hoekom. Gewoonlik is 'n aankoop of goedere-ontvangs nie ingevoer nie, of 'n verkoop is twee keer ingevoer. Stel dit reg. As jy geen oorsaak vind nie, skryf die surplus by. Sien [Voorraad wat jy vind: byskrywing](#stock-you-find-writing-on).
5. Laat `Inventory Cost Correction` loop.

Om baie afskrywingslyne gelyktydig in te voer, gebruik `Batch Create`. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).

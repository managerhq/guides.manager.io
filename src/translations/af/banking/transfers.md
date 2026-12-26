---
title: "Oorplasings tussen rekeninge"
description: "Skuif geld tussen jou eie bank- en kontantrekeninge sonder dat dit soos inkomste of 'n uitgawe lyk."
sourceHash: "5e8de1d3eefe"
---
Wanneer jy geld van een van jou rekeninge na 'n ander skuif, word die besigheid nie ryker of armer nie. Dit mag nie as inkomste in die een rekening en as 'n uitgawe in die ander verskyn nie. Manager het 'n dokument daarvoor: die tussenrekening-oorplasing.

Tipiese oorplasings:

- Die deponering van die kontant uit die kas
- Die aanvulling van kleinkas
- Die skuif van geld na 'n spaarrekening
- Die afbetaling van 'n kredietkaart
- Die skuif van fondse tussen 'n rekening in 'n buitelandse geldeenheid en jou hoofrekening

## Teken 'n oorplasing aan

Skakel `Inter Account Transfers` aan met `Customize`. Maak dit oop en klik `New Inter Account Transfer`.

| Veld | Wat om in te vul |
|---|---|
| `Date` | Die dag waarop die geld geskuif is |
| `Reference` | Opsioneel |
| `Description` | Opsioneel |
| `Paid from` | Die rekening waaruit die geld gegaan het |
| `Amount` | Hoeveel |
| `Received in` | Die rekening waarheen die geld gegaan het |

As enige van die twee rekeninge hangende transaksies kan hê, het elke kant sy eie veld `Cleared`, want die geld kan die een bank op Maandag verlaat en die ander op Woensdag bereik.

Klik `Create`. Die een rekening daal en die ander styg met dieselfde bedrag.

'n Oorplasing verskyn nie op die oortjies `Receipts` of `Payments` nie. Jy sien dit op die oortjie `Inter Account Transfers` en in die transaksies van elk van die twee rekeninge.

Die aanteken van 'n oorplasing skuif geen geld nie. Jy moet steeds die oorplasing by die bank doen, of die kontant self daarheen neem.

## Oorplasings tussen geldeenhede

As die twee rekeninge in verskillende geldeenhede is, verskyn 'n tweede `Amount` langs `Received in`. Vul in wat die eerste rekening verlaat het en wat in die tweede aangekom het. Die wisselkoers wat die bank jou gegee het, volg uit die twee bedrae.

As albei rekeninge in buitelandse geldeenhede is wat van mekaar verskil, verskyn daar ook 'n veld `Exchange rate`, sodat Manager die oorplasing in jou basisgeldeenheid kan waardeer. Sien [Transaksies in buitelandse geldeenhede](/currencies/transactions/).

## Oorplasings en ingevoerde bankstate

Wanneer jy bankstate vir albei rekeninge invoer, verskyn 'n oorplasing twee keer: as 'n betaling in die een rekening se bankstaat en as 'n kwitansie in die ander s'n. As jy die een as 'n uitgawe en die ander as inkomste kategoriseer, is albei verkeerd.

Kategoriseer albei na die rekening `Inter Account Transfers` en kies by elkeen die ander bankrekening:

| Ingevoerde inskrywing | Rekening | Kies dan |
|---|---|---|
| Betaling van 2,000 uit die hoofrekening | `Inter Account Transfers` | Spaarrekening |
| Kwitansie van 2,000 in die spaarrekening | `Inter Account Transfers` | Hoofrekening |

Die twee hef mekaar op. `Inter Account Transfers` is 'n aansuiweringsrekening: geld beweeg daardeur en dit behoort op nul te eindig.

As jy net vir een van die twee rekeninge bankstate invoer, teken die oorplasing eerder met die hand as 'n tussenrekening-oorplasing aan en slaan die ingevoerde inskrywing oor, anders ontvang die ander rekening nooit sy kant nie.

::: warning 'n Saldo op Tussenrekening oorplasings
As `Inter Account Transfers` 'n saldo op die oortjie `Summary` wys, ontbreek een kant van 'n oorplasing: 'n betaling is daarheen gekategoriseer en die ooreenstemmende kwitansie nie, of die bedrae verskil. Klik op die saldo om die transaksies te sien en die een sonder 'n teenhanger te vind.
:::

'n [Bankreël](/banking/bank-rules/) kan dit vir jou doen. Byvoorbeeld: beskrywing bevat `TRANSFER TO SAVINGS`, rekening `Inter Account Transfers`.

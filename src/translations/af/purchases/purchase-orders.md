---
title: "Aankoopkwotasies, bestellings en goedere-ontvangste"
navTitle: "Bestellings en goedere-ontvangste"
description: "Vra verskaffers vir pryse, plaas bestellings, en teken goedere wat aankom afsonderlik van die faktuur aan."
sourceHash: "5aa6aea78fda"
---
Hierdie drie dokumente omring die aankoopsfaktuur. Nie een van hulle raak jou rekeninge nie.

| Dokument | Sê | Raak rekeninge | Raak voorraadhoeveelhede |
|---|---|---|---|
| Aankoopkwotasie | “Wat sal dit kos?” of “Dit is wat die verskaffer aangebied het” | Nee | Nee |
| Aankoopsbestelling | “Ons bestel dit” | Nee | `Qty on order` |
| Aankoopsfaktuur | “Ons skuld die verskaffer” | Ja | Ja |
| Goedere-ontvangs | “Die goedere het aangekom” | Nee | Ja |

Gebruik net wat jy nodig het. 'n Besigheid wat oor die toonbank koop, het nie een van hulle nodig nie.

## Die ketting

Elkeen kan met `Copy to` na die volgende gekopieer word:

1. Aankoopkwotasie → `New Purchase Order`
2. Aankoopsbestelling → `New Goods Receipt` wanneer goedere aankom
3. Aankoopsbestelling → `New Purchase Invoice` wanneer die faktuur aankom

Die nuwe dokument is gekoppel aan die een waaruit dit ontstaan het.

`Copy to` werk ook van verkope na aankope. As jy goedere eers koop wanneer 'n kliënt dit bestel het, maak die verkoopskwotasie, verkoopsbestelling of verkoopsfaktuur oop en gebruik `Copy to` → `New Purchase Order`. Die lyne kom saam oor en jy kies die verskaffer. Wanneer die lyne van verskeie verskaffers kom, kopieer een keer vir elkeen en skrap die lyne wat nie van toepassing is nie.

## Aankoopkwotasies

Skakel `Purchase Quotes` aan. Gebruik hulle om aanbiedinge van verskaffers aan te teken, of om 'n versoek te stuur.

Merk `Request for quotation` om 'n dokument te skep wat sonder pryse lys wat jy wil hê, om aan verskaffers te stuur.

Wanneer die verskaffer antwoord, wysig óf die versoek, verwyder die merk by `Request for quotation` en vul hul pryse in, óf laat die versoek soos dit is en voer hul aanbod as 'n tweede aankoopkwotasie in. Met die tweede manier hou jy 'n rekord van albei.

| Status | Wanneer |
|---|---|
| `Active` | Oop |
| `Accepted` | 'n Aankoopsbestelling of aankoopsfaktuur is daaruit geskep |
| `Cancelled` | Jy het `Cancelled` gemerk |

## Aankoopsbestellings

Skakel `Purchase Orders` aan. Klik op `New Purchase Order`, voer die verskaffer en die lyne in, en stuur dit aan die verskaffer met `Email`, `PDF` of `Print`.

| Kolom | Betekenis |
|---|---|
| `Order Amount` | Die waarde van die bestelling |
| `Invoice Amount` | Die totaal van die aankoopsfakture wat daaraan gekoppel is |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` of `Invoiced` |
| `Qty on order` | Vir voorraaditems: wat nog nie gefaktureer of ontvang is nie |
| `Status` | `Pending`, `Completed` of `Cancelled` |

'n Aankoopsbestelling vir voorraaditems verhoog `Qty on order` vir daardie items, wat jou wys dat voorraad op pad is voordat jy per ongeluk weer bestel.

`Status` wys jou of die bestelling nog aandag nodig het:

- `Pending` terwyl enige voorraaditem daarop nog nie gefaktureer of ontvang is nie.
- `Completed` sodra elke voorraaditem daarop óf gefaktureer óf ontvang is, wat ook al eerste gebeur.
- `Cancelled` as jy `Cancelled` gemerk het.

Enigeen van die twee is genoeg, want van dan af hou Manager die goedere vir die verskaffer by, nie vir die bestelling nie. Goedere wat gefaktureer maar nog nie ontvang is nie, wys in `Qty to receive`. Goedere wat ontvang maar nog nie gefaktureer is nie, wys in `Qty awaiting invoice`. Albei is kolomme op die oortjies `Suppliers` en `Inventory Items`. 'n Bestelling wat `Completed` is, kan dus steeds goedere of 'n faktuur hê wat nog moet kom, en dit is waar jy daarvoor moet kyk. Vir die redes hieragter, sien [Hoekom dit so werk](/inventory/quantities/#why-it-works-this-way).

'n Bestelling sonder voorraaditems is `Completed` sodra sy gekoppelde fakture saam die `Order Amount` beloop. As 'n bestelling voorraaditems sowel as ander lyne het, volg `Status` net die voorraaditems, dus kyk ook na `Invoice Status`.

Aankoopsbestellingslyne kan 'n `Project` dra. Die oortjie [Projekte](/accountants/divisions-and-projects/) wys ongefaktureerde aankoopsbestellings as verpligte koste.

Merk `Cancelled` op 'n bestelling wat nie uitgevoer gaan word nie.

## Goedere-ontvangste

'n Goedere-ontvangs teken aan dat goedere fisies aangekom het. Dit het hoeveelhede en geen pryse nie.

### Het ek goedere-ontvangste nodig?

| Jou situasie | Gebruik goedere-ontvangste? |
|---|---|
| Jy hou nie voorraad aan nie | Nee |
| Goedere en faktuur kom saam aan, of min of meer saam | Nee. Merk `Also acts as goods receipt` op aankoopsfakture |
| Goedere kom voor of ná die faktuur aan, en jy moet weet wat nog nie aangekom het nie | Ja |
| Jy het verskeie liggings en moet aanteken waarheen goedere gegaan het | Ja |

::: warning As jy voorraaditems koop, kies een van die twee
'n Aankoopsfaktuur vir voorraaditems maak die goedere in Manager joune, maar plaas hulle nie op jou rak nie. Hulle wag in `Qty to receive` totdat 'n goedere-ontvangs ingevoer word, of totdat `Also acts as goods receipt` op die faktuur gemerk is.

As jy nie goedere-ontvangste wil hê nie, merk `Also acts as goods receipt` in `Form Defaults` vir aankoopsfakture.
:::

### Skep 'n goedere-ontvangs

Skakel `Goods Receipts` aan. Kopieer vanaf die aankoopsbestelling of -faktuur, of klik op `New Goods Receipt`.

| Veld | Wat om in te voer |
|---|---|
| `Date` | Wanneer die goedere aangekom het |
| `Reference` | Jou nommer, of die nommer van die verskaffer se afleweringsbrief |
| `From` | Die verskaffer |
| `To` | Die voorraadligging waarheen die goedere gegaan het |
| Skakels na bestelling en faktuur | Die aankoopsbestelling en aankoopsfaktuur |
| Lyne | `Item`, `Qty` |

Dit verhoog `Qty on hand`. As die verskaffer die goedere reeds gefaktureer het, verminder dit `Qty to receive`. Indien nie, verhoog dit `Qty awaiting invoice`, wat weer daal wanneer jy die aankoopsfaktuur invoer. Sien [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

## Kort lewerings

Die verskaffer stuur 80 van die 100 wat bestel is.

1. Goedere-ontvangs vir 80. `Qty on hand` is 80 hoër, en `Qty awaiting invoice` wys 80 totdat die faktuur ingevoer word.
2. As hulle al 100 faktureer, wys `Qty to receive` 20 totdat die res aankom.
3. As hulle net 80 faktureer, wys die bestelling `Partially Invoiced` en `Qty on order` wys 20.

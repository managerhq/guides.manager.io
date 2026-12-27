---
title: "Afleweringsnotas"
description: "Teken goedere wat jou perseel verlaat afsonderlik van die fakturering daarvan aan."
sourceHash: "e7ca13e9f2eb"
---
'n Afleweringsnota lys goedere wat aan 'n kliënt oorhandig is. Dit het hoeveelhede en geen pryse nie. Dit gaan saam met die goedere, en die kliënt teken dit.

In Manager verander 'n afleweringsnota net voorraadhoeveelhede. Dit raak nooit aan jou rekeninge nie.

## Het ek afleweringsnotas nodig?

| Jou situasie | Afleweringsnotas gebruik? |
|---|---|
| Jy verkoop dienste | Nee |
| Goedere vertrek wanneer jy faktureer, of min of meer dan | Nee. Merk eerder `Also acts as delivery note` op jou fakture |
| Jy versend voor of ná fakturering, en moet weet wat nog afgelewer moet word | Ja |
| Jy het verskeie pakhuise en moet aanteken uit watter een goedere vertrek het | Ja |

::: warning As jy voorraaditems verkoop, kies een van die twee
'n Faktuur vir voorraaditems haal nie op sigself goedere van jou rak af in Manager nie. Dit teken aan dat jy die kliënt goedere skuld (`Qty to deliver`). Die goedere verlaat `Qty on hand` wanneer jy 'n afleweringsnota invoer, of wanneer `Also acts as delivery note` op die faktuur gemerk is.

As jy nie een van die twee doen nie, daal `Qty on hand` nooit. As jy nie afleweringsnotas wil hê nie, merk `Also acts as delivery note` in `Form Defaults` vir verkoopsfakture sodat dit vir elke nuwe faktuur aan is.
:::

## Skep 'n afleweringsnota

Skakel `Delivery Notes` aan. Die gewone manier is vanaf die faktuur of die verkoopsbestelling: maak dit oop en `Copy to` → `New Delivery Note`.

| Veld | Wat om in te vul |
|---|---|
| `Delivery date` | Wanneer die goedere vertrek het |
| `Reference` | Die afleweringsnotanommer |
| `From` | Die voorraadligging waaruit die goedere vertrek het |
| `To` | Die kliënt |
| `Order number`, `Invoice number` | Skakels na die verkoopsbestelling en die verkoopsfaktuur |
| `Delivery address` | Vanaf die kliëntrekord |
| Lyne | `Item`, `Description`, `Qty` |

Dinge om oor die vorm te weet:

- `Delivery address` word net ingevul as die kliënt 'n `Delivery address` op hul rekord het. Manager val nie terug op die faktuuradres nie, dus tik die adres in as die veld leeg is.
- 'n Afleweringsnota neem goedere uit een voorraadligging. Goedere wat uit twee liggings vertrek, het twee afleweringsnotas nodig.
- Die skakel na die verkoopsbestelling is wat Manager in staat stel om die bestelling se `Qty reserved` vry te stel en sy `Status` uit te werk. `Copy to` vul die skakels vir jou in. As jy 'n afleweringsnota van voor af intik, kies self die bestelling en die faktuur.
- `Custom title` hernoem die dokument, byvoorbeeld na “Paklys”.
- Goedere wat van die kliënt af terugkom: voer 'n afleweringsnota met 'n negatiewe `Qty` in om by die [kredietnota](/sales/credit-notes/) te pas, tensy `Also acts as delivery note` op die kredietnota gemerk is.

## Wat dit doen

Vir elke voorraaditem op die nota:

- `Qty on hand` daal.
- `Qty to deliver` daal, as die kliënt reeds vir die goedere gefaktureer is.
- `Qty to invoice` styg, as hulle nog nie gefaktureer is nie. Dit daal weer wanneer jy hulle faktureer.

`Qty owned` verander nie: eienaarskap gaan met die faktuur na die kliënt oor, nie met die aflewering nie. Dit word verduidelik met 'n voorbeeld waarmee jy kan speel in [Die hoeveelhede wat Manager byhou](/inventory/quantities/).

## Sien wat nog afgelewer moet word

- Oortjie `Customers`, kolom `Qty to deliver`: klik op 'n syfer om die items te sien.
- Oortjie `Inventory Items`, kolom `Qty to deliver`: klik op 'n syfer om die kliënte te sien.
- Oortjie `Sales Orders`, kolom `Qty reserved`: goedere op bestellings wat nog nie gefaktureer of afgelewer is nie.

## Sien wat nog gefaktureer moet word

Goedere wat jy afgelewer het voordat jy gefaktureer het, word maklik vergeet. Manager hou hulle in sig:

- Oortjie `Customers`, kolom `Qty to invoice`: klik op 'n syfer om die items te sien.
- Oortjie `Inventory Items`, kolom `Qty to invoice`: klik op 'n syfer om die kliënte te sien.

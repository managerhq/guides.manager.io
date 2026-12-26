---
title: "Debietnotas"
description: "Teken 'n vermindering aan in wat jy 'n verskaffer skuld, vir terugsendings, te hoë heffings en afslag."
sourceHash: "c7f8e7cf32bd"
---
'n Debietnota is aan die aankoopskant wat 'n kredietnota aan die verkoopskant is. Dit verminder wat jy 'n verskaffer skuld en verminder die uitgawe of voorraad wat jy aangeteken het.

Verskaffers noem die dokument wat hulle vir jou stuur gewoonlik 'n “kredietnota”, want uit hulle oogpunt is dit een. In Manager voer jy dit as 'n debietnota in.

Gebruik een wanneer:

- jy goedere aan die verskaffer terugstuur,
- die verskaffer jou te veel gehef het en dit regstel, of
- die verskaffer jou ná fakturering 'n afslag gee.

Skakel `Debit Notes` aan met `Customize`.

## Skep 'n debietnota

Vanaf die aankoopsfaktuur: `Copy to` → `New Debit Note`. Verwyder die lyne wat nie geraak word nie en pas die res aan.

Of klik op `New Debit Note`.

| Veld | Wat om in te voer |
|---|---|
| `Issue date` | Die datum op die verskaffer se kredietnota |
| `Reference` | Die verskaffer se dokumentnommer |
| `Supplier` | Van wie dit kom |
| `Purchase Invoice` | Die faktuur waarop dit betrekking het, of laat dit op `Automatic` |
| Lyne | Dieselfde items of rekeninge as op die faktuur, met die hoeveelhede en pryse wat teruggeskryf word |
| `Also acts as goods receipt` | Vir voorraaditems wat teruggestuur word: die goedere verlaat jou voorraad met hierdie debietnota |

Voer positiewe getalle in.

As jy goedere-ontvangste gebruik en die teruggestuurde goedere met een ontvang is, kan jy eerder `Also acts as goods receipt` ongemerk laat en die uitgaande goedere aanteken met 'n goedere-ontvangs wat 'n negatiewe hoeveelheid het.

'n Debietnota is vir jou eie rekords. Jy stuur dit gewoonlik nie aan die verskaffer nie.

## Wat dit doen

'n Debietnota vir 100 plus 10% belasting:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge betaalbaar (die verskaffer) | 110.00 | |
| Die uitgawerekening, of Voorraad op hande | | 100.00 |
| Belasting betaalbaar | | 10.00 |

- As die faktuur onbetaal is, daal die saldo daarvan.
- As jy reeds betaal het, skuld die verskaffer jou. Hul status word `Overpaid`. Die krediet word deur hul volgende faktuur opgebruik.

As jy 'n betaalde faktuur in `Purchase Invoice` gekies het, bly die krediet op daardie faktuur en wys die faktuur self `Overpaid`. Laat die veld op `Automatic` as jy wil hê die krediet moet na die volgende faktuur gaan. Sien [Aankoopsfakture](/purchases/purchase-invoices/).

::: note As die aankoop nie 'n faktuur was nie
'n Debietnota verminder `Accounts payable`. As jy met 'n gewone betaling gekoop het, het niks deur `Accounts payable` gegaan nie, dus moet jy nie een gebruik nie. Wanneer die geld terugkom, teken 'n kwitansie aan teen dieselfde uitgawerekening of item as die aankoop.
:::

## Om geld terug te kry

As die verskaffer jou terugbetaal in plaas daarvan om 'n krediet te laat staan:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, en kies die verskaffer.
3. Lyn: `Accounts payable` → die verskaffer. Bedrag: die terugbetaling.

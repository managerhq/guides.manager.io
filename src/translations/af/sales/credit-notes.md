---
title: "Kredietnotas en terugbetalings"
description: "Verminder wat 'n kliënt skuld weens terugsendings, foute of afslag, en gee geld terug."
sourceHash: "d6652e82c708"
---
'n Kredietnota is die teenoorgestelde van 'n faktuur. Dit verminder wat die kliënt jou skuld en verminder jou inkomste met dieselfde bedrag. Gebruik een wanneer:

- die kliënt goedere terugstuur,
- jy te veel gehef het,
- jy ná fakturering op 'n afslag ooreenkom, of
- 'n faktuur nie uitgereik moes gewees het nie en die kliënt dit reeds het.

Skakel `Credit Notes` aan met `Customize`.

## Skep 'n kredietnota

Die vinnigste manier is vanaf die faktuur: maak dit oop, `Copy to` → `New Credit Note`. Manager kopieer die kliënt en die lyne en koppel die kredietnota aan die faktuur. Verwyder die lyne wat nie gekrediteer word nie en pas hoeveelhede of pryse aan.

Of klik op `New Credit Note` op die oortjie `Credit Notes`.

| Veld | Wat om in te vul |
|---|---|
| `Issue date` | Die datum van die krediet |
| `Reference` | Die kredietnotanommer |
| `Customer` | Wie gekrediteer word |
| `Sales Invoice` | Die faktuur waarop dit betrekking het. Laat dit op `Automatic` staan sodat Manager die krediet op die kliënt se oudste fakture toepas |
| Lyne | Wat gekrediteer word: dieselfde item of rekening, hoeveelheid en prys as op die faktuur |
| `Amounts are tax inclusive` | Soos op die faktuur |
| `Also acts as delivery note` | Vir teruggestuurde voorraaditems: die goedere gaan met hierdie kredietnota terug in die voorraad |

Voer hoeveelhede en bedrae as positiewe getalle in. 'n Kredietnota beteken reeds “minus”.

::: tip 'n Prysvermindering sonder dat iets terugkom
As jy geld van 'n voorraaditem aftrek en die kliënt hou die goedere, laat `Qty` op daardie lyn leeg en voer die bedrag van die vermindering as die `Unit price` in. Sonder 'n hoeveelheid verminder die kredietnota die inkomste en laat dit die voorraad onaangeraak.
:::

As jy afleweringsnotas gebruik en nie `Also acts as delivery note` merk nie, teken die goedere wat terugkom aan met 'n [afleweringsnota](/sales/delivery-notes/) met 'n negatiewe `Qty`.

## Wat dit doen

'n Kredietnota vir 200 plus 10% belasting:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Verkope | 200.00 | |
| Belasting betaalbaar | 20.00 | |
| Rekeninge ontvangbaar (die kliënt) | | 220.00 |

- As die faktuur onbetaal is, daal sy uitstaande saldo met 220.
- As die faktuur reeds betaal is, het die kliënt nou 'n krediet van 220 op hul rekening. Hul status word `Overpaid`.

By voorraaditems kom die teruggestuurde goedere terug in `Inventory on hand` en word die koste van verkope omgekeer.

## Gee die geld terug

As die kliënt 'n krediet het en 'n terugbetaling wil hê eerder as om dit vir 'n volgende keer te hou, teken 'n betaling aan:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, en kies die kliënt.
3. Lyn: `Account` `Accounts receivable`, dan die kliënt. Bedrag: die terugbetaling.
4. `Create`.

Die kliënt se saldo keer terug na nul. Voer die bedrag as 'n positiewe getal in. As die terugbetaling by een faktuur hoort, kies dit in `Invoice`; anders laat dit op `Automatic` staan.

::: warning Die betaling skuif net geld
'n Terugbetaling na `Accounts receivable` verminder nie jou inkomste of jou belasting nie en sit nie goedere terug in die voorraad nie. Die kredietnota doen dit. As 'n terugbetaling aan die kliënt verskuldig is weens 'n terugsending of omdat jy te veel gehef het, reik eers die kredietnota uit en betaal dan die krediet uit wat dit skep.
:::

## Terugbetaling van 'n kontantverkoop

'n Verkoop wat met 'n kwitansie en sonder 'n faktuur aangeteken is, het nooit deur `Accounts receivable` gegaan nie, dus het 'n kredietnota niks om te verminder nie. Keer die verkoop om op die manier waarop dit aangeteken is: met 'n kwitansie, met negatiewe getalle.

1. Maak die oorspronklike kwitansie oop en klik op `Clone`, of begin 'n `New Receipt`.
2. Hou een lyn vir elke ding wat terugbetaal word, met dieselfde `Item` of `Account` en dieselfde `Tax Code` as die verkoop.
3. Maak die `Qty` negatief vir goedere wat terugkom. As daar geen `Qty`-kolom is nie, merk `Column` → `Qty`. Vir 'n prysvermindering sonder dat iets terugkom, laat `Qty` leeg en voer die bedrag as 'n negatiewe getal in.
4. `Create`. Die kwitansie het 'n negatiewe totaal: geld verlaat die bankrekening, en inkomste en belasting daal.

::: warning Moenie verkope van items met 'n betaling terugbetaal nie
Op 'n betaling beteken 'n voorraaditem dat jy dit koop. 'n Terugbetaling wat so ingevoer word, word as 'n aankoop behandel: dit keer nie die verkoop of sy koste om nie, en dit verander die item se gemiddelde koste. 'n Kwitansie met 'n negatiewe hoeveelheid word as 'n omgekeerde verkoop behandel. Die goedere keer terug na `Inventory on hand` en die koste van verkope word teruggeneem.
:::

As die kontantkoper ook as 'n kliënt opgestel is en eerder 'n krediet op hul rekening as hul geld terug wil hê, kan jy in plaas daarvan 'n kredietnota uitreik.

## Watter een om te gebruik

| Situasie | Doen dit |
|---|---|
| Die faktuur het 'n fout en is nog nie gestuur nie | Wysig die faktuur |
| Die faktuur is gestuur en 'n deel daarvan moet omgekeer word | 'n Kredietnota vir daardie deel |
| Die faktuur is gestuur en is heeltemal verkeerd | 'n Kredietnota vir die volle bedrag, dan 'n nuwe, korrekte faktuur |
| 'n Kontantverkoop sonder 'n faktuur word terugbetaal | 'n Negatiewe kwitansie. Sien [Terugbetaling van 'n kontantverkoop](#refunding-a-cash-sale) |
| Die kliënt het per ongeluk te veel betaal | Geen kredietnota nie. Die oorbetaling is reeds 'n krediet. Betaal dit terug met 'n betaling, of laat dit vir die volgende faktuur staan |
| 'n Kliënt gaan nooit betaal nie | 'n Kredietnota as jou belastingreëls jou toelaat om die belasting terug te eis; anders 'n [joernaalinskrywing](/accountants/journal-entries/) vir slegte skuld |

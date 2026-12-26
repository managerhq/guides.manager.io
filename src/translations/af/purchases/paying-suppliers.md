---
title: "Betaling van verskaffers"
description: "Teken die betaling van verskaffersfakture, gedeeltelike betalings, vooruitbetalings en verrekening aan."
sourceHash: "f6985db32757"
---
Wanneer jy 'n verskaffer se faktuur betaal, teken jy 'n betaling teen `Accounts payable` aan. Die uitgawe is getel toe jy die aankoopsfaktuur ingevoer het, dus mag die betaling nie weer na 'n uitgawerekening gaan nie.

## Die vinnige manier

1. Maak die aankoopsfaktuur oop met `View`.
2. Klik op `Copy to` → `New Payment`.
3. Manager vul die verskaffer, die rekening, die faktuur en die uitstaande saldo in. Stel die `Date` en kies die rekening in `Paid from`.
4. Klik op `Create`.

## Die lang manier

Op 'n nuwe betaling:

1. `Payee`: `Supplier`, en kies die verskaffer.
2. Op die lyn, `Account`: `Accounts payable`. Kies dan die `Supplier`, en die `Invoice` of laat dit op `Automatic`.
3. Voer die bedrag in.

## Wat dit doen

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge betaalbaar (die verskaffer) | 550.00 | |
| Kontant en kontantekwivalente (die bankrekening) | | 550.00 |

## Verskeie fakture in een betaling

Voeg 'n lyn per faktuur by, of gebruik een lyn met `Invoice` op `Automatic`. Outomatiese toewysing werk soos vir kliënte: die geld gaan na die verskaffer se onbetaalde fakture in volgorde van vervaldatum. Sien [Om betaal te word](/sales/getting-paid/) vir die reël en 'n voorbeeld wat jy kan probeer.

Om alles te betaal wat jy een verskaffer skuld, met elke faktuur by name genoem: maak `Reports` → `Supplier Statements (Unpaid Invoices)` oop, bekyk die verskaffer se staat en klik op `Copy to` → `New Payment`. Die betaling het een lyn vir elke onbetaalde faktuur. Verwyder die lyne wat jy nie betaal nie, kies die rekening in `Paid from` en klik op `Create`.

## Gedeeltelike betalings

Voer in wat jy betaal het. Die faktuur behou 'n `Balance due` vir die res.

## Vooruitbetaling

Sommige verskaffers wil 'n deposito hê voordat hulle lewer.

1. Teken 'n betaling aan teen `Accounts payable` → die verskaffer, sonder 'n faktuur.
2. Die verskaffer se status word `Overpaid`: hulle skuld jou goedere of die geld.
3. Wanneer hul faktuur aankom en jy dit invoer, word die deposito outomaties daarteen toegepas.

Op die deposito:

- Moenie 'n `Item` kies nie, selfs al is die deposito vir voorraad. Niks is nog gekoop nie. Die goedere word deur die aankoopsfaktuur aangeteken.
- Laat `Tax Code` leeg, tensy jou belastingreëls die deposito self as belasbaar beskou. Vra jou rekenmeester as jy nie seker is nie.

Dieselfde hantering pas by 'n hoteldeposito, 'n vooruitbetaling aan 'n nutsmaatskappy, of 'n huurder se deposito wat aan 'n verhuurder betaal is, solank die verskaffer jou later sal faktureer. Die deposito word slegs deur 'n aankoopsfaktuur opgebruik. 'n Gewone betaling teen 'n uitgawerekening laat dit net daar staan.

## Afslag vir vroeë betaling

'n Verskaffer bied 5% afslag as jy binne 10 dae betaal. Jy aanvaar dit. Die afslag is 'n vermindering in prys, en Manager moet daarvan vertel word, anders bly 5% van die faktuur onbetaal.

'n Faktuur vir 300.00 plus 10% belasting is 330.00. Jy betaal 313.50. Die afslag is 16.50.

**Met 'n debietnota.** Voer 'n [debietnota](/purchases/debit-notes/) vir die verskaffer in, met die faktuur gekies in `Purchase Invoice`:

- Lyn: dieselfde uitgawerekening as die faktuur, of 'n eie rekening soos “Afslag ontvang” as jy wil sien hoeveel jy spaar. `Unit price` 16.50, dieselfde `Tax Code`, en `Amounts are tax inclusive` gemerk.

Die faktuur se saldo daal na 313.50. Betaal dit.

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge betaalbaar (die verskaffer) | 16.50 | |
| Die uitgawerekening | | 15.00 |
| Belasting betaalbaar | | 1.50 |

**Sonder 'n debietnota.** Plaas die afslag op die betaling self, as 'n tweede lyn met 'n negatiewe bedrag:

| Lyn | Rekening | Belastingkode | Bedrag |
|---|---|---|--:|
| 1 | `Accounts payable` → die verskaffer → die faktuur | | 330.00 |
| 2 | Die uitgawerekening | 10% | −16.50 |

Die betaling beloop altesaam 313.50, die faktuur is ten volle betaal, en die boekings is dieselfde.

As die faktuur lyne met verskillende belastingkoerse gehad het, gebruik een afslaglyn per koers.

::: warning Verminder die afslag die belasting?
Op die meeste plekke verlaag 'n afslag vir vroeë betaling die prys, dus verlaag dit ook die belasting wat jy kan terugeis, soos hierbo. Op sommige plekke nie. Laat dan die belastingkode van die afslaglyn af weg. Gaan jou plaaslike reël na.
:::

## 'n Verskaffer gee jou 'n krediet

As die verskaffer verminder wat jy skuld, voer 'n [debietnota](/purchases/debit-notes/) in. As hulle geld terugstuur, teken 'n kwitansie van die verskaffer teen `Accounts payable` aan.

## Verrekening teen 'n kliëntsaldo

Wanneer dieselfde party beide kliënt en verskaffer is en julle ooreenkom om die twee saldo's teen mekaar te verreken, gebruik 'n joernaalinskrywing:

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge betaalbaar → die verskaffer | 300.00 | |
| Rekeninge ontvangbaar → die kliënt | | 300.00 |

## Beplan wat om te betaal

`Reports` → `Aged Payables` wys onbetaalde fakture volgens ouderdom. Op die oortjie `Purchase Invoices`, sorteer volgens `Due date` of `Days overdue`.

## Betalings wat in 'n bankinvoer aankom

As jy met internetbankdienste betaal en die bankstaat invoer, kom die betaling ongekategoriseerd aan. Kategoriseer dit na `Accounts payable` → die verskaffer. 'n [Bankreël](/banking/bank-rules/) kan dit doen vir verskaffers wat jy gereeld betaal.

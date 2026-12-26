---
title: "Onbetaalde en teruggeskrewe betalings"
navTitle: "Onbetaalde betalings"
description: "Wat om te doen wanneer 'n kliënt se tjek onbetaal teruggestuur word of die bank 'n deposito terugneem wat jy reeds aangeteken het."
sourceHash: "15e4fd83a520"
---
Jy het 'n kwitansie van 'n kliënt aangeteken. Toe word die tjek onbetaal teruggestuur, of die bank skryf die deposito terug. Die kliënt skuld jou steeds, en jou boeke moet dit wys.

Watter van die drie oplossings jy gebruik, hang van een vraag af: **het die geld ooit op jou bankstaat verskyn?**

| Wat by die bank gebeur het | Wat om in Manager te doen |
|---|---|
| Nog niks. Die tjek sal weer aangebied word | Laat die kwitansie hangend |
| Niks. Die tjek is waardeloos en het nooit jou bankstaat bereik nie | Skrap die kwitansie |
| Die deposito het op die bankstaat verskyn en is toe teruggeneem | Teken die terugskrywing as 'n betaling aan |

## Laat dit hangend

Gebruik dit wanneer die probleem tydelik is en die bank die tjek weer sal aanvaar.

Wysig die kwitansie, stel `Cleared` op `On a later date` en laat die datum leeg. Die kwitansie is nou `Pending`. Wanneer die tjek uiteindelik deurgaan, vul die datum in.

Dit werk net vir 'n bankrekening waar `Can have pending transactions` gemerk is. Sien [Bank- en kontantrekeninge](/banking/bank-accounts/).

## Skrap die kwitansie

'n Tjek wat nooit gehonoreer is nie, is dieselfde as geen betaling nie. As dit nooit op jou bankstaat verskyn het nie, skrap die kwitansie. Die faktuur word weer onbetaal.

::: warning Nie vir 'n kontantverkoop nie
As die kwitansie 'n kontantverkoop was, met geen verkoopsfaktuur daaragter nie, is die kwitansie die enigste rekord van die verkoop en van enige voorraad wat uitgegaan het. As jy dit skrap, skrap jy die verkoop. Skryf dit eerder terug, soos hieronder beskryf.
:::

## Teken die terugskrywing aan

As die bank die deposito aangeteken en dit toe teruggeneem het, wys jou bankstaat twee inskrywings: geld in en geld uit. Jou boeke het albei nodig, anders sal die rekening nie [rekonsilieer](/banking/reconciliation/) nie.

Behou die oorspronklike kwitansie. Teken 'n betaling aan vir die geld wat uitgegaan het:

| Veld | Wat om in te vul |
|---|---|
| `Date` | Die datum waarop die bank die deposito teruggeskryf het |
| `Paid from` | Die bankrekening |
| `Payee` | `Customer`, en kies die kliënt |
| `Account` | `Accounts receivable`, dan die kliënt, dan dieselfde faktuur waaraan die kwitansie toegewys is |
| Bedrag | Die bedrag van die tjek |
| `Description` | Byvoorbeeld “Tjek 1234 onbetaal teruggestuur” |

| Rekening | Debiet | Krediet |
|---|--:|--:|
| Rekeninge ontvangbaar (die kliënt) | 550.00 | |
| Kontant en kontantekwivalente (die bankrekening) | | 550.00 |

Die faktuur is weer onbetaal en word as agterstallig gewys as die vervaldatum verby is.

As jy bankstate invoer, kom die terugskrywing vanself as 'n ongekategoriseerde betaling aan. Kategoriseer dit op dieselfde manier.

### As daar geen faktuur was nie

Vir 'n kontantverkoop is daar geen faktuur om weer oop te maak nie, en dalk ook geen kliëntrekord nie. Skep die kliënt en teken dan die betaling aan teen `Accounts receivable` en die kliënt, sonder 'n faktuur. Die verkoop en die voorraadbeweging bly soos hulle was, en die kliënt skuld jou nou die geld.

Wanneer die kliënt behoorlik betaal, teken 'n kwitansie aan teen `Accounts receivable` en die kliënt. As dit nooit gebeur nie, skryf die saldo as 'n slegte skuld af: sien [Joernaalinskrywings](/accountants/journal-entries/#write-off-a-bad-debt).

## Die bank se fooi

'n Fooi wat die bank jou vir die teruggestuurde tjek hef, is 'n afsonderlike betaling: `Payee` die bank, rekening jou uitgawerekening vir bankkoste.

As jy die fooi op die kliënt verhaal, reik 'n afsonderlike verkoopsfaktuur daarvoor uit. Moenie dit by die terugskrywing voeg nie.

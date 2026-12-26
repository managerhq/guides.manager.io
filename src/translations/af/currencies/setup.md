---
title: "Stel geldeenhede op"
description: "Stel die basisgeldeenheid, voeg buitelandse geldeenhede by en voer wisselkoerse in."
sourceHash: "679d68fe80f9"
---
Die verstellings vir geldeenhede is by `Settings` → `Currencies`. Daar is drie dele: `Base Currency`, `Foreign Currencies` en `Exchange Rates`.

## Basisgeldeenheid

Die geldeenheid waarin jou boeke en verslae is. Gewoonlik die geldeenheid van die land waarin jy sake doen en belasting betaal.

Maak `Base Currency` oop en vul in:

| Veld | Voorbeeld |
|---|---|
| `Code` | USD |
| `Name` | Amerikaanse dollar |
| Simbool voor die bedrag | $ |
| Simbool na die bedrag | (leeg) |
| Desimale plekke | 2 |

::: warning Stel dit een keer
Kies die basisgeldeenheid voordat jy transaksies invoer en moenie dit daarna verander nie. As jy die kode of die desimale plekke later verander, word geen bedrae omgereken nie.
:::

## Buitelandse geldeenhede

Maak `Foreign Currencies` oop en klik `New Foreign Currency` vir elke geldeenheid waarin jy sake doen. Die velde is dieselfde as vir die basisgeldeenheid.

Merk 'n geldeenheid as `Inactive` wanneer jy ophou om dit te gebruik.

Wanneer jy die eerste buitelandse geldeenheid byvoeg, word die rekening `Foreign exchange gains (losses)` geskep en verskyn geldeenheidvelde op bankrekeninge, kliënte, verskaffers, werknemers en spesiale rekeninge.

## Wisselkoerse

Maak `Exchange Rates` oop en klik `New Exchange Rate`.

| Veld | Wat om in te vul |
|---|---|
| `Date` | Die datum vanaf wanneer die koers geld |
| `Currency` | Die buitelandse geldeenheid |
| `Exchange rate` | Hoeveel eenhede van die basisgeldeenheid een eenheid van die buitelandse geldeenheid werd is |

Die vorm lees byvoorbeeld `1 EUR = [ ] USD`. As jy die koers andersom het, gebruik die knoppie langs die veld om dit om te keer, sodat dit `1 USD = [ ] EUR` lees.

### Hoe koerse gebruik word

- 'n Koers geld **vanaf sy datum tot die volgende koers** wat jy vir daardie geldeenheid invoer. Jy het nie 'n koers vir elke dag nodig nie.
- Wanneer 'n dokument 'n koers nodig het, neem Manager die jongste een op of voor die dokument se datum.
- Wanneer 'n verslag 'n buitelandse saldo waardeer, neem dit die jongste een op of voor die verslagdatum.

### Hoe gereeld om koerse in te voer

| Jou situasie | Voer koerse in |
|---|---|
| 'n Handvol buitelandse transaksies per jaar | Op die datum van elke transaksie, en aan die jaareinde |
| Gereelde buitelandse handel | Ten minste maandeliks, aan die maandeinde |
| Buitelandse banksaldo's wat vir jou resultate saak maak | Elke keer wanneer jy verslae opstel |

Voer altyd 'n koers in vir jou **jaareinddatum**, sodat die balansstaat buitelandse saldo's teen die sluitingskoers waardeer.

::: warning 'n Ontbrekende koers beteken 1
As Manager glad geen koers vir 'n geldeenheid vind nie, gebruik dit 1: een euro word as een dollar getel. Niks waarsku jou nie. As 'n buitelandse saldo heeltemal verkeerd lyk, gaan na of die geldeenheid wisselkoerse het.
:::

### Haal koerse af

Gaan na `Settings` → `Web Services` en aktiveer die wisselkoersdiens. Daar verskyn dan 'n herlaaiknoppie langs wisselkoersvelde, wat die koers vir daardie datum afhaal.

### Gaan die koerse op dokumente na

Elke dokument behou die koers waarmee dit gestoor is. Die lys `Exchange Rates` het 'n kolom `Transactions` wat wys hoeveel transaksies in elke koers se tydperk val. Klik daarop om elke transaksie se eie koers met die koers in die tabel te vergelyk, en om hulle gesamentlik by te werk as jy koerse laat ingevoer het.

## Merk wie en wat in 'n buitelandse geldeenheid is

Kies by elk van die volgende die geldeenheid in die veld `Currency`:

- [Bank- en kontantrekeninge](/banking/bank-accounts/)
- [Kliënte](/sales/customers/)
- [Verskaffers](/purchases/suppliers/)
- [Werknemers](/payroll/employees/)
- [Spesiale rekeninge](/assets/special-accounts/)

Laat dit leeg vir die basisgeldeenheid.

::: warning Kies die geldeenheid voor die eerste transaksie
Stel 'n kliënt, verskaffer of bankrekening se geldeenheid wanneer jy dit skep. As jy dit later verander, word elke bestaande bedrag vir daardie rekord vertolk asof dit in die nuwe geldeenheid is.
:::

'n Kliënt wat in twee geldeenhede gefaktureer word, het twee kliëntrekords nodig, een per geldeenheid.

## Beginsaldo's

As jy met buitelandse saldo's begin, voer die koers vir elke geldeenheid in onder `Settings` → `Starting Balances` → `Exchange Rates`. Dit reken buitelandse beginsaldo's om en is die koers wat gebruik word totdat jy een met 'n datum invoer. Sien [Beginsaldo's](/accountants/starting-balances/).

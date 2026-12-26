---
title: "Jou eerste transaksies"
description: "'n Halfuur lange deurloop. Voeg 'n bankrekening by, teken 'n betaling en 'n kwitansie aan, faktureer 'n kliënt, word betaal, en lees die resultaat op die oortjie Opsomming."
sourceHash: "a1d2e2c4a81c"
---
Hierdie deurloop neem 'n nuwe, leë besigheid deur die dinge wat die meeste besighede elke week doen. Gebruik 'n toetsbesigheid as jy wil: skep een met die naam “Oefen” vanaf die skerm `Businesses` en verwyder dit agterna. Sien [Oefen in 'n toetsbesigheid](/start/practice-business/).

## 1. Skakel die oortjies aan

Klik op `Customize` en merk `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` en `Sales Invoices`. Klik op `Update`.

## 2. Voeg 'n bankrekening by

1. Maak `Bank and Cash Accounts` oop en klik op `New Bank or Cash Account`.
2. Tik in `Name` wat jy die rekening noem, byvoorbeeld “Besigheidstjekrekening”.
3. Klik op `Create`.

Die rekening begin by nul. As daar reeds geld in jou werklike rekening is, sê jy dit vir Manager onder `Settings` → `Starting Balances`. Sien [Beginsaldo's](/accountants/starting-balances/). Los dit vir hierdie deurloop op nul.

Kyk nou na die oortjie `Summary`. 'n Nuwe lyn het onder `Assets` verskyn: `Cash & cash equivalents`. Manager het daardie rekening vir jou bygevoeg.

## 3. Teken geld aan wat die eienaar ingesit het

Jy kan nie uit 'n leë rekening bestee nie, so teken eers die eienaar se geld aan.

1. Skakel die oortjie `Capital Accounts` met `Customize` aan, maak dit oop, klik op `New Capital Account`, voer die eienaar se naam in en klik op `Create`.
2. Maak `Receipts` oop en klik op `New Receipt`.
3. Stel die `Date`. Kies jou bankrekening in `Received in`.
4. Kies op die eerste lyn `Capital Accounts` in `Account`, en kies dan die eienaar.
5. Voer 5,000 as die bedrag in. Klik op `Create`.

Op `Summary` is `Cash & cash equivalents` 5,000.00, en so ook `Capital Accounts` onder `Equity`. Die wins is steeds nul: die eienaar se geld is nie inkomste nie.

## 4. Skep 'n uitgawerekening en betaal 'n uitgawe

Manager kom nie met 'n lys van inkomste- en uitgawerekeninge nie. Jy skep dié wat jou besigheid nodig het.

1. Gaan na `Settings` → `Chart of Accounts`.
2. Klik aan die kant van `Profit and Loss Statement` op `New Account`.
3. Noem dit “Huur” en klik op `Create`. Doen dieselfde vir “Verkope” en “Kantoorbenodigdhede”.

Betaal nou die huur:

1. Maak `Payments` oop en klik op `New Payment`.
2. Stel die `Date` en kies die bankrekening in `Paid from`.
3. Kies `Other` in `Payee` en tik die verhuurder se naam.
4. Kies op die lyn `Rent` in `Account` en voer 800 in.
5. Klik op `Create`.

`Summary` wys nou `Rent` 800.00 onder uitgawes, 'n netto verlies van 800.00, en 4,200.00 in die bank.

## 5. Faktureer 'n kliënt

1. Maak `Customers` oop, klik op `New Customer`, voer 'n naam in en klik op `Create`.
2. Maak `Sales Invoices` oop en klik op `New Sales Invoice`.
3. Stel die `Issue date` en kies die `Customer`.
4. Tik op die lyn 'n `Description`, kies `Sales` in `Account`, en voer 'n `Qty` van 1 en 'n `Unit price` van 1,500 in.
5. Klik op `Create`.

Jy kyk nou na die faktuur soos die kliënt dit sal sien. Gebruik `Print`, `PDF` of `Email` om dit te stuur.

Gaan `Summary` na: `Accounts receivable` is 1,500.00 en `Sales` is 1,500.00. Jy het 'n wins van 700.00 en die banksaldo het nie verander nie. Die verkoping tel vanaf die faktuurdatum, of jy al betaal is of nie.

In die lys `Sales Invoices` wys die faktuur 'n `Balance due` van 1,500.00.

## 6. Word betaal

1. Maak die faktuur met `View` oop.
2. Klik op `Copy to` en dan op `New Receipt`.
3. Manager vul die kliënt, die rekening `Accounts receivable`, die faktuur en die bedrag wat nog verskuldig is, in. Kies die bankrekening in `Received in` en stel die `Date`.
4. Klik op `Create`.

Die faktuur se status is nou `Paid in full`. Op `Summary` is `Accounts receivable` terug by nul en die bank hou 5,700.00. Die wins is steeds 700.00, want die betaling het net een bate (skuld wat aan jou verskuldig is) in 'n ander (kontant) omskep.

## 7. Lees die resultaat

Jou oortjie `Summary` behoort die volgende te wys:

| Balansstaat | | Inkomstestaat | |
|---|--:|---|--:|
| Kontant en kontantekwivalente | 5,700.00 | Verkope | 1,500.00 |
| Kapitaalrekeninge | 5,000.00 | Huur | 800.00 |
| Teruggehoue verdienste | 700.00 | Netto Wins (Verlies) | 700.00 |

`Retained earnings` is Manager se naam vir wins wat die besigheid behou het. Dit is altyd gelyk aan alle wins tot dusver, sodat die balansstaat balanseer: 5,700 se bates, 5,000 van die eienaar plus 700 wat verdien is.

Klik op enige van die syfers. Elkeen maak die transaksies daaragter oop.

## Wat jy geleer het

- Geld in is 'n **kwitansie**. Geld uit is 'n **betaling**. Elkeen het 'n bank- of kontantrekening nodig, en 'n rekening wat sê waarvoor dit was.
- 'n **Verkoopsfaktuur** teken inkomste aan op die dag wat jy faktureer, en 'n skuld wat die kliënt verskuldig is. 'n **Kwitansie** teen `Accounts receivable` delg die skuld.
- Sommige rekeninge word deur Manager geskep. Inkomste- en uitgawerekeninge word deur jou geskep.
- `Summary` wys altyd die huidige posisie. Niks hoef geboek of afgesluit te word nie.

## Waarheen volgende

- [Stel regtig op](/start/setup-checklist/)
- [Bank- en kontantrekeninge](/banking/bank-accounts/)
- [Verkoopsfakture](/sales/sales-invoices/)
- [Rekeningkunde in tien minute](/concepts/the-big-picture/), as die woorde hierbo vir jou nuut was

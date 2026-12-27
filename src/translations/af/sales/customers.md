---
title: "Kliënte"
description: "Voeg die mense en besighede by aan wie jy op krediet verkoop, lees wat elkeen skuld, en stuur state."
sourceHash: "810b109ce1fd"
---
'n Kliënt in Manager is iemand aan wie jy fakture stuur en wat later betaal. Jy het nie 'n kliëntrekord nodig vir iemand wat op die plek betaal nie: teken 'n [kwitansie](/banking/receipts-and-payments/) aan en tik hul naam in.

Skakel die oortjie `Customers` aan met `Customize`.

## Voeg 'n kliënt by

Maak `Customers` oop, klik op `New Customer`, vul die vorm in en klik op `Create`.

| Veld | Wat dit doen |
|---|---|
| `Name` | Die kliënt se naam, wat op dokumente gedruk word |
| `Code` | Opsioneel. Jy kan die kode in plaas van die naam intik wanneer jy die kliënt kies |
| `Credit limit` | Die meeste wat jy bereid is om die kliënt te laat skuld. Manager wys hoeveel krediet oor is. Dit keer jou nie om bo die limiet te faktureer nie |
| `Currency` | Word gewys as jy buitelandse geldeenhede het. Elke kwotasie, bestelling, faktuur en kredietnota vir hierdie kliënt is dan in daardie geldeenheid |
| `Billing address` | Word outomaties ingevul op kwotasies, bestellings, fakture en kredietnotas |
| `Delivery address` | Word ingevul op afleweringsnotas. Word gewys as jy die oortjie `Delivery Notes` gebruik |
| `Email` | Word gebruik wanneer jy 'n dokument per e-pos aan die kliënt stuur |
| `Division` | Word gewys as jy afdelings gebruik |
| `Control account` | Word gewys as jy pasgemaakte kontrolerekeninge vir kliënte geskep het |
| `Autofill` → `Sales Invoice` → `Due date` | Jou betalingsvoorwaardes vir hierdie kliënt, byvoorbeeld `Net` 30 `Days`. Nuwe fakture vir die kliënt begin met hierdie voorwaardes |
| `Autofill` → `Billable Time` → `Hourly rate` | Word gewys as jy faktureerbare tyd gebruik |
| `Inactive` | Versteek die kliënt in lyste. Die geskiedenis word behou |

::: tip Waarvoor kodes goed is
'n `Code` onderskei twee kliënte met dieselfde naam van mekaar. Dit laat jou ook toe om elke afdeling of tak van een groot kliënt as 'n kliënt op sy eie op te stel, elk met sy eie fakture en saldo.
:::

Vir enigiets anders wat jy oor 'n kliënt wil byhou, soos 'n afleweringsroete of 'n verkoopstreek, voeg 'n [pasgemaakte veld](/customize/custom-fields/) by.

'n Nuwe kliënt skuld niks. As 'n kliënt jou reeds geld geskuld het toe jy Manager begin gebruik het, voer hul onbetaalde fakture in: sien [Beginsaldo's](/accountants/starting-balances/).

## Verwyder 'n kliënt

Jy kan 'n kliënt net skrap solank niks na hulle verwys nie: `Edit`, dan `Delete`. Sodra 'n kliënt fakture of ander transaksies het, weier Manager en lys wat na hulle verwys. Merk eerder `Inactive`. Ontmerk dit as die kliënt terugkom.

## Lees die lys

Gebruik `Edit columns` om kolomme te kies. Die nuttigste:

| Kolom | Betekenis |
|---|---|
| `Accounts receivable` | Wat die kliënt jou nou skuld, in hul geldeenheid. Klik daarop vir die transaksies daaragter |
| `Status` | `Paid` wanneer die saldo nul is, `Unpaid` wanneer hulle jou skuld, `Overpaid` wanneer jy hulle skuld |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Leeg as geen limiet gestel is nie |
| `Uninvoiced` | Faktureerbare tyd en faktureerbare uitgawes vir die kliënt wat jy nog nie gefaktureer het nie. Klik daarop om dit te faktureer |
| `Qty to deliver` | Goedere wat jy aan die kliënt gefaktureer het, maar nog nie afgelewer het nie |
| `Qty to invoice` | Goedere wat jy aan die kliënt afgelewer het, maar nog nie gefaktureer het nie |
| `Withholding tax receivable` | Belasting wat die kliënt van betalings teruggehou het en waarvoor jy op 'n sertifikaat wag |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hoeveel van elk die kliënt het. Klik op 'n getal om hulle te sien |

Die totaal van die kolom `Accounts receivable` is die lyn `Accounts receivable` op jou balansstaat.

## 'n Kliënt met 'n kredietsaldo

`Overpaid` en 'n negatiewe `Accounts receivable` beteken dat jy die kliënt skuld. Dit gebeur wanneer:

- hulle 'n deposito betaal het voordat jy gefaktureer het,
- hulle twee keer of te veel betaal het, of
- jy 'n kredietnota uitgereik het nadat hulle betaal het.

Die krediet word outomaties deur hul volgende faktuur opgebruik. Om eerder die geld terug te gee, sien [Kredietnotas en terugbetalings](/sales/credit-notes/).

## State

'n Staat is 'n opsomming wat jy aan 'n kliënt stuur om hulle te herinner wat hulle skuld. Daar is twee soorte, albei onder `Reports`:

| Verslag | Wys | Gebruik dit |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Elke onbetaalde faktuur met sy vervaldatum en saldo | Om betaling in te vorder |
| `Customer Statements (Transactions)` | Elke faktuur, kredietnota en betaling in 'n tydperk, met 'n lopende saldo | Wanneer 'n kliënt hul rekords teen joune wil nagaan |

Klik op die verslag, dan op `New Report`, kies die kliënt en datums, en klik op `Create`. Vanaf die staat kan jy dit `Print`, 'n `PDF` maak of dit met `Email` stuur.

'n Staat het geen uitwerking op jou rekeninge nie. Op 'n transaksiestaat is fakture debiete (die kliënt skuld meer) en betalings krediete (die kliënt skuld minder).

::: note Kontantverkope verskyn nie op state nie
'n Staat wys wat deur die kliënt se saldo in `Accounts receivable` gegaan het. 'n Verkoop wat net as 'n kwitansie na 'n inkomsterekening aangeteken is, het nooit aan daardie saldo geraak nie en verskyn dus nie, selfs al het jy die kliënt in `Paid by` gekies.
:::

## Wie jou skuld, en hoe laat

`Reports` → `Aged Receivables` lys onbetaalde fakture volgens hoe lank hulle agterstallig is. Kyk weekliks daarna. Sien [Alle verslae](/reports/all-reports/).

## Kliëntportaal

Op die bediener- en wolk-edisie kan jy 'n kliënt toelaat om hul eie dokumente aanlyn te bekyk.

### Stel een op

Gaan na `Settings` → `Customer Portals`, klik op `New Customer Portal`, kies die kliënt en merk wat hulle mag sien: verkoopskwotasies, verkoopsbestellings, verkoopsfakture, kredietnotas, afleweringsnotas.

### Gee die kliënt toegang

Daar is geen gebruikersnaam of wagwoord nie. Die portaal is 'n webadres wat 'n lang, lukrake identifiseerder bevat, en wie ook al die adres het, kan dit oopmaak.

1. Klik in `Settings` → `Customer Portals` op `View` by die portaal.
2. Die veld `Customer Portal` wys 'n skakel, `Go to Customer Portal`. Kopieer die skakel se adres.
3. Stuur die adres aan die kliënt.

### Wat die kliënt sien

- 'n `Summary`-bladsy met hul naam, faktuuradres, afleweringsadres en e-posadres soos jy dit op rekord het.
- 'n Lys vir elke soort dokument wat jy gemerk het. Die faktuurlys wys elke faktuur se totaal, uitstaande saldo en of dit betaal is.
- Elke dokument kan oopgemaak en gedruk word.

Die portaal is leesalleen. Die kliënt kan niks verander nie en kan nie kwitansies, state of verslae sien nie. Dit lees jou lewendige data, dus verskyn 'n nuwe of gewysigde faktuur die volgende keer wanneer hulle kyk.

### Dinge om te weet

- Die kliënt se webblaaier moet jou Manager kan bereik. Op die wolk-edisie is dit altyd die geval. Op die bediener-edisie moet jou bediener vanaf die internet bereikbaar wees. Op die lessenaar-edisie maak die skakel net op jou eie rekenaar oop.
- Om te verander wat die kliënt sien, wysig die portaal en merk of ontmerk dokumentsoorte.
- Om die portaal te sluit, wysig dit en klik op `Delete`. Die adres hou dadelik op werk.

::: warning Behandel die skakel soos 'n sleutel
Enigiemand wat die adres in die hande kry, sien dieselfde dokumente, met jou pryse daarop. Dit kan nie geraai word nie, maar dit kan aangestuur word. Merk net die dokumentsoorte wat die kliënt nodig het, en skrap die portaal as die adres in die verkeerde hande beland.
:::

## 'n Verskaffer wat ook 'n kliënt is

Skep hulle een keer op elke oortjie. Vanaf 'n kliënt se `View`-skerm kopieer `Copy to` → `New Supplier` die besonderhede oor. Hul twee saldo's word afsonderlik gehou. Om die een teen die ander te verreken, sien [Betaling van verskaffers](/purchases/paying-suppliers/).

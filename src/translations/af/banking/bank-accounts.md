---
title: "Bank- en kontantrekeninge"
description: "Voeg jou bankrekeninge, kontantkasse en kredietkaarte by, en verstaan die saldo's wat Manager vir elkeen wys."
sourceHash: "cf1b30d7cb99"
---
'n Bank- of kontantrekening in Manager is enige plek waar die besigheid geld hou: 'n tjekrekening, 'n spaarrekening, 'n kasregister, kleinkas, 'n betaaldiens soos PayPal, of 'n kredietkaart. Manager hanteer hulle almal op dieselfde manier.

Skakel die oortjie `Bank and Cash Accounts` aan met `Customize` as jy dit nog nie gedoen het nie.

## Voeg 'n rekening by

1. Maak `Bank and Cash Accounts` oop en klik `New Bank or Cash Account`.
2. Vul die vorm in en klik `Create`.

| Veld | Wat om in te vul |
|---|---|
| `Name` | Wat jy die rekening noem, byvoorbeeld “ANZ-besigheidsrekening” of “Winkelkas” |
| `Code` | Opsionele kort kode |
| `Currency` | Verskyn net as jy buitelandse geldeenhede het. Laat dit leeg vir jou basisgeldeenheid |
| `Division` | Verskyn net as jy afdelings gebruik |
| `Control account` | Verskyn net as jy pasgemaakte kontrolerekeninge vir bankrekeninge geskep het. Gebruik dit om 'n kredietkaart as 'n las te wys: sien [Kontrolerekeninge](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Merk dit om die IBAN aan te teken |
| `Can have pending transactions` | Merk dit vir rekeninge waar 'n betaling aangeteken kan word voordat die bank dit verwerk. Dit word hieronder verduidelik |
| `Credit limit` | Merk dit om 'n oortrekkings- of kaartlimiet aan te teken |
| `Inactive` | Versteek 'n geslote rekening uit lyste |

'n Nuwe rekening het 'n saldo van nul. Om die geld in te voer wat reeds daarin is, gaan na `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Sien [Beginsaldo's](/accountants/starting-balances/).

::: note Voeg net rekeninge by wat aan die besigheid behoort
Moenie 'n persoonlike bankrekening of persoonlike kaart byvoeg wat net nou en dan vir die besigheid gebruik word nie. Teken eerder dit wat daarmee gekoop is as 'n [uitgawe-eis](/purchases/expense-claims/) aan.
:::

Wanneer jy jou eerste rekening byvoeg, word twee rekeninge in jou tabel van rekeninge geskep: `Cash & cash equivalents`, wat al jou bank- en kontantrekeninge op die balansstaat saamtel, en `Inter Account Transfers`, wat in [Oorplasings tussen rekeninge](/banking/transfers/) verduidelik word.

## Geld in, geld uit

Drie oortjies teken bewegings in 'n bank- of kontantrekening aan:

| Oortjie | Teken aan |
|---|---|
| `Receipts` | Geld wat ontvang is |
| `Payments` | Geld wat betaal is |
| `Inter Account Transfers` | Geld wat van een van jou rekeninge na 'n ander geskuif is |

Sien [Kwitansies en betalings](/banking/receipts-and-payments/).

## Die kolomme

| Kolom | Betekenis |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Ingevoerde transaksies wat nog 'n rekening nodig het. Klik op die getal om hulle te hanteer |
| `Cleared balance` | Die totaal van die transaksies wat die bank reeds verwerk (verreken) het. Dit behoort met jou bankstaat ooreen te stem |
| `Pending deposits` | Geld wat jy as ontvang aangeteken het, maar wat die bank nog nie verwerk het nie |
| `Pending withdrawals` | Betalings wat jy aangeteken het, maar wat die bank nog nie verwerk het nie |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Wat in die rekening sal wees sodra alles deurgegaan het. Dit is die saldo in jou boeke |
| `Last Bank Reconciliation` | Die datum van die jongste rekonsiliasie vir die rekening |

Gebruik `Edit columns` om te kies watter kolomme gewys word.

## Hangend en verreken

Sommige transaksies neem tyd. Jy skryf 'n tjek op die 28ste uit en die verskaffer deponeer dit op die 4de. Jy ontvang kaartbetalings op Vrydag en die geld bereik jou rekening op Maandag.

As `Can have pending transactions` op die rekening gemerk is, het elke kwitansie, betaling en oorplasing vir daardie rekening 'n veld `Cleared`:

| Keuse | Betekenis |
|---|---|
| `On the same date` | Die bank het dit op die transaksiedatum verwerk |
| `On a later date` | Vul die datum in waarop dit op die bankstaat verskyn het. Laat die datum leeg terwyl jy nog wag: die transaksie is dan `Pending` |

In jou boeke tel die transaksie vanaf sy eie datum. Vir die vergelyking met die bankstaat tel dit vanaf sy verrekeningsdatum. Daardie verskil is wat [bankrekonsiliasie](/banking/reconciliation/) laat werk.

Vir 'n kasregister laat jy `Can have pending transactions` ongemerk. Kontant is nooit hangend nie. Jy kan dit ook ongemerk laat vir 'n bankrekening wat jy net deur die invoer van bankstate bywerk: ingevoerde transaksies word altyd op hul eie datum verreken.

### Wanneer 'n hangende transaksie verreken word

Klik op die oortjie `Bank and Cash Accounts` op die bedrag onder `Pending deposits` of `Pending withdrawals` vir die rekening. Manager lys die transaksies wat nog wag. Klik `Edit` by die een wat die bank bereik het en vul die datum van die bankstaat in.

## Kontantrekeninge

Skep 'n kontantrekening vir elke plek waar jy fisiese kontant hou: “Winkelkas”, “Kleinkas”. Teken kontantverkope aan as kwitansies in die kas, en die deponering van die dag se ontvangste as 'n tussenrekening-oorplasing van die kas na die bankrekening.

Tel die kontant gereeld en vergelyk dit met die saldo in Manager. As hulle verskil, teken 'n betaling (kontanttekort) of 'n kwitansie (kontantoorskot) aan teen 'n rekening soos “Kontanttekorte en -oorskotte”.

## Kredietkaarte

'n Kredietkaart wat aan die besigheid behoort, is 'n bankrekening met 'n negatiewe saldo. Aankope is betalings vanaf die kaart, dus daal die saldo. Terugbetalings en die betaling van die kaartrekening bring dit weer op.

1. Voeg die kaart as 'n bankrekening by. Merk `Credit limit` om die kaart se limiet aan te teken.
2. Teken elke aankoop aan as 'n betaling vanaf die kaart.
3. Teken die betaling van die kaartrekening aan as 'n tussenrekening-oorplasing van jou bankrekening na die kaart.

As jy reeds geld op die kaart geskuld het toe jy Manager begin gebruik het, voer die beginsaldo as 'n negatiewe bedrag in.

Jy kan die kaart op twee maniere op die balansstaat wys. Albei is korrek.

| Waar die kaart verskyn | Hoe | Goed vir |
|---|---|---|
| Binne `Cash & cash equivalents`, waar dit die totaal verminder | Doen niks. Dit is die verstek | Om met een oogopslag te sien hoeveel geld jy oor het sodra die kaart betaal is |
| As 'n las | Skep 'n pasgemaakte kontrolerekening vir bankrekeninge onder laste, byvoorbeeld met die naam “Kredietkaarte”, en kies dit in `Control account` op die kaart. Sien [Kontrolerekeninge](/accountants/control-accounts/) | Om wat jy het en wat jy skuld afsonderlik te sien. Beter as jy nie die kaart elke maand ten volle afbetaal nie |

Op die oortjie `Bank and Cash Accounts` is die kaart se saldo in albei gevalle negatief. Onder laste op die oortjie `Summary` word dieselfde saldo as 'n positiewe bedrag verskuldig gewys.

## Voer bankstate in eerder as om te tik

As jou bank jou toelaat om state af te laai, kan jy hulle invoer en die inskrywings kategoriseer, in plaas daarvan om elke kwitansie en betaling met die hand in te voer. Sien [Voer bankstate in](/banking/import-bank-statements/).

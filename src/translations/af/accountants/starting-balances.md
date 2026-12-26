---
title: "Beginsaldo's"
description: "Hoe om 'n bestaande besigheid na Manager oor te bring. Kies 'n begindatum en voer in wat jy op daardie dag besit en geskuld het."
sourceHash: "54928ee58f72"
---
'n Splinternuwe besigheid het niks om oor te bring nie: slaan hierdie gids oor. 'n Besigheid wat reeds bestaan, het banksaldo's, onbetaalde fakture, voorraad, toerusting en skuld op die dag waarop dit Manager begin gebruik. Dit is sy beginsaldo's.

## Kies 'n begindatum

Kies die dag van wanneer af elke transaksie in Manager ingevoer sal word. Die eerste dag van 'n finansiële jaar is die maklikste, want jy kan die syfers uit verlede jaar se eindbalansstaat neem. Die eerste dag van enige maand werk ook.

Jou beginsaldo's is die saldo's **aan die einde van die vorige dag**.

Manager het geen veld vir die begindatum nie. Beginsaldo's word eenvoudig voor elke gedateerde transaksie geplaas. Jy hou by jou begindatum deur nie gewone transaksies met 'n vroeër datum in te voer nie.

## Waar beginsaldo's ingevoer word

Gaan na `Settings` → `Starting Balances`. Die skerm lys 'n gedeelte vir elke soort rekening wat 'n beginsaldo kan hê. Maak 'n gedeelte oop en klik op `New Starting Balance`.

| Gedeelte | Wat jy invoer |
|---|---|
| `Bank and Cash Accounts` | Die rekening en sy `Cleared balance`: die saldo op die bankstaat by die begin |
| `Sales Invoices` | Vir 'n faktuur wat voor die begin gedeeltelik betaal is: die faktuur en die `Partial payment` |
| `Purchase Invoices` | Dieselfde, vir verskaffersfakture |
| `Inventory Items` | Hoeveelhede en `Average cost` vir elke item |
| `Fixed Assets` | `Acquisition cost` en `Accumulated depreciation` vir elke bate |
| `Intangible Assets` | Verkrygingskoste en opgehoopte amortisasie |
| `Investments` | Hoeveelheid en `Market price` |
| `Employees` | Of die saldo 'n `Debit` of `Credit` is, en die bedrag |
| `Capital Accounts` | `Debit` of `Credit`, en die bedrag |
| `Special Accounts` | `Debit` of `Credit`, en die bedrag |
| `Balance Sheet Accounts` | Vir rekeninge wat jy self geskep het: `Debit` of `Credit`, en die bedrag |
| `Exchange Rates` | Die koers vir elke buitelandse geldeenheid by die begin |

Inkomste- en uitgawerekeninge het geen beginsaldo's nie. Hulle begin by nul.

::: tip Debiet of krediet?
Bates is debiete. Laste en eienaarsbelang is krediete. 'n Lening wat jy skuld, is dus 'n krediet. Lone wat jy aan 'n werknemer skuld, is 'n krediet. Geld wat 'n werknemer jou skuld, is 'n debiet.
:::

## Bankrekeninge

Voer die saldo wat aan die einde van die dag voor jou begindatum op die bankstaat verskyn, in `Cleared balance` in.

As tjeks wat jy uitgeskryf het of deposito's wat jy gemaak het nog nie op die staat was nie, voer elkeen in as 'n gewone betaling of kwitansie, gedateer op die dag waarop dit geskryf is, en laat dit hangend. Sien [Bankrekonsiliasie](/banking/reconciliation/).

Om dit na te gaan, kyk na die oortjie `Bank and Cash Accounts`. `Cleared balance` behoort gelyk te wees aan die staat, en `Actual balance` behoort gelyk te wees aan die saldo in jou ou boeke, met `Pending deposits` en `Pending withdrawals` wat die verskil uitmaak.

## Kliënte en verskaffers

Daar is nie 'n enkele “openingsaldo” vir 'n kliënt nie. Manager moet weet watter fakture onbetaal is, sodat betalings daarmee gepaar kan word en state en ouderdomsontledings reg is.

1. Skep elke faktuur wat by die begin onbetaal was, op die oortjie `Sales Invoices` met sy **oorspronklike** uitreikdatum, vervaldatum en verwysing.
2. As 'n faktuur gedeeltelik betaal was, gaan na `Settings` → `Starting Balances` → `Sales Invoices`, klik op `New Starting Balance`, kies die faktuur en voer die bedrag wat reeds ontvang is in `Partial payment` in.

Doen dieselfde vir verskaffers met `Purchase Invoices`.

'n Kliënt wat jou vooruit betaal het, of aan wie jy 'n terugbetaling geskuld het, word as 'n kredietnota ingevoer.

::: warning Ou fakture en hierdie jaar se wins
'n Faktuur met 'n datum voor jou begindatum dra sy inkomste op daardie vroeër datum. As jou oortjie `Summary` alle tye toon, is daardie inkomste by die winssyfer ingesluit. Stel die tydperk van die Opsomming op jou huidige finansiële jaar om dit uit te laat: klik op die oortjie `Summary` op `Edit`, merk `Show balances for specified period` en stel die datums. Sien [Die Opsomming-oortjie](/reports/summary/).
:::

## Voorraad

Vir elke item, in `Settings` → `Starting Balances` → `Inventory Items`:

1. Kies die `Inventory Item`.
2. Merk `Qty on hand` en voer die hoeveelheid by elke ligging in.
3. As jy goedere gekoop het wat nog nie aangekom het nie, merk `Qty to receive` en voer hulle per verskaffer in. As jy goedere verkoop het wat jy nog nie oorhandig het nie, merk `Qty to deliver` en voer hulle per kliënt in.
4. Voer die `Average cost` per eenheid in. Manager toon die `Qty owned` en `Total cost`.

Voeg dan 'n eenheidskoste vir die item by sodat jou eerste verkope 'n koste optel: sien [Voorraadkosteberekening](/inventory/costing/).

::: warning Ou fakture skuif ook voorraad
'n Onbetaalde faktuur wat jy met sy oorspronklike datum invoer, tel steeds sy voorraaditems. 'n Ou verkoopsfaktuur haal sy eenhede uit die voorraad, en 'n ou aankoopsfaktuur sit sy eenhede in die voorraad, bo en behalwe die beginsaldo. Die beginhoeveelheid vir 'n item is dus die hoeveelheid **voor** daardie fakture:

- tel die eenhede op ou onbetaalde verkoopsfakture by wat jy getel het, en
- laat die eenhede op ou onbetaalde aankoopsfakture uit.

As die goedere reeds oorhandig of ontvang is, merk `Also acts as delivery note` of `Also acts as goods receipt` op die ou faktuur. Gaan dan na of `Qty on hand` op die oortjie `Inventory Items` gelyk is aan wat op jou begindatum werklik op die rak was.
:::

## Vaste bates

Skep eers elke bate op die oortjie `Fixed Assets`. Voer dan onder `Starting Balances` → `Fixed Assets` sy oorspronklike `Acquisition cost` en die `Accumulated depreciation` tot op die begindatum in. Die verskil is sy boekwaarde.

## Alles anders op die balansstaat

Lenings, belasting verskuldig, opgeloopte uitgawes, vooruitbetalings: skep die rekening in die tabel van rekeninge en voer dan sy saldo onder `Balance Sheet Accounts` in.

Vir `Tax payable` is die eenvoudigste benadering om wat jy by die begin aan die belastingowerheid geskuld het, as 'n krediet op daardie rekening in te voer.

## Hoe dit balanseer

Elke beginsaldo boek sy teenkant outomaties na `Retained earnings`. Jy voer nooit 'n balanseersyfer in nie en niks is “uit balans” terwyl jy halfpad is nie.

Wanneer jy alles ingevoer het, is `Retained earnings` gelyk aan bates minus laste minus die eienaars se kapitaal by die begin, en dit is wat dit behoort te wees.

## Gaan jou werk na

1. Maak `Reports` → `Balance Sheet` oop en skep 'n verslag met die datum van die dag voor jou begindatum.
2. Vergelyk dit lyn vir lyn met die eindbalansstaat uit jou ou stelsel.
3. Vergelyk die totaal van `Accounts receivable` met jou ou lys van onbetaalde kliëntefakture, en `Accounts payable` met onbetaalde verskaffersfakture.

As `Retained earnings` van die ou stelsel verskil, ontbreek iets of is iets aan die verkeerde kant ingevoer, of die ou balansstaat het nie gebalanseer nie. Vind die oorsaak en maak daardie beginsaldo reg. Moenie 'n aansuiwering na `Retained earnings` boek om die syfers te dwing om ooreen te stem nie: dit verberg die fout en laat 'n ander rekening verkeerd.

## As jou ou stelsel 'n proefbalans kan uitvoer

Gebruik dit as jou kontrolelys. Elke balansstaatlyn daarop moet deur een van die gedeeltes hierbo in Manager beland. Inkomstestaatlyne op 'n jaareindproefbalans is reeds binne teruggehoue verdienste en word nie ingevoer nie.

As jy halfpad deur 'n jaar begin en hierdie jaar se inkomste en uitgawes tot op datum in Manager wil hê, voer óf die transaksies sedert die begin van die jaar in, óf boek een joernaalinskrywing, gedateer op die dag voor jou begindatum, met die jaar-tot-datum-totale van elke inkomste- en uitgawerekening, gebalanseer teen `Retained earnings`.

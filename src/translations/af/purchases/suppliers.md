---
title: "Verskaffers"
description: "Voeg die besighede by van wie jy op krediet koop en hou tred met wat jy elkeen skuld."
sourceHash: "d66bb6988759"
---
'n Verskaffer in Manager is iemand wat vir jou fakture stuur wat jy later betaal. Jy het nie 'n verskafferrekord nodig vir dinge waarvoor jy dadelik betaal nie: teken 'n [betaling](/banking/receipts-and-payments/) aan en tik die naam in.

Skakel die oortjie `Suppliers` aan met `Customize`.

## Voeg 'n verskaffer by

Maak `Suppliers` oop, klik op `New Supplier`, vul die vorm in en klik op `Create`.

| Veld | Wat dit doen |
|---|---|
| `Name` | Die verskaffer se naam |
| `Code` | Opsioneel. Jy kan dit in plaas van die naam intik |
| `Credit limit` | Die meeste wat die verskaffer jou toelaat om te skuld. Manager wys hoeveel oor is |
| `Currency` | Word gewys as jy buitelandse geldeenhede het. Bestellings, fakture en debietnotas vir die verskaffer is dan in daardie geldeenheid |
| `Address` | Word op aankoopsbestellings gedruk |
| `Email` | Word gebruik wanneer jy 'n aankoopsbestelling per e-pos stuur |
| `Division` | Word gewys as jy afdelings gebruik |
| `Control account` | Word gewys as jy pasgemaakte kontrolerekeninge vir verskaffers geskep het |
| `Inactive` | Versteek die verskaffer uit lyste |

'n Verskaffer met transaksies kan nie geskrap word nie, want die transaksies sou hul verskaffer verloor. Merk eerder `Inactive`. Onaktiewe verskaffers bly onderaan die lys `Suppliers`, verdof, waar jy hulle kan wysig en die merk weer kan verwyder.

`Code` is vir meer as vinnige invoer nuttig: dit onderskei twee verskaffers met dieselfde naam, of twee besteldepartemente van een maatskappy wat jy as afsonderlike verskaffers opgestel het. Om enigiets anders oor 'n verskaffer aan te teken, soos 'n kontakpersoon, voeg 'n [pasgemaakte veld](/customize/custom-fields/) by.

## Lees die lys

| Kolom | Betekenis |
|---|---|
| `Accounts payable` | Wat jy die verskaffer nou skuld, in hul geldeenheid. Klik vir die transaksies |
| `Status` | `Paid` wanneer die saldo nul is, `Unpaid` wanneer jy hulle skuld, `Overpaid` wanneer hulle jou skuld |
| `Available credit` | `Credit limit` min `Accounts payable` |
| `Qty to receive` | Goedere wat die verskaffer gefaktureer het en wat nog nie aangekom het nie |
| `Qty awaiting invoice` | Goedere wat aangekom het, maar wat die verskaffer nog nie gefaktureer het nie |
| `Withholding tax payable` | Belasting wat jy van betalings aan die verskaffer teruggehou het en nog aan die belastingowerheid skuld |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Hoeveel daar van elkeen is. Klik om hulle te sien |

Die totaal van die kolom `Accounts payable` is die lyn `Accounts payable` op jou balansstaat.

## State en ouderdomsontleding

| Verslag | Wys |
|---|---|
| `Aged Payables` | Onbetaalde verskaffersfakture volgens hoe lank hulle agterstallig is. Gebruik dit om betalings te beplan |
| `Supplier Summary` | Openingsaldo, gefaktureer, betaal en sluitingsaldo vir elke verskaffer in 'n tydperk |
| `Supplier Statements (Unpaid Invoices)` | Een verskaffer se onbetaalde fakture |
| `Supplier Statements (Transactions)` | Alles met een verskaffer in 'n tydperk, om te vergelyk met die staat wat hulle vir jou gestuur het |

Verskafferstate is vir jou eie gebruik. Hulle word selde aan die verskaffer gestuur.

Op `Supplier Statements (Transactions)` word debiete en krediete gewys uit die oogpunt van wat jy skuld: 'n faktuur is 'n krediet, want dit vermeerder die skuld, en 'n betaling is 'n debiet.

Net wat deur `Accounts payable` gegaan het, is op 'n staat. 'n Faktuur wat jy met 'n gewone betaling teen 'n uitgawerekening betaal het, is nie daarop nie, selfs al het jy die verskaffer as `Payee` gekies.

## Wanneer jy glad nie verskaffers nodig het nie

As jy elke faktuur betaal sodra dit aankom, kan jy `Suppliers` en `Purchase Invoices` oorslaan en elke faktuur as 'n betaling teen 'n uitgawerekening aanteken. Jy verloor die vermoë om te sien wat jy skuld, want jy skuld nooit lank iets nie.

Jy kan die twee meng: fakture vir die verskaffers wat jou krediet gee, gewone betalings vir die winkel, die nutsdienste en enigiets wat met 'n kaart gekoop word. Hou in gedagte dat 'n gewone betaling nie 'n deposito of krediet opgebruik wat jy by 'n verskaffer het nie, en nie deel van daardie verskaffer se geskiedenis is nie. Voer daarvoor 'n aankoopsfaktuur in en betaal dit.

Gebruik verskaffers en aankoopsfakture wanneer:

- jy fakture 'n tyd ná ontvangs betaal,
- jy wil hê uitgawes moet tel in die maand waarin hulle hoort, nie in die maand waarin jy betaal nie,
- jy voorraad op krediet koop, of
- jy 'n lys nodig het van wat jy skuld.

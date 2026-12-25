---
title: "Dobiček ni denar"
description: "Zakaj lahko dobičkonosnemu podjetju zmanjka denarja, kaj pomenita zaračunana in plačana realizacija ter kako vam Manager pokaže oboje."
sourceHash: "eaab2c916b02"
---
Novi podjetniki pogosto po stanju na banki presojajo, kako podjetju gre. Za to je to napačna številka. Podjetje ima lahko dobiček in premalo denarja ali pa izgubo in lepo stanje na banki.

## Zakaj se razlikujeta

Štiri stvari spremenijo denar, ne da bi se dotaknile dobička, ali dobiček, ne da bi se dotaknile denarja:

| Dogodek | Denar | Dobiček |
|---|---|---|
| Stranki izdate račun, ki ga plača naslednji mesec | Še brez spremembe | Se poveča zdaj |
| Dobavitelj vam izda račun, ki ga plačate naslednji mesec | Še brez spremembe | Se zmanjša zdaj |
| Kupite opremo ali zalogo | Se zmanjša zdaj | Še brez spremembe (strošek postane pozneje, kot amortizacija ali ko je zaloga prodana) |
| Najamete posojilo, ga odplačate ali lastnik denar vloži ali dvigne | Se spremeni | Se nikoli ne spremeni |

## Dva načina štetja

**Po zaračunani realizaciji** (načelo nastanka poslovnega dogodka) se prihodki štejejo, ko jih zaslužite (datum izdanega računa), stroški pa, ko nastanejo (datum prejetega računa). Tako računovodje merijo uspešnost in tako Manager vodi vaše knjige.

**Po plačani realizaciji** (načelo denarnega toka) se prihodki štejejo, ko denar pride, stroški pa, ko denar gre. Nekateri davčni organi malim podjetjem dovolijo poročanje na ta način.

Spodnji primer je isto podjetje, šteto na oba načina. Začne se z enim računom: spremenite mesec, v katerem je izdan, in mesec, v katerem je plačan. Nato z gumbom »+ Dodaj« na vrhu dodajte delna plačila, zatem pa še račun dobavitelja in najemnino.

<div data-widget="cash-accrual"></div>

## Isti primer v preglednici

Stranki januarja izdate račun za 4,000, polovico plača februarja in preostanek marca. Račun dobavitelja za 1,500 ima januarski datum in je plačan februarja. Najemnina je 500 na mesec.

| Mesec | Zaračunana: prihodki | Zaračunana: stroški | Zaračunana: dobiček | Plačana: prihodki | Plačana: stroški | Plačana: dobiček |
|---|--:|--:|--:|--:|--:|--:|
| Januar | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februar | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marec | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Skupaj** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Seštevki se ujemajo. Razlikuje se samo čas.

## V Managerju izberete pri vsakem poročilu

Managerju nikoli ne rečete »to podjetje se vodi po plačani realizaciji«. Račune vedno vnesete z datumom, ko so bili izdani, prejeme pa z datumom, ko je denar prišel. Nato pri vsakem poročilu v polju `Accounting method` izberete `Accrual basis` ali `Cash basis`.

- To možnost imajo `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` in davčna poročila.
- Zavihek `Summary` ima v obrazcu `Edit` potrditveno polje `Show balances on cash basis`.

Po plačani realizaciji Manager vsak račun šteje sorazmerno s tem, koliko ga je plačanega. Račun, ki je plačan do polovice, pokaže polovico svojega prihodka in polovico svojega davka. Neplačani računi izpadejo iz postavk `Accounts receivable` in `Accounts payable`.

::: tip Kaj naj uporabim?
Za vodenje podjetja uporabljajte zaračunano realizacijo: ta pove, ali res služite. Plačano realizacijo uporabljajte samo tam, kjer jo zahtevajo vaši davčni predpisi. Če niste prepričani, kaj velja za vas, vprašajte svojega računovodjo ali davčni organ.
:::

## Spremljanje denarja

Kam je šel denar, vam pokažejo:

- Zavihek `Bank and Cash Accounts` kaže saldo vsakega računa.
- Poročilo `Cash Flow Statement` pojasni spremembo denarja v obdobju, razdeljeno na poslovanje, naložbenje in financiranje.
- Poročilo `Aged Receivables` pokaže, kdo vam dolguje denar in kako dolgo. Neplačani računi so dobiček, ki ga še ne morete porabiti.

Več v vodniku [Računovodski izkazi](/reports/financial-statements/).

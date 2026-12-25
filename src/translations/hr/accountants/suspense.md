---
title: "Prijelazni konto"
description: "Što je prijelazni konto, što sve stavlja iznose na njega i kako ga isprazniti."
sourceHash: "a7119c5a9774"
---
`Suspense` je mjesto na koje Manager stavlja iznos kad ne zna kamo taj iznos pripada. Omogućuje vam da spremite nedovršen posao, a da knjige ne izađu iz ravnoteže.

Pojavljuje se na kartici `Summary`, pod naslovom `Equity`, samo kad ima saldo. **U dovršenim knjigama nema stavke prijelaznog konta.**

Konto `Suspense` ne možete kreirati, preimenovati, premjestiti ni izbrisati i nije naveden u kontnom planu. Gdje god obrazac u praznom polju konta sivim slovima prikazuje `Suspense`, onamo će iznos otići dok nešto ne odaberete.

## Što stavlja iznose na prijelazni konto

| Uzrok | Kako ispraviti |
|---|---|
| Redak na uplatnici, isplatnici ili računu nema ni `Account` ni `Item` | Otvorite dokument i odaberite konto |
| Uvezene bankovne transakcije koje još nisu kategorizirane | Kategorizirajte ih: pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/) |
| Redak koristi sintetički konto, ali nedostaje potkonto, na primjer `Accounts receivable` bez kupca ili `Fixed assets, at cost` bez sredstva | Odaberite kupca, dobavljača, sredstvo, zaposlenika ili drugi potkonto |
| Temeljnica u kojoj se dugovni i potražni iznosi razlikuju | Ispravite temeljnicu |
| Uplatnica ili isplatnica s označenim `Fixed total`, u kojoj zbroj redaka ne odgovara ukupnom iznosu | Ispravite retke ili ukupni iznos |
| Uplatnica ili isplatnica bez odabranog bankovnog računa | Odaberite račun |
| Stavka izvan inventara kojoj nije postavljen konto | Postavite konto na stavci pod `Settings` → `Non-inventory Items` |
| Stavka obračunske liste kojoj nije postavljen konto | Postavite konto pod `Settings` → `Payslip Items` |
| Potraživanje za troškove u kojem ništa nije odabrano u polju `Paid by` | Otvorite potraživanje i odaberite tko je platio |

## Pražnjenje

1. Na kartici `Summary` kliknite saldo konta `Suspense`.
2. Manager prikazuje svaku transakciju koja mu pridonosi.
3. Svaku otvorite gumbom `Edit` i dovršite je.

Kad ispravite posljednju, stavka nestaje.

::: warning Ne praznite prijelazni konto temeljnicom
Temeljnica koja saldo prebaci nekamo drugamo uklanja stavku, a svaku neispravnu transakciju ostavlja kakva je bila. Bilanca i račun dobiti i gubitka tada su oboje netočni, a probleme je mnogo teže pronaći. Ispravite same transakcije.
:::

::: tip Mnogo odjednom
Ako su deseci transakcija na prijelaznom kontu iz istog razloga, na primjer stotine uvezenih bankovnih stavaka, ne ispravljajte ih jednu po jednu. Za uvezene stavke koristite [pravila banke](/banking/bank-rules/), a za sve ostalo `Batch Update`. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).
:::

## Trebam li ikad namjerno knjižiti na prijelazni konto?

Ponekad, nakratko. Ako stigne novac, a još ne znate za što je, bolje ga je evidentirati bez konta nego nagađati: stajat će na kontu `Suspense`, gdje ga ne možete zaboraviti. Vratite se i ispravite to kad saznate.

Ne koristite ga kao trajno mjesto ni za što i ispraznite ga prije nego što izradite izvještaje za poreznu prijavu ili za svog računovođu.

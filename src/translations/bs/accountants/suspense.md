---
title: "Prolazni konto"
description: "Šta je prolazni konto, šta sve stavlja iznose na njega i kako ga isprazniti."
sourceHash: "a7119c5a9774"
---
`Suspense` je prolazni konto: mjesto na koje Manager stavlja iznos kada ne zna gdje taj iznos pripada. Omogućava vam da sačuvate nedovršen posao, a da knjige ne izađu iz ravnoteže.

Pojavljuje se na kartici `Summary`, pod naslovom `Equity`, samo kada ima saldo. **U završenim knjigama nema reda prolaznog konta.**

Konto `Suspense` ne možete kreirati, preimenovati, premjestiti ni izbrisati i nije naveden u kontnom planu. Gdje god obrazac u praznom polju za konto prikazuje `Suspense` sivim slovima, tamo će iznos otići dok nešto ne odaberete.

## Šta stavlja iznose na prolazni konto

| Uzrok | Kako ispraviti |
|---|---|
| Red na priznanici, isplati ili fakturi nema ni `Account` ni `Item` | Otvorite dokument i odaberite konto |
| Uvezene bankovne transakcije koje još nisu kategorisane | Kategorišite ih: pogledajte [Uvoz bankovnih izvoda](/banking/import-bank-statements/) |
| Red koristi kontrolni račun, ali analitički konto nedostaje, na primjer `Accounts receivable` bez kupca ili `Fixed assets, at cost` bez sredstva | Odaberite kupca, dobavljača, sredstvo, zaposlenika ili drugi analitički konto |
| Unos u dnevnik u kojem se dugovni i potražni iznosi razlikuju | Ispravite unos |
| Priznanica ili isplata s označenim `Fixed total`, gdje zbir redova ne odgovara ukupnom iznosu | Ispravite redove ili ukupni iznos |
| Priznanica ili isplata bez odabranog bankovnog računa | Odaberite račun |
| Stavka izvan inventara kojoj nije postavljen konto | Postavite konto na stavci pod `Settings` → `Non-inventory Items` |
| Stavka platne liste kojoj nije postavljen konto | Postavite konto pod `Settings` → `Payslip Items` |
| Zahtjev za nadoknadu troškova u kojem ništa nije odabrano u polju `Paid by` | Otvorite zahtjev i odaberite ko je platio |

## Pražnjenje

1. Na kartici `Summary` kliknite saldo konta `Suspense`.
2. Manager prikazuje svaku transakciju koja mu doprinosi.
3. Svaku otvorite pomoću `Edit` i dovršite je.

Kada se ispravi posljednja, red nestaje.

::: warning Ne praznite prolazni konto unosom u dnevnik
Unos u dnevnik koji saldo prebaci negdje drugdje uklanja red, a svaku neispravnu transakciju ostavlja kakva je bila. Tada su i bilans stanja i bilans uspjeha pogrešni, a probleme je mnogo teže pronaći. Ispravite same transakcije.
:::

::: tip Mnogo odjednom
Ako su desetine transakcija na prolaznom kontu iz istog razloga, na primjer stotine uvezenih bankovnih stavki, nemojte ih ispravljati jednu po jednu. Za uvezene stavke koristite [pravila banke](/banking/bank-rules/), a za sve ostalo `Batch Update`. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).
:::

## Treba li ikada namjerno knjižiti na prolazni konto?

Ponekad, nakratko. Ako novac stigne, a još ne znate za šta je, bolje ga je evidentirati bez konta nego nagađati: stajat će na kontu `Suspense`, gdje ga ne možete zaboraviti. Vratite se i ispravite to čim saznate.

Ne koristite ga kao trajno mjesto ni za šta i ispraznite ga prije nego što izradite izvještaje za poreznu prijavu ili za svog računovođu.

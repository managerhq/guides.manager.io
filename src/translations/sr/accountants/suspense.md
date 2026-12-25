---
title: "Privremeni račun"
description: "Šta je Privremeni račun, šta sve stavlja iznose na njega i kako da ga raščistite."
sourceHash: "a7119c5a9774"
---
`Suspense` je mesto na koje Manager stavlja iznos kada ne zna gde taj iznos pripada. Zahvaljujući njemu možete da sačuvate nedovršen posao a da knjige ne izađu iz ravnoteže.

Pojavljuje se na tabu `Summary`, pod naslovom `Equity`, samo kada ima saldo. **Dovršene knjige nemaju red Privremeni račun.**

Konto `Suspense` ne možete da otvorite, preimenujete, premestite ni obrišete i on se ne nalazi u kontnom okviru. Gde god obrazac u praznom polju za konto sivim slovima prikazuje `Suspense`, tamo će iznos otići dok nešto ne izaberete.

## Šta stavlja iznose na Privremeni račun

| Uzrok | Kako se ispravlja |
|---|---|
| Stavka na uplati, isplati ili fakturi nema ni `Account` ni `Item` | Otvorite dokument i izaberite konto |
| Uvezene bankarske transakcije koje još nisu raspoređene | Rasporedite ih: pogledajte [Uvoz bankarskih izvoda](/banking/import-bank-statements/) |
| Stavka koristi kontrolni račun, ali nedostaje analitički konto, na primer `Accounts receivable` bez kupca ili `Fixed assets, at cost` bez sredstva | Izaberite kupca, dobavljača, sredstvo, zaposlenog ili drugi analitički konto |
| Nalog za knjiženje u kome se dugovni i potražni iznosi razlikuju | Ispravite nalog |
| Uplata ili isplata sa označenom opcijom `Fixed total`, kod koje zbir stavki nije jednak ukupnom iznosu | Ispravite stavke ili ukupan iznos |
| Uplata ili isplata bez izabranog bankarskog računa | Izaberite račun |
| Stavka van zaliha kojoj nije podešen konto | Podesite konto na stavci pod `Settings` → `Non-inventory Items` |
| Stavka platne liste kojoj nije podešen konto | Podesite konto pod `Settings` → `Payslip Items` |
| Potraživanje troškova kod koga ništa nije izabrano u polju `Paid by` | Otvorite potraživanje i izaberite ko je platio |

## Raščistite ga

1. Na tabu `Summary` kliknite na saldo konta `Suspense`.
2. Manager prikazuje svaku transakciju koja mu doprinosi.
3. Svaku otvorite dugmetom `Edit` i dovršite je.

Kada se ispravi i poslednja, red nestaje.

::: warning Ne raščišćavajte Privremeni račun nalogom za knjiženje
Nalog za knjiženje koji saldo prebaci negde drugde ukloni red, a svaku neispravnu transakciju ostavi kakva je bila. Tada su i bilans stanja i bilans uspeha netačni, a probleme je mnogo teže pronaći. Ispravite same transakcije.
:::

::: tip Mnogo njih odjednom
Ako su desetine transakcija na Privremenom računu iz istog razloga, na primer stotine uvezenih bankarskih stavki, ne ispravljajte ih jednu po jednu. Za uvezene stavke upotrebite [bankarska pravila](/banking/bank-rules/), a za sve ostalo `Batch Update`. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).
:::

## Da li ikada treba namerno da knjižim na Privremeni račun?

Ponekad, nakratko. Ako novac stigne, a vi još ne znate za šta je, bolje je da ga evidentirate bez konta nego da nagađate: stajaće na kontu `Suspense`, gde ga ne možete zaboraviti. Vratite se i ispravite to čim saznate.

Ne koristite ga kao trajno mesto ni za šta i raščistite ga pre nego što izradite izveštaje za poresku prijavu ili za svog računovođu.

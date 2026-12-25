---
title: "Kapitalski računi"
description: "Spremljajte, koliko je vsak lastnik vložil v podjetje, koliko je dvignil in koliko je zaslužil."
sourceHash: "7187821dab87"
---
Kapitalski račun beleži delež enega lastnika v podjetju. Uporabljajte ga za samostojne podjetnike, družbenike in člane podobnih podjetij, ki jih vodijo lastniki.

::: owner
Podjetje in njegov lastnik sta v knjigah ločena, tudi če ju zakon obravnava kot eno. Ko svoj denar nakažete na bančni račun podjetja, ga podjetje ni zaslužilo: dolguje ga vam. Ko denar dvignete zase, ga podjetje ni porabilo: vrnilo vam je del vašega deleža. Oboje se beleži na kapitalskem računu.
:::

## Nastavitev

1. Zavihek `Capital Accounts` vključite z gumbom `Customize`.
2. Kliknite `New Capital Account` in vnesite ime lastnika. Dodajte po enega za vsakega lastnika.

Vsi kapitalski računi se seštejejo v postavko `Capital Accounts` pod kapitalom v bilanci stanja. Saldo vsakega je na zavihku `Capital Accounts`.

Koliko jih potrebujete, je odvisno od podjetja: enega za samostojnega podjetnika, po enega za vsakega družbenika v osebni družbi, po enega za vsakega upravičenca skrbniškega sklada, po enega za vsakega člana sklada.

Postavko v bilanci stanja lahko preimenujete, na primer v »Lastnikov kapital« pri samostojnem podjetniku. Konto uredite pod `Settings` → `Chart of Accounts`.

Ko lastnik odide, njegovega kapitalskega računa ni mogoče izbrisati, ker se nanj sklicujejo transakcije. Uredite ga in označite `Inactive`.

## Beleženje transakcij z lastnikom

| Kaj se je zgodilo | Zabeležite | Vrstica |
|---|---|---|
| Lastnik vloži denar v podjetje | Prejem | `Capital Accounts` → lastnik |
| Lastnik dvigne denar | Plačilo | `Capital Accounts` → lastnik |
| Podjetje plača lastnikov zasebni račun | Plačilo | `Capital Accounts` → lastnik |
| Lastnik plača poslovni strošek iz svojega žepa | [Zahtevek za povračilo stroškov](/purchases/expense-claims/) (v Managerju »plačani izdatek«), pri katerem je lastnik izbran v polju `Paid by` | Konto stroškov |
| Lastnik vzame zalogo zase | [Odpis blaga](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → lastnik |
| Plačilo je deloma zasebno, na primer telefonski račun | Plačilo z dvema vrsticama | Konto stroškov za poslovni del, `Capital Accounts` → lastnik za preostanek |

Nič od tega ni prihodek ali strošek, zato nič od tega ne spremeni dobička.

## Podračuni: iz česa je sestavljen saldo

Saldo kapitalskega računa je en sam znesek. Če želite videti, kako je sestavljen, uporabite podračune. Pojdite na `Settings` → `Capital subaccounts` in ustvarite na primer:

- Vložena sredstva
- Dvigi
- Delež dobička

Isti podračuni veljajo za vse kapitalske račune. Ko knjižite na `Capital Accounts`, nato izberete lastnika in podračun.

`Reports` → `Capital Accounts Summary` za vsakega lastnika prikaže otvoritveni saldo, promet po podračunih in zaključni saldo.

## Dobiček

Dobiček se kapitalskim računom ne prišteva samodejno. Zbira se na kontu `Retained earnings`.

- **Samostojni podjetnik:** lahko ga pustite tam. Kapital je `Capital Accounts` plus `Retained earnings` in oboje pripada vam.
- **Osebna družba:** ob koncu leta dobiček s temeljnico razdelite med družbenike. Tako se dobiček ne kopiči iz leta v leto na kontu `Retained earnings`, vidi pa se tudi, koliko ga zdaj pripada posameznemu družbeniku.

| Konto | V breme | V dobro |
|---|--:|--:|
| Prehodni konto kapitala | 60,000.00 | |
| Kapitalski računi → Družbenik A → Delež dobička | | 36,000.00 |
| Kapitalski računi → Družbenik B → Delež dobička | | 24,000.00 |

Glejte [Zaključek leta](/accountants/year-end/).

## Plače lastnika

V številnih državah samostojni podjetnik ali družbenik ne more biti zaposlen v lastnem podjetju, denar, ki ga vzame, pa je dvig in ne plača. Zabeležite ga na njegov kapitalski račun. Direktor družbe, ki prejema plačo, je [zaposleni](/payroll/employees/). Vprašajte svojega računovodjo, kaj velja za vas.

## Kapitalske družbe

Kapital kapitalske družbe običajno sestavljata osnovni kapital in zadržani dobiček, ne kapitalski računi. V kontnem načrtu pod skupino `Equity` ustvarite konto »Osnovni kapital«. Za konto posojila direktorja ali delničarja uporabite [razčlenitveni konto](/assets/special-accounts/) ali konto obveznosti.

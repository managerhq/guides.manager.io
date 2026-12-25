---
title: "Plačevanje dobaviteljem"
description: "Zabeležite plačila računov dobaviteljev, delna plačila, predplačila in pobote."
sourceHash: "f6985db32757"
---
Ko plačate dobaviteljev račun, zabeležite plačilo na konto `Accounts payable`. Strošek je bil upoštevan že ob vnosu prejetega računa, zato plačilo ne sme iti še enkrat na konto stroškov.

## Hitra pot

1. Odprite prejeti račun z gumbom `View`.
2. Kliknite `Copy to` → `New Payment`.
3. Manager izpolni dobavitelja, konto, račun in neplačani znesek. Nastavite polje `Date` in v polju `Paid from` izberite račun.
4. Kliknite `Create`.

## Daljša pot

Na novem plačilu:

1. `Payee`: `Supplier`, nato izberite dobavitelja.
2. V vrstici, `Account`: `Accounts payable`. Nato izberite `Supplier` in `Invoice` ali pustite izbiro `Automatic`.
3. Vnesite znesek.

## Kaj naredi

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti plačil (dobavitelj) | 550.00 | |
| Denarna sredstva (bančni račun) | | 550.00 |

## Več računov z enim plačilom

Za vsak račun dodajte svojo vrstico ali pa uporabite eno vrstico, v kateri polje `Invoice` pustite na `Automatic`. Samodejno povezovanje deluje enako kot pri strankah: denar se razporedi na dobaviteljeve neplačane račune po vrstnem redu datumov zapadlosti. Pravilo in primer, ki ga lahko preizkusite, najdete v vodniku [Prejemanje plačil](/sales/getting-paid/).

Če želite enemu dobavitelju plačati vse, kar mu dolgujete, in pri tem navesti vsak račun: odprite `Reports` → `Supplier Statements (Unpaid Invoices)`, odprite dobaviteljev izpisek in kliknite `Copy to` → `New Payment`. Plačilo ima po eno vrstico za vsak neplačan račun. Odstranite vrstice, ki jih ne plačujete, v polju `Paid from` izberite račun in kliknite `Create`.

## Delna plačila

Vnesite znesek, ki ste ga plačali. Za preostanek ostane na računu `Balance due`.

## Predplačila

Nekateri dobavitelji pred dobavo zahtevajo avans.

1. Zabeležite plačilo na `Accounts payable` → dobavitelj, brez računa.
2. Status dobavitelja postane `Overpaid`: dolguje vam blago ali denar.
3. Ko prejmete njegov račun in ga vnesete, se avans samodejno poračuna z njim.

Pri avansu:

- V polju `Item` ne izberite ničesar, tudi če je avans namenjen blagu za zalogo. Kupljeno ni bilo še nič. Blago se zabeleži s prejetim računom.
- Polje `Tax Code` pustite prazno, razen če je po vaših davčnih predpisih obdavčen že sam avans. Če niste prepričani, vprašajte svojega računovodjo.

Enako ravnajte pri avansu hotelu, predplačilu dobavitelju komunalnih storitev ali najemnikovi varščini, plačani najemodajalcu, če vam bo dobavitelj pozneje izdal račun. Avans se porabi samo s prejetim računom. Ob navadnem plačilu na konto stroškov ostane neporabljen.

## Popusti za predčasno plačilo

Dobavitelj ponudi 5 % popusta, če plačate v 10 dneh. Popust izkoristite. Popust pomeni znižanje cene in Managerju ga morate sporočiti, sicer račun ostane 5 % neplačan.

Račun za 300.00 in 10 % davka znaša 330.00. Plačate 313.50. Popust je 16.50.

**Z bremepisom.** Za dobavitelja vnesite [bremepis](/purchases/debit-notes/) in v polju `Purchase Invoice` izberite račun:

- Vrstica: isti konto stroškov kot na računu ali poseben konto, na primer »Prejeti popusti«, če želite videti, koliko prihranite. `Unit price` 16.50, enak `Tax Code` in označena možnost `Amounts are tax inclusive`.

Saldo računa se zmanjša na 313.50. Plačajte ta znesek.

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti plačil (dobavitelj) | 16.50 | |
| Konto stroškov | | 15.00 |
| Obveznosti za plačilo davka | | 1.50 |

**Brez bremepisa.** Popust vnesite na samo plačilo, kot drugo vrstico z negativnim zneskom:

| Vrstica | Konto | Davčna koda | Znesek |
|---|---|---|--:|
| 1 | `Accounts payable` → dobavitelj → račun | | 330.00 |
| 2 | Konto stroškov | 10% | −16.50 |

Plačilo skupaj znaša 313.50, račun je plačan v celoti, knjižbe pa so enake.

Če so bile na računu vrstice z različnimi davčnimi stopnjami, uporabite po eno vrstico popusta za vsako stopnjo.

::: warning Ali popust zmanjša davek?
V večini držav popust za predčasno plačilo zniža ceno, zato zniža tudi davek, ki ga lahko uveljavljate, kot je prikazano zgoraj. Ponekod ga ne zniža. Takrat v vrstici popusta ne izberite davčne kode (na zaslonu »Davek«). Preverite predpise, ki veljajo pri vas.
:::

## Dobavitelj vam prizna dobropis

Če dobavitelj zmanjša vaš dolg, vnesite [bremepis](/purchases/debit-notes/). Če vam denar vrne, zabeležite prejem od dobavitelja na konto `Accounts payable`.

## Pobot s saldom stranke

Kadar je ista oseba hkrati stranka in dobavitelj ter se dogovorite za pobot obeh saldov, uporabite temeljnico:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti plačil → dobavitelj | 300.00 | |
| Konti prejemov → stranka | | 300.00 |

## Načrtovanje plačil

`Reports` → `Aged Payables` prikaže neplačane račune po starosti. Na zavihku `Purchase Invoices` razvrstite seznam po stolpcu `Due date` ali `Days overdue`.

## Plačila, ki prispejo z uvozom bančnega izpiska

Če plačujete prek spletne banke in izpisek uvozite, plačilo prispe nekategorizirano. Kategorizirajte ga na `Accounts payable` → dobavitelj. Pri dobaviteljih, ki jim plačujete redno, lahko to opravi [bančno pravilo](/banking/bank-rules/).

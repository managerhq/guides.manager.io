---
title: "Prenosi med računi"
description: "Prenašajte denar med svojimi bančnimi in gotovinskimi računi, ne da bi bil videti kot prihodek ali strošek."
sourceHash: "5e8de1d3eefe"
---
Če denar prenesete z enega svojega računa na drugega, podjetje zato ni ne bogatejše ne revnejše. Prenos se ne sme pokazati kot prihodek na enem računu in strošek na drugem. Manager ima za to poseben dokument: prenos sredstev med računi.

Značilni prenosi:

- Polog gotovine iz blagajne na banko
- Dopolnitev male blagajne
- Prenos denarja na varčevalni račun
- Poravnava kreditne kartice
- Prenos sredstev med računom v tuji valuti in vašim glavnim računom

## Evidentirajte prenos

Z gumbom `Customize` vklopite `Inter Account Transfers`. Odprite zavihek in kliknite `New Inter Account Transfer`.

| Polje | Kaj vnesete |
|---|---|
| `Date` | Dan, ko je bil denar prenesen |
| `Reference` | Neobvezno |
| `Description` | Neobvezno |
| `Paid from` | Račun, s katerega je denar odšel |
| `Amount` | Koliko |
| `Received in` | Račun, na katerega je denar prišel |

Če lahko kateri od računov vsebuje transakcije na čakanju, ima vsaka stran svoje polje `Cleared`, saj lahko denar eno banko zapusti v ponedeljek, do druge pa prispe v sredo.

Kliknite `Create`. En račun se zmanjša, drugi pa poveča za enak znesek.

Prenos se ne pojavi v zavihku `Receipts` ali `Payments`. Vidite ga v zavihku `Inter Account Transfers` in med transakcijami vsakega od obeh računov.

Z evidentiranjem prenosa se ne premakne noben denar. Prenos morate še vedno izvesti na banki ali gotovino odnesti sami.

## Prenosi med valutami

Če sta računa v različnih valutah, se ob polju `Received in` pojavi še drugo polje `Amount`. Vnesite, koliko je odšlo s prvega računa in koliko je prispelo na drugega. Menjalni tečaj, ki vam ga je priznala banka, izhaja iz obeh zneskov.

Če sta oba računa v tujih valutah, ki se med seboj razlikujeta, se pojavi še polje `Exchange rate`, da lahko Manager prenos ovrednoti v vaši valuti poslovanja. Glejte [Transakcije v tuji valuti](/currencies/transactions/).

## Prenosi in uvoženi bančni izpiski

Ko uvozite izpiske za oba računa, se prenos pojavi dvakrat: kot plačilo na izpisku enega računa in kot prejem na izpisku drugega. Če bi enega razvrstili kot strošek in drugega kot prihodek, bi bilo oboje napačno.

Oba razvrstite na konto `Inter Account Transfers` in pri vsakem izberite drugi bančni račun:

| Uvožena vrstica | Konto | Nato izberite |
|---|---|---|
| Plačilo 2,000 z glavnega računa | `Inter Account Transfers` | Varčevalni račun |
| Prejem 2,000 na varčevalni račun | `Inter Account Transfers` | Glavni račun |

Vrstici se medsebojno izničita. `Inter Account Transfers` je prehodni konto: denar gre skozenj in na koncu mora biti njegov saldo nič.

Če izpiske uvažate samo za enega od obeh računov, prenos raje ročno evidentirajte kot prenos sredstev med računi in uvoženo vrstico preskočite, sicer drugi račun svoje strani ne bo nikoli prejel.

::: warning Saldo na kontu Prenosi sredstev med računi
Če je v zavihku `Summary` pri postavki `Inter Account Transfers` prikazan saldo, manjka ena stran prenosa: plačilo je bilo razvrščeno tja, ustrezni prejem pa ne, ali pa se zneska razlikujeta. Kliknite saldo, da vidite transakcije, in poiščite tisto brez para.
:::

To lahko namesto vas opravi [bančno pravilo](/banking/bank-rules/). Na primer: opis vsebuje `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.

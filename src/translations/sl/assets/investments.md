---
title: "Naložbe"
description: "Zabeležite delnice in druge vrednostne papirje, ki jih ima podjetje, in jih prikažite po tržni vrednosti."
sourceHash: "7a347889c95d"
---
Zavihek `Investments` je namenjen vrednostnim papirjem, ki jih ima podjetje v lasti: delnicam, enotam premoženja skladov, obveznicam. Manager spremlja količino vsakega in jih v bilanci stanja prikaže po tržni vrednosti.

Ni namenjen vezanim vlogam ali varčevalnim računom, ki so [bančni računi](/banking/bank-accounts/), niti lastni opremi podjetja, ki je [opredmeteno sredstvo](/assets/fixed-assets/).

## Nastavitev

1. Zavihek `Investments` vključite z gumbom `Customize`.
2. Kliknite `New Investment`. Izpolnite polje `Name` in po želji polje `Code`, na primer z borzno oznako.

Pojavita se dva konta: `Investments` (sredstvo) in `Investment gains (losses)` (prihodek).

## Nakup

Zabeležite plačilo.

1. Vključite stolpec za količino: označite `Column` → `Qty`.
2. V vrstici izberite konto `Investments` in nato naložbo.
3. V polje `Qty` vnesite kupljeno količino in vnesite ceno.

## Prodaja

Na enak način zabeležite prejem: konto `Investments`, naložba, prodana količina v polju `Qty` in cena. Količino vnesite kot pozitivno število. Plačilo enote doda v vaš portfelj, prejem pa jih odvzame.

## Borzne provizije in drugi stroški

Provizija pri prodaji zmanjša znesek, ki ga prejmete. Prejemu jo dodajte kot drugo vrstico, na konto stroškov, na primer »Borzne provizije«, z **negativnim** zneskom.

::: example
Prodate 10 delnic po 75.00, borzni posrednik pa zadrži 15.00. Prejem ima vrstico za 10 delnic po 75.00 na konto `Investments` in vrstico za −15.00 na konto »Borzne provizije«. Skupni znesek, 735.00, je to, kar prispe na vaš bančni račun.
:::

Provizija pri nakupu je druga, pozitivna vrstica na plačilu. Ali gre na konto stroškov ali pa se prišteje nabavni vrednosti naložbe, tako da jo knjižite na `Investments` → naložba, je odvisno od vaših davčnih in računovodskih pravil. Vprašajte svojega računovodjo.

## Tržne cene

Pojdite na `Settings` → `Investment Market Prices` in kliknite `New Investment Market Price`. Izpolnite polji `Date` in `Investment` ter vnesite ceno za enoto. Če je cena izražena v tuji valuti, izberite valuto.

Ceno dodajte vsakič, ko želite osvežiti vrednotenje: na primer ob koncu vsakega meseca ali leta.

## Kako se naložbe vrednotijo

Bilanca stanja prikaže vsako naložbo po vrednosti **količina × zadnja tržna cena** na datum poročila ali pred njim.

Razlika med to vrednostjo in zneskom, ki ste ga plačali, gre na konto `Investment gains (losses)` v izkazu poslovnega izida. Tako kot pri tujih valutah Manager to izračuna ob vsakem zagonu poročila. Prevrednotenja nikoli ne knjižite sami.

Zavihek `Investments` za vsako naložbo prikazuje stolpce `Qty`, `Market price` in `Market value`.

::: example
Kupite 100 delnic po 20.00: nabavna vrednost 2,000. Ob koncu leta je tržna cena 23.00.

- Bilanca stanja: `Investments` 2,300.
- Izkaz poslovnega izida: `Investment gains (losses)` 300.

Naslednje leto vseh 100 prodate po 22.00 in prejmete 2,200. To leto pokaže izgubo 100. V dveh letih skupaj je dobiček 200, kolikor ste tudi dejansko zaslužili.
:::

`Reports` → `Realized investment gains (losses)` prikaže del dobičkov, ki izhaja iz dejanskih prodaj.

Dokler za naložbo ni tržne cene z datumom poročila ali zgodnejšim datumom, je naložba izkazana po znesku, ki ste ga zanjo plačali.

## Dividende in obresti

Zabeležite prejem na konto prihodkov, na primer »Prihodki od dividend«. Količine ali vrednosti naložbe to ne spremeni.

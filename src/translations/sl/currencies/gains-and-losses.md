---
title: "Tečajni dobički in izgube"
description: "Od kod izvira znesek na kontu Dobički (izgube) pri menjavi valut, realizirano v primerjavi z nerealiziranim in kako znesek preverite."
sourceHash: "4ab156596423"
---
Če imate salde v tuji valuti, je v vašem izkazu poslovnega izida vrstica z imenom `Foreign exchange gains (losses)`. Nanjo nikoli ne knjižite sami. Ta stran pojasnjuje, kako Manager pride do tega zneska.

## Izračun

Vsakič, ko se pripravi poročilo na določen datum, Manager za vsak bančni račun, stranko, dobavitelja, zaposlenega in razčlenitveni konto v tuji valuti naredi naslednje:

1. Sešteje saldo v **tuji valuti** do datuma poročila.
2. Sešteje, po kolikšni vrednosti je ta saldo evidentiran v **valuti poslovanja**, po tečaju, s katerim je bila vnesena vsaka transakcija.
3. Saldo v tuji valuti preračuna po **zaključnem tečaju**: zadnjem menjalnem tečaju na datum poročila ali pred njim.
4. Razlika med 3 in 2 je dobiček ali izguba.

Bilanca stanja prikaže saldo po vrednosti po zaključnem tečaju. Dobiček ali izguba gre na konto `Foreign exchange gains (losses)`.

Za obdobje izkaz poslovnega izida prikaže **spremembo** tega zneska med dnem pred začetkom obdobja in dnem, ko se obdobje konča.

::: example
Na evrskem bančnem računu je 5,000 EUR. Evri so prispeli, ko je bil tečaj 1.08, zato so v poslovnih knjigah izkazani v višini 5,400 USD.

| Datum poročila | Zaključni tečaj | Vrednost v bilanci stanja | Dobiček (izguba) do tega dne |
|---|--:|--:|--:|
| 31. marec | 1.10 | 5,500 | 100 |
| 30. april | 1.07 | 5,350 | (50) |

Izkaz poslovnega izida za april pokaže izgubo 150: gibanje s +100 na −50.
:::

## Realizirano in nerealizirano

| | Pomen |
|---|---|
| **Nerealizirano** | Saldo je še odprt. Dobiček obstaja na papirju in se bo z naslednjim tečajem spremenil |
| **Realizirano** | Saldo je bil poravnan ali zamenjan. Dobiček je dokončen |

Izkaz poslovnega izida obojega **ne** ločuje. `Foreign exchange gains (losses)` je skupni znesek.

Realizirani del vidite v `Reports` → `Realized Currency Gains and Losses`. Poročilo navaja poravnave s stolpci `Acquisition cost`, `Settlement amount` in `Realized Gain`. Nerealizirani del je znesek iz izkaza poslovnega izida, zmanjšan za skupni znesek tega poročila.

::: accountant
Poročilo o realiziranih razlikah združuje vse salde **po valuti**, ne po računu, in vsako zmanjšanje te skupne zaloge valute ovrednoti po njenem povprečnem tečaju. Prenos med dvema računoma v isti tuji valuti zato ni realizacija. Če vaši davčni predpisi zahtevajo drugo metodo, na primer FIFO (prvi noter, prvi ven) po računih, jo izračunajte zunaj Managerja.
:::

## Najpomembnejši tečaj: zaključni tečaj

Vrednost vsakega salda v tuji valuti v bilanci stanja je odvisna od zadnjega menjalnega tečaja na datum poročila ali pred njim. Če je vaš zadnji tečaj evra iz januarja in pripravite bilanco stanja za junij, so evri ovrednoteni po januarskem tečaju.

Preden pripravite poročila ob koncu obdobja, vnesite tečaj za zadnji dan obdobja. Glejte [Nastavitev valut](/currencies/setup/).

Če ni nobenega tečaja, Manager uporabi začetni menjalni tečaj, če tudi tega ni, pa 1.

## Zakaj se znesek spremeni, če ničesar ne spremenim

Ker se vsakič izračuna znova. Ko dodate nov menjalni tečaj, se spremeni zaključni tečaj za vsako poročilo z datumom na ta dan ali po njem. To je namerno: tako saldi ostanejo izkazani po trenutni vrednosti.

Poročila za preteklo obdobje se ne spremenijo, razen če dodate ali uredite tečaj z datumom v tem obdobju ali pred njim ali če uredite transakcije v njem. To preprečite z [datumom zaklepanja](/accountants/lock-date/).

## Preverjanje salda

1. V zavihku `Summary` kliknite nadzorni konto, na primer `Accounts receivable`.
2. Kliknite saldo tuje stranke.
3. Seznam transakcij prikaže vsak znesek v valuti stranke in v valuti poslovanja, prevrednotenje pa kot samostojno vrstico.

Saldo nič v tuji valuti ob saldu v valuti poslovanja, ki ni nič, je običajen: ta znesek v valuti poslovanja je realizirani dobiček ali izguba pri poravnanih transakcijah.

## Pogoste težave

| Znak | Verjeten vzrok |
|---|---|
| Ogromen dobiček ali izguba | Za valuto ni menjalnega tečaja (zato je bil uporabljen 1), tečaj je vnesen obratno ali pa je dokument shranjen z napačnim tečajem |
| V celoti plačan račun še vedno kaže majhen saldo | Na prejemu ni bilo zneska v valuti, zato je bil uporabljen tečaj iz tečajnice. Uredite prejem in vnesite znesek v tuji valuti |
| Saldo tujega bančnega računa v Managerju se razlikuje od salda na banki | Primerjajte v **tuji** valuti. Vrednost v valuti poslovanja se ne bo nikoli ujemala z ničimer, kar prikaže banka |
| Dobički se pojavijo na računu, za katerega menite, da je v valuti poslovanja | Njegovo polje `Currency` je izpolnjeno. Preverite zapis |

## Ali moram kdaj knjižiti temeljnico za prevrednotenje?

Ne. In ne knjižite je »za vsak primer«: Manager bi še vedno opravil svoje prevrednotenje in dobiček bi bil upoštevan dvakrat.

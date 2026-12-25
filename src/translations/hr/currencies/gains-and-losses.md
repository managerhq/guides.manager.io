---
title: "Tečajni dobici i gubici"
description: "Odakle dolazi iznos na kontu Pozitivne (negativne) tečajne razlike, ostvareno nasuprot neostvarenom i kako ga provjeriti."
sourceHash: "4ab156596423"
---
Ako imate salda u stranoj valuti, vaš račun dobiti i gubitka ima stavku pod nazivom `Foreign exchange gains (losses)`. Na nju nikada ne knjižite. Ova stranica objašnjava kako Manager dolazi do tog iznosa.

## Izračun

Svaki put kada se izrađuje izvještaj za neki datum, Manager za svaki bankovni račun, kupca, dobavljača, zaposlenika i analitički konto u stranoj valuti čini sljedeće:

1. Zbraja saldo u **stranoj valuti** do datuma izvještaja.
2. Zbraja iznos po kojem je taj saldo evidentiran u **domaćoj valuti**, prema tečaju po kojem je svaka transakcija unesena.
3. Preračunava saldo u stranoj valuti po **zaključnom tečaju**: posljednjem tečaju na datum izvještaja ili prije njega.
4. Razlika između 3. i 2. koraka je dobitak ili gubitak.

Bilanca prikazuje saldo u vrijednosti po zaključnom tečaju. Dobitak ili gubitak odlazi na konto `Foreign exchange gains (losses)`.

Za neko razdoblje račun dobiti i gubitka prikazuje **promjenu** tog iznosa između dana prije početka razdoblja i dana kada ono završava.

::: example
Na bankovnom računu u eurima nalazi se 5,000 EUR. Euri su stigli kada je tečaj bio 1.08, pa ih knjige vode u iznosu od 5,400 USD.

| Datum izvještaja | Zaključni tečaj | Vrijednost u bilanci | Dobitak (gubitak) do tog datuma |
|---|--:|--:|--:|
| 31. ožujka | 1.10 | 5,500 | 100 |
| 30. travnja | 1.07 | 5,350 | (50) |

Račun dobiti i gubitka za travanj prikazuje gubitak od 150: promjenu s +100 na −50.
:::

## Ostvareno i neostvareno

| | Značenje |
|---|---|
| **Neostvareno** | Saldo je još otvoren. Dobitak postoji na papiru i promijenit će se sa sljedećim tečajem |
| **Ostvareno** | Saldo je podmiren ili konvertiran. Dobitak je konačan |

Račun dobiti i gubitka **ne** razdvaja to dvoje. `Foreign exchange gains (losses)` je ukupan iznos.

Da biste vidjeli ostvareni dio, otvorite `Reports` → `Realized Currency Gains and Losses`. Izvještaj navodi podmirenja sa stupcima `Acquisition cost`, `Settlement amount` i `Realized Gain`. Neostvareni dio jednak je iznosu iz računa dobiti i gubitka umanjenom za zbroj tog izvještaja.

::: accountant
Izvještaj o ostvarenim razlikama sva salda objedinjuje **po valuti**, a ne po računu, i svako smanjenje tako objedinjenog salda vrednuje po njegovu prosječnom tečaju. Prijenos između dvaju računa u istoj stranoj valuti stoga nije realizacija. Ako vaši porezni propisi zahtijevaju drukčiju metodu, na primjer FIFO po računima, izračunajte to izvan Managera.
:::

## Najvažniji tečaj: zaključni tečaj

Bilančna vrijednost svakog salda u stranoj valuti ovisi o posljednjem tečaju na datum izvještaja ili prije njega. Ako je vaš posljednji tečaj eura iz siječnja, a izrađujete bilancu za lipanj, euri se vrednuju po siječanjskom tečaju.

Prije izrade izvještaja na kraju razdoblja unesite tečaj za zadnji dan razdoblja. Pogledajte [Postavljanje valuta](/currencies/setup/).

Ako ne postoji nijedan tečaj, Manager se vraća na početni tečaj, a ako nema ni njega, na 1.

## Zašto se iznos mijenja kada ja ništa ne mijenjam

Zato što se svaki put iznova izračunava. Dodavanjem novog tečaja mijenja se zaključni tečaj za svaki izvještaj s tim ili kasnijim datumom. To je namjerno: tako salda ostaju na tekućoj vrijednosti.

Izvještaji za proteklo razdoblje ne mijenjaju se, osim ako ne dodate ili ne uredite tečaj s datumom unutar tog razdoblja ili prije njega ili ne uredite transakcije u njemu. Da biste to spriječili, upotrijebite [datum zaključavanja](/accountants/lock-date/), koji Manager naziva „Datum izvršenja”.

## Provjera salda

1. Na kartici `Summary` kliknite sintetički konto, na primjer `Accounts receivable`.
2. Kliknite saldo kupca u stranoj valuti.
3. Popis transakcija prikazuje svaki iznos u valuti kupca i u domaćoj valuti, a revalorizaciju kao zasebnu stavku.

Saldo u stranoj valuti jednak nuli uz saldo u domaćoj valuti različit od nule normalna je pojava: taj iznos u domaćoj valuti ostvareni je dobitak ili gubitak na podmirenim transakcijama.

## Česti problemi

| Simptom | Vjerojatan uzrok |
|---|---|
| Golem dobitak ili gubitak | Nema tečaja za valutu (pa je korišten 1), tečaj je unesen obrnuto ili je dokument spremljen s pogrešnim tečajem |
| Račun plaćen u cijelosti i dalje prikazuje mali saldo | Na uplatnici nije bilo iznosa u valuti, pa je korišten tečaj iz tablice. Uredite uplatnicu i unesite iznos u stranoj valuti |
| Saldo bankovnog računa u stranoj valuti u Manageru razlikuje se od salda u banci | Uspoređujte u **stranoj** valuti. Vrijednost u domaćoj valuti nikada neće odgovarati ničemu što banka prikazuje |
| Dobici se pojavljuju na računu za koji mislite da je u domaćoj valuti | Njegovo je polje `Currency` popunjeno. Provjerite zapis |

## Knjižim li ikada temeljnicu za revalorizaciju?

Ne. I nemojte je knjižiti „za svaki slučaj”: Manager bi i dalje primijenio vlastitu revalorizaciju i dobitak bi se računao dvaput.

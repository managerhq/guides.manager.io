---
title: "Kursni dobici i gubici"
description: "Odakle dolazi iznos na kontu Dobici (gubici) od kursnih razlika, razlika između realiziranih i nerealiziranih i kako ga provjeriti."
sourceHash: "4ab156596423"
---
Ako imate salda u stranoj valuti, vaš bilans uspjeha ima red pod nazivom `Foreign exchange gains (losses)`. Na njega nikada ne knjižite. Ova stranica objašnjava kako Manager dolazi do tog iznosa.

## Obračun

Svaki put kada se izrađuje izvještaj na neki datum, Manager za svaki bankovni račun, kupca, dobavljača, zaposlenika i posebni račun u stranoj valuti radi sljedeće:

1. Zbraja saldo u **stranoj valuti** do datuma izvještaja.
2. Zbraja iznos po kojem je taj saldo evidentiran u **osnovnoj valuti**, koristeći kurs po kojem je unesena svaka transakcija.
3. Preračunava saldo u stranoj valuti po **zaključnom kursu**: posljednjem kursu na datum izvještaja ili prije njega.
4. Razlika između iznosa iz koraka 3 i koraka 2 je dobitak ili gubitak.

Bilans stanja prikazuje saldo po vrijednosti prema zaključnom kursu. Dobitak ili gubitak ide na `Foreign exchange gains (losses)`.

Za neki period bilans uspjeha prikazuje **promjenu** tog iznosa između dana prije početka perioda i dana kada se period završava.

::: example
Na bankovnom računu u eurima nalazi se 5,000 EUR. Euri su stigli kada je kurs bio 1.08, pa se u knjigama vode u iznosu od 5,400 USD.

| Datum izvještaja | Zaključni kurs | Vrijednost u bilansu stanja | Dobitak (gubitak) do tog datuma |
|---|--:|--:|--:|
| 31. mart | 1.10 | 5,500 | 100 |
| 30. april | 1.07 | 5,350 | (50) |

Bilans uspjeha za april prikazuje gubitak od 150: promjenu s +100 na −50.
:::

## Realizirani i nerealizirani

| | Značenje |
|---|---|
| **Nerealizirani** | Saldo je još otvoren. Dobitak postoji na papiru i promijenit će se sa sljedećim kursom |
| **Realizirani** | Saldo je izmiren ili konvertovan. Dobitak je konačan |

Bilans uspjeha to dvoje **ne** razdvaja. `Foreign exchange gains (losses)` je ukupan iznos.

Da vidite realizirani dio, upotrijebite `Reports` → `Realized Currency Gains and Losses`. Taj izvještaj prikazuje izmirenja s kolonama `Acquisition cost`, `Settlement amount` i `Realized Gain`. Nerealizirani dio je iznos iz bilansa uspjeha umanjen za zbir iz ovog izvještaja.

::: accountant
Izvještaj o realiziranim dobicima i gubicima objedinjuje sva salda **po valuti**, a ne po računu, i svako smanjenje tog skupa vrednuje po prosječnom kursu skupa. Prijenos između dva računa u istoj stranoj valuti zato nije realizacija. Ako vaši porezni propisi zahtijevaju drugačiju metodu, na primjer „prvi ulaz, prvi izlaz“ po fakturama, obračunajte to izvan Managera.
:::

## Kurs koji je najvažniji: zaključni kurs

Vrijednost svakog salda u stranoj valuti u bilansu stanja zavisi od posljednjeg kursa na datum izvještaja ili prije njega. Ako je vaš posljednji kurs eura iz januara, a izrađujete bilans stanja za juni, euri se vrednuju po januarskom kursu.

Prije izrade izvještaja na kraju perioda unesite kurs za datum kraja perioda. Pogledajte [Podešavanje valuta](/currencies/setup/).

Ako ne postoji nijedan kurs, Manager koristi početni kurs, a ako nema ni njega, koristi 1.

## Zašto se iznos mijenja kada ja ništa ne mijenjam

Zato što se svaki put iznova obračunava. Dodavanjem novog kursa mijenja se zaključni kurs za svaki izvještaj s tim ili kasnijim datumom. Tako je i zamišljeno: na taj način salda ostaju iskazana po tekućoj vrijednosti.

Izvještaji za protekli period ne mijenjaju se, osim ako dodate ili uredite kurs s datumom unutar tog perioda ili prije njega, ili uredite transakcije u njemu. Da to spriječite, koristite [datum zaključavanja](/accountants/lock-date/).

## Provjera salda

1. Na kartici `Summary` kliknite na kontrolni račun, na primjer `Accounts receivable`.
2. Kliknite na saldo kupca u stranoj valuti.
3. Lista transakcija prikazuje svaki iznos u valuti kupca i u osnovnoj valuti, a revalorizaciju kao poseban red.

Saldo u stranoj valuti jednak nuli uz saldo u osnovnoj valuti koji nije nula normalna je pojava: taj iznos u osnovnoj valuti je realizirani dobitak ili gubitak po izmirenim transakcijama.

## Česti problemi

| Simptom | Vjerovatan uzrok |
|---|---|
| Ogroman dobitak ili gubitak | Nema kursa za tu valutu (pa je korišten 1), kurs je unesen obrnuto ili je dokument sačuvan s pogrešnim kursom |
| Faktura plaćena u cijelosti i dalje prikazuje mali saldo | Priznanica nije imala iznos u valuti, pa je korišten kurs iz tabele. Uredite priznanicu i unesite iznos u stranoj valuti |
| Saldo deviznog bankovnog računa u Manageru razlikuje se od salda u banci | Poredite u **stranoj** valuti. Vrijednost u osnovnoj valuti nikada se neće slagati ni sa čim što banka prikazuje |
| Dobici se pojavljuju na računu za koji mislite da je u osnovnoj valuti | Njegovo polje `Currency` je popunjeno. Provjerite zapis |

## Da li ikada knjižim revalorizaciju kroz dnevnik?

Ne. I nemojte je knjižiti „za svaki slučaj“: Manager bi i dalje primijenio vlastitu revalorizaciju i dobitak bi bio uračunat dvaput.

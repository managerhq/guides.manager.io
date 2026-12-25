---
title: "Kursni dobici i gubici"
description: "Odakle potiče iznos na kontu Kursne razlike (dobitak / gubitak), ostvareno naspram neostvarenog i kako ga proveriti."
sourceHash: "4ab156596423"
---
Ako imate salda u stranoj valuti, vaš bilans uspeha ima red pod nazivom `Foreign exchange gains (losses)`. Na njega nikada ne knjižite. Ova strana objašnjava kako Manager dolazi do tog iznosa.

## Obračun

Svaki put kada se pravi izveštaj za neki datum, Manager za svaki bankarski račun, kupca, dobavljača, zaposlenog i posebni račun u stranoj valuti radi sledeće:

1. Sabira saldo u **stranoj valuti** do datuma izveštaja.
2. Sabira iznos po kome je taj saldo evidentiran u **osnovnoj valuti**, po kursu po kome je svaka transakcija uneta.
3. Preračunava saldo u stranoj valuti po **zaključnom kursu**: poslednjem deviznom kursu na datum izveštaja ili pre njega.
4. Razlika između 3 i 2 je dobitak ili gubitak.

Bilans stanja prikazuje saldo po vrednosti obračunatoj po zaključnom kursu. Dobitak ili gubitak ide na konto `Foreign exchange gains (losses)`.

Za period, bilans uspeha prikazuje **promenu** tog iznosa između dana pre početka perioda i dana kada se period završava.

::: example
Na bankarskom računu u evrima nalazi se 5,000 EUR. Evri su stigli kada je kurs bio 1.08, pa se u knjigama vode u iznosu od 5,400 USD.

| Datum izveštaja | Zaključni kurs | Vrednost u bilansu stanja | Dobitak (gubitak) do tog datuma |
|---|--:|--:|--:|
| 31. mart | 1.10 | 5,500 | 100 |
| 30. april | 1.07 | 5,350 | (50) |

Bilans uspeha za april prikazuje gubitak od 150: promenu sa +100 na −50.
:::

## Ostvareno i neostvareno

| | Značenje |
|---|---|
| **Neostvareno** | Saldo je još otvoren. Dobitak postoji na papiru i promeniće se sa sledećim kursom |
| **Ostvareno** | Saldo je izmiren ili konvertovan. Dobitak je konačan |

Bilans uspeha ih **ne** razdvaja. `Foreign exchange gains (losses)` je ukupan iznos.

Da biste videli ostvareni deo, upotrebite `Reports` → `Realized Currency Gains and Losses`. Taj izveštaj prikazuje izmirenja sa kolonama `Acquisition cost`, `Settlement amount` i `Realized Gain`. Neostvareni deo je iznos iz bilansa uspeha umanjen za zbir ovog izveštaja.

::: accountant
Izveštaj o ostvarenim razlikama objedinjuje sva salda **po valuti**, a ne po računu, i svako smanjenje tako objedinjenog salda vrednuje po njegovom prosečnom kursu. Prenos između dva računa u istoj stranoj valuti zato nije realizacija. Ako vaši poreski propisi zahtevaju drugačiji metod, kao što je FIFO (prvi ulaz, prvi izlaz) po fakturama, obračunajte to van Managera.
:::

## Kurs koji je najvažniji: zaključni kurs

Vrednost svakog salda u stranoj valuti u bilansu stanja zavisi od poslednjeg deviznog kursa na datum izveštaja ili pre njega. Ako je vaš poslednji kurs evra iz januara, a pravite bilans stanja za jun, evri se vrednuju po januarskom kursu.

Pre pravljenja izveštaja na kraju perioda unesite kurs za poslednji dan perioda. Pogledajte [Podešavanje valuta](/currencies/setup/).

Ako ne postoji nijedan kurs, Manager koristi početni devizni kurs, a ako nema ni njega, koristi 1.

## Zašto se iznos menja kada ja ništa ne menjam

Zato što se svaki put iznova obračunava. Dodavanje novog deviznog kursa menja zaključni kurs za svaki izveštaj sa tim ili kasnijim datumom. To je namerno: tako salda ostaju iskazana po tekućoj vrednosti.

Izveštaji za protekli period ne menjaju se osim ako ne dodate ili izmenite kurs sa datumom u tom periodu ili pre njega, ili ako ne izmenite transakcije u njemu. Da biste to sprečili, koristite [datum zatvaranja](/accountants/lock-date/).

## Provera salda

1. Na tabu `Summary` kliknite na kontrolni račun, na primer `Accounts receivable`.
2. Kliknite na saldo stranog kupca.
3. Spisak transakcija prikazuje svaki iznos u valuti kupca i u osnovnoj valuti, a ponovno vrednovanje kao poseban red.

Saldo u stranoj valuti koji je nula, uz saldo u osnovnoj valuti koji nije nula, sasvim je normalan: taj iznos u osnovnoj valuti je ostvareni dobitak ili gubitak po izmirenim transakcijama.

## Česti problemi

| Simptom | Verovatan uzrok |
|---|---|
| Ogroman dobitak ili gubitak | Nema deviznog kursa za tu valutu (pa je upotrebljeno 1), kurs je unet obrnuto ili je dokument sačuvan sa pogrešnim kursom |
| Faktura plaćena u celosti i dalje pokazuje mali saldo | Na uplati nije bilo iznosa u valuti, pa je upotrebljen kurs iz tabele. Otvorite uplatu za izmenu i unesite iznos u stranoj valuti |
| Saldo deviznog bankarskog računa u Manageru razlikuje se od salda u banci | Poredite u **stranoj** valuti. Vrednost u osnovnoj valuti nikada se neće poklopiti ni sa čim što banka prikazuje |
| Dobici se pojavljuju na računu za koji mislite da je u osnovnoj valuti | Njegovo polje `Currency` je popunjeno. Proverite zapis |

## Da li ikada knjižim nalog za ponovno vrednovanje?

Ne. I nemojte ga knjižiti ni „za svaki slučaj“: Manager bi i dalje primenio sopstveno ponovno vrednovanje, pa bi dobitak bio obračunat dvaput.

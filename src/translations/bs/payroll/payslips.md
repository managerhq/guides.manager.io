---
title: "Platne liste"
description: "Postavite stavke platne liste, napravite platnu listu, isplatite zaposlenika i uplatite ono što ste odbili. S primjerom korak po korak."
sourceHash: "594e5123bd7a"
---
Platna lista navodi koliko je zaposlenik zaradio u obračunskom periodu, šta mu je odbijeno i koliko prima. U vašim knjigama ona evidentira trošak plata i ono što dugujete zaposleniku, poreznoj upravi i drugima.

Platna lista ne pokreće novac. Isplata zaposleniku je zaseban korak.

::: note Manager ne obračunava porez
Manager ne poznaje tabele poreza na dohodak ni stope doprinosa za socijalno osiguranje u vašoj državi. Odbitke izračunavate sami, ili koristite kalkulator svoje porezne uprave, i unosite iznose. Provjerite `Extensions` na gornjoj traci: za neke države postoji dodatak za obračun plata.
:::

## 1. Postavljanje stavki platne liste

Stavke platne liste su osnovni elementi: vrste zarada, odbitaka i doprinosa koje se pojavljuju na vašim platnim listama. Postavite ih jednom u `Settings` → `Payslip Items`.

| Vrsta | Šta je | Primjeri | Vi birate |
|---|---|---|---|
| Zarade | Ono što zaposlenik zarađuje | Plata, satnica, prekovremeni rad, bonus, provizija | Konto rashoda, na primjer „Plate“ |
| Odbici | Odbijaju se od plate zaposlenika | Obustavljeni porez na dohodak, penzijski doprinos zaposlenika, otplata pozajmice | Obično konto obaveza, na primjer „Obaveze za porez na platu“ |
| Doprinosi | Plaćate ih vi povrh plate zaposlenika | Penzijski doprinos poslodavca, socijalno osiguranje na teret poslodavca | Konto rashoda i konto obaveza |

Najprije napravite konta u svom [kontnom planu](/accountants/chart-of-accounts/). Tipična su:

- Rashodi: „Plate i zarade“, „Penzijski doprinosi poslodavca“
- Obaveze: „Obaveze za porez na platu“, „Obaveze za penzijsko osiguranje“

Stavka bez konta svoje iznose šalje na konto `Suspense` (prolazni konto).

Nekoliko stvari koje pomažu kada odlučujete o stavkama i kontima:

- **Stavke su ono što vidi zaposlenik. Konta su ono što vidite vi.** Više stavki može dijeliti jedan konto. „Redovna plata“, „Naknada za godišnji odmor“ i „Prekovremeni rad“ mogu sve ići na „Plate i zarade“, ili svaka na svoj konto ako ih želite odvojeno u bilansu uspjeha. Provjerite da li vaša porezna uprava traži da se neke vrste primanja iskazuju odvojeno.
- **Konto odbitka birajte tako što se pitate ko dobija novac.** Porez ide poreznoj upravi, a sindikalna članarina sindikatu, pa su to konta obaveza. Odbitak koji zadržava sama firma, kao što je otplata pozajmice zaposleniku, ide na konto imovine na kojem se vodi pozajmica. Pogledajte [Avansi i pozajmice zaposlenicima](/payroll/employees/#advances-and-loans-to-staff).
- **Doprinos je i trošak i dug.** Plaćate ga povrh plate zaposlenika, pa je rashod. Još ga niste uplatili, pa je i obaveza. Zato stavka doprinosa ima dva konta. Penzijski doprinosi poslodavca i zaposlenika mogu dijeliti jedan konto obaveza, jer oba idu u isti fond.
- **Stare stavke.** Označite `Inactive` na stavci koju više ne koristite. Ona ostaje na ranijim platnim listama.

## 2. Pravljenje platne liste

Uključite karticu `Payslips` pomoću dugmeta `Customize`. Kliknite `New Payslip`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Datum isplate ili posljednji dan obračunskog perioda |
| `Reference` | Neobavezno |
| `Employee` | Za koga je |
| `Description` | Na primjer „Plata za mart“ |
| Redovi u dijelu `Earnings` | `Item`, neobavezno `Description`, `Units` i stopa (na primjer sati × satnica; za mjesečnu platu, 1 × iznos) |
| Redovi u dijelu `Deductions` | `Item`, `Amount` |
| Redovi u dijelu `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Štampa na platnoj listi zbirne iznose od početka godine. Unesite datum od kojeg se zbirovi računaju |

Kliknite `Create`. Platna lista prikazuje `Gross pay`, `Deduction`, `Net pay` i `Contribution`.

- **Bruto plata** = ukupne zarade
- **Neto plata** = bruto plata − odbici. To je iznos koji zaposlenik prima.
- **Doprinosi** ne mijenjaju neto platu.

## 3. Primjer korak po korak

Maria zarađuje 3,000 mjesečno. Obustavljate 450 poreza na dohodak i 150 za njenu penziju. Povrh toga uplaćujete 240 doprinosa za njenu penziju.

| | Iznos |
|---|--:|
| Zarade: Plata | 3,000.00 |
| Odbitak: Porez na dohodak | 450.00 |
| Odbitak: Penzija (zaposlenik) | 150.00 |
| **Neto plata** | **2,400.00** |
| Doprinos: Penzija (poslodavac) | 240.00 |

Šta platna lista radi na vašim kontima:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Plate i zarade | 3,000.00 | |
| Penzijski doprinosi poslodavca | 240.00 | |
| Obaveze za porez na platu | | 450.00 |
| Obaveze za penzijsko osiguranje | | 390.00 |
| Prelazni račun zaposlenika (Maria) | | 2,400.00 |

Vaš trošak plata za mjesec je 3,240. Mariji dugujete 2,400, poreznoj upravi 450 i penzijskom fondu 390.

## 4. Isplata zaposleniku

Isplatu možete započeti na tri načina. Svi završavaju istim knjiženjem.

| Situacija | Uradite ovo |
|---|---|
| Jedna platna lista za jednog zaposlenika | Otvorite platnu listu i kliknite `Copy to` → `New Payment`. Red je popunjen kontom `Employee clearing account`, zaposlenikom i neto platom. Odaberite bankovni račun u polju `Paid from` |
| Svi odjednom, na dan isplate plata | Na kartici `Employees` otvorite `Amount to pay` i kliknite `New Payment`. Isplata ima po jedan red za svakog zaposlenika kojem dugujete, s iznosom duga. U polje `Payee` unesite nešto poput „Plate“ |
| Ručno | `Payments` (isplate) → `New Payment`. `Paid from`: vaš bankovni račun. Red: `Account` `Employee clearing account`, zatim zaposlenik. Iznos: koliko isplaćujete |

Ako zaposleniku dugujete po više platnih lista, ili i po zahtjevima za nadoknadu troškova, isplatite cijeli njegov saldo u jednom redu. Kliknite saldo na kartici `Employees` da vidite iz čega se sastoji.

Evidentiranjem isplate novac se ne šalje. Uz to obavite i bankovne prijenose, ispišite čekove ili napunite koverte s platama.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Prelazni račun zaposlenika (Maria) | 2,400.00 | |
| Novac i novčani ekvivalenti | | 2,400.00 |

Marijin saldo je ponovo nula.

::: warning Isplaćene plate ne knjižite kao rashod
Rashod je proknjižen platnom listom. Ako i isplata ode na „Plate“, vaš trošak plata se udvostručuje, a `Employee clearing account` stalno raste. Isplate zaposlenicima idu na `Employee clearing account`.
:::

## 5. Uplata odbitaka

Kada plaćate poreznoj upravi, evidentirajte isplatu na „Obaveze za porez na platu“. Kada plaćate penzijskom fondu, evidentirajte isplatu na „Obaveze za penzijsko osiguranje“. Ta konta bi se nakon svake uplate trebala vratiti na nulu.

## Platne liste koje se ponavljaju

Za zaposlenike s fiksnom platom čija je platna lista svakog mjeseca ista, postavite ponavljajuću platnu listu u `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Slanje platnih lista

Na ekranu za pregled platne liste koristite `Print`, `PDF` ili `Email`. Da biste odjednom odštampali cijeli obračun plata, koristite `Batch View` na kartici `Payslips`.

## Projekti i divizije

Redovi zarada mogu nositi `Project` i `Division`, tako da se trošak plata može teretiti na posao ili diviziju.

## Česta pitanja

**Zaposleniku je isplaćen pogrešan iznos.** Uredite platnu listu. Njegov saldo prikazuje razliku, koju izravnavate sljedećom isplatom.

**Naknada za godišnji odmor, naknada za bolovanje, dodaci.** Napravite stavku zarade za svaku vrstu koju želite vidjeti odvojeno na platnim listama i u izvještaju `Payslip Summary`.

**Beneficije koje se oporezuju, a ne isplaćuju se u novcu.** Dodajte ih kao stavku zarade i isti iznos odbijte stavkom odbitka, tako da neto plata ostane nepromijenjena, a zbirovi za porez budu tačni.

**Vanjski saradnici.** Vanjski saradnik koji vam izdaje račun je dobavljač, a ne zaposlenik.

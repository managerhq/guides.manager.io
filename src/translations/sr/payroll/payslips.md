---
title: "Platne liste"
description: "Podesite stavke platne liste, kreirajte platnu listu, isplatite zaposlenog i uplatite ono što ste odbili. Sa razrađenim primerom."
sourceHash: "594e5123bd7a"
---
Platna lista navodi koliko je zaposleni zaradio u obračunskom periodu, šta mu je odbijeno i koliko prima. U vašim knjigama ona evidentira trošak zarada i ono što dugujete zaposlenom, poreskoj upravi i drugima.

Platna lista ne pomera novac. Isplata zaposlenom je zaseban korak. Pojedinačnu platnu listu Manager na ekranu naziva „Obračunska Lista“.

::: note Manager ne obračunava porez
Manager ne poznaje tabele poreza na dohodak ni stope socijalnih doprinosa u vašoj zemlji. Odbitke izračunavate sami, ili pomoću kalkulatora vaše poreske uprave, i unosite iznose. Pogledajte `Extensions` na gornjoj traci: za neke zemlje postoji dodatak za obračun zarada.
:::

## 1. Podesite stavke platne liste

Stavke platne liste su gradivni elementi: vrste zarade, odbitaka i doprinosa koje se pojavljuju na vašim platnim listama. Podesite ih jednom u `Settings` → `Payslip Items`.

| Vrsta | Šta je | Primeri | Vi birate |
|---|---|---|---|
| Zarada | Ono što zaposleni zaradi | Plata, satnica, prekovremeni rad, bonus, provizija | Konto troškova, na primer „Zarade“ |
| Odbici | Odbijaju se od plate zaposlenog | Porez na dohodak po odbitku, penzijski doprinos na teret zaposlenog, otplata zajma | Obično konto obaveza, na primer „Obaveze za porez na zarade“ |
| Doprinosi | Plaćate ih vi povrh plate zaposlenog | Penzijski doprinos na teret poslodavca, socijalni doprinosi na teret poslodavca | Konto troškova i konto obaveza |

Prvo kreirajte konta u svom [kontnom okviru](/accountants/chart-of-accounts/). Tipična su:

- Troškovi: „Troškovi zarada“, „Penzijski doprinosi na teret poslodavca“
- Obaveze: „Obaveze za porez na zarade“, „Obaveze za penzijske doprinose“

Stavka bez konta šalje svoje iznose na `Suspense`.

Nekoliko stvari koje pomažu kada odlučujete o stavkama i kontima:

- **Stavke su ono što vidi zaposleni. Konta su ono što vidite vi.** Više stavki može da deli jedan konto. „Redovna zarada“, „Naknada za godišnji odmor“ i „Prekovremeni rad“ mogu sve da idu na „Troškovi zarada“, ili svaka na svoj konto ako želite da ih u bilansu uspeha vidite odvojeno. Proverite da li vaša poreska uprava traži da se neke vrste zarade prijavljuju odvojeno.
- **Konto odbitka birajte tako što ćete se zapitati ko dobija novac.** Porez ide poreskoj upravi, a sindikalna članarina sindikatu, pa su to konta obaveza. Odbitak koji zadržava samo preduzeće, kao što je otplata zajma zaposlenom, ide na konto imovine na kome se vodi zajam. Pogledajte [Akontacije i zajmovi zaposlenima](/payroll/employees/#advances-and-loans-to-staff).
- **Doprinos je i trošak i dug.** Plaćate ga povrh plate zaposlenog, pa je trošak. Još ga niste uplatili, pa je i obaveza. Zato stavka doprinosa ima dva konta. Penzijski doprinosi na teret poslodavca i na teret zaposlenog mogu da dele jedan konto obaveza, pošto oba idu istom fondu.
- **Stare stavke.** Označite `Inactive` na stavci koju više ne koristite. Ona ostaje na ranijim platnim listama.

## 2. Kreirajte platnu listu

Uključite tab `Payslips` pomoću opcije `Customize`. Kliknite na `New Payslip`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Datum isplate, ili poslednji dan obračunskog perioda |
| `Reference` | Nije obavezno |
| `Employee` | Za koga je |
| `Description` | Na primer „Plata za mart“ |
| Redovi `Earnings` | `Item`, neobavezno `Description`, `Units` i cena (na primer sati × satnica; za platu, 1 × iznos) |
| Redovi `Deductions` | `Item`, `Amount` |
| Redovi `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Štampa na platnoj listi zbirove od početka godine. Unesite datum od koga zbirovi počinju |

Kliknite na `Create`. Platna lista prikazuje `Gross pay`, `Deduction`, `Net pay` i `Contribution`.

- **Bruto plata** = ukupna zarada
- **Neto plata** = bruto plata − odbici. To je ono što zaposleni prima.
- **Doprinosi** ne menjaju neto platu.

## 3. Razrađen primer

Maria zarađuje 3,000 mesečno. Odbijate joj 450 poreza na dohodak i 150 za penzijski doprinos. Povrh toga uplaćujete 240 penzijskog doprinosa za nju.

| | Iznos |
|---|--:|
| Zarada: Plata | 3,000.00 |
| Odbitak: Porez na dohodak | 450.00 |
| Odbitak: Penzijski doprinos (zaposleni) | 150.00 |
| **Neto plata** | **2,400.00** |
| Doprinos: Penzijski doprinos (poslodavac) | 240.00 |

Šta platna lista radi na vašim kontima:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi zarada | 3,000.00 | |
| Penzijski doprinosi na teret poslodavca | 240.00 | |
| Obaveze za porez na zarade | | 450.00 |
| Obaveze za penzijske doprinose | | 390.00 |
| Zarada zaposlenog (Maria) | | 2,400.00 |

Vaš trošak zarada za mesec je 3,240. Mariji dugujete 2,400, poreskoj upravi 450, a penzijskom fondu 390.

## 4. Isplatite zaposlenog

Isplatu možete da započnete na tri načina. Svi se završavaju istim knjiženjem.

| Situacija | Šta da uradite |
|---|---|
| Jedna platna lista za jednog zaposlenog | Otvorite platnu listu i kliknite na `Copy to` → `New Payment`. Red je već popunjen: `Employee clearing account`, zaposleni i neto plata. Račun u banci izaberite u polju `Paid from` |
| Svi odjednom, na dan isplate | Na tabu `Employees` otvorite `Amount to pay` i kliknite na `New Payment`. Isplata ima po jedan red za svakog zaposlenog kome dugujete, sa iznosom duga. U polje `Payee` unesite nešto poput „Plate“ |
| Ručno | `Payments` → `New Payment`. `Paid from`: vaš račun u banci. Red: `Account` `Employee clearing account`, zatim zaposleni. Iznos: koliko isplaćujete |

Ako zaposlenom dugujete po više platnih lista, ili i po potraživanjima troškova, isplatite ceo njegov saldo u jednom redu. Kliknite na saldo na tabu `Employees` da biste videli od čega se sastoji.

Evidentiranje isplate ne šalje nikakav novac. Potrebno je i da izvršite bankarske prenose, ispišete čekove ili napunite koverte sa platama.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zarada zaposlenog (Maria) | 2,400.00 | |
| Gotovina i Gotovinski Ekvivalenti | | 2,400.00 |

Marijin saldo je ponovo nula.

::: warning Ne evidentirajte isplaćene plate kao trošak
Trošak je već evidentiran platnom listom. Ako i isplata ode na „Zarade“, vaš trošak zarada je udvostručen, a `Employee clearing account` stalno raste. Isplate zaposlenima idu na `Employee clearing account`.
:::

## 5. Uplatite odbitke

Kada plaćate poreskoj upravi, evidentirajte isplatu na „Obaveze za porez na zarade“. Kada plaćate penzijskom fondu, evidentirajte isplatu na „Obaveze za penzijske doprinose“. Ta konta treba da se vrate na nulu posle svake uplate.

## Platne liste koje se ponavljaju

Za zaposlene sa fiksnom platom čija je platna lista ista svakog meseca, podesite ponavljajuću platnu listu u `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Slanje platnih lista

Na ekranu za pregled platne liste koristite `Print`, `PDF` ili `Email`. Da biste odštampali ceo obračun plata odjednom, koristite `Batch View` na tabu `Payslips`.

## Projekti i ogranci

Redovi zarade mogu da imaju `Project` i `Division`, tako da trošak zarada može da se pripiše nekom poslu ili odeljenju.

## Česta pitanja

**Zaposlenom je isplaćen pogrešan iznos.** Izmenite platnu listu. Njegov saldo prikazuje razliku, koju izmirujete sledećom isplatom.

**Naknada za godišnji odmor, naknada za bolovanje, dodaci.** Kreirajte stavku zarade za svaku vrstu koju želite da vidite odvojeno na platnim listama i u izveštaju `Payslip Summary`.

**Beneficije koje se oporezuju, a ne isplaćuju se u novcu.** Dodajte ih kao stavku zarade i isti iznos odbijte stavkom odbitka, tako da neto plata ostane nepromenjena, a zbirovi za porez budu tačni.

**Spoljni saradnici.** Spoljni saradnik koji vam izdaje fakturu je dobavljač, a ne zaposleni.

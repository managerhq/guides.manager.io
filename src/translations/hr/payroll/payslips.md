---
title: "Obračunske liste"
description: "Postavite stavke obračunske liste, izradite obračunsku listu, isplatite zaposlenika i uplatite ono što ste obustavili. S razrađenim primjerom."
sourceHash: "594e5123bd7a"
---
Obračunska lista navodi koliko je zaposlenik zaradio u obračunskom razdoblju, što mu je odbijeno i koliko prima. U vašim knjigama njome se knjiže trošak plaće i ono što dugujete zaposleniku, poreznoj upravi i drugima.

Obračunska lista ne pomiče novac. Isplata zaposleniku zaseban je korak.

::: note Manager ne obračunava porez
Manager ne poznaje tablice poreza na dohodak ni stope socijalnih doprinosa vaše zemlje. Odbitke izračunavate sami ili se služite kalkulatorom svoje porezne uprave, a zatim upisujete iznose. Pogledajte `Extensions` na gornjoj traci: za neke zemlje postoji dodatak za obračun plaća.
:::

## 1. Postavljanje stavki obračunske liste

Stavke obračunske liste gradivni su elementi: vrste zarade, odbitaka i doprinosa koje se pojavljuju na vašim obračunskim listama. Postavite ih jednom u izborniku `Settings` → `Payslip Items`.

| Vrsta | Što je | Primjeri | Vi birate |
|---|---|---|---|
| Zarada | Ono što zaposlenik zaradi | Plaća, satnica, prekovremeni rad, bonus, provizija | Konto rashoda, primjerice „Plaće” |
| Odbitci | Odbijaju se od plaće zaposlenika | Obustavljeni porez na dohodak, mirovinski doprinos zaposlenika, otplata zajma | Obično konto obveza, primjerice „Obveze za porez iz plaća” |
| Doprinosi | Plaćate ih vi povrh plaće zaposlenika | Mirovinski doprinos poslodavca, socijalni doprinosi poslodavca | Konto rashoda i konto obveza |

Najprije otvorite konta u svom [kontnom planu](/accountants/chart-of-accounts/). Uobičajena su:

- Rashodi: „Plaće i nadnice”, „Mirovinski doprinosi poslodavca”
- Obveze: „Obveze za porez iz plaća”, „Obveze za mirovinske doprinose”

Stavka bez konta svoje iznose šalje na konto `Suspense`.

Nekoliko napomena koje pomažu pri odlučivanju o stavkama i kontima:

- **Stavke su ono što vidi zaposlenik. Konta su ono što vidite vi.** Više stavki može dijeliti jedan konto. „Redovna plaća”, „Naknada za godišnji odmor” i „Prekovremeni rad” mogu sve ići na „Plaće i nadnice” ili svaka na svoj konto ako ih u računu dobiti i gubitka želite vidjeti odvojeno. Provjerite traži li vaša porezna uprava da se neke vrste primitaka iskazuju zasebno.
- **Konto odbitka odaberite tako da se zapitate tko dobiva novac.** Porez ide poreznoj upravi, a sindikalna članarina sindikatu, pa su to konta obveza. Odbitak koji zadržava sama tvrtka, primjerice otplata zajma zaposleniku, ide na konto imovine na kojem se zajam vodi. Pogledajte [Predujmovi i zajmovi zaposlenicima](/payroll/employees/#advances-and-loans-to-staff).
- **Doprinos je i trošak i dug.** Plaćate ga povrh plaće zaposlenika, pa je rashod. Još ga niste uplatili, pa je i obveza. Zato stavka doprinosa ima dva konta. Mirovinski doprinosi poslodavca i zaposlenika mogu dijeliti jedan konto obveza jer oba idu istom fondu.
- **Stare stavke.** Na stavci koju više ne koristite označite `Inactive`. Ona ostaje na ranijim obračunskim listama.

## 2. Izrada obračunske liste

Uključite karticu `Payslips` pomoću gumba `Customize`. Kliknite `New Payslip`.

| Polje | Što upisati |
|---|---|
| `Date` | Datum isplate ili posljednji dan obračunskog razdoblja |
| `Reference` | Neobavezno |
| `Employee` | Za koga je |
| `Description` | Primjerice „Plaća za ožujak” |
| Retci u odjeljku `Earnings` | `Item`, neobavezno `Description`, `Units` i cijena po jedinici (primjerice sati × satnica; za mjesečnu plaću 1 × iznos) |
| Retci u odjeljku `Deductions` | `Item`, `Amount` |
| Retci u odjeljku `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Na obračunskoj listi ispisuje kumulativne iznose od početka godine. Upišite datum od kojeg se iznosi zbrajaju |

Kliknite `Create`. Obračunska lista prikazuje `Gross pay`, `Deduction`, `Net pay` i `Contribution`.

- **Bruto plaća** = ukupna zarada
- **Neto plaća** = bruto plaća − odbitci. To je ono što zaposlenik prima.
- **Doprinosi** ne mijenjaju neto plaću.

## 3. Razrađeni primjer

Maria zarađuje 3,000 mjesečno. Obustavljate 450 poreza na dohodak i 150 za njezinu mirovinu. Povrh toga uplaćujete 240 doprinosa za njezinu mirovinu.

| | Iznos |
|---|--:|
| Zarada: Plaća | 3,000.00 |
| Odbitak: Porez na dohodak | 450.00 |
| Odbitak: Mirovina (zaposlenik) | 150.00 |
| **Neto plaća** | **2,400.00** |
| Doprinos: Mirovina (poslodavac) | 240.00 |

Što obračunska lista čini s vašim kontima:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Plaće i nadnice | 3,000.00 | |
| Mirovinski doprinosi poslodavca | 240.00 | |
| Obveze za porez iz plaća | | 450.00 |
| Obveze za mirovinske doprinose | | 390.00 |
| Račun zaposlenika (Maria) | | 2,400.00 |

Vaš trošak plaće za mjesec iznosi 3,240. Mariji dugujete 2,400, poreznoj upravi 450, a mirovinskom fondu 390.

## 4. Isplata zaposleniku

Isplatu možete započeti na tri načina. Svi završavaju istim knjiženjem.

| Situacija | Učinite ovo |
|---|---|
| Jedna obračunska lista za jednog zaposlenika | Otvorite obračunsku listu i kliknite `Copy to` → `New Payment`. Redak je već ispunjen kontom `Employee clearing account`, zaposlenikom i neto plaćom. U polju `Paid from` odaberite bankovni račun |
| Svi odjednom, na dan isplate | Na kartici `Employees` otvorite `Amount to pay` i kliknite `New Payment`. Isplatnica ima po jedan redak za svakog zaposlenika kojem dugujete, s iznosom duga. U polje `Payee` upišite nešto poput „Plaće” |
| Ručno | `Payments` → `New Payment`. `Paid from`: vaš bankovni račun. Redak: `Account` `Employee clearing account`, zatim zaposlenik. Iznos: koliko isplaćujete |

Ako zaposleniku dugujete za više obračunskih lista ili i za potraživanja za troškove, isplatite mu cijeli saldo u jednom retku. Kliknite saldo na kartici `Employees` da biste vidjeli od čega se sastoji.

Unosom isplatnice novac se ne šalje. Trebate i izvršiti bankovne prijenose, ispisati čekove ili napuniti omotnice s plaćama.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Račun zaposlenika (Maria) | 2,400.00 | |
| Novac i novčani ekvivalenti | | 2,400.00 |

Marijin saldo ponovno je nula.

::: warning Isplaćene plaće ne knjižite kao rashod
Rashod je proknjižen obračunskom listom. Ako i isplata ode na „Plaće”, trošak plaća vam se udvostručuje, a konto `Employee clearing account` neprestano raste. Isplate zaposlenicima idu na konto `Employee clearing account`.
:::

## 5. Uplata obustavljenih iznosa

Kada plaćate poreznoj upravi, unesite isplatnicu na konto „Obveze za porez iz plaća”. Kada plaćate mirovinskom fondu, unesite isplatnicu na konto „Obveze za mirovinske doprinose”. Ta bi se konta nakon svake uplate trebala vratiti na nulu.

## Obračunske liste koje se ponavljaju

Za zaposlenike s fiksnom plaćom, čija je obračunska lista svaki mjesec ista, postavite ponavljajuću obračunsku listu u izborniku `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Slanje obračunskih lista

Na zaslonu za pregled obračunske liste upotrijebite `Print`, `PDF` ili `Email`. Da biste odjednom ispisali cijeli obračun plaća, upotrijebite `Batch View` na kartici `Payslips`.

## Projekti i odjeli

Retci zarade mogu imati `Project` i `Division`, tako da se trošak plaće može teretiti na posao ili odjel.

## Česta pitanja

**Zaposleniku je isplaćen pogrešan iznos.** Uredite obračunsku listu. Njegov saldo pokazuje razliku, koju podmirujete sljedećom isplatom.

**Naknada za godišnji odmor, naknada za bolovanje, dodaci.** Otvorite stavku zarade za svaku vrstu koju želite vidjeti zasebno na obračunskim listama i u izvještaju `Payslip Summary`.

**Primici u naravi koji se oporezuju, a ne isplaćuju u novcu.** Dodajte ih kao stavku zarade i isti iznos odbijte stavkom odbitka, tako da neto plaća ostane ista, a ukupni iznosi za porez budu točni.

**Vanjski suradnici.** Vanjski suradnik koji vam ispostavlja račun dobavljač je, a ne zaposlenik.

---
title: "Konta kapitala"
description: "Pratite koliko je svaki vlasnik uložio u firmu, koliko je iz nje povukao i koliko je zaradio."
sourceHash: "7187821dab87"
---
Konto kapitala evidentira udio jednog vlasnika u firmi. Koristite ga za samostalne poduzetnike, partnere i članove sličnih firmi koje vode sami vlasnici.

::: owner
Firma i njen vlasnik u knjigama su odvojeni, čak i kada ih zakon tretira kao jedno. Kada vlastiti novac prebacite na bankovni račun firme, firma ga nije zaradila: ona vam ga duguje. Kada novac uzmete za sebe, firma ga nije potrošila: vratila vam je dio vašeg udjela. Konto kapitala je mjesto gdje se evidentira i jedno i drugo.
:::

## Postavljanje

1. Uključite `Capital Accounts` (konta kapitala) preko opcije `Customize`.
2. Kliknite `New Capital Account` i unesite ime vlasnika. Dodajte po jedan konto za svakog vlasnika.

Sva konta kapitala zajedno čine stavku `Capital Accounts` u okviru kapitala u bilansu stanja. Saldo svakog od njih nalazi se na kartici `Capital Accounts`.

Koliko vam ih treba zavisi od firme: jedan za samostalnog poduzetnika, po jedan za svakog partnera u partnerstvu, po jedan za svakog korisnika trusta, po jedan za svakog člana fonda.

Stavku u bilansu stanja možete preimenovati, na primjer u „Kapital vlasnika“ za samostalnog poduzetnika. Uredite konto pod `Settings` → `Chart of Accounts`.

Kada vlasnik napusti firmu, njegov konto kapitala ne može se obrisati, jer se transakcije pozivaju na njega. Uredite ga i označite `Inactive`.

## Evidentiranje transakcija vlasnika

| Šta se desilo | Šta evidentirati | Red |
|---|---|---|
| Vlasnik ulaže novac u firmu | Priznanica | `Capital Accounts` → vlasnik |
| Vlasnik povlači novac | Isplata | `Capital Accounts` → vlasnik |
| Firma plaća privatni račun vlasnika | Isplata | `Capital Accounts` → vlasnik |
| Vlasnik plaća poslovni trošak iz vlastitog džepa | [Zahtjev za nadoknadu troškova](/purchases/expense-claims/) u kojem je vlasnik izabran u polju `Paid by` | Konto rashoda |
| Vlasnik uzima zalihe za sebe | [Otpis zaliha](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → vlasnik |
| Isplata je djelimično privatna, na primjer račun za telefon | Isplata s dva reda | Konto rashoda za poslovni dio, `Capital Accounts` → vlasnik za ostatak |

Ništa od ovoga nije ni prihod ni rashod, pa ništa od toga ne mijenja dobit.

## Podračuni: od čega se saldo sastoji

Saldo konta kapitala je jedan jedini iznos. Da vidite od čega se sastoji, koristite podračune. Idite na `Settings` → `Capital subaccounts` i izradite, na primjer:

- Uložena sredstva
- Povlačenja
- Udio u dobiti

Isti podračuni važe za svaki konto kapitala. Kada knjižite na `Capital Accounts`, tada birate vlasnika i podračun.

`Reports` → `Capital Accounts Summary` prikazuje početno stanje svakog vlasnika, promjene po podračunima i završno stanje.

## Dobit

Dobit se ne dodaje automatski na konta kapitala. Ona se nakuplja na kontu `Retained earnings`.

- **Samostalni poduzetnik:** možete je tu ostaviti. Kapital čine `Capital Accounts` i `Retained earnings`, a oboje pripada vama.
- **Partnerstvo:** na kraju godine raspodijelite dobit među partnerima unosom u dnevnik. Tako se dobit ne gomila iz godine u godinu na kontu `Retained earnings` i vidi se koliko od nje sada pripada svakom partneru.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana dobit | 60,000.00 | |
| Kapitalni troškovi → Partner A → Udio u dobiti | | 36,000.00 |
| Kapitalni troškovi → Partner B → Udio u dobiti | | 24,000.00 |

Pogledajte [Kraj godine](/accountants/year-end/).

## Plata vlasnika

U mnogim zemljama samostalni poduzetnik ili partner ne može biti zaposlenik vlastite firme, pa je novac koji uzima povlačenje, a ne plata. Evidentirajte ga na njegov konto kapitala. Direktor društva koji je na platnom spisku jeste [zaposlenik](/payroll/employees/). Pitajte svog računovođu šta važi u vašem slučaju.

## Privredna društva

Kapital privrednog društva obično čine osnovni kapital i zadržana dobit, a ne konta kapitala. Izradite konto „Osnovni kapital“ u grupi `Equity` u kontnom planu. Za konto pozajmice direktora ili dioničara koristite [posebni račun](/assets/special-accounts/) ili konto obaveza.

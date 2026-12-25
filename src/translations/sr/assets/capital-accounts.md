---
title: "Računi kapitala"
description: "Pratite koliko je svaki vlasnik uložio u preduzeće, koliko je podigao i koliko je zaradio."
sourceHash: "7187821dab87"
---
Račun kapitala evidentira udeo jednog vlasnika u preduzeću. Koristite ga za preduzetnike, ortake i članove sličnih preduzeća koja vode sami vlasnici.

::: owner
Preduzeće i njegov vlasnik su u knjigama odvojeni, čak i kada ih zakon posmatra kao jedno. Kada svoj novac prebacite na račun preduzeća u banci, preduzeće ga nije zaradilo: ono vam ga duguje. Kada novac podignete za sebe, preduzeće ga nije potrošilo: vratilo vam je deo vašeg udela. Račun kapitala je mesto gde se evidentira i jedno i drugo.
:::

## Podešavanje

1. Uključite `Capital Accounts` pomoću opcije `Customize`.
2. Kliknite na `New Capital Account` i unesite ime vlasnika. Dodajte po jedan za svakog vlasnika.

Svi računi kapitala sabiraju se u poziciju `Capital Accounts` u okviru kapitala u bilansu stanja. Saldo svakog od njih nalazi se na tabu `Capital Accounts`.

Koliko vam ih treba zavisi od preduzeća: jedan za preduzetnika, po jedan za svakog ortaka u ortačkom društvu, po jedan za svakog korisnika trasta, po jedan za svakog člana fonda.

Poziciju u bilansu stanja možete preimenovati, na primer u „Kapital vlasnika“ za preduzetnika. Izmenite konto u `Settings` → `Chart of Accounts`.

Kada vlasnik istupi, njegov račun kapitala ne može se obrisati, jer se transakcije pozivaju na njega. Izmenite ga i označite `Inactive`.

## Evidentiranje transakcija sa vlasnikom

| Šta se dogodilo | Šta evidentirate | Stavka |
|---|---|---|
| Vlasnik ulaže novac u preduzeće | Uplatu | `Capital Accounts` → vlasnik |
| Vlasnik podiže novac | Isplatu | `Capital Accounts` → vlasnik |
| Preduzeće plaća privatni račun vlasnika | Isplatu | `Capital Accounts` → vlasnik |
| Vlasnik plaća poslovni trošak iz svog džepa | [Potraživanje troškova](/purchases/expense-claims/) sa vlasnikom u polju `Paid by` | Konto troškova |
| Vlasnik uzima robu sa zaliha za sebe | [Otpis zaliha](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → vlasnik |
| Isplata je delom privatna, na primer račun za telefon | Isplatu sa dve stavke | Konto troškova za poslovni deo, `Capital Accounts` → vlasnik za ostatak |

Ništa od ovoga nije ni prihod ni trošak, pa ništa od toga ne menja dobit.

## Podračuni: od čega se saldo sastoji

Saldo računa kapitala je jedan iznos. Da biste videli od čega se sastoji, koristite podračune. Idite na `Settings` → `Capital subaccounts` i kreirajte, na primer:

- Uložena sredstva
- Lična podizanja
- Udeo u dobiti

Isti podračuni važe za svaki račun kapitala. Kada knjižite na `Capital Accounts`, birate vlasnika i podračun.

`Reports` → `Capital Accounts Summary` prikazuje početno stanje svakog vlasnika, promene po podračunima i završni saldo.

## Dobit

Dobit se ne dodaje na račune kapitala automatski. Ona se nagomilava na kontu `Retained earnings`.

- **Preduzetnik:** možete je ostaviti tamo. Kapital čine `Capital Accounts` i `Retained earnings`, a oboje pripada vama.
- **Ortačko društvo:** na kraju godine raspodelite dobit ortacima nalogom za knjiženje. Tako se dobit ne gomila na kontu `Retained earnings` iz godine u godinu i vidi se koliki njen deo sada pripada kom ortaku.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana Dobit | 60,000.00 | |
| Računi Kapitala → Ortak A → Udeo u dobiti | | 36,000.00 |
| Računi Kapitala → Ortak B → Udeo u dobiti | | 24,000.00 |

Pogledajte [Kraj godine](/accountants/year-end/).

## Zarada vlasnika

U mnogim zemljama preduzetnik ili ortak ne može biti zaposleni u sopstvenom preduzeću, pa je novac koji uzima lično podizanje, a ne zarada. Evidentirajte ga na njegovom računu kapitala. Direktor privrednog društva koji je na platnom spisku je [zaposleni](/payroll/employees/). Pitajte svog računovođu šta važi u vašem slučaju.

## Privredna društva

Kapital privrednog društva obično čine osnovni kapital i zadržana dobit, a ne računi kapitala. Kreirajte konto „Osnovni kapital“ u grupi `Equity` u kontnom okviru. Za račun zajma direktora ili akcionara koristite [posebni račun](/assets/special-accounts/) ili konto obaveza.

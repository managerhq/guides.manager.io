---
title: "Rozliczenia wydatków"
description: "Rejestruj koszty firmowe, za które ktoś zapłacił z własnych pieniędzy, i zwracaj mu te pieniądze."
sourceHash: "c3de8b983313"
---
Pracownik kupuje papier do drukarki własną kartą. Właściciel płaci za służbowy lunch gotówką z własnego portfela. Firma nie zapłaciła, więc nie ma płatności do zarejestrowania, ale jest koszt, a firma jest teraz winna pieniądze tej osobie.

Rozliczenie wydatków (w Managerze: „Oświadczenia dotyczące wydatków”) rejestruje jedno i drugie.

Używaj go także dla kosztu firmowego opłaconego prywatną kartą kredytową. Nie zakładaj dla prywatnej karty konta bankowego.

Rozliczenia wydatków nadają się też do ryczałtów: stawki za kilometr za używanie prywatnego samochodu albo dziennej diety na wyżywienie. Nie zapłacono żadnemu sklepowi, ale firma ma koszt i jest winna pieniądze tej osobie. Opisz ryczałt w polu `Payee` albo `Description`, na przykład „Kilometrówka”, a w wierszu wpisz ilość i stawkę.

Włącz zakładkę `Expense Claims`, klikając `Customize`.

## Kto może być płacącym

| Płacący | Gdzie się go zakłada | Firma jest mu potem winna przez |
|---|---|---|
| Pracownik | Zakładka `Employees` | `Employee clearing account` |
| Właściciel | Zakładka `Capital Accounts` | Jego konto kapitałowe |
| Ktokolwiek inny | `Settings` → `Expense Claim Payers` | `Expense claims` |

Jedną osobę można założyć w więcej niż jednym z tych miejsc. Wspólnika można na przykład dodać także jako osobę rozliczającą wydatki, aby codzienne rozliczenia nie trafiały na jego konto kapitałowe. Pojawia się wtedy dwa razy na liście `Paid by`, więc nadaj obu rekordom nazwy, które da się odróżnić.

## Wprowadzanie rozliczenia

Otwórz `Expense Claims` i kliknij `New Expense Claim`.

| Pole | Co wpisać |
|---|---|
| `Date` | Data z paragonu |
| `Reference` | Opcjonalny |
| `Paid by` | Osoba, która zapłaciła |
| `Payee` | Sklep lub dostawca, do którego trafiły pieniądze |
| `Description` | Opcjonalny |
| Wiersze | `Account` (konto kosztów), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Zaznacz, jeśli kwoty na paragonie zawierają podatek, jak to zwykle bywa |

Po zapisaniu załącz zdjęcie paragonu.

Jeśli kosztem zostanie później obciążony klient, wybierz jako konto `Billable expenses`, a następnie klienta. Zobacz [Czas i koszty do refakturowania](/sales/billable-time/).

## Jak to działa

Rozliczenie pracownika na 66.00 za materiały biurowe, w tym 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Materiały biurowe | 60.00 | |
| Zobowiązania podatkowe | 6.00 | |
| Konto rozliczeniowe pracownika (pracownik) | | 66.00 |

## Zwrot pieniędzy płacącemu

Zarejestruj płatność na to samo konto, na którego stronę Ma trafiło rozliczenie:

| Płacącym był | Wiersz płatności |
|---|---|
| Pracownik | `Employee clearing account` → pracownik. Albo dodaj kwotę do jego najbliższej wypłaty wynagrodzenia: rozliczenie jest już w jego saldzie |
| Właściciel | Często nic. Rozliczenie zwiększyło kwotę, którą firma jest winna właścicielowi, tak jak wkład. Jeśli jednak ją wypłacasz: `Capital Accounts` → właściciel |
| Osoba rozliczająca wydatki | `Expense claims` → ta osoba |

Członek zarządu albo osoba prowadząca jednoosobową działalność, założeni jako osoba rozliczająca wydatki, mogą nie chcieć zwrotu pieniędzy. Wtedy rozlicz kwotę [wpisem do księgi](/accountants/journal-entries/): Winien `Expense claims` → ta osoba, Ma konto pożyczki od członka zarządu albo konto kapitału właściciela.

## Rozliczenie wydatków czy płatność?

| Kto zapłacił | Użyj |
|---|---|
| Firma, z konta bankowego, karty albo kasy | Płatności |
| Osoba, z własnych pieniędzy | Rozliczenia wydatków |
| Dostawca dał termin płatności | Faktury zakupowej |

`Reports` → `Expense Claims Summary` pokazuje rozliczenia, zwroty i saldo do zapłaty dla każdej osoby rozliczającej wydatki. Nie obejmuje rozliczeń pracowników, które są w saldzie każdego pracownika na zakładce `Employees`, ani rozliczeń właścicieli, które są na ich kontach kapitałowych. Jeśli chcesz mieć rozliczenia wszystkich w jednym raporcie, załóż każdego jako osobę rozliczającą wydatki.

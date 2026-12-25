---
title: "Odcinki wypłaty"
description: "Skonfiguruj pozycje odcinka wypłaty, utwórz odcinek wypłaty, wypłać pracownikowi wynagrodzenie i odprowadź to, co potrącono. Z przykładem krok po kroku."
sourceHash: "594e5123bd7a"
---
Odcinek wypłaty informuje, ile pracownik zarobił w okresie płacowym, co mu potrącono i ile otrzymuje. W księgach zapisuje koszt wynagrodzeń oraz to, co należy się pracownikowi, urzędowi skarbowemu i innym podmiotom.

Odcinek wypłaty nie przekazuje pieniędzy. Wypłata dla pracownika to osobny krok.

::: note Manager nie oblicza podatku
Manager nie zna tabel podatku dochodowego ani stawek ubezpieczeń społecznych Twojego kraju. Potrącenia obliczasz samodzielnie albo kalkulatorem swojego urzędu skarbowego i wpisujesz kwoty. Zajrzyj do `Extensions` na górnym pasku: dla niektórych krajów jest dostępny dodatek płacowy.
:::

## 1. Skonfiguruj pozycje odcinka wypłaty

Pozycje odcinka wypłaty to elementy składowe: rodzaje składników wynagrodzenia, odliczeń i składek, które pojawiają się na Twoich odcinkach wypłaty. Konfiguruje się je raz, w `Settings` → `Payslip Items`.

| Rodzaj | Co to jest | Przykłady | Co wybierasz |
|---|---|---|---|
| Zyski | To, co pracownik zarabia. Manager nazywa tak składniki wynagrodzenia | Pensja, stawka godzinowa, nadgodziny, premia, prowizja | Konto kosztów, na przykład „Płace” |
| Odliczenia | Kwoty potrącane z wynagrodzenia pracownika | Zaliczka na podatek dochodowy, składka emerytalna pracownika, spłata pożyczki | Zwykle konto zobowiązań, na przykład „Zobowiązania z tytułu podatku od wynagrodzeń” |
| Składki | Kwoty płacone przez Ciebie ponad wynagrodzenie pracownika | Składka emerytalna pracodawcy, ubezpieczenia społeczne po stronie pracodawcy | Konto kosztów i konto zobowiązań |

Najpierw utwórz konta w [planie kont](/accountants/chart-of-accounts/). Typowe konta:

- Koszty: „Płace i wynagrodzenia”, „Składki emerytalne pracodawcy”
- Zobowiązania: „Zobowiązania z tytułu podatku od wynagrodzeń”, „Zobowiązania z tytułu składek emerytalnych”

Pozycja bez konta wysyła swoje kwoty na konto `Suspense`.

Kilka wskazówek, które pomagają przy wyborze pozycji i kont:

- **Pozycje widzi pracownik. Konta widzisz Ty.** Kilka pozycji może korzystać z jednego konta. „Wynagrodzenie zasadnicze”, „Wynagrodzenie urlopowe” i „Nadgodziny” mogą wszystkie trafiać na konto „Płace i wynagrodzenia” albo każde na własne konto, jeśli chcesz je widzieć osobno w rachunku zysków i strat. Sprawdź, czy Twój urząd skarbowy wymaga osobnego wykazywania niektórych rodzajów wynagrodzeń.
- **Konto odliczenia wybierz, pytając, kto dostaje pieniądze.** Podatek trafia do urzędu skarbowego, a składki związkowe do związku zawodowego, więc są to konta zobowiązań. Odliczenie, które zatrzymuje sama firma, na przykład spłata pożyczki dla pracownika, trafia na konto aktywów, na którym jest ta pożyczka. Zobacz [Zaliczki i pożyczki dla pracowników](/payroll/employees/#advances-and-loans-to-staff).
- **Składka jest jednocześnie kosztem i długiem.** Płacisz ją ponad wynagrodzenie pracownika, więc jest kosztem. Jeszcze jej nie odprowadzono, więc jest też zobowiązaniem. Dlatego pozycja typu składka ma dwa konta. Składki emerytalne pracodawcy i pracownika mogą korzystać z jednego konta zobowiązań, bo obie trafiają do tego samego funduszu.
- **Stare pozycje.** Zaznacz pole `Inactive` w pozycji, której już nie używasz. Pozostaje ona na dawnych odcinkach wypłaty.

## 2. Utwórz odcinek wypłaty

Włącz zakładkę `Payslips` za pomocą przycisku `Customize`. Kliknij `New Payslip`.

| Pole | Co wpisać |
|---|---|
| `Date` | Dzień wypłaty albo ostatni dzień okresu płacowego |
| `Reference` | Opcjonalne |
| `Employee` | Dla kogo jest odcinek |
| `Description` | Na przykład „Wynagrodzenie za marzec” |
| Wiersze `Earnings` | `Item`, opcjonalnie `Description`, `Units` i stawka (na przykład godziny × stawka godzinowa; dla pensji 1 × kwota) |
| Wiersze `Deductions` | `Item`, `Amount` |
| Wiersze `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Drukuje na odcinku wypłaty sumy narastająco od początku roku. Wpisz datę, od której sumy mają być liczone |

Kliknij `Create`. Odcinek wypłaty pokazuje wartości `Gross pay`, `Deduction`, `Net pay` i `Contribution`.

- **Wynagrodzenie brutto** = suma składników wynagrodzenia
- **Netto wynagrodzenie** = wynagrodzenie brutto − odliczenia. Tyle otrzymuje pracownik.
- **Składki** nie zmieniają wynagrodzenia netto.

## 3. Przykład krok po kroku

Maria zarabia 3,000 miesięcznie. Potrącasz 450 zaliczki na podatek dochodowy i 150 na jej emeryturę. Dodatkowo wpłacasz 240 na jej emeryturę jako pracodawca.

| | Kwota |
|---|--:|
| Zyski: Pensja | 3,000.00 |
| Odliczenie: Podatek dochodowy | 450.00 |
| Odliczenie: Emerytura (pracownik) | 150.00 |
| **Netto wynagrodzenie** | **2,400.00** |
| Składka: Emerytura (pracodawca) | 240.00 |

Co odcinek wypłaty robi z Twoimi kontami:

| Konto | Winien | Ma |
|---|--:|--:|
| Płace i wynagrodzenia | 3,000.00 | |
| Składki emerytalne pracodawcy | 240.00 | |
| Zobowiązania z tytułu podatku od wynagrodzeń | | 450.00 |
| Zobowiązania z tytułu składek emerytalnych | | 390.00 |
| Konto rozliczeniowe pracownika (Maria) | | 2,400.00 |

Twój koszt wynagrodzeń za ten miesiąc to 3,240. Marii należy się 2,400, urzędowi skarbowemu 450, a funduszowi emerytalnemu 390.

## 4. Wypłać pracownikowi wynagrodzenie

Płatność można rozpocząć na trzy sposoby. Wszystkie kończą się tym samym księgowaniem.

| Sytuacja | Co zrobić |
|---|---|
| Jeden odcinek wypłaty jednego pracownika | Otwórz odcinek wypłaty i kliknij `Copy to` → `New Payment`. Wiersz jest już wypełniony: `Employee clearing account`, pracownik i wynagrodzenie netto. W polu `Paid from` wybierz konto bankowe |
| Wszyscy naraz, w dniu wypłaty | Na zakładce `Employees` otwórz `Amount to pay` i kliknij `New Payment`. Płatność ma po jednym wierszu dla każdego pracownika, któremu coś się należy, z należną kwotą. W polu `Payee` wpisz na przykład „Lista płac” |
| Ręcznie | `Payments` → `New Payment`. `Paid from`: Twoje konto bankowe. Wiersz: w polu `Account` wybierz `Employee clearing account`, a potem pracownika. Kwota: tyle, ile wypłacasz |

Jeśli pracownikowi należą się pieniądze za więcej niż jeden odcinek wypłaty albo także za zgłoszone wydatki, wypłać całe jego saldo w jednym wierszu. Kliknij saldo na zakładce `Employees`, aby zobaczyć, z czego się składa.

Wprowadzenie płatności nie wysyła żadnych pieniędzy. Trzeba jeszcze zlecić przelewy, wypisać czeki albo przygotować koperty z wypłatą.

| Konto | Winien | Ma |
|---|--:|--:|
| Konto rozliczeniowe pracownika (Maria) | 2,400.00 | |
| Gotówka i jej ekwiwalenty | | 2,400.00 |

Saldo Marii znów wynosi zero.

::: warning Nie księguj wypłaconych wynagrodzeń jako kosztu
Koszt został już zapisany przez odcinek wypłaty. Jeśli płatność również trafi na konto „Płace”, koszt wynagrodzeń się podwoi, a saldo konta `Employee clearing account` będzie stale rosło. Płatności dla pracowników trafiają na konto `Employee clearing account`.
:::

## 5. Odprowadź potrącenia

Gdy płacisz urzędowi skarbowemu, wprowadź płatność na konto „Zobowiązania z tytułu podatku od wynagrodzeń”. Gdy płacisz funduszowi emerytalnemu, wprowadź płatność na konto „Zobowiązania z tytułu składek emerytalnych”. Po każdej płatności salda tych kont powinny wracać do zera.

## Cykliczne odcinki wypłaty

Dla pracowników ze stałą pensją, których odcinek wypłaty jest co miesiąc taki sam, skonfiguruj cykliczny odcinek wypłaty w `Settings` → `Recurring Transactions`. Zobacz [Transakcje cykliczne](/customize/recurring-transactions/).

## Wysyłanie odcinków wypłaty

Na ekranie podglądu odcinka wypłaty użyj przycisku `Print`, `PDF` lub `Email`. Aby wydrukować naraz całą listę płac, użyj funkcji `Batch View` na zakładce `Payslips`.

## Projekty i działy

Wiersze składników wynagrodzenia mogą mieć pola `Project` i `Division`, dzięki czemu koszt wynagrodzeń można przypisać do zlecenia lub działu.

## Częste pytania

**Pracownik otrzymał błędną kwotę.** Popraw odcinek wypłaty. Saldo pracownika pokaże różnicę, którą rozliczysz przy następnej płatności.

**Wynagrodzenie urlopowe, chorobowe, dodatki.** Utwórz pozycję typu składnik wynagrodzenia dla każdego rodzaju, który chcesz widzieć osobno na odcinkach wypłaty i w raporcie `Payslip Summary`.

**Świadczenia opodatkowane, ale niewypłacane w gotówce.** Dodaj je jako pozycję typu składnik wynagrodzenia i odejmij tę samą kwotę pozycją typu odliczenie, tak aby wynagrodzenie netto się nie zmieniło, a sumy do opodatkowania były prawidłowe.

**Kontrahenci.** Kontrahent, który wystawia Ci fakturę, jest dostawcą, a nie pracownikiem.

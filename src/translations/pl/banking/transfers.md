---
title: "Przelewy między kontami"
description: "Przenoś pieniądze między własnymi kontami bankowymi i gotówkowymi tak, aby nie wyglądało to na przychód ani na koszt."
sourceHash: "5e8de1d3eefe"
---
Przeniesienie pieniędzy z jednego Twojego konta na inne nie sprawia, że firma jest bogatsza albo biedniejsza. Nie może więc pojawić się jako przychód na jednym koncie i koszt na drugim. Manager ma na to osobny dokument: przelew między kontami.

Typowe przelewy:

- Odprowadzenie gotówki z kasy do banku
- Zasilenie kasy podręcznej
- Przeniesienie pieniędzy na rachunek oszczędnościowy
- Spłata karty kredytowej
- Przeniesienie środków między kontem walutowym a kontem głównym

## Zapisywanie przelewu

Włącz zakładkę `Inter Account Transfers` za pomocą `Customize`. Otwórz ją i kliknij `New Inter Account Transfer`.

| Pole | Co wpisać |
|---|---|
| `Date` | Dzień, w którym pieniądze zostały przeniesione |
| `Reference` | Opcjonalnie |
| `Description` | Opcjonalnie |
| `Paid from` | Konto, z którego wyszły pieniądze |
| `Amount` | Ile |
| `Received in` | Konto, na które trafiły pieniądze |

Jeśli któreś z kont może mieć oczekujące transakcje, każda strona ma własne pole `Cleared`, bo pieniądze mogą wyjść z jednego banku w poniedziałek, a dotrzeć do drugiego w środę.

Kliknij `Create`. Saldo jednego konta maleje, a drugiego rośnie o tę samą kwotę.

Przelew nie pojawia się na zakładkach `Receipts` ani `Payments`. Zobaczysz go na zakładce `Inter Account Transfers` oraz wśród transakcji każdego z dwóch kont.

Zapisanie przelewu nie przenosi żadnych pieniędzy. Przelew nadal trzeba wykonać w banku albo zanieść gotówkę.

## Przelewy między walutami

Jeśli oba konta są w różnych walutach, obok pola `Received in` pojawia się drugie pole `Amount`. Wpisz, ile wyszło z pierwszego konta i ile dotarło na drugie. Kurs, po którym bank przeliczył pieniądze, wynika z tych dwóch kwot.

Jeśli oba konta są w walutach obcych, różnych od siebie, pojawia się także pole `Exchange rate`, aby Manager mógł wycenić przelew w walucie podstawowej. Zobacz [Transakcje w walutach obcych](/currencies/transactions/).

## Przelewy a zaimportowane wyciągi bankowe

Gdy importujesz wyciągi dla obu kont, przelew pojawia się dwa razy: jako płatność na wyciągu jednego konta i jako wpływ na wyciągu drugiego. Gdyby jedną z tych pozycji skategoryzować jako koszt, a drugą jako przychód, obie byłyby błędne.

Obie skategoryzuj na konto `Inter Account Transfers` i przy każdej wskaż drugie konto bankowe:

| Zaimportowana pozycja | Konto | Następnie wybierz |
|---|---|---|
| Płatność 2,000 z konta głównego | `Inter Account Transfers` | Rachunek oszczędnościowy |
| Wpływ 2,000 na rachunek oszczędnościowy | `Inter Account Transfers` | Konto główne |

Obie pozycje znoszą się wzajemnie. `Inter Account Transfers` to konto rozliczeniowe: pieniądze przez nie przechodzą, a jego saldo powinno na końcu wynosić zero.

Jeśli importujesz wyciągi tylko dla jednego z dwóch kont, zapisz przelew ręcznie jako przelew między kontami i pomiń zaimportowaną pozycję, bo inaczej drugie konto nigdy nie otrzyma swojej strony przelewu.

::: warning Saldo na koncie Przelewy między kontami
Jeśli konto `Inter Account Transfers` pokazuje saldo na zakładce `Summary`, brakuje jednej strony przelewu: płatność została tam skategoryzowana, a odpowiadający jej wpływ nie, albo kwoty się różnią. Kliknij saldo, aby zobaczyć transakcje i znaleźć tę bez pary.
:::

Może to za Ciebie zrobić [reguła bankowa](/banking/bank-rules/). Na przykład: opis zawiera `TRANSFER TO SAVINGS`, konto `Inter Account Transfers`.

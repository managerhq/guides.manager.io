---
title: "Reguły bankowe"
description: "Naucz Managera kategoryzować zaimportowane transakcje bankowe za Ciebie, na podstawie słów w ich opisach."
sourceHash: "aab639849be3"
---
Reguła bankowa mówi: „gdy zaimportowana transakcja wygląda tak, skategoryzuj ją w ten sposób”. Po kilku miesiącach tworzenia reguł większość każdego importu kategoryzuje się sama.

Reguły dotyczą wyłącznie zaimportowanych, nieskategoryzowanych transakcji. Nigdy nie zmieniają transakcji wprowadzonych ręcznie ani już skategoryzowanych.

## Tworzenie reguły

Najłatwiej zrobić to z listy nieskategoryzowanych transakcji: przy transakcji, do której nie pasuje żadna reguła, użyj przycisku tworzenia reguły. Manager sam wypełni opis.

Możesz też przejść do `Settings` → `Bank Rules`. Są tam dwie listy: `Receipt Rules` dla pieniędzy przychodzących i `Payment Rules` dla pieniędzy wychodzących. Kliknij `New Receipt Rule` lub `New Payment Rule`.

### Warunki

Aby reguła pasowała, muszą być spełnione wszystkie warunki.

| Warunek | Znaczenie |
|---|---|
| `If bank account is:` | Reguła dotyczy tylko tego konta. Zostaw puste, aby dotyczyła każdego konta |
| `... and amount is` | `Any amount`, `Exactly`, `More than` lub `Less than` podana kwota |
| `... and description contains` | Jedno lub więcej słów albo wyrażeń. Opis transakcji musi zawierać każde z nich. Wielkość liter nie ma znaczenia |

Reguła musi mieć co najmniej jedno słowo opisu. Reguła bez żadnego słowa nigdy nie pasuje.

### Wynik

| Pole | Znaczenie |
|---|---|
| `Paid by` lub `Payee` | Klient, dostawca albo inna nazwa, która ma zostać wpisana do transakcji |
| Wiersze | Jeden lub więcej wierszy, każdy z polem `Account` albo `Item` oraz opcjonalnie `Description`, `Tax Code` i `Division` |

Aby podzielić transakcję, dodaj więcej niż jeden wiersz. Każdy wiersz przyjmuje albo `Exact amount`, albo `Percentage`. Procenty liczone są od tego, co zostaje po odjęciu dokładnych kwot.

## Przykłady

**Czynsz dla wynajmującego**

- Opis zawiera: `ACME PROPERTY`
- Wiersz: konto `Rent`

**Opłaty bankowe, które zawsze są niskie**

- Opis zawiera: `FEE`
- Kwota wynosi: `Less than` 50
- Wiersz: konto `Bank charges`

**Rachunek za telefon, który w 30% jest prywatny**

- Opis zawiera: `TELCO MOBILE`
- Wiersz 1: konto `Telephone`, `Percentage` 70
- Wiersz 2: konto `Capital Accounts` → właściciel → wypłaty właściciela, `Percentage` 30

**Stały klient, który płaci przelewem**

- Opis zawiera: `BLUE HARBOUR CAFE`
- Zapłacono przez: klient Blue Harbour Café
- Wiersz: konto `Accounts receivable` → Blue Harbour Café

Manager przypisze wtedy pieniądze do najstarszej niezapłaconej faktury tego klienta. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/).

## Gdy pasuje więcej niż jedna reguła

Manager używa najbardziej szczegółowej: tej, której słowa opisu są łącznie najdłuższe. Dlatego reguła dla `FUEL STATION MAIN ST` wygrywa z regułą dla `FUEL`.

## Stosowanie reguł

1. Na zakładce `Bank and Cash Accounts` kliknij liczbę w kolumnie `Uncategorized Receipts` lub `Uncategorized Payments`.
2. Wiersze, do których pasuje reguła, pokazują proponowane konto.
3. Jeśli propozycja jest błędna, bo błędna jest reguła, kliknij w wierszu `Edit Bank Rule` i popraw regułę.
4. Zaznacz wiersze, z którymi się zgadzasz, albo zaznacz wszystkie.
5. Kliknij `Batch Update`.

Transakcje, które kategoryzujesz ręcznie przez `Edit`, od razu znikają z listy, więc zwykle zaznaczasz tylko to, co dopasowały reguły.

## Wskazówki: jak pisać dobre reguły

- **Używaj najkrótszego tekstu, który jest jednoznaczny.** Opisy bankowe często zawierają daty i numery referencyjne, które się zmieniają. Dopasowuj `NETFLIX`, a nie `NETFLIX.COM 0412 REF 88213`.
- **Używaj warunku kwoty, aby rozróżnić** dwie rzeczy od tego samego odbiorcy, na przykład subskrypcję miesięczną i roczną.
- **Wpisz nazwę do reguły.** Zaimportowane transakcje przychodzą bez klienta i bez dostawcy. Reguła to najprostszy sposób, aby wypełnić pole `Paid by` lub `Payee`.
- **Nie twórz reguł dla transakcji jednorazowych.** Transakcję, która się nie powtórzy, szybciej skategoryzujesz przez `Edit` niż regułą, której nigdy nie użyjesz drugi raz.
- **Przejrzyj propozycje, zanim je zastosujesz.** Reguła, która pasuje do `SHELL`, będzie pasować także do „SHELLEY CONSULTING”.
- **Rób porządki.** Reguły dla dostawców, z których już nie korzystasz, oznacz jako nieaktywne.

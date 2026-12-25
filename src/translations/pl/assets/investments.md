---
title: "Inwestycje"
description: "Rejestruj akcje i inne papiery wartościowe posiadane przez firmę i wykazuj je według wartości rynkowej."
sourceHash: "7a347889c95d"
---
Zakładka `Investments` służy do papierów wartościowych, które posiada firma: akcji, jednostek uczestnictwa w funduszach, obligacji. Manager śledzi ilość każdego z nich i wykazuje je w bilansie według wartości rynkowej.

Nie służy do lokat terminowych ani rachunków oszczędnościowych, bo to [konta bankowe](/banking/bank-accounts/), ani do własnego wyposażenia firmy, bo to [środek trwały](/assets/fixed-assets/).

## Konfiguracja

1. Włącz zakładkę `Investments`, klikając `Customize`.
2. Kliknij `New Investment`. Wypełnij pole `Name` i opcjonalnie `Code`, na przykład symbolem giełdowym.

Pojawiają się dwa konta: `Investments` (aktywa) i `Investment gains (losses)` (przychód).

## Kupno

Zarejestruj płatność.

1. Włącz kolumnę ilości: zaznacz `Column` → `Qty`.
2. W wierszu wybierz konto `Investments`, a następnie inwestycję.
3. Wpisz kupioną ilość w polu `Qty` oraz cenę.

## Sprzedaż

Zarejestruj w ten sam sposób wpływ (w Managerze nazywa się on „Rachunek”): konto `Investments`, inwestycja, sprzedana ilość w polu `Qty` i cena. Ilość wpisz jako liczbę dodatnią. Płatność dodaje jednostki do Twojego stanu posiadania, a wpływ je odejmuje.

## Prowizje maklerskie i inne opłaty

Opłata przy sprzedaży zmniejsza kwotę, którą otrzymujesz. Dodaj ją do wpływu jako drugi wiersz, na konto kosztów, na przykład „Prowizje maklerskie”, z kwotą **ujemną**.

::: example
Sprzedajesz 10 akcji po 75.00, a makler zatrzymuje 15.00. Wpływ ma wiersz na 10 akcji po 75.00 na konto `Investments` oraz wiersz na −15.00 na konto „Prowizje maklerskie”. Suma, 735.00, to kwota, która trafia na Twoje konto bankowe.
:::

Opłata przy kupnie to drugi, dodatni wiersz w płatności. To, czy trafia ona na konto kosztów, czy jest doliczana do kosztu inwestycji przez zaksięgowanie na `Investments` → inwestycja, zależy od Twoich przepisów podatkowych i zasad rachunkowości. Zapytaj księgowego.

## Ceny rynkowe

Przejdź do `Settings` → `Investment Market Prices` i kliknij `New Investment Market Price`. Wypełnij pola `Date` i `Investment` oraz podaj cenę za jednostkę. Jeśli cena jest notowana w walucie obcej, wybierz walutę.

Dodawaj cenę za każdym razem, gdy chcesz odświeżyć wycenę: na przykład na koniec każdego miesiąca albo roku.

## Jak wyceniane są inwestycje

Bilans pokazuje każdą inwestycję według wzoru **ilość × ostatnia cena rynkowa** z dnia raportu lub wcześniejsza.

Różnica między tą wartością a zapłaconą kwotą trafia do pozycji `Investment gains (losses)` w rachunku zysków i strat. Tak jak przy walutach obcych, Manager oblicza ją przy każdym uruchomieniu raportu. Przeszacowania nigdy nie księguje się ręcznie.

Zakładka `Investments` pokazuje dla każdej inwestycji kolumny `Qty`, `Market price` i `Market value`.

::: example
Kupujesz 100 akcji po 20.00: koszt 2,000. Na koniec roku cena rynkowa wynosi 23.00.

- Bilans: `Investments` 2,300.
- Rachunek zysków i strat: `Investment gains (losses)` 300.

W następnym roku sprzedajesz wszystkie 100 akcji po 22.00 i otrzymujesz 2,200. Ten rok pokazuje stratę 100. Za oba lata zysk wynosi 200, czyli tyle, ile faktycznie udało się zarobić.
:::

`Reports` → `Realized investment gains (losses)` pokazuje tę część zysków, która pochodzi z faktycznych sprzedaży.

Dopóki dla inwestycji nie istnieje cena rynkowa z datą nie późniejszą niż dzień raportu, inwestycja jest wykazywana w kwocie, którą za nią zapłacono.

## Dywidendy i odsetki

Zarejestruj wpływ na konto przychodów, na przykład „Przychody z dywidend”. Nie zmienia on ilości ani wartości inwestycji.

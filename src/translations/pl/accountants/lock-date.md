---
title: "Data zablokowania"
description: "Jak uniemożliwić dodawanie, zmienianie i usuwanie transakcji w zakończonym okresie."
sourceHash: "39a4e0c0ca23"
---
Ponieważ Manager wylicza raporty z dokumentów, zmiana starego dokumentu zmienia stare raporty. Jest to pomocne, dopóki okres jest otwarty, i niebezpieczne, gdy dane za ten okres zostały już przekazane dalej. Data zablokowania chroni zakończone okresy.

## Ustawianie

1. Przejdź do `Settings` → `Lock Date`.
2. Zaznacz `Lock accounting periods`.
3. W polu `Until` wpisz ostatni dzień okresu, który chcesz chronić.
4. Kliknij `Update`.

Dopóki data zablokowania jest ustawiona, u góry firmy widać kłódkę. Najedź na nią kursorem, aby zobaczyć datę. Kliknij ją, aby przejść prosto do formularza `Lock Date`.

## Co blokuje

Transakcji z datą **równą dacie zablokowania lub wcześniejszą** nie można:

- tworzyć,
- usuwać ani
- edytować w sposób, który zmieniłby zapisy na kontach.

W zablokowanej transakcji nadal można poprawić to, co nie wpływa na kwoty, na przykład opis.

Blokada obejmuje też:

- kursy walutowe i koszty jednostkowe zapasów z datą w zablokowanym okresie,
- użycie funkcji `Batch Delete` na zablokowanych transakcjach,
- importowane wiersze wyciągu bankowego z datą równą dacie zablokowania lub wcześniejszą, które są pomijane.

Funkcja `Inventory Cost Correction` przelicza tylko daty późniejsze niż data zablokowania.

## Kiedy ją przesuwać

| Kiedy | Ustaw datę zablokowania na |
|---|---|
| Po złożeniu deklaracji podatkowej za dany okres | Ostatni dzień tego okresu |
| Gdy księgowy zakończył sprawozdanie za rok | Dzień kończący rok obrotowy |
| Po zakończeniu i sprawdzeniu miesiąca | Ostatni dzień tego miesiąca, jeśli chcesz kontrolować księgi miesiąc po miesiącu |

## Zmiana w zablokowanym okresie

Jeśli trzeba coś poprawić w zablokowanym okresie:

1. Przejdź do `Settings` → `Lock Date` i cofnij datę albo odznacz pole.
2. Wprowadź zmianę.
3. Ustaw datę zablokowania ponownie.

Gdy blokada jest wyłączona, kłódka jest pokazywana jako otwarta, co przypomina o jej ponownym włączeniu.

Data zablokowania chroni przed pomyłkami, a nie jest zabezpieczeniem przed nadużyciem: każdy, kto może otworzyć ustawienie `Lock Date`, może ją zmienić. W wersji serwerowej i w wersji w chmurze nadaj to uprawnienie tylko osobom, które powinny je mieć. Zobacz [Użytkownicy i uprawnienia](/admin/users-and-permissions/).

::: warning Zastanów się przed odblokowaniem
Jeśli dane za ten okres trafiły już do urzędu skarbowego, banku lub udziałowców, zmiana oznacza, że księgi nie zgadzają się już z tym, co zostało przekazane. Często lepiej wprowadzić korektę w bieżącym okresie i zanotować jej powód.
:::

---
title: "Transakcje cykliczne"
description: "Skonfiguruj cykliczne faktury sprzedaży i zakupu, odcinki wypłaty i wpisy do księgi, a potem twórz je w każdym okresie kilkoma kliknięciami."
sourceHash: "1a0ba54e5fab"
---
Niektóre transakcje są co miesiąc takie same: czynsz, faktura za stałą obsługę, wynagrodzenie, rata kredytu. Transakcja cykliczna to szablon z harmonogramem. Gdy nadchodzi jej termin, Manager przypomina o tym i tworzy za Ciebie dokument.

## Co może się powtarzać

Oferty, zlecenia sprzedaży, faktury sprzedaży, zamówienia zakupu, faktury zakupowe, wpływy (w Managerze: „Rachunki”), płatności, przelewy między kontami, odcinki wypłaty i wpisy do księgi. Każdy rodzaj jest dostępny po włączeniu jego zakładki.

## Tworzenie

**Z istniejącego dokumentu** (najłatwiej): otwórz dokument przyciskiem `View`, kliknij `Copy to` i wybierz `New Recurring Sales Invoice` lub odpowiednik dla innego rodzaju dokumentu. Manager kopiuje zawartość, a Ty dodajesz harmonogram.

**Od zera:** przejdź do `Settings` → `Recurring Transactions`, wybierz rodzaj i kliknij przycisk `New Recurring …`.

### Harmonogram

| Pole | Znaczenie |
|---|---|
| Następna data wydania | Data, jaką ma mieć następny dokument |
| `Every` | Jak często: liczba miesięcy, tygodni lub dni. Dla cyklu rocznego wpisz 12 miesięcy |
| Dzień miesiąca | W harmonogramach miesięcznych: ten sam dzień każdego miesiąca albo ostatni dzień |
| Koniec | `Until further notice` albo określona data |

Pozostała część formularza jest taka sama jak w zwykłym dokumencie: klient lub dostawca, wiersze, kwoty, kody podatkowe. Cykliczne faktury sprzedaży mają też termin płatności w dniach.

## Jak powstają dokumenty

Transakcje cykliczne **nie są tworzone po cichu**. Manager czeka na Twoje potwierdzenie, aby nic nie zostało zaksięgowane ani wysłane do klienta bez Twojej wiedzy.

1. Gdy nadchodzi następna data szablonu, obok odpowiedniej zakładki pojawia się licznik, a na zakładce widać powiadomienie, że transakcje cykliczne czekają na utworzenie.
2. Kliknij powiadomienie, aby zobaczyć listę oczekujących.
3. Zaznacz te, które chcesz utworzyć, i kliknij `Batch Create`.

Każdy dokument:

- otrzymuje datę zgodną z harmonogramem,
- otrzymuje kolejny automatyczny numer dokumentu oraz
- jest od tej chwili zwykłym dokumentem. Jego edycja nie zmienia szablonu.

Następna data szablonu przesuwa się wtedy o jeden okres do przodu.

::: tip Nadrabianie zaległości
Jeśli Manager nie był otwierany przez trzy miesiące, szablon miesięczny jest spóźniony o trzy okresy. Każde kliknięcie `Batch Create` tworzy jeden okres, więc powtarzaj je, aż nic nie będzie oczekiwać.
:::

## Zmiana lub zatrzymanie

Przejdź do `Settings` → `Recurring Transactions`, otwórz szablon i go edytuj. Zmiany dotyczą dokumentów tworzonych od tej chwili. Aby zatrzymać szablon, ustaw datę zakończenia albo go usuń. Nie wpływa to na dokumenty już utworzone.

Aby pominąć jeden okres, na przykład gdy klient zawiesza subskrypcję na miesiąc, edytuj szablon i przesuń następną datę wydania na najbliższy dzień, w którym dokument ma rzeczywiście powstać.

Aby zmienić tylko jeden dokument, najpierw go utwórz, a potem edytuj sam dokument.

## Gdy coś się nieco zmienia

Jeśli kwota jest za każdym razem inna, jak w przypadku rachunku za prąd, transakcja cykliczna i tak oszczędza pracę: utwórz dokument z listy oczekujących, a potem popraw na nim kwotę.

## Pomysły

| Transakcja cykliczna | Do czego |
|---|---|
| Faktura sprzedaży | Czynsz pobierany od najemców, stała obsługa, subskrypcje, umowy serwisowe |
| Faktura zakupowa | Czynsz, leasing, raty ubezpieczenia, subskrypcje oprogramowania |
| Płatność | Raty kredytu, zlecenia stałe |
| Odcinek wypłaty | Pracownicy ze stałą pensją |
| Wpis do księgi | Rozliczanie przedpłaty miesiąc po miesiącu, comiesięczne rozliczenie międzyokresowe |
| Przelew między kontami | Regularny przelew na konto oszczędnościowe lub konto rezerwy na podatki |

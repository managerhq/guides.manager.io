---
title: "Problemy z zapasami i jak je rozwiązać"
navTitle: "Problemy z zapasami"
description: "Ujemne ilości, zerowy koszt własny sprzedaży, saldo na koncie „Negatywne rozliczanie zapasów” i ilości, które nigdy nie maleją."
sourceHash: "2d39c5898243"
---
Większość problemów z zapasami ma jedną z trzech przyczyn: dokumenty wprowadzone w złej kolejności, pole wyboru „pełni również rolę” albo nieaktualne koszty jednostkowe. Na tej stronie znajdziesz objawy i sposób rozwiązania każdego z nich.

## „Ilość na stanie” nigdy nie maleje (albo nigdy nie rośnie)

**Objaw.** Sprzedajesz od miesięcy, a wartość `Qty on hand` się nie zmienia. Wartość `Qty to deliver` jest duża.

**Przyczyna.** Twoje faktury sprzedaży nie mają zaznaczonego pola `Also acts as delivery note`, a listów przewozowych nie wprowadzasz. To samo po stronie zakupów: wartość `Qty to receive` jest duża, bo faktury zakupowe nie mają zaznaczonego pola `Also acts as goods receipt`.

**Rozwiązanie.**

1. Na przyszłość zaznacz to pole w `Form Defaults` na zakładkach `Sales Invoices` i `Purchase Invoices`.
2. Dla istniejących faktur użyj na tych zakładkach funkcji `Batch Update`, aby zaznaczyć pole na wszystkich naraz. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

## Koszt własny sprzedaży wynosi zero albo zysk wygląda na zbyt wysoki

**Objaw.** Saldo konta `Inventory - cost` wynosi zero albo jest o wiele za niskie. Raport `Inventory Profit Margin` pokazuje marżę bliską 100%.

**Przyczyna.** Pozycje nie mają kosztu jednostkowego albo koszty jednostkowe są nieaktualne.

**Rozwiązanie.** Uruchom funkcję `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, a potem `Apply Changes`. Zobacz [Wycena zapasów](/inventory/costing/).

## „Ilość posiadanego” lub „Ilość na stanie” jest ujemna

**Objaw.** Ilość jest poniżej zera i wyświetla się na czerwono.

**Przyczyna.** Według Twojej ewidencji sprzedano lub wydano więcej, niż kiedykolwiek kupiono lub odebrano. Manager na to pozwala, bo w praktyce sprzedaż często jest wprowadzana przed zakupem. Typowe powody:

| Powód | Rozwiązanie |
|---|---|
| Zakup nie został jeszcze wprowadzony | Wprowadź go |
| Zakup ma datę późniejszą niż sprzedaż | Popraw datę |
| Zakup wprowadzono na inną pozycję | Otwórz zakup do edycji i wybierz właściwą pozycję |
| Sprzedaż wprowadzono dwa razy | Usuń duplikat |
| Towar był na stanie, zanim zaczęto korzystać z Managera | Wprowadź saldo początkowe pozycji |
| Jednostki się nie zgadzają: zakup w kartonach, sprzedaż na sztuki | Stosuj konsekwentnie jedną jednostkę albo przelicz ją zleceniem produkcyjnym |

Kliknij ilość, aby zobaczyć transakcje w kolejności dat i znaleźć miejsce, w którym po raz pierwszy spadła poniżej zera.

::: note Sprzedaż za gotówkę towaru, którego jeszcze nie masz
Wpływ zawsze od razu zdejmuje towar z półki. Jeśli przyjmujesz zapłatę za coś, czego nie ma na stanie, pozycja schodzi poniżej zera, a w kolumnie `Qty to deliver` nie pojawia się nic, co przypominałoby, że klient wciąż czeka. Prowadź własne notatki o tym, co jeszcze należy się klientom. Możesz też zapisać sprzedaż jako fakturę sprzedaży bez zaznaczonego pola `Also acts as delivery note` oraz wpływ do tej faktury: towar jest wtedy widoczny w kolumnie `Qty to deliver`, dopóki go nie wydasz.
:::

## Saldo na koncie „Negatywne rozliczanie zapasów”

**Objaw.** Konto o nazwie `Negative inventory clearing` pokazuje saldo na zakładce `Summary`.

**Co to jest.** Gdy ilość posiadana pozycji jest zerowa lub ujemna, na półce nie ma niczego, co konto `Inventory on hand` mogłoby wycenić. Każda kwota kosztu wciąż przypisana do tej pozycji jest zamiast tego wykazywana na koncie `Negative inventory clearing`, tak aby konto `Inventory on hand` zawsze pokazywało wyłącznie wartość towaru, którego faktycznie jesteś właścicielem.

Saldo na tym koncie oznacza: te pozycje mają ilość zerową lub mniejszą, a ich koszty nie zostały rozliczone.

**Rozwiązanie.**

1. Kliknij saldo. Manager wyświetli pozycje, których ono dotyczy.
2. Usuń przyczynę: zwykle jest nią brakujący lub spóźniony zakup, jak w tabeli powyżej.
3. Kliknij `Recalculate`, aby uruchomić funkcję `Inventory Cost Correction`.

Gdy pozycja znów będzie na stanie, a jej koszty zostaną przeliczone, saldo samo się wyzeruje.

Jeśli dla pozycji, której już nie prowadzisz, zostanie niewielka kwota, na tym samym ekranie jest przycisk `New Journal Entry`. Przygotowuje on wpis, który przenosi wybrane salda na konto `Inventory - cost`.

## Całkowity koszt na zakładce „Asortyment” nie zgadza się z bilansem

**Sprawdź.**

- `Negative inventory clearing`: kwot z tego konta nie ma na koncie `Inventory on hand`.
- Własne konta kontrolne: pozycje przypisane do innego konta kontrolnego są w innym wierszu bilansu.
- Daty: zakładka pokazuje stan na dziś, a bilans może być sporządzony na inny dzień.

Raport `Reports` → `Inventory Value Summary` uzgadnia wartość początkową, obroty i wartość końcową każdej pozycji.

## Średni koszt pozycji wygląda na błędny

Kliknij wartość `Total cost` lub `Qty owned` pozycji, aby wyświetlić wszystkie transakcje wraz z kwotami.

| Co widzisz | Co to znaczy |
|---|---|
| Zakup z ilością i bez kwoty albo z kwotą i bez ilości | Błędnie wprowadzony wiersz. Popraw dokument |
| Zakup w walucie obcej z dziwną wartością | Kurs walutowy na tej fakturze jest błędny |
| Faktura zakupowa z cenami zawierającymi podatek i bez kodu podatkowego | Podatek został wliczony w koszt |
| Sprzedaże wycenione po bardzo różnych kosztach jednostkowych w zbliżonych dniach | Koszty jednostkowe wprowadzono ręcznie albo korekta jest zaległa. Uruchom funkcję `Inventory Cost Correction` |

## Po zmianie starego zakupu koszt własny sprzedaży się nie zmienił

Koszty jednostkowe są aktualizowane tylko wtedy, gdy uruchamiasz funkcję `Inventory Cost Correction`. Uruchom ją.

Jeśli okres jest zablokowany, koszty jednostkowe w tym okresie nie zostaną zmienione. Zobacz [Data zablokowania](/accountants/lock-date/).

## Nie mogę usunąć pozycji zapasów

Jest ona użyta w co najmniej jednym dokumencie. Manager wyświetla listę tych dokumentów. Zamiast usuwać, zaznacz w pozycji pole `Inactive`: zniknie ona z list, a jej historia zostanie.

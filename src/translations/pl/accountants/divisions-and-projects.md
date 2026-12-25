---
title: "Działy i projekty"
description: "Dwa sposoby, by zobaczyć zysk części firmy. Działy dla stałych części, takich jak oddziały, projekty dla zleceń, które mają początek i koniec."
sourceHash: "bb71ad9292a0"
---
Jedne księgi mogą mimo wszystko odpowiedzieć na pytanie „jak radzi sobie oddział w Sydney?” albo „czy zarobiliśmy na remoncie u państwa Smith?”. Manager ma do tego dwa narzędzia.

| | Działy | Projekty |
|---|---|---|
| Do czego | Stałe części firmy: oddziały, wydziały, fundusze, linie produktów | Zlecenia z początkiem i końcem: kontrakt budowlany, wydarzenie, zlecenie dla klienta |
| Co śledzi | Przychody, koszty, a także aktywa i zobowiązania | Tylko przychody i koszty |
| Gdzie się ustawia | `Settings` → `Divisions` | Zakładka `Projects` |
| Co daje | Rachunek zysków i strat oraz bilans dla każdego działu, obok siebie | Kwotę zysku dla każdego projektu |

Można używać obu jednocześnie.

## Działy

### Tworzenie

`Settings` → `Divisions` → `New Division`. Wypełnij pole `Name` i opcjonalnie pole `Code`.

Gdy dział zostaje zamknięty, edytuj go i zaznacz `Inactive`. Nie jest już wtedy proponowany w nowych transakcjach, a w raportach za wcześniejsze okresy pozostaje.

### Oznaczanie transakcji

Gdy istnieje choć jeden dział, pole `Division` pojawia się w miejscach dwojakiego rodzaju.

**W wierszach transakcji**, gdy konto w wierszu jest kontem przychodów lub kosztów, kontem bilansowym utworzonym samodzielnie albo kontem `Retained earnings`. Dział wybiera się dla danego wiersza.

**W rekordach**, czyli w tym, co w całości należy do jednego działu. Dział ustawia się raz w rekordzie i podąża za nim każda jego transakcja:

- konta bankowe i gotówkowe
- klienci i dostawcy
- pracownicy
- środki trwałe oraz wartości niematerialne i prawne
- pozycje zapasów
- konta kapitałowe i konta specjalne
- osoby rozliczające wydatki

Rekord bez działu należy do firmy jako całości. Jego saldo jest pokazywane w sprawozdaniach całej firmy, a nie w kolumnie któregokolwiek działu.

Aby podzielić jeden koszt między działy, wprowadź go w kilku wierszach, po jednym na dział, każdy z przypadającą na ten dział częścią kwoty.

::: tip Dodawanie działów do istniejącej firmy
Nie trzeba zaczynać od nowa. Utwórz działy, a potem edytuj każde konto bankowe, klienta, dostawcę, środek trwały i inne rekordy i wybierz ich dział. Wcześniejsze transakcje tych rekordów podążą za nimi.
:::

### Gdy działy rozliczają się między sobą

Jeśli z konta bankowego jednego działu opłacany jest koszt innego działu, pierwszy dział udzielił drugiemu pożyczki. Manager utrzymuje równowagę każdego działu, księgując różnicę na konto o nazwie `Interdivisional loan`. Jest ono widoczne w bilansie działu, a w skali całej firmy daje zero.

### Raporty według działów

W raportach `Profit and Loss Statement`, `Balance Sheet` i `Trial Balance` każdą kolumnę można ustawić na wybrany dział. Dodaj po jednej kolumnie na dział, aby porównać je obok siebie, a w jeszcze jednej kolumnie zostaw pole `Division` puste, aby pokazać całą firmę. Zobacz [Sprawozdania finansowe](/reports/financial-statements/).

Kolumna działu zawiera tylko to, co zostało oznaczone tym działem. Nieoznaczone przychody i koszty występują wyłącznie w kolumnie całej firmy, więc kolumny działów nie muszą się do niej sumować.

Raport `Reports` → `Division Exception Report` znajduje to, czego nie oznaczono. Dla wybranego okresu wymienia konta przychodów i kosztów, na których są kwoty bez działu. Kliknij kwotę, aby zobaczyć transakcje, i otwórz każdą przyciskiem `Edit`, aby dodać dział. Raport może jedynie wskazać, że działu brakuje, a nie że wybrany dział jest właściwy.

## Projekty

### Tworzenie

Włącz zakładkę `Projects` za pomocą przycisku `Customize`. Kliknij `New Project` i wypełnij pole `Name`.

### Oznaczanie transakcji

Pole `Project` pojawia się w wierszach wpływów (w Managerze: „Rachunki”), płatności, faktur sprzedaży i zakupu, not kredytowych i debetowych, wpisów do księgi, rozliczeń wydatków, odcinków wypłaty (w Managerze: „Wyciągi”), odpisów zapasów i zamówień zakupu. Jest dostępne, gdy wiersz dotyczy przychodu lub kosztu. Wierszy, które tylko przenoszą pieniądze między kontami bilansowymi, jak zapłata faktury, się nie oznacza. Przychód lub koszt został już oznaczony na fakturze, a oznaczenie także płatności policzyłoby go dwa razy.

Nie dodawaj do planu kont osobnych kont dla projektu. Projekty się kończą, a konta zostają w sprawozdaniach na zawsze.

### Jak czytać zakładkę Projekty

| Kolumna | Znaczenie |
|---|---|
| `Income` | Przychody oznaczone tym projektem |
| `Expenses` | Koszty oznaczone tym projektem |
| `Profit` | Przychody pomniejszone o koszty. Kliknij, aby zobaczyć zestawienie zysku projektu |
| `Purchase Orders` | Zamówienia zakupu dla projektu, które nie zostały jeszcze zafakturowane: koszty, do których firma już się zobowiązała |
| `Revised profit` | Zysk pomniejszony o te zobowiązania |

Gdy projekt się zakończy, zaznacz w nim `Inactive`. Projekt znika z list i zachowuje swoją historię.

## Co wybrać?

- Jeśli kiedykolwiek przydałby się dla tej części **bilans** albo będzie ona istnieć tak długo jak firma: dział.
- Jeśli to się kończy, a chcesz tylko wiedzieć, czy przyniosło zysk: projekt.
- Jeśli chcesz jedynie coś opisać, na przykład który sprzedawca dokonał sprzedaży, użyj [pola niestandardowego](/customize/custom-fields/).

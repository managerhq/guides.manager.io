---
title: "Salda początkowe"
description: "Jak przenieść istniejącą firmę do Managera. Wybór daty początkowej i wprowadzenie tego, co firma miała i była winna w tym dniu."
sourceHash: "54928ee58f72"
---
Zupełnie nowa firma nie ma czego przenosić: ten przewodnik można pominąć. Firma, która już istnieje, w dniu rozpoczęcia pracy z Managerem ma salda bankowe, niezapłacone faktury, zapasy, sprzęt i długi. To są jej salda początkowe.

## Wybór daty początkowej

Wybierz dzień, od którego każda transakcja będzie wprowadzana w Managerze. Najłatwiejszy jest pierwszy dzień roku obrotowego, bo kwoty można wziąć z bilansu zamknięcia poprzedniego roku. Nadaje się też pierwszy dzień dowolnego miesiąca.

Salda początkowe to salda **na koniec dnia poprzedniego**.

Manager nie ma pola na datę początkową. Salda początkowe są po prostu umieszczane przed każdą datowaną transakcją. Daty początkowej przestrzega się, nie wprowadzając zwykłych transakcji z datą wcześniejszą od niej.

## Gdzie wprowadza się salda początkowe

Przejdź do `Settings` → `Starting Balances`. Ekran zawiera sekcję dla każdego rodzaju konta, które może mieć saldo początkowe. Otwórz sekcję i kliknij `New Starting Balance`.

| Sekcja | Co się wprowadza |
|---|---|
| `Bank and Cash Accounts` | Konto i jego `Cleared balance`: saldo z wyciągu bankowego na początek |
| `Sales Invoices` | Dla faktury częściowo zapłaconej przed datą początkową: faktura i `Partial payment` |
| `Purchase Invoices` | To samo dla faktur od dostawców |
| `Inventory Items` | Ilości i `Average cost` dla każdej pozycji |
| `Fixed Assets` | `Acquisition cost` i `Accumulated depreciation` dla każdego środka trwałego |
| `Intangible Assets` | Koszt nabycia i skumulowana amortyzacja |
| `Investments` | Ilość i `Market price` |
| `Employees` | Czy saldo jest po stronie `Debit`, czy `Credit`, oraz kwota |
| `Capital Accounts` | `Debit` lub `Credit` oraz kwota |
| `Special Accounts` | `Debit` lub `Credit` oraz kwota |
| `Balance Sheet Accounts` | Dla kont utworzonych samodzielnie: `Debit` lub `Credit` oraz kwota |
| `Exchange Rates` | Kurs każdej waluty obcej na początek |

Konta przychodów i kosztów nie mają sald początkowych. Zaczynają od zera.

::: tip Winien czy Ma?
Aktywa mają saldo po stronie Winien (debet; na ekranie „Uznanie (Debit)”). Zobowiązania i kapitał własny mają saldo po stronie Ma (kredyt; na ekranie „Obciążenie Kredytowe”). Zaciągnięta pożyczka jest więc po stronie Ma. Wynagrodzenie należne pracownikowi jest po stronie Ma. Pieniądze, które pracownik jest winien firmie, są po stronie Winien.
:::

## Konta bankowe

W polu `Cleared balance` wpisz saldo z wyciągu bankowego na koniec dnia poprzedzającego datę początkową.

Jeśli wystawione czeki lub otrzymane wpłaty nie były jeszcze widoczne na wyciągu, wprowadź każdą taką pozycję jako zwykłą płatność lub wpływ (w Managerze: „Rachunek”), z datą wystawienia, i pozostaw jako oczekującą. Zobacz [Uzgodnienie salda bankowego](/banking/reconciliation/).

Aby to sprawdzić, spójrz na zakładkę `Bank and Cash Accounts`. Kolumna `Cleared balance` powinna być równa wyciągowi, a kolumna `Actual balance` saldu w dotychczasowych księgach, przy czym różnicę tworzą kolumny `Pending deposits` i `Pending withdrawals`.

## Klienci i dostawcy

Klient nie ma jednego „salda otwarcia”. Manager musi wiedzieć, które faktury są niezapłacone, aby można było dopasować do nich płatności i aby wyciągi dla klientów oraz raporty wiekowania były poprawne.

1. Każdą fakturę niezapłaconą na początek utwórz na zakładce `Sales Invoices` z jej **pierwotną** datą wystawienia, terminem płatności i numerem.
2. Jeśli faktura była częściowo zapłacona, przejdź do `Settings` → `Starting Balances` → `Sales Invoices`, kliknij `New Starting Balance`, wybierz fakturę i w polu `Partial payment` wpisz kwotę już otrzymaną.

To samo zrób dla dostawców na zakładce `Purchase Invoices`.

Klienta, który zapłacił z góry albo któremu należał się zwrot, wprowadza się jako notę kredytową.

::: warning Stare faktury a tegoroczny zysk
Faktura z datą sprzed daty początkowej wykazuje swój przychód w tej wcześniejszej dacie. Jeśli zakładka `Summary` pokazuje cały okres, przychód ten jest wliczony w kwotę zysku. Aby go pominąć, ustaw okres Podsumowania na bieżący rok obrotowy: na zakładce `Summary` kliknij `Edit`, zaznacz `Show balances for specified period` i ustaw daty. Zobacz [Zakładka Podsumowanie](/reports/summary/).
:::

## Zapasy

Dla każdej pozycji, w `Settings` → `Starting Balances` → `Inventory Items`:

1. Wybierz pozycję w polu `Inventory Item`.
2. Zaznacz `Qty on hand` i wpisz ilość w każdej lokalizacji.
3. Jeśli kupione towary jeszcze nie dotarły, zaznacz `Qty to receive` i wpisz je według dostawców. Jeśli sprzedane towary nie zostały jeszcze wydane, zaznacz `Qty to deliver` i wpisz je według klientów.
4. W polu `Average cost` wpisz koszt jednostki. Manager pokazuje `Qty owned` i `Total cost`.

Następnie dodaj koszt jednostkowy pozycji, aby pierwsze sprzedaże miały swój koszt: zobacz [Wycena zapasów](/inventory/costing/).

::: warning Stare faktury też zmieniają stan zapasów
Niezapłacona faktura wprowadzona z pierwotną datą nadal liczy swoje pozycje zapasów. Stara faktura sprzedaży zdejmuje swoje jednostki ze stanu, a stara faktura zakupowa dodaje swoje jednostki do stanu, niezależnie od salda początkowego. Ilość początkowa pozycji to zatem ilość **sprzed** tych faktur:

- do policzonej ilości dodaj jednostki ze starych niezapłaconych faktur sprzedaży oraz
- pomiń jednostki ze starych niezapłaconych faktur zakupu.

Jeśli towary zostały już wydane lub przyjęte, zaznacz na starej fakturze `Also acts as delivery note` lub `Also acts as goods receipt`. Potem sprawdź, czy kolumna `Qty on hand` na zakładce `Inventory Items` jest równa temu, co w dniu początkowym rzeczywiście leżało na półce.
:::

## Środki trwałe

Najpierw utwórz każdy środek trwały na zakładce `Fixed Assets`. Potem w `Starting Balances` → `Fixed Assets` wpisz w polu `Acquisition cost` jego pierwotny koszt nabycia, a w polu `Accumulated depreciation` amortyzację naliczoną do daty początkowej. Różnica to jego wartość księgowa.

## Pozostałe pozycje bilansu

Pożyczki, zaległy podatek, rozliczenia międzyokresowe bierne, koszty opłacone z góry: utwórz konto w planie kont, a potem wprowadź jego saldo w sekcji `Balance Sheet Accounts`.

W przypadku konta `Tax payable` najprościej wprowadzić kwotę należną urzędowi skarbowemu na początek jako saldo po stronie Ma na tym koncie.

## Jak to się bilansuje

Każde saldo początkowe automatycznie księguje swoją drugą stronę na konto `Retained earnings`. Nigdy nie wpisuje się kwoty bilansującej i nic nie jest „niezbilansowane”, gdy praca jest w połowie.

Po wprowadzeniu wszystkiego konto `Retained earnings` jest równe aktywom pomniejszonym o zobowiązania i o kapitał właścicieli na początek, czyli tyle, ile powinno.

## Sprawdzenie

1. Otwórz `Reports` → `Balance Sheet` i utwórz raport na dzień poprzedzający datę początkową.
2. Porównaj go pozycja po pozycji z bilansem zamknięcia z dotychczasowego systemu.
3. Porównaj sumę konta `Accounts receivable` z dotychczasową listą niezapłaconych faktur klientów, a sumę konta `Accounts payable` z niezapłaconymi fakturami dostawców.

Jeśli konto `Retained earnings` różni się od wartości w dotychczasowym systemie, czegoś brakuje albo coś wprowadzono po niewłaściwej stronie, albo stary bilans się nie bilansował. Znajdź przyczynę i popraw to saldo początkowe. Nie księguj korekty na konto `Retained earnings`, aby wymusić zgodność kwot: to ukrywa błąd i pozostawia inne konto z błędnym saldem.

## Jeśli dotychczasowy system potrafi wyeksportować bilans próbny

Użyj tego zestawienia obrotów i sald jako listy kontrolnej. Każda zawarta w nim pozycja bilansowa musi trafić do Managera przez jedną z powyższych sekcji. Pozycje wynikowe w bilansie próbnym na koniec roku są już zawarte w zyskach zatrzymanych i nie wprowadza się ich.

Jeśli zaczynasz w trakcie roku i chcesz mieć w Managerze tegoroczne przychody i koszty od początku roku, wprowadź transakcje od początku roku albo zaksięguj jeden wpis do księgi z datą dnia poprzedzającego datę początkową, zawierający sumy od początku roku dla każdego konta przychodów i kosztów, zrównoważony kontem `Retained earnings`.

---
title: "Konta bankowe i gotówkowe"
description: "Dodaj konta bankowe, kasy i karty kredytowe oraz poznaj salda, które Manager pokazuje dla każdego z nich."
sourceHash: "cf1b30d7cb99"
---
Konto bankowe lub gotówkowe w Managerze to każde miejsce, w którym firma trzyma pieniądze: rachunek bieżący, rachunek oszczędnościowy, kasa sklepowa, kasa podręczna, serwis płatniczy taki jak PayPal albo karta kredytowa. Manager traktuje je wszystkie tak samo.

Jeśli zakładka `Bank and Cash Accounts` nie jest jeszcze włączona, włącz ją za pomocą `Customize`.

## Dodawanie konta

1. Otwórz zakładkę `Bank and Cash Accounts` i kliknij `New Bank or Cash Account`.
2. Wypełnij formularz i kliknij `Create`.

| Pole | Co wpisać |
|---|---|
| `Name` | Twoja nazwa konta, na przykład „Konto firmowe ANZ” albo „Kasa sklepowa” |
| `Code` | Opcjonalny krótki kod |
| `Currency` | Widoczne tylko wtedy, gdy masz waluty obce. Zostaw puste dla waluty podstawowej |
| `Division` | Widoczne tylko wtedy, gdy korzystasz z działów |
| `Control account` | Widoczne tylko wtedy, gdy masz własne konta kontrolne dla kont bankowych. Pozwala pokazać kartę kredytową jako zobowiązanie: zobacz [Konta kontrolne](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Zaznacz, aby zapisać numer IBAN |
| `Can have pending transactions` | Zaznacz dla kont, na których płatność można zapisać, zanim bank ją przetworzy. Wyjaśnienie poniżej |
| `Credit limit` | Zaznacz, aby zapisać limit debetu lub limit karty |
| `Inactive` | Ukrywa zamknięte konto na listach |

Nowe konto ma saldo zerowe. Aby wprowadzić pieniądze, które już się na nim znajdują, przejdź do `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Zobacz [Salda początkowe](/accountants/starting-balances/).

::: note Dodawaj tylko konta należące do firmy
Nie dodawaj prywatnego konta bankowego ani prywatnej karty, których tylko od czasu do czasu używasz na potrzeby firmy. To, co zostało nimi kupione, zapisz jako [rozliczenie wydatków](/purchases/expense-claims/).
:::

Dodanie pierwszego konta tworzy w planie kont dwa konta: `Cash & cash equivalents`, które sumuje w bilansie wszystkie konta bankowe i gotówkowe, oraz `Inter Account Transfers`, opisane w artykule [Przelewy między kontami](/banking/transfers/).

## Pieniądze przychodzą, pieniądze wychodzą

Ruchy na koncie bankowym lub gotówkowym zapisuje się w trzech zakładkach:

| Zakładka | Co zapisuje |
|---|---|
| `Receipts` | Pieniądze otrzymane (wpływy) |
| `Payments` | Pieniądze wypłacone |
| `Inter Account Transfers` | Pieniądze przeniesione z jednego Twojego konta na inne |

Zobacz [Wpływy i płatności](/banking/receipts-and-payments/).

## Kolumny

| Kolumna | Znaczenie |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Zaimportowane transakcje, którym trzeba jeszcze przypisać konto. Kliknij liczbę, aby się nimi zająć |
| `Cleared balance` | Suma transakcji, które bank już przetworzył. Powinna zgadzać się z wyciągiem bankowym |
| `Pending deposits` | Pieniądze, które masz zapisane jako otrzymane, ale bank jeszcze ich nie przetworzył |
| `Pending withdrawals` | Płatności, które masz zapisane, ale bank jeszcze ich nie przetworzył |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Tyle będzie na koncie, gdy wszystko zostanie zrealizowane. To jest saldo w Twoich księgach |
| `Last Bank Reconciliation` | Data ostatniego uzgodnienia salda tego konta |

Za pomocą `Edit columns` wybierzesz, które kolumny mają być widoczne.

## Transakcje oczekujące i rozliczone

Niektóre transakcje trwają. Wystawiasz czek 28. dnia miesiąca, a dostawca realizuje go 4. dnia następnego. W piątek przyjmujesz płatności kartą, a pieniądze trafiają na konto w poniedziałek.

Jeśli na koncie zaznaczono `Can have pending transactions`, każdy wpływ, każda płatność i każdy przelew dotyczący tego konta ma pole `Cleared`:

| Wybór | Znaczenie |
|---|---|
| `On the same date` | Bank przetworzył transakcję w dniu jej daty |
| `On a later date` | Wpisz datę, pod którą transakcja pojawiła się na wyciągu bankowym. Dopóki czekasz, zostaw datę pustą: transakcja ma wtedy status `Pending` |

W księgach transakcja liczy się od swojej własnej daty. Przy porównywaniu z wyciągiem bankowym liczy się od daty rozliczenia. Właśnie dzięki tej różnicy działa [uzgodnienie salda bankowego](/banking/reconciliation/).

Dla kasy sklepowej zostaw `Can have pending transactions` bez zaznaczenia. Gotówka nigdy nie jest oczekująca. Możesz też nie zaznaczać tego pola dla konta bankowego, które uzupełniasz wyłącznie przez import wyciągów: zaimportowane transakcje są zawsze rozliczone w dniu swojej daty.

### Gdy oczekująca transakcja zostaje rozliczona

Na zakładce `Bank and Cash Accounts` kliknij kwotę w kolumnie `Pending deposits` lub `Pending withdrawals` przy danym koncie. Manager wyświetli transakcje, które wciąż czekają. Kliknij `Edit` przy tej, która dotarła do banku, i wpisz datę z wyciągu.

## Konta gotówkowe

Utwórz konto gotówkowe dla każdego miejsca, w którym trzymasz fizyczną gotówkę: „Kasa sklepowa”, „Kasa podręczna”. Sprzedaż gotówkową zapisuj jako wpływy do kasy, a odprowadzenie utargu do banku jako przelew między kontami z kasy na konto bankowe.

Regularnie przeliczaj gotówkę i porównuj ją z saldem w Managerze. Jeśli się różnią, zapisz płatność (niedobór gotówki) albo wpływ (nadwyżka gotówki) na konto takie jak „Niedobory i nadwyżki kasowe”.

## Karty kredytowe

Karta kredytowa należąca do firmy to konto bankowe z ujemnym saldem. Zakupy są płatnościami z karty, więc saldo maleje. Zwroty i spłata zadłużenia na karcie podnoszą je z powrotem.

1. Dodaj kartę jako konto bankowe. Zaznacz `Credit limit`, aby zapisać limit karty.
2. Każdy zakup zapisuj jako płatność z karty.
3. Spłatę zadłużenia na karcie zapisuj jako przelew między kontami z konta bankowego na kartę.

Jeśli w chwili rozpoczęcia pracy z Managerem na karcie było już zadłużenie, wprowadź jej saldo początkowe jako kwotę ujemną.

Kartę można pokazać w bilansie na dwa sposoby. Oba są poprawne.

| Gdzie widać kartę | Jak | Do czego się przydaje |
|---|---|---|
| Wewnątrz `Cash & cash equivalents`, jako pomniejszenie | Nic nie rób. Tak jest domyślnie | Od razu widać, ile pieniędzy zostanie po spłacie karty |
| Jako zobowiązanie | Utwórz w zobowiązaniach własne konto kontrolne dla kont bankowych, nazwane na przykład „Karty kredytowe”, i wybierz je w polu `Control account` karty. Zobacz [Konta kontrolne](/accountants/control-accounts/) | Osobno widać, co masz, a co masz do spłaty. Lepsze, jeśli nie spłacasz karty w całości co miesiąc |

Na zakładce `Bank and Cash Accounts` saldo karty jest ujemne w obu przypadkach. W zobowiązaniach na zakładce `Summary` to samo saldo jest pokazane jako dodatnia kwota do zapłaty.

## Import wyciągów zamiast wpisywania

Jeśli bank pozwala pobierać wyciągi, możesz je importować i kategoryzować ich pozycje, zamiast ręcznie wprowadzać każdy wpływ i każdą płatność. Zobacz [Import wyciągów bankowych](/banking/import-bank-statements/).

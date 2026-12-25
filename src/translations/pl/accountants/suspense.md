---
title: "Konto „Rachunek zawieszony”"
description: "Czym jest Rachunek zawieszony, co powoduje, że trafiają na niego kwoty, i jak go wyczyścić."
sourceHash: "a7119c5a9774"
---
`Suspense` to konto, na które Manager odkłada kwotę, gdy nie wie, gdzie ona należy. Dzięki niemu można zapisać niedokończoną pracę, a księgi nadal się bilansują.

Konto pojawia się na zakładce `Summary`, pod nagłówkiem `Equity`, tylko wtedy, gdy ma saldo. **W ukończonych księgach nie ma pozycji Rachunek zawieszony.**

Konta `Suspense` nie można utworzyć, przemianować, przenieść ani usunąć i nie ma go w planie kont. Jeśli formularz pokazuje w pustym polu konta szary napis `Suspense`, to właśnie tam trafi kwota, dopóki czegoś nie wybierzesz.

## Skąd biorą się kwoty na Rachunku zawieszonym

| Przyczyna | Jak to naprawić |
|---|---|
| Wiersz wpływu (w Managerze: „Rachunek”), płatności lub faktury nie ma wypełnionego ani pola `Account`, ani pola `Item` | Otwórz dokument i wybierz konto |
| Zaimportowane transakcje bankowe, które nie zostały jeszcze skategoryzowane | Skategoryzuj je: zobacz [Import wyciągów bankowych](/banking/import-bank-statements/) |
| Wiersz używa konta kontrolnego, ale brakuje subkonta, na przykład `Accounts receivable` bez klienta albo `Fixed assets, at cost` bez środka trwałego | Wybierz klienta, dostawcę, środek trwały, pracownika lub inne subkonto |
| Wpis do księgi, w którym suma strony Winien różni się od sumy strony Ma | Popraw wpis |
| Wpływ lub płatność z zaznaczonym polem `Fixed total`, których wiersze nie sumują się do kwoty łącznej | Popraw wiersze albo kwotę łączną |
| Wpływ lub płatność bez wybranego konta bankowego | Wybierz konto |
| Pozycja spoza zapasów, która nie ma ustawionego konta | Ustaw konto w pozycji w `Settings` → `Non-inventory Items` |
| Pozycja odcinka wypłaty, która nie ma ustawionego konta | Ustaw konto w `Settings` → `Payslip Items` |
| Rozliczenie wydatków, w którym nic nie wybrano w polu `Paid by` | Otwórz rozliczenie i wybierz, kto zapłacił |

## Czyszczenie

1. Na zakładce `Summary` kliknij saldo konta `Suspense`.
2. Manager wyświetla każdą transakcję, która się na nie składa.
3. Otwórz każdą z nich przyciskiem `Edit` i uzupełnij ją.

Gdy ostatnia zostanie poprawiona, pozycja znika.

::: warning Nie czyść Rachunku zawieszonego wpisem do księgi
Wpis do księgi, który przenosi saldo gdzie indziej, sprawia, że pozycja znika, a każda wadliwa transakcja zostaje taka, jaka była. Zarówno bilans, jak i rachunek zysków i strat są wtedy błędne, a problemy znacznie trudniej znaleźć. Popraw same transakcje.
:::

::: tip Wiele naraz
Jeśli na Rachunku zawieszonym są dziesiątki transakcji z tego samego powodu, na przykład setki zaimportowanych wierszy z wyciągu, nie poprawiaj ich pojedynczo. Do zaimportowanych wierszy użyj [reguł bankowych](/banking/bank-rules/), a do wszystkiego innego funkcji `Batch Update`. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).
:::

## Czy kiedykolwiek księgować na Rachunek zawieszony celowo?

Czasami, na krótko. Jeśli wpływają pieniądze i nie wiadomo jeszcze, czego dotyczą, zapisanie ich bez konta jest lepsze niż zgadywanie: kwota będzie czekać na koncie `Suspense`, gdzie nie da się o niej zapomnieć. Wróć do niej i popraw ją, gdy już będzie wiadomo.

Nie używaj tego konta jako stałego miejsca na cokolwiek i wyczyść je, zanim przygotujesz raporty do zeznania podatkowego lub dla księgowego.

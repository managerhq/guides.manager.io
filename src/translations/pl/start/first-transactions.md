---
title: "Pierwsze transakcje"
description: "Półgodzinny przewodnik krok po kroku. Dodaj konto bankowe, zapisz płatność i wpływ, wystaw klientowi fakturę, przyjmij zapłatę i odczytaj wynik na zakładce Podsumowanie."
sourceHash: "a1d2e2c4a81c"
---
Ten przewodnik przeprowadza nową, pustą firmę przez czynności, które większość firm wykonuje co tydzień. Jeśli chcesz, użyj firmy testowej: utwórz na ekranie `Businesses` firmę o nazwie „Ćwiczenia” i potem ją usuń. Zobacz [Ćwicz w firmie testowej](/start/practice-business/).

## 1. Włącz zakładki

Kliknij `Customize` i zaznacz `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` oraz `Sales Invoices`. Kliknij `Update`.

## 2. Dodaj konto bankowe

1. Otwórz zakładkę `Bank and Cash Accounts` i kliknij `New Bank or Cash Account`.
2. W polu `Name` wpisz, jak nazywasz to konto, na przykład „Konto firmowe”.
3. Kliknij `Create`.

Konto zaczyna od zera. Jeśli na prawdziwym koncie są już pieniądze, podaje się to Managerowi w `Settings` → `Starting Balances`. Zobacz [Salda początkowe](/accountants/starting-balances/). Na potrzeby tego przewodnika zostaw zero.

Spójrz teraz na zakładkę `Summary`. W grupie `Assets` pojawiła się nowa pozycja: `Cash & cash equivalents`. Manager sam dodał to konto.

## 3. Zapisz pieniądze wniesione przez właściciela

Z pustego konta nie da się nic wydać, więc najpierw zapisz pieniądze właściciela.

1. Włącz zakładkę `Capital Accounts` przyciskiem `Customize`, otwórz ją, kliknij `New Capital Account`, wpisz imię i nazwisko właściciela i kliknij `Create`.
2. Otwórz zakładkę `Receipts` i kliknij `New Receipt`.
3. Ustaw pole `Date`. W polu `Received in` wybierz swoje konto bankowe.
4. W pierwszym wierszu wybierz w polu `Account` pozycję `Capital Accounts`, a następnie wybierz właściciela.
5. Wpisz kwotę 5,000. Kliknij `Create`.

Na ekranie `Summary` pozycja `Cash & cash equivalents` wynosi 5,000.00 i tyle samo wynosi pozycja `Capital Accounts` w grupie `Equity`. Zysk nadal jest równy zero: pieniądze właściciela nie są przychodem.

## 4. Utwórz konto kosztów i zapłać rachunek

Manager nie ma gotowej listy kont przychodów i kosztów. Tworzysz te, których potrzebuje Twoja firma.

1. Przejdź do `Settings` → `Chart of Accounts`.
2. Po stronie `Profit and Loss Statement` kliknij `New Account`.
3. Nazwij konto „Czynsz” i kliknij `Create`. W ten sam sposób utwórz konta „Sprzedaż” i „Materiały biurowe”.

Teraz zapłać czynsz:

1. Otwórz zakładkę `Payments` i kliknij `New Payment`.
2. Ustaw pole `Date` i w polu `Paid from` wybierz konto bankowe.
3. W polu `Payee` wybierz `Other` i wpisz nazwę wynajmującego.
4. W wierszu wybierz w polu `Account` konto `Rent` i wpisz 800.
5. Kliknij `Create`.

Ekran `Summary` pokazuje teraz w kosztach pozycję `Rent` 800.00, stratę netto 800.00 i 4,200.00 w banku.

## 5. Wystaw fakturę klientowi

1. Otwórz zakładkę `Customers`, kliknij `New Customer`, wpisz nazwę i kliknij `Create`.
2. Otwórz zakładkę `Sales Invoices` i kliknij `New Sales Invoice`.
3. Ustaw pole `Issue date` i wybierz klienta w polu `Customer`.
4. W wierszu wypełnij pole `Description`, w polu `Account` wybierz konto `Sales`, w polu `Qty` wpisz 1, a w polu `Unit price` wpisz 1,500.
5. Kliknij `Create`.

Widzisz teraz fakturę tak, jak zobaczy ją klient. Aby ją wysłać, użyj przycisku `Print`, `PDF` lub `Email`.

Sprawdź ekran `Summary`: pozycja `Accounts receivable` wynosi 1,500.00 i pozycja `Sales` wynosi 1,500.00. Masz zysk 700.00, a saldo konta bankowego się nie zmieniło. Sprzedaż liczy się od daty faktury, bez względu na to, czy zapłata już wpłynęła.

Na liście `Sales Invoices` faktura ma w kolumnie `Balance due` kwotę 1,500.00.

## 6. Przyjmij zapłatę

1. Otwórz fakturę przyciskiem `View`.
2. Kliknij `Copy to`, a następnie `New Receipt`.
3. Manager wypełnia klienta, konto `Accounts receivable`, fakturę i kwotę pozostałą do zapłaty. W polu `Received in` wybierz konto bankowe i ustaw pole `Date`.
4. Kliknij `Create`.

Faktura ma teraz status `Paid in full`. Na ekranie `Summary` pozycja `Accounts receivable` wróciła do zera, a w banku jest 5,700.00. Zysk nadal wynosi 700.00, bo zapłata tylko zamieniła jeden składnik aktywów (należność od klienta) na inny (gotówkę).

## 7. Odczytaj wynik

Zakładka `Summary` powinna pokazywać:

| Bilans | | Rachunek zysków i strat | |
|---|--:|---|--:|
| Gotówka i jej ekwiwalenty | 5,700.00 | Sprzedaż | 1,500.00 |
| Rachunki kapitałowe | 5,000.00 | Czynsz | 800.00 |
| Zysk z lat ubiegłych | 700.00 | Zysk (strata) netto | 700.00 |

`Retained earnings` to nazwa, którą Manager nadaje zyskowi zatrzymanemu w firmie. Ta pozycja jest zawsze równa całemu dotychczasowemu zyskowi, dlatego bilans się zgadza: 5,700 aktywów to 5,000 od właściciela plus 700 wypracowanego zysku.

Kliknij dowolną z tych kwot. Każda otwiera transakcje, które się na nią składają.

## Co już wiesz

- Pieniądze przychodzące to **wpływ** (w Managerze: „Rachunek”). Pieniądze wychodzące to **płatność**. Każde z nich wymaga konta bankowego lub kasy oraz konta, które mówi, czego dotyczyły.
- **Faktura sprzedaży** zapisuje przychód w dniu wystawienia oraz dług klienta wobec firmy. **Wpływ** zapisany na koncie `Accounts receivable` rozlicza ten dług.
- Niektóre konta tworzy Manager. Konta przychodów i kosztów tworzysz Ty.
- Ekran `Summary` zawsze pokazuje bieżący stan. Niczego nie trzeba księgować ani zamykać.

## Co dalej

- [Konfiguracja na poważnie](/start/setup-checklist/)
- [Konta bankowe i gotówkowe](/banking/bank-accounts/)
- [Faktury sprzedaży](/sales/sales-invoices/)
- [Rachunkowość w dziesięć minut](/concepts/the-big-picture/), jeśli powyższe pojęcia były dla Ciebie nowe

---
title: "Otrzymywanie zapłaty"
description: "Zarejestruj zapłatę klienta za fakturę. Wpłaty częściowe, jedna wpłata za kilka faktur, zaliczki oraz to, jak Manager sam przypisuje wpłaty do faktur."
sourceHash: "1d26f8855b38"
---
Gdy klient płaci fakturę, rejestrujesz wpływ (Manager nazywa go „Rachunek”). Wpływ trafia na konto `Accounts receivable`, a nie na konto sprzedaży: sprzedaż została już ujęta w chwili wystawienia faktury. Zarejestrowanie jej ponownie jako sprzedaży policzyłoby ją dwa razy.

## Szybki sposób

1. Otwórz fakturę przyciskiem `View`.
2. Kliknij `Copy to` → `New Receipt`.
3. Manager wypełnia klienta, konto, fakturę i kwotę do zapłaty. Ustaw pole `Date`, wybierz konto w polu `Received in` i zmień kwotę, jeśli jest to wpłata częściowa.
4. Kliknij `Create`.

## Dłuższy sposób

Na nowym wpływie:

1. `Paid by`: `Customer`, i wybierz klienta.
2. W wierszu, `Account`: `Accounts receivable`.
3. Pojawiają się dwa dodatkowe pola. `Customer`: wybierz klienta. `Invoice`: wybierz fakturę albo zostaw wartość `Automatic`.
4. Wpisz kwotę.

## Wpływ na księgi

| Konto | Winien | Ma |
|---|--:|--:|
| Gotówka i jej ekwiwalenty (konto bankowe) | 1,100.00 | |
| Należności (klient) | | 1,100.00 |

Na zysk nie ma to wpływu.

## Wpłaty częściowe

Wpisz kwotę rzeczywiście otrzymaną. Faktura zachowuje status `Coming due` lub `Overdue`, a kwota w kolumnie `Balance due` jest mniejsza. Następną wpłatę zarejestruj tak samo.

## Jedna wpłata za kilka faktur

Do wyboru:

- dodaj wiersz dla każdej faktury, każdy z kontem `Accounts receivable`, klientem, fakturą i kwotą przypadającą na tę fakturę; albo
- użyj jednego wiersza, zostaw w polu `Invoice` wartość `Automatic` i pozwól Managerowi rozdzielić pieniądze.

Z raportu `Customer Statements (Unpaid Invoices)` polecenie `Copy to` → `New Receipt` tworzy wpływ z jednym wierszem dla każdej niezapłaconej faktury.

## Automatyczne przypisywanie

Gdy pieniądze zostają zapisane na dobro klienta bez wskazania faktury, Manager przypisuje je za Ciebie:

1. Bierze niezapłacone faktury klienta w kolejności **terminu płatności**, od najwcześniejszego. Faktury z tym samym terminem płatności idą w kolejności numerów.
2. Spłaca pierwszą, a to, co zostało, przenosi na następną.
3. To, co zostaje po zapłaceniu wszystkich faktur, pozostaje na koncie klienta jako nadpłata i jest wykorzystywane przez jego następną fakturę.

Wskazanie faktury w wierszu zastępuje tę regułę dla danej kwoty.

Wypróbuj to. Poniższy klient ma trzy niezapłacone faktury. Wpisz otrzymaną kwotę i zobacz, gdzie trafia. Następnie użyj przycisku „+ Dodaj” u góry, aby wskazać fakturę w wierszu wpływu.

<div data-widget="allocation"></div>

Tak samo przypisywane są noty kredytowe bez wybranej faktury, a po stronie zakupów płatności, które robisz dostawcom.

::: tip Kiedy wskazać fakturę
Zostaw przypisywanie automatyczne, gdy klient po prostu płaci to, co jest winien, od najstarszych faktur. Wskaż fakturę, gdy klient mówi Ci, którą płaci, zwłaszcza jeśli kwestionuje którąś starszą.
:::

## Zaliczki i przedpłaty

Klient płaci, zanim wystawiono fakturę.

1. Zarejestruj wpływ na konto `Accounts receivable` → klient. Nie ma faktury do wybrania.
2. Wartość w kolumnie `Status` klienta zmienia się na `Overpaid`, a jego saldo jest ujemne: jesteś mu winien towar albo zwrot pieniędzy.
3. Gdy wystawisz fakturę, zaliczka zostanie na nią zaliczona automatycznie.

Do tego czasu pieniądze nie są przychodem. Są na Twoim koncie bankowym, ale jesteś je winien klientowi.

Na co uważać:

- **Nie wybieraj pola `Item`** w wierszu zaliczki, nawet jeśli zaliczka dotyczy towaru. Pozycja zarejestrowałaby sprzedaż. Sprzedaż zostanie zarejestrowana później, przez fakturę.
- **Podatek.** Zaliczka zwykle nie ma wybranego pola `Tax Code`, bo niczego jeszcze nie dostarczono. Niektóre organy podatkowe opodatkowują jednak zaliczki w chwili otrzymania. Sprawdź, jaka zasada obowiązuje u Ciebie.
- **Zaliczkę wpłaca ktoś inny.** Ustaw w polu `Paid by` wartość `Other` i wpisz nazwę płacącego. W wierszu z kontem `Accounts receivable` możesz wtedy wybrać dowolnego klienta.
- **Zaliczkę wykorzystuje tylko faktura.** Jeśli później zarejestrujesz sprzedaż jako zwykły wpływ na konto przychodów, zaliczka pozostanie nietknięta na koncie klienta. Wystaw na tę sprzedaż fakturę i zarejestruj na jej poczet wpływ na część, której zaliczka nie pokryła.
- **Klient ma starsze niezapłacone faktury.** Zaliczka zarejestrowana w ten sposób jest zaliczana najpierw na nie, od najwcześniejszego terminu płatności, co może być niezgodne z tym, co uzgodniono. Aby temu zapobiec, trzymaj zaliczkę poza kontem `Accounts receivable`, tak jak opisano poniżej.

### Oddzielne trzymanie zaliczki

Jeśli zaliczka nie może zostać pochłonięta przez inne faktury albo chcesz, aby zaliczki były widoczne w bilansie jako osobna kwota, trzymaj ją na [koncie specjalnym](/assets/special-accounts/).

1. Utwórz konto specjalne na zaliczkę klienta, w koncie kontrolnym w zobowiązaniach, na przykład „Otrzymane zaliczki od klientów”.
2. Zarejestruj wpływ na to konto specjalne zamiast na konto `Accounts receivable`. Faktury klienta pozostają niezapłacone, a konto specjalne pokazuje, ile u siebie trzymasz.
3. Gdy fakturujesz zlecenie, dodaj do faktury wiersz na to samo konto specjalne z zaliczką jako kwotą ujemną. Suma faktury to tyle, ile klient ma jeszcze zapłacić, a konto specjalne wraca do zera.

::: example
Klient z dwiema niezapłaconymi fakturami wpłaca 5,000 jako zaliczkę na nowe zamówienie. Gdyby zarejestrować tę kwotę na koncie `Accounts receivable`, spłaciłaby dwie stare faktury. Zarejestrowana na koncie specjalnym zostawia stare faktury do zapłaty. Zamówienie jest później fakturowane na 12,000 z drugim wierszem −5,000 na konto specjalne, więc faktura opiewa na 7,000 do zapłaty.
:::

Jest to opcjonalne. Większości firm wystarcza prosty sposób opisany wyżej.

## Nadpłaty

Jeśli klient płaci więcej, niż jest winien, zarejestruj to, co otrzymano. Nadwyżka pozostaje jako nadpłata na jego koncie. Zostaw ją na następną fakturę albo [zwróć ją](/sales/credit-notes/).

## Gdy przypisanie Cię zaskakuje

### Nowa faktura jest już częściowo zapłacona

Tworzysz fakturę, a kwota w kolumnie `Balance due` od razu jest niższa niż jej suma. Klient miał nadpłatę na koncie i Manager ją wykorzystał. Zwykle tak właśnie ma być: nie należy żądać od klienta pieniędzy, które już masz.

Jeśli nie spodziewasz się nadpłaty, ustal, skąd się wzięła:

1. Kliknij kwotę w kolumnie `Balance due` faktury. Lista pokazuje, który wpływ lub która nota kredytowa zostały na nią zaliczone.
2. Aby zobaczyć pełny obraz, kliknij kwotę `Accounts receivable` klienta na zakładce `Customers` albo utwórz dla niego raport `Customer Statements (Transactions)`.

Najczęstsze przyczyny:

| Przyczyna | Rozwiązanie |
|---|---|
| Klient naprawdę nadpłacił albo zapłacił z góry | Nic. Tak ma być |
| Wpływ zarejestrowano na niewłaściwego klienta | Edytuj wpływ i wybierz właściwego klienta |
| Wpływ lub nota kredytowa przeznaczone dla jednej faktury zostały z wartością `Automatic`, a ta faktura nie była najstarsza | Edytuj dokument i wybierz fakturę |

### Faktura pokazuje status `Overpaid`

Na fakturę zaliczono więcej, niż wynosi jej suma, więc kwota w kolumnie `Balance due` jest ujemna. Kliknij kwotę `Balance due`, aby zobaczyć wszystko, co na nią zaliczono, a potem edytuj błędną transakcję.

| Przyczyna | Rozwiązanie |
|---|---|
| Klient zapłacił więcej, niż wynosi faktura | Edytuj wpływ i podziel go na dwa wiersze: kwotę faktury z wybraną fakturą oraz resztę z polem `Invoice` pozostawionym na `Automatic`. Reszta trafi na inne niezapłacone faktury klienta albo pozostanie jako nadpłata |
| Wpływ wskazuje niewłaściwą fakturę | Edytuj wpływ i wybierz właściwą |
| Nota kredytowa wskazuje fakturę, która była już zapłacona | Saldo klienta jest prawidłowe. Aby kwota noty mogła przejść na inne faktury, edytuj notę kredytową i wyczyść pole `Sales Invoice` |
| Na jednym wpływie wskazano jedną fakturę, a klientowi chodziło o inną | Zobacz przykład |

::: example Wskazanie niewłaściwej faktury
Klient ma dwie niezapłacone faktury: starszą na 5,000 i nowszą na 150.

1. Płaci 150, nie mówiąc, za co. Rejestrujesz wpłatę na poczet starszej faktury, która pokazuje teraz 4,850 do zapłaty.
2. Płaci 5,000 i mówi, że to za starszą fakturę. Tak to rejestrujesz.

Starsza faktura ma teraz status `Overpaid` z nadpłatą 150, a nowsza nadal pokazuje 150 do zapłaty, chociaż klient nie jest nic winien. Błędem był pierwszy wpływ. Edytuj go i wyczyść pole `Invoice`. Manager przenosi 150 na fakturę, która wciąż ich potrzebuje, i obie pokazują `Paid in full`.
:::

Faktura ze statusem `Overpaid` nie oznacza, że łączne saldo klienta jest błędne. Kwota `Accounts receivable` klienta jest w obu przypadkach taka sama. Oznacza to, że pieniądze są przypisane do niewłaściwego dokumentu. Uporządkuj takie przypadki, zanim wyślesz wyciągi.

## Zapłata inaczej niż pieniędzmi

| Sytuacja | Jak ją zarejestrować |
|---|---|
| Klient zwrócił towar albo uzgodniono obniżkę | [Nota kredytowa](/sales/credit-notes/) |
| Klient potrącił podatek z płatności | [Podatek u źródła](/tax/withholding-tax/) |
| Tej samej stronie jesteś winien pieniądze jako dostawcy i uzgadniacie kompensatę | Wpis do księgi: Winien `Accounts payable` → dostawca, Ma `Accounts receivable` → klient |
| Dług nigdy nie zostanie zapłacony | Odpisz go: zobacz [Wpisy do księgi](/accountants/journal-entries/) |
| Bank potrącił z wpłaty opłatę | Dwa wiersze na wpływie: `Accounts receivable` na pełną kwotę faktury oraz ujemny wiersz na konto kosztów opłat bankowych na kwotę opłaty |

## Wpłaty, które pojawiają się w imporcie bankowym

Gdy importujesz wyciąg bankowy, wpłata klienta pojawia się jako wpływ bez kategorii. Przypisz go do `Accounts receivable` → klient. Dla klientów, którzy płacą regularnie, może to robić [reguła bankowa](/banking/bank-rules/).

## Sprawdzanie, kto zapłacił

- Zakładka `Sales Invoices`: sortuj według kolumny `Status` lub `Days overdue`.
- Zakładka `Customers`: kolumna `Accounts receivable`.
- `Reports` → `Aged Receivables`.

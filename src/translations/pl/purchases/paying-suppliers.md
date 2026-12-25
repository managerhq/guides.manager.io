---
title: "Płacenie dostawcom"
description: "Rejestruj zapłatę faktur dostawców, płatności częściowe, zaliczki i kompensaty."
sourceHash: "f6985db32757"
---
Gdy płacisz fakturę dostawcy, rejestrujesz płatność na konto `Accounts payable`. Koszt został ujęty przy wprowadzaniu faktury zakupowej, więc płatność nie może trafić drugi raz na konto kosztów.

## Szybki sposób

1. Otwórz fakturę zakupową przyciskiem `View`.
2. Kliknij `Copy to` → `New Payment`.
3. Manager wypełni dostawcę, konto, fakturę i kwotę do zapłaty. Ustaw pole `Date` i wybierz konto w polu `Paid from`.
4. Kliknij `Create`.

## Dłuższy sposób

W nowej płatności:

1. `Payee`: `Supplier`, a następnie wybierz dostawcę.
2. W wierszu, w polu `Account`: `Accounts payable`. Potem wybierz wartości w polach `Supplier` oraz `Invoice` albo zostaw w tym drugim `Automatic`.
3. Wpisz kwotę.

## Jak to działa

| Konto | Winien | Ma |
|---|--:|--:|
| Zobowiązania (dostawca) | 550.00 | |
| Gotówka i jej ekwiwalenty (konto bankowe) | | 550.00 |

## Kilka faktur w jednej płatności

Dodaj osobny wiersz dla każdej faktury albo użyj jednego wiersza z polem `Invoice` ustawionym na `Automatic`. Automatyczne dopasowanie działa tak samo jak u klientów: pieniądze trafiają na niezapłacone faktury dostawcy w kolejności terminów płatności. Regułę i przykład do wypróbowania znajdziesz w przewodniku [Otrzymywanie zapłaty](/sales/getting-paid/).

Aby zapłacić jednemu dostawcy cały swój dług, z wyszczególnieniem każdej faktury: otwórz `Reports` → `Supplier Statements (Unpaid Invoices)`, wyświetl zestawienie dostawcy i kliknij `Copy to` → `New Payment`. Płatność ma po jednym wierszu dla każdej niezapłaconej faktury. Usuń wiersze faktur, których nie płacisz, wybierz konto w polu `Paid from` i kliknij `Create`.

## Płatności częściowe

Wpisz kwotę, która została zapłacona. Reszta pozostaje na fakturze w kolumnie `Balance due`.

## Płacenie z góry

Niektórzy dostawcy chcą zaliczki przed dostawą.

1. Zarejestruj płatność na konto `Accounts payable` → dostawca, bez faktury.
2. Status dostawcy zmieni się na `Overpaid`: jest Ci winien towar albo pieniądze.
3. Gdy przyjdzie jego faktura i ją wprowadzisz, zaliczka zostanie z nią rozliczona automatycznie.

Przy zaliczce:

- Nie wybieraj nic w polu `Item`, nawet jeśli zaliczka dotyczy towaru. Nic jeszcze nie zostało kupione. Towar rejestruje faktura zakupowa.
- Zostaw pole `Tax Code` puste, chyba że Twoje przepisy podatkowe opodatkowują samą zaliczkę. W razie wątpliwości zapytaj księgowego.

Tak samo można potraktować zadatek za hotel, przedpłatę dla dostawcy mediów albo kaucję wpłaconą przez najemcę wynajmującemu, o ile dostawca wystawi Ci później fakturę. Zaliczkę wykorzystuje tylko faktura zakupowa. Zwykła płatność na konto kosztów zostawia ją nietkniętą.

## Rabaty za wcześniejszą płatność

Dostawca oferuje 5% rabatu przy zapłacie w ciągu 10 dni. Korzystasz z tego. Rabat jest obniżką ceny i trzeba o nim poinformować Managera, bo inaczej 5% faktury pozostanie niezapłacone.

Rachunek na 300.00 plus 10% podatku to 330.00. Płacisz 313.50. Rabat wynosi 16.50.

**Z notą debetową.** Wprowadź dla dostawcy [notę debetową](/purchases/debit-notes/), wybierając fakturę w polu `Purchase Invoice`:

- Wiersz: to samo konto kosztów co na fakturze albo osobne konto, na przykład „Otrzymane rabaty”, jeśli chcesz widzieć, ile oszczędzasz. `Unit price` 16.50, ten sam `Tax Code` i zaznaczone pole `Amounts are tax inclusive`.

Saldo faktury spada do 313.50. Zapłać tę kwotę.

| Konto | Winien | Ma |
|---|--:|--:|
| Zobowiązania (dostawca) | 16.50 | |
| Konto kosztów | | 15.00 |
| Zobowiązania podatkowe | | 1.50 |

**Bez noty debetowej.** Umieść rabat w samej płatności, jako drugi wiersz z kwotą ujemną:

| Wiersz | Konto | Kod podatkowy | Kwota |
|---|---|---|--:|
| 1 | `Accounts payable` → dostawca → faktura | | 330.00 |
| 2 | Konto kosztów | 10% | −16.50 |

Płatność wynosi łącznie 313.50, faktura jest zapłacona w całości, a księgowania są takie same.

Jeśli faktura miała wiersze z różnymi stawkami podatku, użyj osobnego wiersza rabatu dla każdej stawki.

::: warning Czy rabat zmniejsza podatek?
W większości krajów rabat za wcześniejszą płatność obniża cenę, a więc obniża też podatek, który możesz odliczyć, tak jak powyżej. W niektórych tak nie jest. Wtedy nie podawaj kodu podatkowego w wierszu rabatu. Sprawdź przepisy obowiązujące u Ciebie.
:::

## Dostawca zmniejsza Twój dług

Jeśli dostawca obniża kwotę Twojego długu, wprowadź [notę debetową](/purchases/debit-notes/). Jeśli odsyła pieniądze, zarejestruj wpływ (w Managerze nazywa się on „Rachunek”) od dostawcy na konto `Accounts payable`.

## Kompensata z saldem klienta

Gdy ten sam kontrahent jest zarazem klientem i dostawcą i uzgodnicie wzajemne potrącenie obu sald, użyj wpisu do księgi:

| Konto | Winien | Ma |
|---|--:|--:|
| Zobowiązania → dostawca | 300.00 | |
| Należności → klient | | 300.00 |

## Planowanie płatności

`Reports` → `Aged Payables` pokazuje niezapłacone faktury według wieku. Na zakładce `Purchase Invoices` posortuj listę według kolumny `Due date` albo `Days overdue`.

## Płatności, które przychodzą w imporcie bankowym

Jeśli płacisz przez bankowość internetową i importujesz wyciąg, płatność pojawia się bez kategorii. Przypisz ją do `Accounts payable` → dostawca. Dla dostawców, którym płacisz regularnie, może to robić [reguła bankowa](/banking/bank-rules/).

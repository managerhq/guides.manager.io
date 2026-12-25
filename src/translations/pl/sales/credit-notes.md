---
title: "Noty kredytowe i zwroty pieniędzy"
description: "Zmniejsz to, co klient jest winien, z powodu zwrotu towaru, błędu lub rabatu, i oddaj pieniądze."
sourceHash: "d6652e82c708"
---
Nota kredytowa jest odwrotnością faktury. Zmniejsza to, co klient jest Ci winien, i o tę samą kwotę zmniejsza Twój przychód. Wystaw ją, gdy:

- klient zwraca towar,
- policzono za dużo,
- uzgadniasz rabat już po wystawieniu faktury, lub
- faktura nie powinna była zostać wystawiona, a klient już ją ma.

Włącz zakładkę `Credit Notes` za pomocą opcji `Customize`.

## Tworzenie noty kredytowej

Najszybciej zrobisz to z faktury: otwórz ją i wybierz `Copy to` → `New Credit Note`. Manager kopiuje klienta i wiersze oraz łączy notę kredytową z fakturą. Usuń wiersze, których korekta nie dotyczy, i popraw ilości lub ceny.

Możesz też kliknąć `New Credit Note` na zakładce `Credit Notes`.

| Pole | Co wpisać |
|---|---|
| `Issue date` | Datę korekty |
| `Reference` | Numer noty kredytowej |
| `Customer` | Klienta, którego dotyczy korekta |
| `Sales Invoice` | Fakturę, do której nota się odnosi. Zostaw wartość `Automatic`, aby Manager zaliczył notę na poczet najstarszych faktur klienta |
| Wiersze | To, co jest korygowane: ta sama pozycja lub konto, ilość i cena co na fakturze |
| `Amounts are tax inclusive` | Tak jak na fakturze |
| `Also acts as delivery note` | Dla zwracanych pozycji zapasów: towar wraca do magazynu razem z tą notą kredytową |

Ilości i kwoty wpisuj jako liczby dodatnie. Nota kredytowa sama w sobie oznacza „minus”.

::: tip Obniżka ceny bez zwrotu towaru
Jeśli obniżasz cenę pozycji zapasów, a klient zatrzymuje towar, zostaw w tym wierszu puste pole `Qty`, a kwotę obniżki wpisz w polu `Unit price`. Bez ilości nota kredytowa zmniejsza przychód i nie rusza stanu magazynu.
:::

Jeśli używasz listów przewozowych i nie zaznaczasz pola `Also acts as delivery note`, zarejestruj powrót towaru [listem przewozowym](/sales/delivery-notes/) z ujemną wartością w polu `Qty`.

## Jak to działa

Nota kredytowa na 200 plus 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Sprzedaż | 200.00 | |
| Zobowiązania podatkowe | 20.00 | |
| Należności (klient) | | 220.00 |

- Jeśli faktura jest niezapłacona, kwota do zapłaty spada o 220.
- Jeśli faktura była już zapłacona, klient ma teraz na swoim koncie nadpłatę 220. Jego status zmienia się na `Overpaid`.

W przypadku pozycji zapasów zwrócony towar wraca na konto `Inventory on hand`, a koszt własny sprzedaży zostaje wycofany.

## Zwrot pieniędzy

Jeśli klient ma nadpłatę i woli dostać pieniądze z powrotem, niż zostawić ją na przyszłość, zarejestruj płatność:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, i wybierz klienta.
3. Wiersz: `Account` `Accounts receivable`, potem klient. Kwota: zwracana suma.
4. `Create`.

Saldo klienta wraca do zera. Kwotę wpisz jako liczbę dodatnią. Jeśli zwrot dotyczy jednej faktury, wybierz ją w polu `Invoice`; w przeciwnym razie zostaw wartość `Automatic`.

::: warning Płatność tylko przesuwa pieniądze
Zwrot zaksięgowany jako płatność na konto `Accounts receivable` nie zmniejsza Twojego przychodu ani podatku i nie przywraca towaru do magazynu. To robi nota kredytowa. Jeśli klientowi należy się zwrot pieniędzy z powodu zwrotu towaru albo zawyżonej ceny, najpierw wystaw notę kredytową, a potem wypłać nadpłatę, która dzięki niej powstała.
:::

## Zwrot pieniędzy za sprzedaż gotówkową

Sprzedaż zarejestrowana wpływem (Manager nazywa go „Rachunek”) bez faktury nigdy nie przeszła przez konto `Accounts receivable`, więc nota kredytowa nie ma czego zmniejszyć. Wycofaj sprzedaż tak, jak ją zarejestrowano: wpływem, z liczbami ujemnymi.

1. Otwórz pierwotny wpływ i kliknij `Clone` albo zacznij od `New Receipt`.
2. Zostaw po jednym wierszu dla każdej rzeczy, za którą zwracasz pieniądze, z tym samym polem `Item` lub `Account` i tym samym polem `Tax Code` co przy sprzedaży.
3. Dla towaru, który wraca, wpisz ujemną wartość w polu `Qty`. Jeśli nie ma kolumny `Qty`, zaznacz `Column` → `Qty`. Przy obniżce ceny bez zwrotu towaru zostaw pole `Qty` puste, a kwotę wpisz jako liczbę ujemną.
4. `Create`. Wpływ ma ujemną sumę: pieniądze wychodzą z konta bankowego, a przychód i podatek maleją.

::: warning Nie zwracaj pieniędzy za sprzedane pozycje płatnością
Na płatności pozycja zapasów oznacza, że ją kupujesz. Zwrot wprowadzony w ten sposób jest traktowany jak zakup: nie wycofuje sprzedaży ani jej kosztu i zmienia średni koszt pozycji. Wpływ z ujemną ilością jest traktowany jak sprzedaż w odwrotną stronę. Towar wraca na konto `Inventory on hand`, a koszt własny sprzedaży zostaje cofnięty.
:::

Jeśli kupujący za gotówkę jest też założony jako klient i zamiast pieniędzy woli mieć nadpłatę na swoim koncie, możesz wystawić notę kredytową.

## Co wybrać

| Sytuacja | Co zrobić |
|---|---|
| Na fakturze jest błąd i nie została jeszcze wysłana | Edytuj fakturę |
| Faktura została wysłana i część trzeba wycofać | Nota kredytowa na tę część |
| Faktura została wysłana i jest całkowicie błędna | Nota kredytowa na całą kwotę, a potem nowa, poprawna faktura |
| Zwracasz pieniądze za sprzedaż gotówkową bez faktury | Ujemny wpływ. Zobacz [Zwrot pieniędzy za sprzedaż gotówkową](#refunding-a-cash-sale) |
| Klient przez pomyłkę zapłacił za dużo | Bez noty kredytowej. Nadpłata już jest na koncie klienta. Zwróć ją płatnością albo zostaw na następną fakturę |
| Klient nigdy nie zapłaci | Nota kredytowa, jeśli przepisy podatkowe pozwalają Ci odzyskać podatek; w przeciwnym razie [wpis do księgi](/accountants/journal-entries/) odpisujący należność nieściągalną |

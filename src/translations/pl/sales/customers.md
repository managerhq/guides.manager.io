---
title: "Klienci"
description: "Dodaj osoby i firmy, którym sprzedajesz z odroczonym terminem płatności, sprawdź, ile każda z nich jest winna, i wysyłaj wyciągi."
sourceHash: "810b109ce1fd"
---
Klient w Managerze to ktoś, komu wystawiasz faktury i kto płaci później. Dla kogoś, kto płaci od ręki, nie trzeba zakładać klienta: zarejestruj [wpływ](/banking/receipts-and-payments/) (Manager nazywa go „Rachunek”) i wpisz nazwę płacącego.

Włącz zakładkę `Customers` za pomocą opcji `Customize`.

## Dodawanie klienta

Otwórz zakładkę `Customers`, kliknij `New Customer`, wypełnij formularz i kliknij `Create`.

| Pole | Do czego służy |
|---|---|
| `Name` | Nazwa klienta drukowana na dokumentach |
| `Code` | Opcjonalny. Wybierając klienta, możesz wpisać kod zamiast nazwy |
| `Credit limit` | Najwyższa kwota, jaką klient może być Ci winien. Manager pokazuje, ile kredytu jeszcze zostało. Nie blokuje wystawiania faktur ponad limit |
| `Currency` | Widoczne, jeśli używasz walut obcych. Każda oferta, zlecenie, faktura i nota kredytowa dla tego klienta jest wtedy w tej walucie |
| `Billing address` | Wstawiane automatycznie do ofert, zleceń, faktur i not kredytowych |
| `Delivery address` | Wstawiane do listów przewozowych. Widoczne, jeśli używasz zakładki `Delivery Notes` |
| `Email` | Używany, gdy wysyłasz klientowi dokument e-mailem |
| `Division` | Widoczne, jeśli używasz działów |
| `Control account` | Widoczne, jeśli utworzono własne konta kontrolne dla klientów |
| `Autofill` → `Sales Invoice` → `Due date` | Twoje warunki płatności dla tego klienta, na przykład `Net` 30 `Days`. Nowe faktury dla klienta mają te warunki wpisane od razu |
| `Autofill` → `Billable Time` → `Hourly rate` | Widoczne, jeśli używasz czasu rozliczeniowego |
| `Inactive` | Ukrywa klienta na listach. Historia zostaje zachowana |

::: tip Do czego przydają się kody
Pole `Code` pozwala odróżnić dwóch klientów o tej samej nazwie. Dzięki niemu możesz też założyć każdy dział lub oddział jednego dużego klienta jako osobnego klienta, z własnymi fakturami i własnym saldem.
:::

Jeśli chcesz przechowywać o kliencie coś jeszcze, na przykład trasę dostaw albo region sprzedaży, dodaj [pole niestandardowe](/customize/custom-fields/).

Nowy klient nie jest nic winien. Jeśli klient miał wobec Ciebie dług już w chwili, gdy zaczynasz pracę z Managerem, wprowadź jego niezapłacone faktury: zobacz [Salda początkowe](/accountants/starting-balances/).

## Usuwanie klienta

Klienta można usunąć tylko wtedy, gdy nic się do niego nie odwołuje: kliknij `Edit`, a potem `Delete`. Gdy klient ma już faktury lub inne transakcje, Manager odmawia i pokazuje, co się do niego odwołuje. Zaznacz wtedy pole `Inactive`. Odznacz je, jeśli klient wróci.

## Czytanie listy

Kolumny wybierzesz przyciskiem `Edit columns`. Najbardziej przydatne:

| Kolumna | Znaczenie |
|---|---|
| `Accounts receivable` | Ile klient jest Ci teraz winien, w jego walucie. Kliknij, aby zobaczyć transakcje składające się na tę kwotę |
| `Status` | `Paid`, gdy saldo wynosi zero, `Unpaid`, gdy klient jest winien Tobie, `Overpaid`, gdy Ty jesteś winien klientowi |
| `Available credit` | `Credit limit` minus `Accounts receivable`. Puste, jeśli nie ustawiono limitu |
| `Uninvoiced` | Czas rozliczeniowy i koszty do refakturowania dla klienta, których jeszcze nie zafakturowano. Kliknij, aby wystawić na nie fakturę |
| `Qty to deliver` | Towary zafakturowane klientowi, ale jeszcze niedostarczone |
| `Qty to invoice` | Towary dostarczone klientowi, ale jeszcze niezafakturowane |
| `Withholding tax receivable` | Podatek, który klient potrącił z płatności i na który nie masz jeszcze zaświadczenia |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Ile dokumentów danego rodzaju ma klient. Kliknij liczbę, aby je zobaczyć |

Suma kolumny `Accounts receivable` to pozycja `Accounts receivable` w Twoim bilansie.

## Klient z nadpłatą

Status `Overpaid` i ujemna kwota w kolumnie `Accounts receivable` oznaczają, że to Ty jesteś winien klientowi. Dzieje się tak, gdy:

- klient wpłacił zaliczkę, zanim wystawiono fakturę,
- zapłacił dwa razy albo za dużo, lub
- wystawiono notę kredytową po tym, jak zapłacił.

Nadpłata zostanie automatycznie zaliczona na poczet następnej faktury klienta. Jeśli zamiast tego chcesz oddać pieniądze, zobacz [Noty kredytowe i zwroty pieniędzy](/sales/credit-notes/).

## Wyciągi

Wyciąg to zestawienie wysyłane klientowi, aby przypomnieć mu, ile jest winien. Są dwa rodzaje, oba na zakładce `Reports`:

| Raport | Pokazuje | Kiedy używać |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Każdą niezapłaconą fakturę z terminem płatności i kwotą do zapłaty | Aby upomnieć się o zapłatę |
| `Customer Statements (Transactions)` | Każdą fakturę, notę kredytową i płatność w danym okresie, z saldem narastającym | Gdy klient chce uzgodnić swoje zapisy z Twoimi |

Kliknij raport, potem `New Report`, wybierz klienta i daty, a następnie kliknij `Create`. Gotowy wyciąg możesz wydrukować (`Print`), zapisać jako `PDF` albo wysłać e-mailem (`Email`).

Wyciąg nie wpływa na Twoje księgi. Na wyciągu transakcji faktury są obciążeniami (klient jest winien więcej), a płatności uznaniami (klient jest winien mniej).

::: note Sprzedaży za gotówkę nie ma na wyciągach
Wyciąg pokazuje to, co przeszło przez saldo `Accounts receivable` klienta. Sprzedaż zarejestrowana wyłącznie jako wpływ na konto przychodów nigdy tego salda nie dotknęła, więc się na nim nie pojawia, nawet jeśli w polu `Paid by` wybrano klienta.
:::

## Kto jest Ci winien i jak długo zalega

Raport `Reports` → `Aged Receivables` pokazuje niezapłacone faktury według tego, jak długo są po terminie. Zaglądaj do niego co tydzień. Zobacz [Wszystkie raporty](/reports/all-reports/).

## Portal klienta

W wersji serwerowej i chmurowej możesz pozwolić klientowi oglądać jego własne dokumenty przez internet.

### Zakładanie portalu

Przejdź do `Settings` → `Customer Portals`, kliknij `New Customer Portal`, wybierz klienta i zaznacz, co może widzieć: oferty, zlecenia sprzedaży, faktury sprzedaży, noty kredytowe, listy przewozowe.

### Udostępnianie portalu klientowi

Nie ma nazwy użytkownika ani hasła. Portal to adres internetowy zawierający długi losowy identyfikator i każdy, kto zna ten adres, może go otworzyć.

1. W `Settings` → `Customer Portals` kliknij `View` przy portalu.
2. W polu `Customer Portal` widać odnośnik `Go to Customer Portal`. Skopiuj adres tego odnośnika.
3. Wyślij adres klientowi.

### Co widzi klient

- Stronę `Summary` z jego nazwą, adresem do faktury, adresem dostawy i adresem e-mail, tak jak są zapisane u Ciebie.
- Listę dla każdego rodzaju dokumentów, który zaznaczono. Lista faktur pokazuje dla każdej faktury sumę, kwotę do zapłaty i to, czy jest zapłacona.
- Każdy dokument można otworzyć i wydrukować.

Portal jest tylko do odczytu. Klient nie może niczego zmienić i nie widzi wpływów, wyciągów ani raportów. Portal czyta Twoje bieżące dane, więc nowa lub zmieniona faktura pojawi się, gdy klient zajrzy do niego następnym razem.

### Warto wiedzieć

- Przeglądarka klienta musi mieć dostęp do Twojego Managera. W wersji w chmurze tak jest zawsze. W wersji serwerowej Twój serwer musi być dostępny z internetu. W wersji desktopowej odnośnik otwiera się tylko na Twoim komputerze.
- Aby zmienić to, co widzi klient, edytuj portal i zaznacz lub odznacz rodzaje dokumentów.
- Aby zamknąć portal, edytuj go i kliknij `Delete`. Adres natychmiast przestaje działać.

::: warning Traktuj odnośnik jak klucz
Każdy, kto zdobędzie adres, zobaczy te same dokumenty razem z Twoimi cenami. Adresu nie da się odgadnąć, ale można go przesłać dalej. Zaznaczaj tylko te rodzaje dokumentów, których klient potrzebuje, i usuń portal, jeśli adres trafi w niepowołane ręce.
:::

## Dostawca, który jest też klientem

Załóż go raz w każdej z zakładek. Na ekranie `View` klienta polecenie `Copy to` → `New Supplier` przenosi jego dane. Oba salda są prowadzone osobno. Jak skompensować jedno z drugim, opisuje [Płacenie dostawcom](/purchases/paying-suppliers/).

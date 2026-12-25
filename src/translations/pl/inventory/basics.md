---
title: "Podstawy zapasów"
description: "Czym jest pozycja zapasów, jak ją utworzyć i co się dzieje, gdy ją kupujesz i sprzedajesz."
sourceHash: "8b1343ea0c40"
---
Pozycja zapasów to coś fizycznego, co kupujesz lub wytwarzasz, przechowujesz i sprzedajesz. Manager śledzi dla niej dwie rzeczy: **ile sztuk** masz i **ile Cię one kosztowały**.

Korzystaj z pozycji zapasów, gdy chcesz znać ilości albo zysk na każdym produkcie. Jeśli sprzedajesz wyłącznie usługi albo kupujesz towary i od razu je zużywasz, nie są Ci potrzebne. Dla usług i opłat, które fakturujesz wielokrotnie, używaj pozycji nieinwentaryzowanych: zobacz [Faktury sprzedaży](/sales/sales-invoices/).

## Cała idea w jednym akapicie

Zakup towaru nie jest kosztem. Zamieniasz pieniądze na towar, a towar jest wykazywany w bilansie na koncie `Inventory on hand`. Gdy sprzedajesz pozycję, dzieją się dwie rzeczy: cena sprzedaży jest przychodem (`Inventory - sales`), a koszt tej pozycji przechodzi z konta `Inventory on hand` w koszty (`Inventory - cost`). Różnica to Twój zysk brutto ze sprzedaży.

## Utwórz pozycję

Włącz zakładkę `Inventory Items` za pomocą przycisku `Customize`. Otwórz ją i kliknij `New Inventory Item`.

| Pole | Do czego służy |
|---|---|
| `Item code` | Opcjonalne. Kod magazynowy lub SKU. Wyświetlany w postaci „kod - nazwa”. Nie wpisuj tu numerów seryjnych: każda sztuka stałaby się osobną pozycją |
| `Item name` | Nazwa pozycji na dokumentach |
| `Unit Name` | Opcjonalne: sztuka, karton, kg, metr. Drukowane po ilościach. Pozycja ma jedną jednostkę, więc kupuj ją, sprzedawaj i licz w tej jednostce |
| `Valuation method` | Etykieta informująca o stosowanej metodzie. O tym, jak Manager oblicza koszt, przeczytasz w przewodniku [Wycena zapasów](/inventory/costing/) |
| `Division` | Jeśli korzystasz z działów |
| `Control account` | Jeśli masz własne konta kontrolne dla zapasów |
| `Reorder point` | Zaznacz, aby ustawić pole `Qty desired`: poziom, który chcesz utrzymywać. Manager podpowie wtedy, ile zamówić |
| `Custom income account` | Zaznacz, aby sprzedaż tej pozycji trafiała na inne konto niż `Inventory - sales` |
| `Custom expense account` | Zaznacz, aby koszt własny jej sprzedaży trafiał na inne konto niż `Inventory - cost` |
| `Autofill` → `Line description` | Tekst wstawiany w wierszu po wybraniu pozycji |
| `Autofill` → `Purchases` → `Unit price` | Twoja zwykła cena zakupu |
| `Autofill` → `Sales` → `Unit price` | Twoja zwykła cena sprzedaży |
| `Autofill` → `Tax Code` | Kod podatkowy wstawiany w wierszu |
| `Hide item name on printed documents` | Drukowany jest tylko kod |
| `Inactive` | Ukrywa pozycję, której już nie sprzedajesz |

Późniejsza zmiana cen lub tekstu autowypełniania dotyczy tylko nowych dokumentów. Dokumenty już wprowadzone zachowują swoje kwoty.

Nowa pozycja nie ma żadnej ilości. Dla towaru, który już masz, wprowadź saldo początkowe: zobacz [Salda początkowe](/accountants/starting-balances/).

Gdy dodasz pierwszą pozycję, w planie kont pojawią się cztery konta:

| Konto | Rodzaj | Co zawiera |
|---|---|---|
| `Inventory on hand` | Aktywa | Koszt towaru, którego jesteś właścicielem |
| `Inventory - sales` | Przychody | Sprzedaż pozycji zapasów |
| `Inventory - cost` | Koszty | Koszt sprzedanych pozycji |
| `Negative inventory clearing` | Aktywa | Zwykle puste. Zobacz [Problemy z zapasami](/inventory/troubleshooting/) |

## Kup towar

Wybierz pozycję w wierszu faktury zakupowej (albo płatności, jeśli płacisz od ręki). Wpisz ilość i cenę, którą płacisz.

Zakup 10 sztuk po 5.00:

| Konto | Winien | Ma |
|---|--:|--:|
| Stan magazynu | 50.00 | |
| Zobowiązania | | 50.00 |

Na razie nie ma żadnego kosztu.

## Sprzedaj towar

Wybierz pozycję w wierszu faktury sprzedaży (albo wpływu, w Managerze: „Rachunek”, przy sprzedaży za gotówkę). Wpisz ilość i cenę sprzedaży.

Sprzedaż 4 sztuk po 12.00, które kosztowały po 5.00:

| Konto | Winien | Ma |
|---|--:|--:|
| Należności | 48.00 | |
| Inwentarz - obroty ze sprzedaży | | 48.00 |
| Inwentarz - koszt | 20.00 | |
| Stan magazynu | | 20.00 |

Zysk brutto ze sprzedaży: 28.00. Drugiej pary wierszy nigdy nie wpisujesz. Manager dodaje je sam na podstawie kosztu jednostkowego pozycji z dnia sprzedaży.

::: warning Dwie rzeczy, o które musisz zadbać, żeby to działało
**1. Informuj Managera, kiedy towar fizycznie przychodzi i wychodzi.** Faktura zmienia właściciela towaru. Nie stawia go na Twojej półce ani z niej nie zdejmuje, chyba że zaznaczysz pole `Also acts as goods receipt` (faktury zakupowe) lub `Also acts as delivery note` (faktury sprzedaży) albo wprowadzisz osobne dokumenty odbioru towaru i listy przewozowe. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

**2. Dbaj o aktualność kosztów jednostkowych.** Koszt własny sprzedaży bierze się z kosztu jednostkowego pozycji, a koszty jednostkowe są aktualizowane, gdy uruchamiasz funkcję `Inventory Cost Correction`. Jeśli pozycja nie ma kosztu jednostkowego, jej sprzedaż jest księgowana z kosztem równym zero. Zobacz [Wycena zapasów](/inventory/costing/).
:::

## Zwroty i wymiany

Towar zwrócony przez klienta, któremu wystawiono fakturę, ewidencjonuje się [notą kredytową](/sales/credit-notes/). Towar odsyłany dostawcy, który wystawił Ci fakturę, ewidencjonuje się [notą debetową](/purchases/debit-notes/).

Gdy nie ma faktury, bo za towar zapłacono od ręki, wymianę możesz zapisać w jednym dokumencie. Każdej pozycji daj osobny wiersz, a dla pozycji zwracanej wpisz ilość **ujemną**.

| Kto | Dokument | Ilość dodatnia | Ilość ujemna |
|---|---|---|---|
| Klient wymienia towar | Wpływ | Pozycja, którą klient zabiera | Pozycja, którą klient przynosi z powrotem |
| Wymieniasz towar u dostawcy | Płatność | Pozycja, którą dostajesz | Pozycja, którą odsyłasz |

Dla zwracanej pozycji użyj tej samej ceny i tego samego kodu podatkowego, co przy pierwotnej sprzedaży lub zakupie. Suma dokumentu to różnica w cenie. Suma ujemna oznacza, że pieniądze płyną w drugą stronę: na wpływie zwracasz je klientowi.

::: example
Klient, który zapłacił gotówką 195 za lampę, przynosi ją z powrotem i bierze w zamian zestaw do lampy w cenie 87. Wprowadź wpływ z dwoma wierszami: zestaw do lampy, ilość 1, cena 87 oraz lampa, ilość −1, cena 195. Suma wynosi −108 i tyle oddajesz klientowi. Lamp przybywa o jedną, a zestawów do lamp ubywa o jeden.
:::

Dla klienta użyj wpływu, a dla dostawcy płatności, nie odwrotnie. Wpływ traktuje swoje wiersze jako sprzedaż, więc zwracana pozycja odwraca przychód i koszt własny sprzedaży. Płatność traktuje swoje wiersze jako zakupy, więc zwracana pozycja schodzi z konta `Inventory on hand` po cenie, którą wpiszesz.

## Jak czytać zakładkę „Asortyment”

Lista zaczyna się od tych kolumn:

| Kolumna | Znaczenie |
|---|---|
| `Item name` | |
| `Qty owned` | Ile sztuk jest Twoją własnością |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Ile kosztował Cię towar, którego jesteś właścicielem. Suma tej kolumny to saldo konta `Inventory on hand` |

Kolumn z ilościami jest znacznie więcej. Dodasz je przyciskiem `Edit columns`. Wszystkie są objaśnione w przewodniku [Ilości śledzone przez Managera](/inventory/quantities/).

Kliknij dowolną liczbę, aby zobaczyć transakcje, które się na nią składają.

## Prosta konfiguracja, która działa

Dla małego sklepu lub handlowca, który nie potrzebuje listów przewozowych ani dokumentów odbioru towaru:

1. Włącz zakładki `Inventory Items`, `Suppliers`, `Purchase Invoices`, a także `Customers` i `Sales Invoices`, jeśli sprzedajesz z odroczonym terminem płatności.
2. W ustawieniach `Form Defaults` faktur zakupowych zaznacz pole `Also acts as goods receipt`. W ustawieniach `Form Defaults` faktur sprzedaży zaznacz pole `Also acts as delivery note`.
3. Utwórz pozycje z cenami sprzedaży.
4. Wprowadzaj zakupy i sprzedaż na bieżąco.
5. Raz w miesiącu albo zanim sprawdzisz zysk, uruchom funkcję `Inventory Cost Correction`.
6. Co jakiś czas przelicz towar i odpisz różnicę. Zobacz [Lokalizacje, przeniesienia i odpisy](/inventory/locations-and-write-offs/).

## Raporty

| Raport | Co pokazuje |
|---|---|
| `Inventory Value Summary` | Dla każdej pozycji w danym okresie: wartość początkową, zakupy, produkcję, korekty, koszt własny sprzedaży, wartość końcową |
| `Inventory Quantity Summary` | To samo w jednostkach |
| `Inventory Profit Margin` | Sprzedaż, koszt własny sprzedaży, zysk i marżę dla każdej pozycji |
| `Inventory Price List` | Twoje ceny sprzedaży |
| `Inventory Quantity by Location` | Ilość na stanie w każdej lokalizacji |

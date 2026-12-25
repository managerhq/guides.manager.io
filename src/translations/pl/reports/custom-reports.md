---
title: "Raporty niestandardowe i zaawansowane zapytania"
navTitle: "Raporty niestandardowe"
description: "Zbuduj własny raport z księgi głównej albo własny widok dowolnej listy, wybierając kolumny, filtry, sortowanie i grupowanie."
sourceHash: "1ab2f21e90d6"
---
Gdy żaden wbudowany raport nie odpowiada na Twoje pytanie, Manager ma dwa narzędzia, które pozwalają zaprojektować własny. Oba korzystają z tych samych czterech elementów:

| Element | O czym decyduje |
|---|---|
| `Select` | Które kolumny pokazać |
| `Where` | Które wiersze uwzględnić |
| `Order by` | Jak sortować |
| `Group by` | Według czego sumować |

Element `Select` jest zawsze widoczny. Pozostałe trzy to pola wyboru: zaznacz któreś, żeby dodać jego wiersze.

| | Raporty niestandardowe | Zaawansowane zapytania |
|---|---|---|
| Na czym działają | Na transakcjach księgi głównej: wszystkich zapisach w firmie | Na wierszach jednej zakładki, na przykład faktur sprzedaży albo klientów |
| Gdzie je znaleźć | `Reports` → `Custom Reports` | Lista rozwijana obok pola `Search` na dowolnej liście |
| Do czego się nadają | „Koszty według dostawców”, „sprzedaż według projektów i miesięcy” | „Nieopłacone faktury powyżej 1,000”, „klienci z jednego miasta” |

## Zaawansowane zapytania

Zaawansowane zapytanie to zapisany widok listy.

### Tworzenie zapytania

1. Otwórz zakładkę, na przykład `Sales Invoices`.
2. Otwórz listę rozwijaną obok pola `Search` i kliknij `New Advanced Query`.
3. Wpisz nazwę w polu `Name`.
4. W części `Select` wybierz kolumny.
5. Opcjonalnie dodaj warunki, sortowanie i grupowanie.
6. Kliknij `Create`.

Zapytanie zostaje zapisane dla tej zakładki. Wybierasz je z tej samej listy rozwijanej, kiedy tylko jest potrzebne.

### Warunki

Każdy warunek porównuje kolumnę z wartością: jest równe, zawiera, jest większe niż, jest puste i tak dalej. Wiersz jest pokazywany tylko wtedy, gdy spełnia wszystkie warunki.

### Grupowanie

Pogrupuj według kolumny, żeby otrzymać jeden wiersz dla każdej wartości. Kolumny liczbowe są sumowane.

### Przykłady

| Zakładka | Zapytanie | Ustawienia |
|---|---|---|
| `Sales Invoices` | Przeterminowane według klientów | Warunek: `Status` to `Overdue`. Grupowanie według `Customer`. Kolumny: `Customer`, `Balance due` |
| `Sales Invoices` | Faktury z tego miesiąca | Warunek: `Issue date` przypada w tym miesiącu. Sortowanie według `Issue date` |
| `Payments` | Płatności dla jednego odbiorcy | Warunek: `Payee` zawiera nazwę |
| `Inventory Items` | Pozycje do ponownego zamówienia | Warunek: `Qty to order` jest większe niż 0. Kolumny: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Klienci, którzy przekroczyli limit | Warunek: `Available credit` jest mniejsze niż 0 |

Pól niestandardowych można używać jako kolumn, warunków i grup. To główny powód, dla którego warto je dodawać: zobacz [Pola niestandardowe](/customize/custom-fields/).

Użyj `Copy to clipboard`, żeby przenieść wynik do arkusza kalkulacyjnego.

## Raporty niestandardowe

Raport niestandardowy odpytuje księgę główną: wszystkie zapisy po stronie Winien i Ma, które Manager wyprowadza z Twoich dokumentów.

### Tworzenie raportu

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Wpisz nazwę w polu `Name` oraz okres w polach `From` i `To`.
3. Wybierz metodę księgowania w polu `Accounting method`.
4. Zbuduj zapytanie w części `Select` oraz opcjonalnie dodaj warunki, sortowanie i grupowanie.
5. Kliknij `Create`.

Każdy wiersz w części `Select` staje się kolumną. Jeśli nazwa pola jest długa, wpisz krótszy nagłówek w polu `Alias`. Po zaznaczeniu `Group by` możesz też zaznaczyć `Groups to collapse`, żeby każda grupa była pokazana jako jeden wiersz z sumą.

### O co można zapytać

Każdy zapis w księdze zna swoją datę, konto, kwotę, dokument, z którego pochodzi, a tam, gdzie ma to zastosowanie, także klienta, dostawcę, pozycję zapasów, projekt, dział i kod podatkowy. Możesz więc zapytać na przykład o:

| Pytanie | Grupowanie według | Warunek |
|---|---|---|
| Koszty według dostawców | Dostawca | Konto należy do Twoich grup kosztów |
| Sprzedaż według projektów | Projekt | Konto to Twoje konto sprzedaży |
| Wydatki według działów i kont | Dział, konto | – |

Zacznij od niewielkiego wyboru i krótkiego okresu, obejrzyj wynik, a potem go doprecyzuj.

Dwie rzeczy często zaskakują:

- **Wiersze to zapisy, a nie dokumenty.** Jedna faktura sprzedaży z pozycją zapasów księguje na należności, sprzedaż, podatek, zapasy i koszt własny sprzedaży, więc bez warunku pojawia się kilka razy. Dodaj w części `Where` warunek dotyczący konta, żeby zostawić tylko te zapisy, które Cię interesują.
- **Warunki są łączone spójnikiem „i”.** Zapis musi spełnić każdy z nich. Nie ma spójnika „lub”: żeby uzyskać „to lub tamto”, wyklucz wszystko inne.

Żeby utworzyć wariant raportu, otwórz go przyciskiem `View`, kliknij `Clone` i zmień kopię.

## Kiedy czego używać

| Czego potrzebujesz | Użyj |
|---|---|
| Innego zestawu kolumn na liście | `Edit columns`: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/) |
| Przefiltrowanej lub podsumowanej listy dokumentów | Zaawansowanego zapytania |
| Sum obrotów na kontach według jakiegoś wymiaru | Raportu niestandardowego |
| Standardowych sprawozdań | [Wbudowanych raportów](/reports/all-reports/) |

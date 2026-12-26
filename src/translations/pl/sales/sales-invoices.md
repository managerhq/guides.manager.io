---
title: "Faktury sprzedaży"
description: "Utwórz fakturę, poznaj każdą opcję formularza i naucz się czytać statusy faktur."
sourceHash: "dc61139d94e2"
---
Faktura sprzedaży informuje klienta, ile jest Ci winien i do kiedy ma zapłacić. W Twoich księgach z datą wystawienia robi dwie rzeczy: rejestruje przychód i rejestruje, że klient jest Ci winien pieniądze.

::: note Zapłacono od razu? Faktura nie jest potrzebna
Faktura jest dla klienta, który płaci później. Jeśli klient płaci w chwili sprzedaży, zarejestruj zamiast niej wpływ i w jego wierszu wybierz konto sprzedaży lub pozycję: zobacz [Sprzedaż gotówkowa](/banking/receipts-and-payments/#a-cash-sale). Wyjątkiem jest sprzedaż z podatkiem u źródła, która musi być fakturą, nawet jeśli zapłacono za nią od razu.
:::

Włącz zakładki `Customers` i `Sales Invoices` za pomocą opcji `Customize`.

## Tworzenie faktury

Otwórz zakładkę `Sales Invoices` i kliknij `New Sales Invoice`.

### Górna część formularza

| Pole | Co wpisać |
|---|---|
| `Issue date` | Datę faktury. Przychód liczy się od tej daty |
| `Due date` | `Immediate`, `Net` z liczbą dni od daty wystawienia albo `By` z konkretną datą |
| `Reference` | Numer faktury. Zaznacz pole `Automatic reference`, a Manager użyje numeru następującego po najwyższym już użytym. Z istniejących numerów odczytywane są tylko cyfry, więc przy automatycznej numeracji unikaj przedrostków takich jak INV-: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Komu wystawiasz fakturę. Jego warunki płatności i adres do faktury są wypełniane automatycznie |
| `Sales Quote`, `Sales Order` | Opcjonalne powiązania z ofertą lub zleceniem, z którego ta faktura powstała. Widoczne po wybraniu klienta |
| `Billing address` | Z danych klienta. Możesz go zmienić dla tej faktury |
| `Exchange rate` | Tylko dla klientów rozliczanych w walucie obcej |
| `Description` | Opcjonalny nagłówek całej faktury |

### Wiersze

| Kolumna | Co wpisać |
|---|---|
| `Item` | Pozycję zapasów, pozycję nieinwentaryzowaną lub zestaw. Po jej wybraniu wypełniają się opis, cena, konto i kod podatkowy |
| `Account` | Konto przychodów dla wiersza. Wypełnione, jeśli wybrano pozycję |
| `Description` | Za co wystawiasz fakturę |
| `Qty` | Ilość |
| `Unit price` | Cenę za jedną sztukę |
| `Discount` | Widoczne po włączeniu kolumny rabatu. Procent lub kwota |
| `Tax Code` | Widoczne, gdy masz już kody podatkowe |
| `Project`, `Division` | Widoczne, jeśli ich używasz |

Suma wiersza = `Qty` × `Unit price` − `Discount`. Kliknij `Add line`, aby dodać kolejne wiersze.

Rabat wpisany w kolumnie `Discount` nie jest księgowany na osobnym koncie. Zmniejsza wiersz, więc rejestrowany przychód jest niższy, dokładnie tak, jakby wpisano niższą cenę. Jeśli chcesz widzieć udzielone rabaty w księgach jako osobną kwotę, dodaj zamiast tego oddzielny wiersz: wybierz konto, na przykład „Udzielone rabaty”, opisz rabat i wpisz go jako ujemną wartość w polu `Unit price`.

Pozycje nie są konieczne. W prostej firmie wystarczy wpisać opis, wybrać konto sprzedaży i podać cenę. Pozycje oszczędzają pisania, gdy wielokrotnie sprzedajesz to samo: zobacz [Pozycje nieinwentaryzowane](#non-inventory-items) poniżej.

### Opcje

Pod wierszami znajduje się lista pól wyboru. Każde włącza jakąś funkcję dla tej faktury.

| Opcja | Do czego służy |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Pokazuje te kolumny |
| `Amounts are tax inclusive` | Wpisane ceny zawierają już podatek. Gdy pole jest odznaczone, podatek jest doliczany do cen |
| `Rounding` | Zaokrągla sumę faktury. Różnica trafia na konto `Rounding expense` |
| `Withholding tax` | Dla klientów, którzy płacąc Ci, muszą potrącić podatek. Zobacz [Podatek u źródła](/tax/withholding-tax/) |
| `Early payment discount` | Proponuje rabat za zapłatę w ciągu określonej liczby dni |
| `Late payment fees` | Nalicza miesięczny procent za zapłatę po terminie. Zobacz [Opłaty za zwłokę i rabaty za wcześniejszą zapłatę](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Na fakturach w walucie obcej drukuje sumę także w Twojej własnej walucie |
| `Custom title` | Zastępuje słowo „Faktura” u góry, na przykład tekstem „Faktura VAT” |
| `Custom theme` | Używa innego układu. Zobacz [Motywy i stopki](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Pomija je na drukowanej fakturze |
| `Show item images`, `Show tax amount column` | Dodaje je do drukowanej faktury |
| `Also acts as delivery note` | Dla faktur z pozycjami zapasów: towar opuszcza Twój magazyn razem z tą fakturą. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/) |
| `Footers` | Tekst na dole, na przykład dane rachunku bankowego |
| `Closed invoice` | Na istniejących fakturach. Ukrywa fakturę na listach, z których wybiera się fakturę |

Kliknij `Create`. Zobaczysz gotową fakturę.

::: tip Ustaw raz
Jeśli na każdej fakturze zaznaczasz te same opcje, ustaw je jako domyślne. Na liście `Sales Invoices` kliknij `Form Defaults`, wypełnij formularz tak, jak ma wyglądać na początku nowa faktura, i kliknij `Update`. Zwykle ustawia się tak automatyczną numerację, warunki płatności i stopki. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).
:::

## Zaczynanie od istniejącego dokumentu

Rzadko trzeba wpisywać fakturę od zera.

| Punkt wyjścia | Jak |
|---|---|
| Wcześniejsza faktura na to samo | Otwórz ją i kliknij `Clone` |
| Oferta, zlecenie lub list przewozowy | Otwórz dokument i wybierz `Copy to` → `New Sales Invoice`. Zobacz [Oferty i zlecenia](/sales/quotes-and-orders/) |
| Faktura zakupowa na towar, który odsprzedajesz | Otwórz ją i wybierz `Copy to` → `New Sales Invoice`. Wiersze są przenoszone z Twoimi cenami sprzedaży. Wybierz klienta |
| Czas rozliczeniowy i koszty do refakturowania | Z kolumny `Uninvoiced` na zakładce `Customers`. Zobacz [Czas i koszty do refakturowania](/sales/billable-time/) |

::: tip Aktualizacja starej ceny
Faktura zduplikowana lub skopiowana zawiera ceny dokumentu, z którego powstała. Jeśli od tamtego czasu cena pozycji się zmieniła, wyczyść w wierszu pole `Item` i wybierz tę samą pozycję ponownie. Manager wstawi aktualną cenę pozycji, a razem z nią jej zwykły opis, ilość i kod podatkowy, więc potem je sprawdź. Działa to w każdym formularzu, w którym są pozycje.
:::

## Wysyłanie faktury

Na ekranie podglądu faktury:

- `Print` drukuje ją.
- `PDF` pobiera ją jako plik.
- `Email` wysyła ją jako załącznik PDF, o ile skonfigurowano [pocztę e-mail](/customize/email/).

## Wpływ faktury na księgi

Faktura na 1,000 plus 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Należności (klient) | 1,100.00 | |
| Sprzedaż | | 1,000.00 |
| Zobowiązania podatkowe | | 100.00 |

Jeśli wiersze zawierają pozycje zapasów, koszt tych towarów przechodzi z tą samą datą z konta `Inventory on hand` na konto `Inventory - cost`. Zobacz [Wycena zapasów](/inventory/costing/).

## Statusy

Kolumna `Status` pokazuje, na jakim etapie jest każda faktura.

| Status | Znaczenie |
|---|---|
| `Coming due` | Niezapłacona, termin płatności jeszcze nie minął |
| `Overdue` | Niezapłacona, termin płatności minął |
| `Paid in full` | Nic nie zostało do zapłaty |
| `Overpaid` | Na poczet faktury wpłynęło więcej, niż wynosi jej suma |

Kolumna `Balance due` pokazuje, ile jeszcze pozostaje do zapłaty. Kliknij kwotę, aby zobaczyć płatności i noty kredytowe rozliczone z fakturą. Kolumny `Days to Due Date` i `Days overdue` pomagają sortować według pilności.

Rejestrowanie zapłaty opisuje przewodnik [Otrzymywanie zapłaty](/sales/getting-paid/).

## Zmiana lub anulowanie faktury

- **Błąd, zanim klient cokolwiek z fakturą zrobił:** kliknij `Edit` i popraw fakturę.
- **Klient już ją ma:** zostaw fakturę i wystaw [notę kredytową](/sales/credit-notes/), aby Twoja i jego ewidencja pokazywały te same dokumenty.
- **Utworzona przez pomyłkę:** `Edit`, a potem `Delete`. Faktury, do której przypisano płatność, nie można usunąć, dopóki płatność nie zostanie zmieniona.

Jeśli faktura ma datę w zablokowanym okresie, zobacz [Data zablokowania](/accountants/lock-date/).

## Pozycje nieinwentaryzowane

Jeśli wielokrotnie fakturujesz te same usługi, utwórz je raz w `Settings` → `Non-inventory Items`. Każda ma nazwę, domyślny opis, cenę sprzedaży, konto przychodów i kod podatkowy. Wybranie pozycji w wierszu wypełnia je wszystkie.

Pozycja nieinwentaryzowana nie ma ilości w magazynie ani kosztu. Dla towarów, które trzymasz w magazynie, używaj [pozycji zapasów](/inventory/basics/).

## Faktury cykliczne

Dla klienta, któremu co miesiąc fakturujesz tę samą kwotę, ustaw cykliczną fakturę sprzedaży w `Settings` → `Recurring Transactions` albo otwórz istniejącą fakturę i użyj `Copy to` → `New Recurring Sales Invoice`. Zobacz [Transakcje cykliczne](/customize/recurring-transactions/).

## Przydatne raporty

| Raport | Pokazuje |
|---|---|
| `Aged Receivables` | Niezapłacone faktury według wieku |
| `Sales Invoice Totals by Customer` | Komu sprzedano najwięcej w danym okresie |
| `Sales Invoice Totals by Item` | Czego sprzedano najwięcej |
| `Sales Invoice Totals by Custom Field` | Sprzedaż pogrupowaną według Twojego własnego pola, na przykład sprzedawcy |

Trzy raporty sum uwzględniają tylko faktury sprzedaży. Sprzedaży zarejestrowanej jako wpływ (Manager nazywa go „Rachunek”) bez faktury w nich nie ma, więc ich sumy mogą być niższe niż salda Twoich kont sprzedaży.

Raport `Sales Invoice Totals by Custom Field` może grupować według pola niestandardowego na fakturze, w wierszu faktury, u klienta, w pozycji zapasów lub w pozycji nieinwentaryzowanej. To odpowiada na większość pytań: sprzedaż według sprzedawcy (pole na fakturze), według kraju (pole u klienta), według marki (pole w pozycji). Sprzedaż, przy której pole jest puste, jest w raporcie pomijana. Zobacz [Pola niestandardowe](/customize/custom-fields/).

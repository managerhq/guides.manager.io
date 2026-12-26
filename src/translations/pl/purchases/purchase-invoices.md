---
title: "Faktury zakupowe"
description: "Wprowadzaj faktury przysyłane przez dostawców, aby koszt został ujęty z właściwą datą i aby było wiadomo, ile masz do zapłaty."
sourceHash: "508da6b0f6c5"
---
Faktura zakupowa to rachunek od dostawcy, który zapłacisz później. Nie Ty ją wystawiasz, tylko dostawca. Wprowadzasz ją do Managera, aby księgi pokazywały koszt i dług.

::: note Zapłacono od razu? Faktura zakupowa nie jest potrzebna
Jeśli płacisz w chwili zakupu, nie ma długu do zarejestrowania. Wprowadź zamiast niej płatność i w jej wierszu wybierz konto kosztów lub pozycję: zobacz [Wybór konta](/banking/receipts-and-payments/#choosing-the-account). Wyjątkiem jest zakup z podatkiem u źródła, który musi być fakturą, nawet jeśli zapłacono za niego od razu.
:::

Włącz zakładki `Suppliers` i `Purchase Invoices`, klikając `Customize`.

## Wprowadzanie faktury zakupowej

Otwórz `Purchase Invoices` i kliknij `New Purchase Invoice`.

| Pole | Co wpisać |
|---|---|
| `Issue date` | Data wydrukowana na fakturze dostawcy |
| `Due date` | `Immediate`, `Net` z liczbą dni albo `By` z datą |
| `Reference` | Numer faktury dostawcy |
| `Supplier` | Od kogo jest faktura |
| `Purchase Quote`, `Purchase Order` | Opcjonalne powiązania |
| `Description` | Opcjonalny |

Wiersze:

| Kolumna | Co wpisać |
|---|---|
| `Item` | Pozycja zapasów albo pozycja nieinwentaryzowana, jeśli ich używasz. Pozycje nieinwentaryzowane działają też przy zakupach: dla czegoś, co kupujesz regularnie, ustaw w takiej pozycji konto zakupu i cenę w `Settings` → `Non-inventory Items`, a jej wybranie wypełni wiersz |
| `Account` | Czego dotyczył zakup: konto kosztów albo składnik aktywów, na przykład `Fixed assets, at cost` |
| `Description` | Opcjonalne szczegóły |
| `Qty`, `Unit price` | Ilość i cena za sztukę |
| `Discount` | Jeśli kolumna rabatu jest włączona |
| `Tax Code` | Podatek w wierszu, jeśli możesz go odliczyć |
| `Project`, `Division` | Jeśli ich używasz |

Opcje pod wierszami:

| Opcja | Do czego służy |
|---|---|
| `Amounts are tax inclusive` | Wpisane ceny zawierają podatek |
| `Freight-in` | Dolicza transport i podobne koszty do kosztu pozycji zapasów na fakturze. Zobacz [Wycena zapasów](/inventory/costing/). Jeśli za transport fakturuje ktoś inny niż dostawca towaru, zobacz [Transport zafakturowany przez kogoś innego](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Jeśli przy płatności dla tego dostawcy musisz potrącić podatek |
| `Also acts as goods receipt` | Dla pozycji zapasów: towar dotarł razem z tą fakturą. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/) |
| `Closed invoice` | Ukrywa fakturę na listach, z których wybiera się fakturę |

Kliknij `Create`.

::: warning Numery dostawcy albo własne, nie jedne i drugie
W polu `Reference` można wpisać numer faktury dostawcy albo zaznaczyć `Automatic reference` i pozwolić, aby Manager sam numerował faktury. Numeracja automatyczna bierze najwyższy użyty dotąd numer i dodaje jeden, więc pojedynczy numer faktury dostawcy, na przykład 884213, sprawi, że następnym numerem automatycznym będzie 884214. Wybierz jedną metodę i się jej trzymaj.
:::

Jeśli rachunek jest podobny do wprowadzonego wcześniej, otwórz wcześniejszą fakturę i kliknij `Clone`. Jeśli zostało wystawione zamówienie, otwórz je i użyj `Copy to` → `New Purchase Invoice`. Zobacz [Oferty zakupu, zamówienia i odbiór towaru](/purchases/purchase-orders/).

::: tip Załącz oryginał
Po zapisaniu załącz skan lub zdjęcie faktury dostawcy z poziomu ekranu podglądu. Zawsze ją potem znajdziesz, a Twój księgowy zobaczy ją bez pytania.
:::

## Jak wpływa na konta

Rachunek za naprawy na 500 plus 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Naprawy i obsługa | 500.00 | |
| Zobowiązania podatkowe | 50.00 | |
| Zobowiązania (dostawca) | | 550.00 |

Zapłacony podatek zmniejsza kwotę, którą masz do zapłaty urzędowi skarbowemu, dlatego trafia na stronę Winien konta `Tax payable`.

Jeśli w wierszu jest pozycja zapasów, kwota trafia na konto `Inventory on hand`, a nie w koszty. Kosztem staje się w chwili sprzedaży towaru.

## Jakie konto wybrać

| Rachunek dotyczy | Konto |
|---|---|
| Kosztu bieżącego: czynszu, prądu, telefonu, napraw | Konto kosztów |
| Towarów do odsprzedaży, które śledzisz jako zapasy | Wybierz w wierszu pozycję zapasów |
| Sprzętu, pojazdów, mebli | `Fixed assets, at cost`, a następnie środek trwały. Najpierw utwórz środek trwały na zakładce `Fixed Assets` |
| Czegoś, czym później obciążysz klienta | `Billable expenses`, a następnie klient. Zobacz [Czas i koszty do refakturowania](/sales/billable-time/) |
| Kosztu obejmującego przyszłe miesiące, na przykład rocznego ubezpieczenia | Konto aktywów „Rozliczenia międzyokresowe kosztów”, rozliczane miesiąc po miesiącu za pomocą [wpisu do księgi](/accountants/journal-entries/) |

## Statusy

Takie same jak dla faktur sprzedaży, tylko widziane z Twojej strony:

| Status | Znaczenie |
|---|---|
| `Coming due` | Niezapłacona, termin jeszcze nie minął |
| `Overdue` | Niezapłacona, po terminie płatności |
| `Paid in full` | Nic nie zostało do zapłaty |
| `Overpaid` | Zapłacono więcej, niż wynosi suma faktury |

Płacenie opisuje przewodnik [Płacenie dostawcom](/purchases/paying-suppliers/).

### Faktura ze statusem nadpłaty

`Overpaid` przy fakturze oznacza, że rozliczono z nią więcej, niż wynosi jej suma. Kliknij kwotę w kolumnie `Balance due` tej faktury, aby zobaczyć wszystkie przypisane do niej transakcje. Przyczyna jest zwykle jedna z poniższych:

| Przyczyna | Rozwiązanie |
|---|---|
| W płatności wpisano błędną kwotę | Edytuj płatność |
| Płatność przypisano do niewłaściwej faktury | Edytuj płatność i wybierz właściwą fakturę |
| Naprawdę zapłacono za dużo | Edytuj płatność i podziel ją na dwa wiersze: jeden na sumę faktury, z wybraną fakturą, drugi na nadwyżkę, z polem `Invoice` pozostawionym na `Automatic`. Nadwyżka trafi na inne niezapłacone faktury dostawcy, zaczynając od najwcześniejszego terminu płatności, albo poczeka jako nadpłata na następną fakturę |
| Nota debetowa przyszła po zapłaceniu faktury | Uzyskaj zwrot pieniędzy i zarejestruj wpływ (w Managerze nazywa się on „Rachunek”) przypisany do faktury albo edytuj notę debetową i wyczyść w niej pole `Purchase Invoice`, aby nadpłata czekała na następną fakturę |

Powiedz dostawcy, czego chcesz: zwrotu pieniędzy czy pozostawienia nadpłaty na Twoim koncie.

## Gdy Twoja suma różni się od sumy dostawcy o grosz

Manager oblicza rabat i podatek wiersz po wierszu i zaokrągla każdy wiersz. Niektórzy dostawcy najpierw sumują wiersze, a potem naliczają rabat lub podatek jeden raz. Obie metody mogą dać wyniki różniące się o grosz lub dwa.

::: example
Dwa wiersze, 11.55 i 24.59, z rabatem 3%.

- Wiersz po wierszu: 11.20 + 23.85 = **35.05**
- Od sumy: 36.14 × 0.97 = 35.0558, po zaokrągleniu **35.06**
:::

Twoja faktura musi się zgadzać z fakturą dostawcy, bo inaczej jego zestawienie i Twoje `Accounts payable` nigdy się nie uzgodnią. W takim przypadku nie używaj rabatu procentowego. Zamiast tego:

- wpisz w polu `Unit price` ceny po rabacie i dodaj brakujący grosz do jednej z nich albo
- przełącz kolumnę `Discount` na `Exact amount` i wpisz rabaty, które sumują się do kwoty dostawcy.

Nie ma znaczenia, do którego wiersza trafi ten grosz.

Jeśli różnica wynika z podatku, zaznacz `Amounts are tax inclusive` i wpisz ceny z podatkiem z faktury dostawcy.

## Rachunki, które się powtarzają

Czynsz, abonamenty i leasing można ustawić jako cykliczne faktury zakupowe w `Settings` → `Recurring Transactions`. Zobacz [Transakcje cykliczne](/customize/recurring-transactions/).

## Szybkie wprowadzanie wielu rachunków

`Batch Create` na zakładce `Purchase Invoices` pozwala wkleić wiersze z arkusza kalkulacyjnego. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

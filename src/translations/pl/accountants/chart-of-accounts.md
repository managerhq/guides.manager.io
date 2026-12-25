---
title: "Plan kont"
description: "Jak zbudować własną listę kont. Grupy, sumy częściowe, konta dodawane przez Managera samodzielnie oraz wpływ układu planu na raporty."
sourceHash: "ec0c81c82ef0"
---
Plan kont to lista kont, na które trafiają transakcje. W Managerze jest to zarazem układ zakładki `Summary`, bilansu oraz rachunku zysków i strat: kolejność ustawiona tutaj jest kolejnością, w jakiej są one wyświetlane.

Plan kont otwiera się w `Settings` → `Chart of Accounts`.

## Dwie strony

Ekran składa się z dwóch paneli.

| Panel | Zawiera | Przyciski |
|---|---|---|
| `Balance Sheet` | Trzy stałe nagłówki: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Twoje grupy i konta przychodów i kosztów | `New Group`, `New Account`, `New Total` |

Każdy wiersz ma przycisk `Edit` oraz strzałki do przesuwania go w górę lub w dół.

Nie ma żadnego „typu konta” do wyboru. Konto jest kontem aktywów, bo znajduje się pod nagłówkiem `Assets`. Jest kontem kosztów, bo znajduje się w grupie wydatków.

Nagłówków `Assets` i `Liabilities` nie można przemianować. Nagłówek `Equity` można: kliknij obok niego `Edit`, aby nazwać go na przykład „Fundusz członkowski” w klubie albo „Fundusz statutowy” w organizacji charytatywnej.

## Najpierw plan, potem budowa

Plan kont decyduje o tym, co będzie można wyczytać z raportów, dlatego warto poświęcić mu kilka minut przed wprowadzeniem pierwszych transakcji.

- **Zacznij od formularzy, które musisz składać.** Jeśli zeznanie podatkowe wymaga osobnego podania kosztów samochodowych i kosztów podróży, utwórz dla nich osobne konta. Znacznie łatwiej księgować na konta zgodne z formularzem, niż rozdzielać jedno konto tuż przed terminem.
- **Zastanów się, co zechcesz porównywać.** Utwórz jedno konto dla każdej wartości, którą chcesz śledzić miesiąc do miesiąca lub rok do roku. Nie zbieraj szczegółów, z których nigdy nie skorzystasz.
- **Twórz konta, które przetrwają.** Konta, na którym są transakcje, nie można usunąć. „Wydarzenia” to dobre konto. „Kolacja charytatywna 2026” nie: będzie widniało w sprawozdaniach jeszcze po latach. Do jednorazowych przedsięwzięć używaj [projektu](/accountants/divisions-and-projects/) i nigdy nie twórz osobnego konta dla każdego klienta.
- **Zapisz, co gdzie trafia.** Jedna linijka na konto, mówiąca, które transakcje do niego należą, pomoże każdemu, kto będzie prowadził księgi po Tobie.

::: tip Wypróbuj w firmie testowej
Utwórz drugą firmę, zbuduj w niej plan kont i wprowadź kilka typowych transakcji. Obejrzyj zakładkę `Summary` i raporty. Łatwiej wyrzucić firmę testową, niż przebudowywać prawdziwe księgi.
:::

## Dodawanie konta przychodów lub kosztów

1. Po stronie `Profit and Loss Statement` kliknij `New Account`.
2. Wypełnij formularz i kliknij `Create`.

| Pole | Do czego służy |
|---|---|
| `Name` | Nazwa konta widoczna na ekranie i w raportach |
| `Code` | Opcjonalny. Jeśli używasz kodów, konto jest pokazywane na listach jako „Kod - Nazwa” |
| `Group` | Grupa, do której konto należy. Konto bez grupy jest pokazywane pod nagłówkiem `Uncategorized` |
| `Cash Flow Statement` | Czy zmiany na koncie zalicza się do działalności operacyjnej, inwestycyjnej czy finansowej |
| `Autofill` → `Line description` | Tekst wstawiany do wiersza po wybraniu tego konta |
| `Autofill` → `Tax Code` | Kod podatkowy wstawiany do wiersza po wybraniu tego konta. Pole pojawia się, gdy istnieje przynajmniej jeden kod podatkowy |
| `Inactive` | Ukrywa konto na listach, nie naruszając jego historii |

::: tip Zacznij od niewielu kont
Utwórz konto wtedy, gdy chcesz widzieć jego sumę w raporcie. „Koszty eksploatacji pojazdów” to przydatne konto. Osobne konto dla każdego pojazdu przydaje się rzadko: do tego służą [projekty lub działy](/accountants/divisions-and-projects/) albo pole niestandardowe.
:::

## Grupy i sumy po stronie rachunku zysków i strat

Grupy zbierają konta pod jednym nagłówkiem z sumą częściową. Tworząc grupę, określasz, czy jest to `Income group`, `Expense group`, czy też `Subgroup of` innej grupy.

Przycisk `New Total` dodaje między grupami wiersz sumy narastającej. W ten sposób powstaje wielostopniowy rachunek zysków i strat:

| Wiersz | Rodzaj |
|---|---|
| Sprzedaż | Grupa dochodów |
| Koszt własny sprzedaży | Grupa wydatków |
| **Zysk brutto ze sprzedaży** | Suma |
| Koszty operacyjne | Grupa wydatków |
| **Zysk operacyjny** | Suma |
| Pozostałe przychody | Grupa dochodów |
| Koszty finansowe | Grupa wydatków |
| **Zysk (strata) netto** | Suma końcowa, zawsze obecna. Można zmienić jej nazwę |

## Dodawanie konta bilansowego

Kliknij `New Account` po stronie `Balance Sheet`. Pola są takie same. Własne konta bilansowe służą do tego, dla czego Manager nie ma osobnej funkcji, na przykład do pożyczki, kosztów opłaconych z góry, rozliczeń międzyokresowych biernych czy wpłaconej kaucji.

Przyciskiem `New Group` tworzy się nagłówki takie jak „Aktywa obrotowe” i „Aktywa trwałe”. Grupy można umieszczać w innych grupach.

Zanim utworzysz konto bilansowe, sprawdź, czy Manager nie ma już do tego osobnej funkcji:

| Dla czego | Zamiast zwykłego konta użyj |
|---|---|
| Rachunki bankowe, gotówka, karty kredytowe | Zakładka `Bank and Cash Accounts` |
| Pieniądze należne od klientów | `Customers` i `Sales Invoices` |
| Pieniądze należne dostawcom | `Suppliers` i `Purchase Invoices` |
| Sprzęt i pojazdy | `Fixed Assets` |
| Towary i materiały | `Inventory Items` |
| Wkłady i wypłaty właścicieli | `Capital Accounts` |
| Wiele pożyczek lub kaucji tego samego rodzaju | `Special Accounts` |
| Wynagrodzenia należne pracownikom | `Employees` i `Payslips` |

Każda z tych funkcji prowadzi osobne saldo dla każdego konta bankowego, klienta, środka trwałego czy osoby, czego zwykłe konto nie potrafi.

::: warning Nie twórz własnego konta „Należności”
Jeśli utworzysz zwykłe konto o takiej nazwie, Manager nie będzie mógł powiązać faktur sprzedaży z klientami, pokazać wiekowania należności ani rozliczyć zaliczki lub nadpłaty z fakturą. To samo dotyczy samodzielnie utworzonego konta „Zobowiązania”. Dodaj klienta lub dostawcę, a pojawi się właściwe konto.
:::

## Konta, które Manager dodaje za Ciebie

Gdy zaczynasz korzystać z jakiejś funkcji, potrzebne jej konta pojawiają się w planie kont. Można zmienić ich nazwę, nadać im kod i przenieść je do innej grupy. Nie można ich usunąć, dopóki funkcja jest używana. Wbudowane konto o zmienionej nazwie nadal pokazuje na tym ekranie swoją pierwotną nazwę, przekreśloną, obok nowej, więc zawsze wiadomo, co to za konto. Przykłady:

| Konto | Pojawia się, gdy |
|---|---|
| `Retained earnings` | Zawsze |
| `Cash & cash equivalents` | Dodasz konto bankowe lub gotówkowe |
| `Accounts receivable` | Dodasz klienta |
| `Accounts payable` | Dodasz dostawcę |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Dodasz pozycję zapasów |
| `Tax payable` | Dodasz kod podatkowy ze stawką |
| `Employee clearing account` | Dodasz pracownika |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Dodasz środek trwały |
| `Capital Accounts` | Dodasz konto kapitałowe |
| `Foreign exchange gains (losses)` | Dodasz walutę obcą |

Pełna lista znajduje się w przewodniku [Konta wbudowane](/reference/built-in-accounts/).

::: tip Ułóż konta wbudowane z wyprzedzeniem
Konto wbudowane pojawia się dopiero wtedy, gdy jego funkcja ma jakiś rekord. Aby je umieścić, przemianować i nadać mu kod jeszcze przed rozpoczęciem pracy, dodaj teraz jeden rekord: konto bankowe, klienta, środek trwały. Konto się pojawi i będzie można je ułożyć.
:::

## Ustalanie kolejności

Konta i grupy przesuwa się strzałkami w każdym wierszu. Kolejność ustawiona tutaj obowiązuje na zakładce `Summary` i w sprawozdaniach finansowych. Zwykle aktywa układa się od najbardziej do najmniej płynnych (bank, należności, zapasy, środki trwałe), a zobowiązania od najwcześniej do najpóźniej wymagalnych.

## Późniejsze zmiany w planie kont

- **Zmiana nazwy lub przeniesienie** konta jest bezpieczne w każdej chwili. Raporty za wcześniejsze okresy używają nowej nazwy i nowego miejsca, ponieważ księga jest za każdym razem wyliczana od nowa.
- **Łączenie** dwóch kont: nie ma przycisku łączenia. Użyj funkcji `Batch Recode` na zakładkach zawierających transakcje albo wyszukiwania z zamianą konta, aby przenieść transakcje z jednego konta na drugie, a potem usuń puste konto. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).
- **Usunięcie** konta jest możliwe tylko wtedy, gdy nic z niego nie korzysta. W przeciwnym razie oznacz je jako `Inactive`.

## Gotowe plany kont

Jeśli nie chcesz zaczynać od zera, zajrzyj do pozycji `Extensions` na górnym pasku. Jest tam kreator planu kont, a niektóre pakiety krajowe zawierają gotowy plan. Zobacz [Rozszerzenia](/customize/extensions/).

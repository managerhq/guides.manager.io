---
title: "Co księguje każda transakcja"
description: "Informator: zapisy po stronie Winien i Ma, które Manager wyprowadza z każdego rodzaju dokumentu, razem ze skutkami dla podatku, zapasów i walut obcych."
sourceHash: "68c539744401"
---
Manager przechowuje dokumenty i na ich podstawie wyprowadza księgę główną. Na tej stronie opisano, co księguje każdy dokument. Skorzystaj z niej, żeby przewidzieć skutek dokumentu, wyjaśnić jakąś kwotę albo gdy piszesz oprogramowanie, które tworzy dokumenty przez [API](/admin/api/).

Przyjęte oznaczenia:

- **Wn** to zapis po stronie Winien (debet), **Ma** to zapis po stronie Ma (kredyt).
- Zapisy mają datę dokumentu, chyba że podano inaczej.
- „Konto wiersza” oznacza konto wybrane w wierszu albo konto wynikające z pozycji w wierszu.
- Na kontach kontrolnych księguje się zawsze razem z ich kontem pomocniczym: klientem, dostawcą, pracownikiem, składnikiem majątku i tak dalej.
- Kwoty są przeliczane na walutę podstawową po kursie walutowym dokumentu.

## Dokumenty, które niczego nie księgują

Rejestrują one zamiary albo fizyczny ruch towaru. Nigdy nie wpływają na saldo konta.

| Dokument | Skutek |
|---|---|
| Oferta, oferta zakupu | Brak |
| Zlecenie sprzedaży | `Qty reserved` |
| Zamówienie | `Qty on order` |
| List przewozowy | `Qty on hand` w dół. `Qty to deliver` w dół albo `Qty to invoice` w górę, jeśli towar nie jest jeszcze zafakturowany |
| Odbiór towaru | `Qty on hand` w górę. `Qty to receive` w dół albo `Qty awaiting invoice` w górę, jeśli towar nie jest jeszcze zafakturowany |
| Przeniesienie zapasów | `Qty on hand` przechodzi między lokalizacjami |

Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

## Bank i gotówka

### Wpływ (w Managerze: „Rachunek”)

| | Konto |
|---|---|
| Wn | Konto bankowe lub gotówkowe (w ramach `Cash & cash equivalents`), na łączną kwotę |
| Ma | Konto wiersza, na kwotę netto każdego wiersza |
| Ma | Konto kodu podatkowego (zwykle `Tax payable`), na podatek od każdego wiersza |

Dodatkowe skutki:

- Wiersz z pozycją zapasów to sprzedaż gotówkowa: księguje także parę zapisów kosztu własnego sprzedaży pokazaną w części „Faktura sprzedaży” oraz zmniejsza `Qty on hand` i `Qty owned`.
- Wiersz bez konta jest księgowany na `Suspense`.
- Przy opcji `Fixed total` każda różnica między łączną kwotą a wierszami jest księgowana na `Suspense`.

### Płatność

| | Konto |
|---|---|
| Wn | Konto wiersza, na kwotę netto każdego wiersza |
| Wn | Konto kodu podatkowego, na podatek od każdego wiersza |
| Ma | Konto bankowe lub gotówkowe, na łączną kwotę |

Wiersz z pozycją zapasów obciąża konto `Inventory on hand` oraz zwiększa `Qty on hand` i `Qty owned`.

### Przelew między kontami

| | Konto |
|---|---|
| Wn | Konto bankowe, na które wpłynęły pieniądze |
| Ma | Konto bankowe, z którego zapłacono |

Oba konta bankowe są księgowane bezpośrednio. Konto `Inter Account Transfers` jest używane tylko wtedy, gdy przelew zarejestrowano jako osobną płatność i osobny wpływ, oba przypisane do tego konta: zobacz [Przelewy między kontami](/banking/transfers/).

### Uzgodnienie salda bankowego

Niczego nie księguje. Porównuje saldo z wyciągu z rozliczonymi transakcjami.

## Sprzedaż

### Faktura sprzedaży

| | Konto |
|---|---|
| Wn | `Accounts receivable` (klient, ta faktura), na łączną kwotę |
| Ma | Konto wiersza, na kwotę netto każdego wiersza. Dla pozycji zapasów: `Inventory - sales` albo własne konto przychodów tej pozycji |
| Ma | Konto kodu podatkowego, na podatek |

Dla każdego wiersza z pozycją zapasów dodatkowo:

| | Konto | Kwota |
|---|---|---|
| Wn | `Inventory - cost` albo własne konto kosztów tej pozycji | Ilość × koszt jednostkowy pozycji w dniu faktury |
| Ma | `Inventory on hand` | Ta sama |

Opcje:

| Opcja | Księgowanie |
|---|---|
| `Rounding` | Różnica z zaokrąglenia na `Rounding expense` |
| `Withholding tax` | Wn `Withholding tax receivable` (klient), Ma `Accounts receivable`, na potrąconą kwotę |

Ilości: `Qty owned` w dół. `Qty to deliver` w górę albo `Qty on hand` w dół, jeśli zaznaczono `Also acts as delivery note`. Jeśli towar dostarczono przed fakturą, `Qty to invoice` idzie w dół, a `Qty to deliver` się nie zmienia.

### Nota kredytowa

Odwrotność faktury sprzedaży.

| | Konto |
|---|---|
| Wn | Konto wiersza, kwota netto |
| Wn | Konto kodu podatkowego, podatek |
| Ma | `Accounts receivable` (klient; wybrana faktura albo faktura dopasowana automatycznie) |

Dla pozycji zapasów: Wn `Inventory on hand`, Ma `Inventory - cost`, po koszcie jednostkowym z dnia noty kredytowej.

### Opłata za zwłokę

| | Konto |
|---|---|
| Wn | `Accounts receivable` (klient, faktura) |
| Ma | `Late payment fees` |

### Czas rozliczeniowy

| Kiedy | Wn | Ma |
|---|---|---|
| Po wprowadzeniu | `Billable time` (klient) | `Billable time - movement` |
| Po zafakturowaniu, z datą faktury | `Billable time - movement` | `Billable time` (klient) |
| | (a wiersz faktury jest księgowany po stronie Ma konta `Billable time - invoiced`) | |
| Po odpisaniu, z datą odpisu | `Billable time - movement` | `Billable time` (klient) |

### Potwierdzenie poboru podatku u źródła

| | Konto |
|---|---|
| Wn | `Withholding tax` |
| Ma | `Withholding tax receivable` (klient) |

## Zakupy

### Faktura zakupowa

| | Konto |
|---|---|
| Wn | Konto wiersza, kwota netto. Dla pozycji zapasów: `Inventory on hand` |
| Wn | Konto kodu podatkowego, podatek |
| Ma | `Accounts payable` (dostawca, ta faktura), na łączną kwotę |

Opcje:

| Opcja | Księgowanie |
|---|---|
| `Freight-in` | Kwota transportu jest doliczana do wierszy z zapasami proporcjonalnie do ich wartości |
| `Withholding tax` | Wn `Accounts payable`, Ma `Withholding tax payable` (dostawca) |

Ilości: `Qty owned` w górę. `Qty to receive` w górę albo `Qty on hand` w górę, jeśli zaznaczono `Also acts as goods receipt`. Jeśli towar odebrano przed fakturą, `Qty awaiting invoice` idzie w dół, a `Qty to receive` się nie zmienia.

### Nota debetowa

Odwrotność faktury zakupowej: Wn `Accounts payable`; Ma konto wiersza albo `Inventory on hand`; Ma podatek.

### Rozliczenie wydatków

| | Konto |
|---|---|
| Wn | Konto wiersza, kwota netto |
| Wn | Konto kodu podatkowego, podatek |
| Ma | Zależy od pola `Paid by`: pracownik → `Employee clearing account`; konto kapitałowe → `Capital Accounts`; osoba rozliczająca wydatki → `Expense claims` |

## Płace

### Odcinek wypłaty

| | Konto | Kwota |
|---|---|---|
| Wn | Konto kosztów każdego składnika wynagrodzenia | Wynagrodzenia |
| Ma | Konto każdego potrącenia | Potrącenia |
| Ma | `Employee clearing account` (pracownik) | Wynagrodzenie netto = wynagrodzenia − potrącenia |
| Wn | Konto kosztów każdej składki | Składki |
| Ma | Konto zobowiązań każdej składki | Składki |

## Majątek

### Wpis amortyzacji środków trwałych

| | Konto |
|---|---|
| Wn | `Fixed assets - depreciation` albo własne konto kosztów środka trwałego |
| Ma | `Fixed assets, accumulated depreciation` (środek trwały) |

### Wpis amortyzacji wartości niematerialnych i prawnych

| | Konto |
|---|---|
| Wn | `Intangible assets - amortization` |
| Ma | `Intangible assets, accumulated amortization` (składnik) |

### Zbycie środka trwałego albo wartości niematerialnej i prawnej

To nie jest dokument: wynika z zaznaczenia pola wyboru dotyczącego zbycia w danych składnika majątku. Z datą zbycia:

| | Konto | Kwota |
|---|---|---|
| Wn | Skumulowana amortyzacja (składnik) | Skumulowana amortyzacja |
| Wn | `Fixed assets - loss on disposal` albo wybrane konto | Wartość księgowa |
| Ma | `Fixed assets, at cost` (składnik) | Koszt nabycia |

Przychód ze sprzedaży zaksięgowany na konto kosztu nabycia tego składnika, z datą nie późniejszą niż data zbycia, zmniejsza kwotę, która trafia na stratę ze zbycia. Zobacz [Środki trwałe](/assets/fixed-assets/).

## Zapasy

### Odpis zapasów

| | Konto | Kwota |
|---|---|---|
| Wn | Wybrane konto odpisu (domyślnie: konto kosztów „Spisywanie zapasów”) | Ilość × koszt jednostkowy z tego dnia |
| Ma | `Inventory on hand` | Ta sama |

### Zlecenie produkcyjne

| | Konto | Kwota |
|---|---|---|
| Ma | `Inventory on hand`, dla każdego materiału | Ilość × koszt jednostkowy |
| Ma | Każde dodane konto kosztów niezwiązanych z zapasami | Wpisana kwota |
| Wn | `Inventory on hand`, dla wyrobu gotowego | Suma powyższych |

### Koszt jednostkowy

Każdy „koszt jednostkowy” wymieniony powyżej to wpis danej pozycji w `Settings` → `Inventory Unit Costs` z najpóźniejszą datą nie późniejszą niż data transakcji. Gdy wpisu nie ma, koszt wynosi zero. Zobacz [Wycena zapasów](/inventory/costing/).

## Wpis do księgi

Dokładnie te kwoty po stronie Winien i Ma, które wpisano, plus wiersze podatku tam, gdzie użyto kodu podatkowego. Różnica wynikająca z niezbilansowania jest księgowana na `Suspense`.

## Salda początkowe

Każde saldo początkowe jest księgowane na własnym koncie, a jego druga strona trafia na `Retained earnings`. Salda początkowe poprzedzają wszystkie transakcje z datą. Zobacz [Salda początkowe](/accountants/starting-balances/).

## Podatek

| W wierszu | Księgowanie |
|---|---|
| Kwota bez podatku | Kwota netto na konto wiersza; podatek jest doliczany i księgowany na konto kodu podatkowego |
| Kwota z podatkiem | Podatek = kwota ÷ (100 + stawka) × stawka, wyłączany z kwoty; reszta na konto wiersza |
| Kod `Reverse charged` | Podatek jest księgowany dwa razy, po stronie Winien i po stronie Ma, co razem daje zero |
| Kod `Pass-through (100%)` | Cała kwota wiersza na konto kodu podatkowego |
| Kod z wieloma stawkami | Każdy składnik na własne konto |

## Zapisy, które Manager dodaje przy sporządzaniu raportów

Nie są one przechowywane ani powiązane z dokumentem. Są wyliczane za każdym razem, gdy uruchamiany jest raport.

| Zapis | Co robi | Zobacz |
|---|---|---|
| Zysk do kapitału własnego | Każdy zapis na koncie przychodów lub kosztów jest też wliczany do `Retained earnings` w bilansie | [Koniec roku](/accountants/year-end/) |
| Przeszacowanie walut obcych | Przelicza każde saldo w walucie obcej po najnowszym kursie nie późniejszym niż data raportu; różnica trafia na `Foreign exchange gains (losses)` | [Zyski i straty kursowe](/currencies/gains-and-losses/) |
| Przeszacowanie inwestycji | Wycenia każdą inwestycję jako ilość × najnowsza cena rynkowa; różnica trafia na `Investment gains (losses)` | [Inwestycje](/assets/investments/) |
| Ujemne zapasy | Przenosi wartość pozycji o zerowej lub ujemnej posiadanej ilości z `Inventory on hand` na `Negative inventory clearing` | [Problemy z zapasami](/inventory/troubleshooting/) |
| Automatyczne dopasowanie faktur | Przypisuje wpływy, płatności i noty, w których nie wskazano faktury, do faktur w kolejności terminów płatności | [Otrzymywanie zapłaty](/sales/getting-paid/) |
| Metoda kasowa | Gdy raport korzysta z opcji `Cash basis`: usuwa niezapłaconą część przychodu, kosztu i podatku z każdej faktury | [Zysk to nie gotówka](/concepts/profit-vs-cash/) |
| Pożyczka międzydziałowa | Bilansuje każdy dział, gdy transakcja dotyczy więcej niż jednego działu | [Działy i projekty](/accountants/divisions-and-projects/) |

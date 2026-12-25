---
title: "Wycena zapasów"
description: "Jak Manager ustala, ile kosztował Cię sprzedany towar. Średni koszt, koszty jednostkowe i korekta kosztów zapasów, którą trzeba uruchamiać."
sourceHash: "88594c6d35e8"
---
Gdy sprzedajesz pozycję, Manager musi wiedzieć, ile Cię ona kosztowała, żeby pokazać zysk. Jeśli tę samą pozycję kupowano w różnym czasie po różnych cenach, którą cenę przyjąć?

## Średni koszt

Manager stosuje **ruchomą średnią ważoną**. Wszystkie sztuki danej pozycji są traktowane jako jedna pula. Każdy zakup dodaje do puli swoją ilość i swój koszt. Koszt jednej sztuki to łączny koszt puli podzielony przez jej ilość. Każda sprzedaż zdejmuje sztuki z puli po tej średniej.

::: example
Kupujesz 10 sztuk po 5.00, a potem 10 sztuk po 7.00. Masz 20 sztuk, które kosztowały 120.00, więc średnia wynosi 6.00. Sprzedajesz 8 sztuk: ich koszt to 48.00. Zostaje Ci 12 sztuk po 6.00 o wartości 72.00.
:::

Wypróbuj to. Kupuj po różnych cenach, sprzedawaj i obserwuj średnią.

<div data-widget="average-cost"></div>

Na co zwrócić uwagę:

- Zakup po nowej cenie zmienia średnią dla całego towaru na stanie.
- Sprzedaż nie zmienia średniej.
- Cena sprzedaży nie ma nic wspólnego z kosztem.

## Gdzie Manager przechowuje koszt: koszty jednostkowe

Manager przechowuje koszt jednej sztuki każdej pozycji jako listę z datami, w sekcji `Settings` → `Inventory Unit Costs`. Każdy wpis ma pola `Date`, `Inventory Item` i `Unit cost` w walucie podstawowej.

Gdy sprzedajesz pozycję, odpisujesz ją albo zużywasz w produkcji, Manager szuka kosztu jednostkowego tej pozycji **z dnia transakcji lub wcześniejszego** i bierze najnowszy. Wpis obowiązuje, dopóki nie zastąpi go wpis z późniejszą datą.

| Jeśli | To |
|---|---|
| Pozycja ma koszt jednostkowy z dnia sprzedaży lub wcześniejszego | Koszt własny sprzedaży = ilość × ten koszt jednostkowy |
| Pozycja nie ma żadnego kosztu jednostkowego | Koszt własny sprzedaży = zero. Ilości nadal się zmieniają. Zysk jest zawyżony, dopóki tego nie poprawisz |

## Korekta kosztów zapasów

Koszty jednostkowe **nie** są aktualizowane automatycznie przy każdym zakupie. Aktualizujesz je, uruchamiając funkcję `Inventory Cost Correction`.

Funkcja przechodzi dla każdej pozycji przez wszystkie zakupy, sprzedaże, odpisy i zlecenia produkcyjne w kolejności dat, oblicza ruchomą średnią w każdym momencie i porównuje wynik z zapisanymi kosztami jednostkowymi. Następnie pokazuje, co proponuje zmienić.

### Jak ją uruchomić

1. Przejdź do `Settings` → `Inventory Unit Costs` i kliknij `Inventory Cost Correction`. Możesz też na zakładce `Inventory Items` kliknąć `Recalculate` nad kolumną `Total cost`.
2. Manager wyświetli, pozycja po pozycji, koszty jednostkowe, które chce utworzyć, zmienić lub usunąć.
3. Zostaw zaznaczone te, które akceptujesz, i kliknij `Apply Changes`.

Raporty zmieniają się od razu: koszt własny sprzedaży, zysk i wartość zapasów korzystają z nowych kosztów jednostkowych.

### Kiedy ją uruchamiać

- Zanim sprawdzisz zysk za dany okres: co najmniej raz w miesiącu.
- Po wprowadzeniu lub poprawieniu zakupów z datą wsteczną.
- Po wprowadzeniu zleceń produkcyjnych.
- Na koniec roku, przed zablokowaniem okresu.

### Dlaczego nie dzieje się to automatycznie

Zmiana jednego zakupu może zmienić koszt każdej późniejszej sprzedaży tej pozycji oraz wszystkiego, co z niej wyprodukowano. Gdyby działo się to po cichu, przy każdym zapisaniu dokumentu, dane z przeszłości zmieniałyby się bez ostrzeżenia. Uruchamiając korektę samodzielnie, to Ty decydujesz, kiedy liczby się zmieniają.

Korekta respektuje [datę zablokowania](/accountants/lock-date/): koszty jednostkowe w zablokowanym okresie pozostają nietknięte.

### Koszty jednostkowe można też ustawić ręcznie

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Przydaje się to przy kosztach standardowych albo po to, by nadać pozycji pierwszy koszt w dniu rozpoczęcia pracy.

## Ten sam przykład z datami

| Data | Dokument | Ilość | Wartość | Ilość posiadanego | Całkowity koszt | Średnia |
|---|---|--:|--:|--:|--:|--:|
| 1 mar | Faktura zakupowa, 10 po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar | Faktura zakupowa, 10 po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar | Faktura sprzedaży, 8 po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

Funkcja `Inventory Cost Correction` tworzy dla tej pozycji jeden koszt jednostkowy: 15 marca, 6.00. Sprzedaż z 15 marca jest wtedy księgowana tak:

| Konto | Winien | Ma |
|---|--:|--:|
| Należności | 96.00 | |
| Inwentarz - obroty ze sprzedaży | | 96.00 |
| Inwentarz - koszt | 48.00 | |
| Stan magazynu | | 48.00 |

Dopóki nie uruchomisz korekty, pozycja nie ma kosztu jednostkowego, a dwa ostatnie wiersze mają wartość zero.

## Co wchodzi w koszt

| Dokument | Wpływ na koszt |
|---|---|
| Faktura zakupowa, płatność lub rozliczenie wydatków z tą pozycją | Dodaje kwotę wiersza, przeliczoną na walutę podstawową po kursie z dokumentu, do konta `Inventory on hand` |
| Pole `Freight-in` na fakturze zakupowej | Dolicza transport, cło i podobne koszty do pozycji zapasów na tej fakturze, proporcjonalnie do wartości każdego wiersza |
| Wiersz zakupu z pozycją i pustym polem `Qty` | Dodaje kwotę do wartości pozycji bez zmiany ilości. Zobacz [Transport zafakturowany przez kogoś innego](#freight-billed-by-someone-else) |
| Nota debetowa | Odejmuje zwróconą kwotę |
| Zlecenie produkcyjne | Koszt wyrobu gotowego to zużyte materiały plus inne koszty, które dodasz. Zobacz [Zestawy i zlecenia produkcyjne](/inventory/kits-and-production/) |
| Saldo początkowe | Ilość posiadana × średni koszt, który wpiszesz |

Podatek, który możesz odliczyć, nie wchodzi w koszt.

### Przykład z kosztami transportu

Faktura zakupowa ma dwa wiersze: pozycję A za 600 i pozycję B za 400. Transport kosztuje 100. Zaznacz pole `Freight-in` i dodaj wiersz na 100.

- Koszt pozycji A wynosi teraz 600 + 60 = 660.
- Koszt pozycji B wynosi teraz 400 + 40 = 440.

### Transport zafakturowany przez kogoś innego

Pole `Freight-in` działa tylko wtedy, gdy transport jest na tej samej fakturze zakupowej co towar. Często tak nie jest: firma przewozowa, agencja celna albo urząd celny wystawiają osobny dokument albo płacisz im od ręki.

Takie koszty dolicz do pozycji samodzielnie. Na fakturze zakupowej lub płatności za transport:

1. Dodaj wiersz i wybierz pozycję zapasów, której dotyczy koszt.
2. Wyczyść pole `Qty`, tak aby było puste.
3. Wpisz koszt jako kwotę, a w opisie podaj, czego dotyczy.

Kwota zostaje doliczona do wartości pozycji na koncie `Inventory on hand`. Ilość się nie zmienia, więc średni koszt pozycji rośnie. Dodaj po jednym wierszu dla każdej pozycji, na którą przypada część kosztu.

::: example
Kupujesz od dostawcy 100 sztuk po 4.00. Kurier wystawia Ci fakturę na 20.00 za ich dostarczenie. Na fakturze kuriera dodaj wiersz z tą pozycją, bez ilości, na kwotę 20.00. Pozycja obejmuje teraz 100 sztuk, które kosztowały 420.00: średnio 4.20.
:::

Taki sam wiersz możesz zastosować na fakturze samego dostawcy, zamiast pola `Freight-in`, gdy koszt nie powinien być dzielony proporcjonalnie do wartości. Ciężkiej, taniej pozycji może należeć się większa część kosztu transportu niż lekkiej i drogiej. O podziale decydujesz Ty.

Oba dokumenty mogą mieć różne daty. Dodatkowy koszt liczy się od daty dokumentu za transport. Potem uruchom funkcję `Inventory Cost Correction`.

## Kiedy koszt jest ujmowany

Koszt własny sprzedaży jest księgowany z **datą faktury** (albo z datą wpływu przy sprzedaży za gotówkę), a nie z datą dostawy. Przychód i jego koszt trafiają do tego samego okresu.

## Saldo początkowe też wymaga kosztu jednostkowego

Saldo początkowe ustala ilość i wartość, od których zaczynasz. Nie tworzy kosztu jednostkowego. Po wprowadzeniu sald początkowych uruchom funkcję `Inventory Cost Correction`, gdy będziesz mieć już jakieś transakcje, albo dodaj dla każdej pozycji koszt jednostkowy z datą rozpoczęcia pracy, równy jej początkowemu średniemu kosztowi.

## Pole „Metoda wyceny”

Każda pozycja ma pole `Valuation method` z opcjami `First in, first out`, `Weighted average cost` i `Manual`. Pole to informuje, jaką metodę stosujesz dla danej pozycji, i można je wyświetlić jako kolumnę. Funkcja `Inventory Cost Correction` oblicza ruchomą średnią ważoną.

Raport `Inventory Costing Calculation Worksheet` potrafi wycenić zapasy końcowe na wybrany dzień metodą „pierwsze weszło, pierwsze wyszło” albo metodą średniej ważonej. Jest to pomoc obliczeniowa i nie zmienia Twoich kont.

## Dla księgowych

::: accountant
- System prowadzi ewidencję ciągłą. Zakupy są aktywowane na koncie kontrolnym zapasów, a koszt własny sprzedaży jest ujmowany z datą sprzedaży po koszcie jednostkowym obowiązującym na ten dzień.
- Koszt jednostkowy to szereg czasowy w danych podstawowych, a nie warstwa na poziomie transakcji. Zmiana lub usunięcie wpisu kosztu jednostkowego powoduje ponowną wycenę każdego rozchodu w okresie jego obowiązywania.
- Korekta przechodzi przez każdą pozycję chronologicznie, prowadzi bieżącą ilość i wartość, w każdym dniu z rozchodami ustawia koszt jednostkowy na wartość ÷ ilość i scala następujące po sobie jednakowe koszty. Powtarza obliczenia, tak aby łańcuchy zleceń produkcyjnych były zbieżne.
- Rozchody, które sprowadziłyby ilość poniżej zera, są wyceniane dopiero wtedy, gdy późniejsze przychody przywrócą ilość nieujemną.
- W chwili sporządzania raportu wartość każdej pozycji, która ma zerową lub ujemną ilość posiadaną, a mimo to pozostała na niej jakaś wartość, jest przenoszona na konto `Negative inventory clearing`. Zobacz [Problemy z zapasami](/inventory/troubleshooting/).
- Raport `Inventory Value Summary` powinien zgadzać się z kontami kontrolnymi zapasów w bilansie.
:::

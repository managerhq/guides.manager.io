---
title: "Lokalizacje, przeniesienia i odpisy"
description: "Śledź towar w więcej niż jednym miejscu, przenoś go między nimi i ewidencjonuj towar utracony, uszkodzony lub zużyty."
sourceHash: "83c1ffe0bb75"
---
## Lokalizacje zapasów

Jeśli trzymasz towar w więcej niż jednym miejscu, na przykład w magazynie i w sklepie, w dwóch magazynach albo w samochodzie dostawczym, Manager może śledzić ilość na stanie w każdym z nich.

### Skonfiguruj lokalizacje

Przejdź do `Settings` → `Inventory Locations`. Zawsze istnieje jedna wbudowana lokalizacja, domyślna, której nazwę możesz zmienić. Kliknij `New Inventory Location`, aby dodać kolejne. Każda ma pole `Name` i opcjonalne pole `Code`.

Gdy dodajesz pierwsze lokalizacje, wszystko, co już masz, znajduje się w lokalizacji domyślnej. Policz, co gdzie leży, a potem przenieś towar za pomocą [przeniesień zapasów](#inventory-transfers).

Gdy przestajesz korzystać z lokalizacji, otwórz ją do edycji i zaznacz pole `Inactive`. Znika ona z list, a jej historia zostaje.

### Korzystaj z nich

Gdy masz więcej niż jedną lokalizację, dokumenty, które fizycznie przemieszczają towar, pytają o miejsce:

| Dokument | Pole |
|---|---|
| Odbiór towaru | `To` |
| List przewozowy | `From` |
| Faktura sprzedaży z zaznaczonym polem `Also acts as delivery note` | `Inventory Location` |
| Faktura zakupowa z zaznaczonym polem `Also acts as goods receipt` | `Inventory Location` |
| Wpływ, płatność lub rozliczenie wydatków z pozycją zapasów | `Inventory Location` |
| Odpis zapasów, zlecenie produkcyjne | `Inventory Location` |

Jeśli zostawisz pole puste, zostanie użyta lokalizacja domyślna.

### Zobacz ilości według lokalizacji

- Kliknij wartość w kolumnie `Qty on hand` wybranej pozycji na zakładce `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokalizacje dotyczą wyłącznie kolumny `Qty on hand`. Własność i koszt są śledzone dla pozycji jako całości: średni koszt jest taki sam bez względu na to, gdzie pozycja się znajduje.

## Przeniesienia zapasów

Przeniesienie przemieszcza towar z jednej lokalizacji do drugiej. Nie zmienia tego, ile masz na własność ani ile to jest warte, i nie wpływa na Twoje konta.

Włącz zakładkę `Inventory Transfers` za pomocą przycisku `Customize`. Kliknij `New Inventory Transfer`.

| Pole | Co wpisać |
|---|---|
| `Date` | Kiedy towar został przemieszczony |
| `Reference` | Opcjonalne |
| `From` | Lokalizacja, którą towar opuścił |
| `To` | Lokalizacja, do której trafił |
| Wiersze | `Item`, `Qty` |

Wartość `Qty on hand` maleje w jednej lokalizacji i rośnie w drugiej. Suma się nie zmienia.

Przeniesienie przemieszcza wszystko, co fizycznie znajduje się na miejscu, bez względu na to, czy nadal jest Twoją własnością, czy zostało już zafakturowane klientowi.

## Odpisy zapasów

Odpis usuwa towar, który ubył z innego powodu niż sprzedaż:

- towar uszkodzony, przeterminowany lub skradziony,
- niedobór wykryty podczas liczenia towaru,
- towar zużyty przez samą firmę albo rozdany jako próbki.

Włącz zakładkę `Inventory Write-offs`. Kliknij `New Write-off`.

| Pole | Co wpisać |
|---|---|
| `Date` | Kiedy strata nastąpiła lub została wykryta |
| `Reference` | Opcjonalne |
| `Inventory Location` | Gdzie znajdował się towar |
| `Description` | Przyczyna |
| Wiersze | `Inventory Item`, `Qty` |
| `Account` | Konto kosztów, na które trafia koszt. Przy zwykłych stratach zostaw konto domyślne |
| `Tax Code` | Jeśli Twoje przepisy podatkowe wymagają opodatkowania towaru pobranego na własne potrzeby |
| `Project`, `Division` | Jeśli z nich korzystasz |

### Co robi odpis

Wartości `Qty on hand` i `Qty owned` maleją. Koszt pozycji, po ich koszcie jednostkowym z tego dnia, schodzi z konta `Inventory on hand`.

Odpis 3 sztuk o koszcie jednostkowym 6.00:

| Konto | Winien | Ma |
|---|--:|--:|
| Spisywanie zapasów | 18.00 | |
| Stan magazynu | | 18.00 |

### Wybór innego konta

| Sytuacja | Konto |
|---|---|
| Rozdane próbki | Konto kosztów marketingu |
| Towar zużyty w biurze | Odpowiednie konto kosztów |
| Towar zamieniony w wyposażenie firmy | `Fixed assets, at cost`, a następnie dany środek trwały |
| Towar zabrany przez właściciela | `Capital Accounts` → właściciel, jako wypłata właściciela |

## Towar, który się odnalazł: przyjęcie nadwyżki

Czasem masz więcej, niż wynika z ewidencji: liczenie wykazuje dodatkowe sztuki, dostawca dostarczył więcej, niż zafakturował, albo odpisany towar się odnajduje. Nie ma osobnej zakładki do przyjmowania nadwyżek. Użyj wpisu do księgi.

1. `Journal Entries` → `New Journal Entry`.
2. Zaznacz `Column` → `Item` oraz `Column` → `Qty`.
3. W pierwszym wierszu wybierz pozycję zapasów. Kontem staje się `Inventory on hand`. W polu `Qty` wpisz znalezioną ilość, a w polu `Debit` wartość tych sztuk.
4. W drugim wierszu zaksięguj tę samą kwotę po stronie Ma konta, którego używasz do korekt zapasów. Zwykle wybiera się konto, na które trafiają odpisy, tak aby zyski i straty z liczenia towaru kompensowały się w jednym miejscu.

Manager nie ustala wartości za Ciebie. Wybierasz ją samodzielnie:

| Sytuacja | Jaką wartość przyjąć |
|---|---|
| Dodatkowe sztuki znalezione podczas liczenia | Ilość × bieżąca wartość `Average cost` pozycji. Średnia się nie zmienia |
| Odnalazł się towar odpisany wcześniej | Kwota pierwotnego odpisu, tak aby został dokładnie odwrócony |
| Pozycja, której dawno nie kupowano | Ilość × aktualna cena dostawcy, jeśli pozwalają na to Twoje zasady rachunkowości |

Przyjęcie nadwyżki 2 lamp po średnim koszcie 196.06:

| Konto | Winien | Ma |
|---|--:|--:|
| Stan magazynu (Lampa stołowa, ilość 2) | 392.12 | |
| Spisywanie zapasów | | 392.12 |

Jednym wpisem do księgi można przyjąć nadwyżkę kilku pozycji: dodaj po jednym wierszu po stronie Winien dla każdej z nich i jeden wiersz po stronie Ma na łączną kwotę.

## Liczenie towaru

Licz towar regularnie: co najmniej na koniec roku.

1. Dodaj kolumnę `Qty on hand` do listy `Inventory Items` i kliknij `Copy to clipboard`, aby wkleić listę do arkusza kalkulacyjnego jako arkusz spisowy.
2. Policz towar.
3. Dla każdej pozycji, dla której policzona ilość jest **mniejsza** niż liczba w Managerze, wprowadź odpis na różnicę.
4. Dla każdej pozycji, dla której policzona ilość jest **większa**, najpierw ustal przyczynę. Zwykle nie wprowadzono zakupu lub odbioru towaru albo sprzedaż wprowadzono dwa razy. Popraw to. Jeśli nie znajdziesz przyczyny, przyjmij nadwyżkę. Zobacz [Towar, który się odnalazł: przyjęcie nadwyżki](#stock-you-find-writing-on).
5. Uruchom funkcję `Inventory Cost Correction`.

Aby wprowadzić wiele wierszy odpisu naraz, użyj funkcji `Batch Create`. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

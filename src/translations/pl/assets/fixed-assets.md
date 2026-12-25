---
title: "Środki trwałe i amortyzacja"
description: "Rejestruj sprzęt, pojazdy i budynki, rozkładaj ich koszt na lata użytkowania i rozliczaj ich sprzedaż lub likwidację."
sourceHash: "60f9b8881bfa"
---
Środek trwały to coś, co firma kupuje, aby używać tego przez kilka lat: pojazd, maszyna, komputer, meble, budynek. Jego koszt nie jest kosztem roku, w którym został kupiony. Rozkłada się go na okres użytkowania. Część obciążająca każdy rok nazywa się **amortyzacją**.

::: owner
Kupujesz samochód dostawczy za 20,000 i zamierzasz używać go przez pięć lat. Gdyby całe 20,000 obciążyło tegoroczny zysk, ten rok wyglądałby fatalnie, a następne cztery zbyt dobrze, chociaż samochód pracował w każdym z nich równie ciężko. Amortyzacja przypisuje każdemu rokowi jego część.
:::

## Trzy konta

| Konto | Rodzaj | Co zawiera |
|---|---|---|
| `Fixed assets, at cost` | Aktywa | Kwotę zapłaconą za środki trwałe |
| `Fixed assets, accumulated depreciation` | Aktywa (ujemne) | Całą dotychczas naliczoną amortyzację |
| `Fixed assets - depreciation` | Wydatki | Amortyzację naliczoną w okresie |

**Wartość księgowa** = koszt − skumulowana amortyzacja. W tej wartości środek trwały jest wykazywany w bilansie.

## 1. Utwórz środek trwały

Włącz zakładkę `Fixed Assets`, klikając `Customize`. Kliknij `New Fixed Asset`.

| Pole | Co wpisać |
|---|---|
| `Item code` | Opcjonalnie: numer inwentarzowy |
| `Item name` | Na przykład „Samochód dostawczy, ABC-123” |
| `Description` | Opcjonalnie: numer seryjny, miejsce użytkowania |
| `Depreciation rate` | Procent rocznie. Korzysta z niej arkusz obliczeniowy amortyzacji |
| `Division` | Jeśli używasz działów |
| Konta kontrolne | Jeśli utworzono niestandardowe: dla kosztu i dla skumulowanej amortyzacji |
| `Custom depreciation expense account` | Aby amortyzacja tego środka trwałego obciążała inne konto kosztów |

Nie ma pola na koszt. Koszt pochodzi z transakcji, którą środek trwały został kupiony.

## 2. Zarejestruj zakup

W płatności albo fakturze zakupowej za środek trwały:

1. W wierszu wybierz konto `Fixed assets, at cost`.
2. Wybierz środek trwały w polu `Fixed asset`, które się pojawi.
3. Wpisz kwotę.

| Konto | Winien | Ma |
|---|--:|--:|
| Środki trwałe, po cenie zakupu (Samochód dostawczy) | 20,000.00 | |
| Gotówka i jej ekwiwalenty | | 20,000.00 |

`Acquisition cost` środka trwałego jest teraz widoczny na zakładce `Fixed Assets`.

Samo utworzenie środka trwałego niczego nie zapisuje na Twoich kontach. Dopóki nie wprowadzisz zakupu, środek trwały figuruje na zakładce `Fixed Assets` bez kosztu. To, jakiego dokumentu użyć, zależy od sposobu zapłaty:

| Sposób zakupu | Zarejestruj |
|---|---|
| Zapłata od razu z konta bankowego lub kasy | Płatność |
| Na termin u dostawcy | [Faktura zakupowa](/purchases/purchase-invoices/) |
| Ktoś zapłacił z własnej kieszeni | [Rozliczenie wydatków](/purchases/expense-claims/) |
| Kredyt, z którego bank zapłacił bezpośrednio sprzedawcy | [Wpis do księgi](/accountants/journal-entries/): Winien `Fixed assets, at cost` → środek trwały, Ma konto kredytu |

::: note Spłaty kredytu nie są częścią środka trwałego
Gdy środek trwały jest finansowany kredytem, najpierw utwórz konto zobowiązań dla tego kredytu. Spłaty trafiają na to konto kredytu, a odsetki na konto kosztów. Nie zmieniają one kosztu, amortyzacji ani wartości księgowej środka trwałego.
:::

Późniejsze nakłady, które ulepszają środek trwały, na przykład nowy silnik, dodaje się w ten sam sposób. Naprawy i przeglądy to zwykłe koszty.

Jeśli środek trwały był już w firmie przed rozpoczęciem pracy z Managerem, wpisz jego koszt i dotychczasową amortyzację w `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Zarejestruj amortyzację

Manager nie amortyzuje automatycznie. Amortyzację wprowadzasz samodzielnie, zwykle raz w roku albo raz w miesiącu.

Włącz zakładkę `Depreciation Entries`. Kliknij `New Depreciation Entry`.

| Pole | Co wpisać |
|---|---|
| `Date` | Ostatni dzień okresu |
| `Reference`, `Description` | Opcjonalne |
| Wiersze | `Fixed asset` i `Amount` dla każdego środka trwałego |

| Konto | Winien | Ma |
|---|--:|--:|
| Środki trwałe - amortyzacja | 4,000.00 | |
| Środki trwałe, skumulowana amortyzacja (Samochód dostawczy) | | 4,000.00 |

Manager sumuje to, co wprowadzasz. Na zakładce `Fixed Assets` kliknij kwotę w kolumnie `Depreciation` przy środku trwałym, aby zobaczyć wszystkie dotyczące go wpisy.

::: example Metoda liniowa, co miesiąc
Maszyna pakująca kosztuje 10,500 i ma służyć 10 lat, czyli 120 miesięcy. Co miesiąc wpisujesz 10,500 ÷ 120 = 87.50.
:::

### Niech policzy to Manager

`Reports` → `Depreciation Calculation Worksheet` oblicza kwoty za Ciebie.

1. Kliknij `New Report` i podaj okres.
2. Dla każdego środka trwałego raport pokazuje obliczoną przez siebie amortyzację, amortyzację już wprowadzoną za ten okres i różnicę.
3. Kliknij `New Depreciation Entry` w raporcie. Manager wypełni wpis amortyzacji różnicami, z datą ostatniego dnia okresu. Sprawdź kwoty, zmień te, które tego wymagają, i kliknij `Create`.

Arkusz stosuje metodę **degresywną**: w każdym okresie nalicza amortyzację według wartości pola `Depreciation rate` od wartości księgowej na początek okresu, proporcjonalnie do liczby dni. Środki trwałe kupione w trakcie okresu są amortyzowane od dnia zakupu.

Dwie rzeczy, o których trzeba wiedzieć:

- **Pracuj w kolejności dat.** Arkusz wychodzi od wartości księgowej każdego środka trwałego w pierwszym dniu okresu. Jeśli amortyzacja za wcześniejszy okres nie została jeszcze wprowadzona, ta wartość księgowa jest za wysoka, a więc i wynik. Najpierw wprowadź wcześniejsze okresy.
- **Stawka dotyczy 365 dni.** Amortyzacja za jeden dzień to stawka roczna ÷ 365, więc w roku przestępnym wychodzi minimalnie więcej niż w zwykłym.

### Porównanie dwóch metod

| Metoda | Odpis za każdy rok | Przebieg |
|---|---|---|
| Liniowa | Koszt × stawka | Co roku tyle samo, aż do zera |
| Degresywna | Wartość księgowa × stawka | Na początku więcej, później mniej, nigdy całkiem do zera |

<div data-widget="depreciation"></div>

Jeśli stosujesz metodę liniową albo inną metodę wymaganą przez przepisy podatkowe, oblicz kwoty samodzielnie i wpisz je we wpisie amortyzacji. Arkusz jest ułatwieniem, a nie obowiązkiem.

## Jak czytać zakładkę Środki trwałe

| Kolumna | Znaczenie |
|---|---|
| `Acquisition cost` | Suma tego, co zapłacono |
| `Depreciation` | Skumulowana amortyzacja |
| `Book value` | Koszt pomniejszony o amortyzację |
| `Status` | `Active` albo `Disposed` |

`Reports` → `Fixed Asset Summary` pokazuje koszt, amortyzację i wartość księgową za wybrany okres: to ewidencja środków trwałych.

## 4. Sprzedaj lub zlikwiduj środek trwały

Gdy środek trwały zostaje sprzedany, zlikwidowany, utracony albo oddany, usuń go z bilansu. W przeciwnym razie koszt i skumulowana amortyzacja będą rosły razem ze środkami trwałymi, których już nie masz.

Zrób to w tej kolejności:

1. **Nalicz amortyzację** do dnia zbycia, jeśli tak stanowią Twoje zasady rachunkowości.
2. **Jeśli środek trwały został sprzedany, najpierw zarejestruj sprzedaż.** Wprowadź wpływ (w Managerze nazywa się on „Rachunek”) albo fakturę sprzedaży, jeśli kupujący płaci później, z datą nie późniejszą niż dzień zbycia. W wierszu wybierz konto `Fixed assets, at cost`, a następnie środek trwały, i wpisz cenę sprzedaży. Zmniejsza to wartość, w jakiej środek trwały figuruje w Twoich księgach.
3. **Oznacz go jako zbyty.** Edytuj środek trwały, zaznacz `Disposed fixed asset`, wpisz datę w polu `Date of disposal` i kliknij `Update`.

W dniu zbycia Manager usuwa wszystko, co zostało dla tego środka trwałego na kontach `Fixed assets, at cost` oraz `Fixed assets, accumulated depreciation`, a różnicę przenosi na konto kosztów `Fixed assets - loss on disposal`. Aby użyć innego konta, wybierz je w polu `Account`, które pojawia się obok daty.

Ponieważ cena sprzedaży została już odjęta od środka trwałego, na konto `Fixed assets - loss on disposal` trafia wartość księgowa pomniejszona o cenę sprzedaży, czyli Twoja strata na sprzedaży. Jeśli cena sprzedaży była wyższa od wartości księgowej, jest to koszt ujemny, czyli zysk. Jeśli środek trwały został zlikwidowany i nic za niego nie uzyskano, jest to cała wartość księgowa.

::: example
Samochód dostawczy kosztował 20,000 i ma 12,000 skumulowanej amortyzacji, więc jego wartość księgowa wynosi 8,000. Sprzedajesz go za 9,500.

Wpływ:

| Konto | Winien | Ma |
|---|--:|--:|
| Gotówka i jej ekwiwalenty | 9,500.00 | |
| Środki trwałe, po cenie zakupu (Samochód dostawczy) | | 9,500.00 |

Zbycie, zaksięgowane przez Managera:

| Konto | Winien | Ma |
|---|--:|--:|
| Środki trwałe, skumulowana amortyzacja (Samochód dostawczy) | 12,000.00 | |
| Środki trwałe, po cenie zakupu (Samochód dostawczy) | | 10,500.00 |
| Środki trwałe - strata ze zbycia | | 1,500.00 |

Zapis 1,500 po stronie Ma na koncie kosztów: zysk na sprzedaży w wysokości 1,500.
:::

::: warning Zarejestruj sprzedaż, zanim zaznaczysz pole
Zbytego środka trwałego nie można już wybrać w nowych transakcjach, a zbycie obejmuje tylko kwoty z datą nie późniejszą niż dzień zbycia. Jeśli środek trwały został już oznaczony jako zbyty, odznacz pole, wprowadź sprzedaż i zaznacz je ponownie albo zarejestruj wpływ bezpośrednio na konto `Fixed assets - loss on disposal`. Kwota zysku jest w obu przypadkach taka sama.
:::

`Reports` → `Fixed Asset Summary` pokazuje całą historię za wybrany okres. Dla każdego środka trwałego zakupy są widoczne w kolumnie `Acquisition cost`, sprzedaż zarejestrowana w opisany wyżej sposób w kolumnie `Consideration received`, a kwoty usunięte przy zbyciu w kolumnie `Profit (loss)`. Sprzedaż zarejestrowana bezpośrednio na konto `Fixed assets - loss on disposal` nie pojawia się w tym raporcie, bo nie została zaksięgowana na środku trwałym.

Zbyty środek trwały zostaje na zakładce `Fixed Assets` ze statusem `Disposed`, a jego historia jest zachowana.

## Odpisanie całego kosztu w pierwszym roku

Niektóre przepisy podatkowe pozwalają odliczyć cały koszt środka trwałego w roku zakupu. Mimo to utwórz środek trwały i zarejestruj zakup tak jak powyżej. Następnie wprowadź wpis amortyzacji na cały koszt. Środek trwały zostaje w ewidencji z wartością księgową równą zero i o to właśnie chodzi: nadal jest Twój, a jeśli później go sprzedasz, cena sprzedaży będzie zyskiem.

Jeśli takie przepisy wymagają, aby środek trwały pozostał w użytkowaniu przez określoną liczbę lat, pilnuj tego za pomocą [pól niestandardowych](/customize/custom-fields/) dla środków trwałych, na przykład z datą przyjęcia do użytkowania, zastosowaną metodą i datą końca tego okresu. Pokazane jako kolumny, zamieniają zakładkę `Fixed Assets` w ewidencję, którą można sprawdzić przed zbyciem czegokolwiek.

## Przedmioty o niskiej wartości

Większość firm ustala próg, poniżej którego zakup jest po prostu kosztem, nawet jeśli przedmiot służy latami: zszywacz, krzesło. Próg ten mogą wyznaczać przepisy podatkowe.

---
title: "Wpisy do księgi"
description: "Kiedy używać wpisu do księgi, a kiedy nie, jak wypełnić formularz oraz typowe korekty z przykładami."
sourceHash: "f523927e0799"
---
Wpis do księgi to jedyne miejsce w Managerze, w którym samodzielnie wpisuje się kwoty po stronie Winien i po stronie Ma. Służy do korekt, których nie obejmuje żaden inny dokument.

## Kiedy go używać, a kiedy nie

Jeśli istnieje zakładka przeznaczona do danego celu, zawsze używaj właśnie jej. Daje ona numerację, statusy, zestawienia i raporty, których wpis do księgi nie zapewnia.

| Nie używaj wpisu do księgi do | Zamiast tego użyj |
|---|---|
| Pieniędzy otrzymanych lub zapłaconych | `Receipts`, `Payments` |
| Przenoszenia pieniędzy między własnymi kontami | `Inter Account Transfers` |
| Sprzedaży i zakupów z odroczonym terminem płatności | `Sales Invoices`, `Purchase Invoices` |
| Wynagrodzeń | `Payslips` |
| Amortyzacji | `Depreciation Entries` |
| Strat w zapasach | `Inventory Write-offs` |
| Sald otwarcia | `Settings` → `Starting Balances` |

Wpisu do księgi używaj do:

- rozliczeń międzyokresowych biernych i czynnych na koniec okresu,
- poprawienia kwoty zaksięgowanej na niewłaściwe konto, gdy nie można edytować pierwotnego dokumentu,
- podziału zysku na konta kapitałowe wspólników,
- uchwalenia dywidendy,
- zaksięgowania odsetek doliczonych do kredytu,
- odpisania nieściągalnej należności,
- przeksięgowań między kontami bilansowymi.

## Wypełnianie formularza

Otwórz zakładkę `Journal Entries` i kliknij `New Journal Entry`.

| Pole | Co wpisać |
|---|---|
| `Date` | Data, której dotyczy korekta |
| `Reference` | Numer. Zaznacz `Automatic reference`, aby Manager numerował wpisy za Ciebie |
| `Narration` | Powód dokonania wpisu. Napisz go z myślą o osobie, która przeczyta go za dwa lata |
| `Currency` | Tylko jeśli wpis jest w walucie obcej |

Każdy wiersz zawiera:

| Kolumna | Co wpisać |
|---|---|
| `Account` | Konto. Konta kontrolne wymagają wskazania klienta, dostawcy, pracownika, środka trwałego i tak dalej |
| `Description` | Opcjonalne szczegóły wiersza |
| `Debit` lub `Credit` | Kwota, tylko po jednej stronie: Winien albo Ma |
| `Tax Code` | Tylko jeśli wiersz ma się znaleźć w raportach podatkowych. Zobacz [Wiersze z kodem podatkowym](#lines-with-a-tax-code) |
| `Project`, `Division` | Jeśli ich używasz i konto na nie pozwala |

Kliknij `Add line`, aby dodać kolejne wiersze. Wpis musi mieć co najmniej dwa.

**Suma strony Winien musi być równa sumie strony Ma.** W trakcie pracy Manager pokazuje różnicę w polu `Out of balance`. Na liście kolumna `Status` pokazuje `Balanced` albo `Unbalanced`. Każda różnica w niezbilansowanym wpisie jest księgowana na konto `Suspense`, tak aby księgi jako całość nadal się bilansowały.

Opcje pod wierszami:

- `Column` → `Item`, `Description`, `Qty`: dodatkowe kolumny do wpisów, które zmieniają stan pozycji zapasów, na przykład przy [przyjęciu na stan znalezionych nadwyżek](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: czy wiersze z kodem podatkowym liczą się w raportach podatkowych jako sprzedaż, czy jako zakupy.
- `Cash transaction for cash flow statement purposes`: zaznacz, jeśli wpis odpowiada ruchowi środków pieniężnych.

### Wiersze z kodem podatkowym

We wpisie do księgi kwota z kodem podatkowym jest zawsze kwotą **z podatkiem**. Manager ją rozdziela: część netto trafia na konto wskazane w wierszu, a część podatkowa na konto podatku, po tej samej stronie. Wiersze bez kodu podatkowego są księgowane w całości.

Gdy którykolwiek wiersz ma kod podatkowy, pojawia się pole `For tax purposes, this is`. Wybierz `sale or sale adjustment` albo `purchase or purchase adjustment`, aby podatek trafił na właściwą stronę raportów podatkowych.

::: example Przeniesienie opodatkowanego kosztu do środka trwałego
Bagażnik do nowej ciężarówki kosztował 100.00 z podatkiem 10% i został zaksięgowany jako koszt eksploatacji pojazdów, z odliczeniem podatku. Księgowy uznaje, że całe 100.00, razem z podatkiem, należy do ceny nabycia ciężarówki, a podatku nie można odliczyć.

| Konto | Kod podatkowy | Winien | Ma |
|---|---|--:|--:|
| Środki trwałe, po cenie zakupu → ciężarówka | | 100.00 | |
| Koszty eksploatacji pojazdów | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Wartość ciężarówki rośnie o 100.00. Koszt maleje o 90.91, czyli o tyle, ile pierwotnie na niego zaksięgowano, a odliczony podatek w kwocie 9.09 zostaje wycofany.
:::

## Przykłady

Kwoty są przykładowe. Nazwy kont inne niż wbudowane konta Managera oznaczają konta, które tworzy się samodzielnie.

### Naliczenie kosztu

Energia elektryczna zużyta w grudniu, 400, zostanie zafakturowana w styczniu.

| Konto | Winien | Ma |
|---|--:|--:|
| Elektryczność | 400.00 | |
| Rozliczenia międzyokresowe bierne | | 400.00 |

Z datą 31 grudnia. Gdy w styczniu przyjdzie faktura, wprowadź fakturę zakupową na konto „Rozliczenia międzyokresowe bierne” zamiast na konto `Electricity`.

### Koszt opłacony z góry

Dnia 1 października zapłacono 1,200 za roczne ubezpieczenie, a płatność zaksięgowano na konto „Koszty opłacone z góry”. Na dzień 31 grudnia wykorzystane są trzy miesiące.

| Konto | Winien | Ma |
|---|--:|--:|
| Ubezpieczenia | 300.00 | |
| Koszty opłacone z góry | | 300.00 |

### Odpisanie nieściągalnej należności

Klient nigdy nie zapłaci faktury 1042 na kwotę 950.

| Konto | Winien | Ma |
|---|--:|--:|
| Należności nieściągalne | 950.00 | |
| Należności → klient → faktura 1042 | | 950.00 |

Faktura jest wtedy pokazywana jako zapłacona. Przychód pozostaje tam, gdzie go pierwotnie zaksięgowano, więc dane o sprzedaży nadal pokazują tę sprzedaż, a koszt na koncie „Należności nieściągalne” ją równoważy.

Odpisuje się pieniądze, których nie da się ściągnąć. Zwroty towaru, obniżki ceny i zwroty pieniędzy z tytułu gwarancji to [noty kredytowe](/sales/credit-notes/), a nie należności nieściągalne.

**Jeśli faktura zawierała podatek**, wpis zależy od obowiązujących Cię przepisów podatkowych. Zapytaj księgowego, który wariant ma zastosowanie. Weźmy fakturę na 350.00 plus 10% podatku, razem 385.00.

*Podatek trzeba zapłacić, mimo że zapłata nigdy nie wpłynęła.* Odpisz pełne 385.00 bez kodu podatkowego. Podatek w kwocie 35.00 staje się częścią straty.

| Konto | Winien | Ma |
|---|--:|--:|
| Należności nieściągalne | 385.00 | |
| Należności → klient → faktura | | 385.00 |

*Podatek można odzyskać.* Wpisz te same kwoty, w wierszu „Należności nieściągalne” ustaw kod podatkowy z faktury, a w polu `For tax purposes, this is` wybierz `sale or sale adjustment`. Manager księguje 350.00 na konto „Należności nieściągalne” i zmniejsza konto `Tax payable` o 35.00.

| Konto | Kod podatkowy | Winien | Ma |
|---|---|--:|--:|
| Należności nieściągalne | 10% | 385.00 | |
| Należności → klient → faktura | | | 385.00 |

**Jeśli klient jednak zapłaci**, nie usuwaj odpisu. W dniu, w którym się o tym dowiesz, zrób wpis odwrotny: po stronie Winien konto `Accounts receivable` ze wskazaniem klienta i faktury, po stronie Ma konto „Należności nieściągalne”, z tym samym kodem podatkowym, jeśli był użyty. Faktura jest znów niezapłacona, a wpływ księguje się na nią w zwykły sposób.

### Kompensata należności od klienta z zobowiązaniem wobec niego

Pewna firma jest jednocześnie Twoim klientem i dostawcą. Jest Ci winna 1,000 z faktury sprzedaży, a Ty jej 200 z faktury zakupowej. Uzgadniacie, że jedno zostanie potrącone z drugiego.

| Konto | Winien | Ma |
|---|--:|--:|
| Zobowiązania → dostawca → faktura zakupowa | 200.00 | |
| Należności → klient → faktura sprzedaży | | 200.00 |

Kwota jest równa mniejszemu z dwóch sald. Faktura zakupowa jest pokazywana jako zapłacona, a z faktury sprzedaży pozostaje do ściągnięcia 800.

Jeśli w grę wchodzi kilka faktur, w obu wierszach zostaw w polu `Invoice` wartość `Automatic`. Manager rozlicza kwotę najpierw z fakturami o najwcześniejszym terminie płatności.

Wpis do księgi jest zapisem wewnętrznym i nie ma czego wysłać drugiej stronie, dlatego kompensatę uzgodnij z nią na piśmie. Jeśli wolisz wymienić dokumenty, wystaw tej firmie jako klientowi [notę kredytową](/sales/credit-notes/) i wprowadź dla niej jako dostawcy [notę debetową](/purchases/debit-notes/), każdą na kompensowaną kwotę.

### Doliczenie odsetek do kredytu

Bank doliczył do salda kredytu 85 odsetek.

| Konto | Winien | Ma |
|---|--:|--:|
| Koszty odsetek | 85.00 | |
| Kredyt bankowy | | 85.00 |

### Podział zysku między wspólników

Zysk za rok w kwocie 60,000 jest dzielony po równo między dwóch wspólników.

| Konto | Winien | Ma |
|---|--:|--:|
| Zysk z lat ubiegłych | 60,000.00 | |
| Rachunki kapitałowe → Wspólnik A → Udział zysków | | 30,000.00 |
| Rachunki kapitałowe → Wspólnik B → Udział zysków | | 30,000.00 |

Zobacz [Konta kapitałowe](/assets/capital-accounts/).

### Uchwalenie dywidendy

| Konto | Winien | Ma |
|---|--:|--:|
| Zysk z lat ubiegłych | 10,000.00 | |
| Zobowiązania z tytułu dywidend | | 10,000.00 |

Późniejsza wypłata to płatność zaksięgowana na konto „Zobowiązania z tytułu dywidend”.

## Cykliczne wpisy do księgi

Dla wpisu wykonywanego co miesiąc, takiego jak rozliczenie kosztu opłaconego z góry, ustaw cykliczny wpis do księgi w `Settings` → `Recurring Transactions`. Zobacz [Transakcje cykliczne](/customize/recurring-transactions/).

## Odwracanie wpisu

Manager nie ma przycisku „odwróć”. Aby w następnym okresie odwrócić rozliczenie międzyokresowe, otwórz wpis przyciskiem `View`, kliknij `Clone`, zmień datę i zamień miejscami kwoty po stronie Winien i po stronie Ma.

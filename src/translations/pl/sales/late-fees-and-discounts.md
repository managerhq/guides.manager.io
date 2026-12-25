---
title: "Opłaty za zwłokę i rabaty za wcześniejszą zapłatę"
description: "Obciążaj klientów, którzy płacą po terminie, i nagradzaj tych, którzy płacą wcześniej."
sourceHash: "6f0ed76f5a3a"
---
## Opłaty za zwłokę

Opłata za zwłokę to dodatkowe obciążenie do przeterminowanej faktury. W Managerze jest to osobny, mały dokument, który powiększa kwotę, jaką klient jest winien z tytułu tej faktury.

### Konfiguracja

1. Włącz zakładkę `Late Payment Fees` za pomocą opcji `Customize`.
2. Na każdej fakturze, od której mają być naliczane opłaty, zaznacz pole `Late payment fees` i wpisz miesięczną stawkę procentową. Aby pole było zaznaczone na każdej nowej fakturze, ustaw je w `Form Defaults` faktur sprzedaży.

### Naliczanie opłat

Manager nie dolicza opłat po cichu. Oblicza, które są należne, i pyta Ciebie.

1. Otwórz zakładkę `Late Payment Fees`. Jeśli są należne opłaty, Manager pokazuje powiadomienie z liczbą oczekujących.
2. Otwórz listę oczekujących. Każdy wiersz to przeterminowana faktura z opłatą obliczoną przez Managera.
3. Zaznacz te, które chcesz naliczyć, i kliknij `New Late Payment Fee`.

Jak obliczana jest opłata:

- Pierwsza opłata staje się należna w dniu następującym po terminie płatności faktury.
- Każda kolejna opłata staje się należna miesiąc po poprzedniej.
- Kwota to pozostała w tym momencie do zapłaty kwota faktury pomnożona przez miesięczną stawkę procentową.

::: example Opłaty się kumulują
Faktura na 100.00 przewiduje 1.5% miesięcznie. Dzień po terminie płatności Manager proponuje opłatę 1.50 i kwota do zapłaty rośnie do 101.50. Miesiąc później faktura nadal jest niezapłacona, więc następna opłata to 1.5% z 101.50, czyli 1.52. Każda opłata jest liczona od tego, co pozostaje do zapłaty łącznie z wcześniejszymi opłatami.
:::

Szczegóły, które warto znać:

- **Jedna opłata na fakturę naraz.** Jeśli faktura zalega od kilku miesięcy, lista oczekujących pokazuje tylko jej najbliższą opłatę. Utwórz ją, a lista pokaże następną. Powtarzaj, aż nic nie będzie oczekiwać. Jest to konieczne, bo każda opłata zależy od poprzedniej.
- **Krótkie miesiące.** „Miesiąc później” trzyma się kalendarza. Po opłacie z datą 31 października następuje 30 listopada, a potem 30 grudnia.
- **Czas liczy się od ostatniej opłaty na fakturze**, także tej wprowadzonej ręcznie. Ręczna opłata z dzisiejszą datą przesuwa następną automatyczną na dzień przypadający miesiąc od dziś.
- **Zapłacona faktura nie powoduje dalszych opłat.** Opłaty ustają, gdy kwota do zapłaty spadnie do zera.
- Faktura oznaczona jako `Closed invoice` nie generuje już opłat.

::: tip Ugoda na niższą kwotę
Jeśli zgadzasz się na niższą opłatę, aby odzyskać zapłatę za starą fakturę, usuń już naliczone opłaty na zakładce `Late Payment Fees`, wprowadź uzgodnioną kwotę ręcznie jako jedną opłatę i odznacz na fakturze pole `Late payment fees`, aby Manager nie proponował kolejnych.
:::

Opłatę możesz też wprowadzić ręcznie: `New Late Payment Fee`, a potem `Date`, `Customer`, `Sales Invoice` i `Amount`.

### Jak to działa

| Konto | Winien | Ma |
|---|--:|--:|
| Należności (klient, z tytułu tej faktury) | 15.00 | |
| Opłaty za opóźnione płatności (przychód) | | 15.00 |

Kwota faktury pozostała do zapłaty rośnie o opłatę. Konto przychodów `Late payment fees` Manager dodaje do Twojego planu kont sam. Możesz zmienić jego nazwę albo przenieść je do innej grupy w `Settings` → `Chart of Accounts`.

## Rabaty za wcześniejszą zapłatę

Rabat za wcześniejszą zapłatę to propozycja: zapłać w ciągu określonej liczby dni, a zapłacisz mniej.

### Proponowanie rabatu

Na fakturze zaznacz pole `Early payment discount`. Wpisz rabat jako procent lub kwotę, a liczbę dni podaj w polu `If paid within`.

Propozycja jest drukowana na fakturze. W Twoich księgach nic się jeszcze nie zmienia, bo nie wiadomo, czy klient z niej skorzysta.

Dni liczą się od daty wystawienia faktury. Procent jest liczony od sumy faktury, razem z podatkiem.

To nie to samo co kolumna `Discount` w wierszach. Rabat w wierszu obniża cenę każdemu i od razu. Rabat za wcześniejszą zapłatę jest warunkowy i obejmuje całą fakturę.

### Gdy klient z niego korzysta

Klient płaci obniżoną kwotę w terminie. Zarejestruj wpływ (Manager nazywa go „Rachunek”) na kwotę, którą rzeczywiście otrzymano.

Na fakturze pozostaje teraz niewielka kwota do zapłaty: rabat. Manager zauważa, że fakturę zapłacono w okresie rabatowym, i pokazuje ją jako oczekujący rabat na zakładce `Credit Notes`. Otwórz listę oczekujących, zaznacz fakturę i kliknij `New Credit Note`. Nota kredytowa rozlicza pozostałą kwotę i zmniejsza Twój przychód o rabat.

Aby uzyskać rabat, klient musi w wyznaczonym terminie zapłacić wszystko oprócz rabatu. Mniejsza wpłata częściowa nie daje do niego prawa.

::: example
Faktura na 300.00 plus 10% podatku daje razem 330.00 i proponuje 5% przy zapłacie w ciągu 10 dni. Rabat wynosi 16.50.

Klient płaci 313.50 ósmego dnia. Rejestrujesz wpływ 313.50 na poczet faktury, więc do zapłaty zostaje 16.50. Manager pokazuje fakturę jako oczekujący rabat. Przycisk `New Credit Note` tworzy taki zapis:

| Konto | Winien | Ma |
|---|--:|--:|
| Sprzedaż | 15.00 | |
| Zobowiązania podatkowe | 1.50 | |
| Należności (klient, z tytułu tej faktury) | | 16.50 |

Faktura ma teraz status `Paid in full`.
:::

Nota kredytowa otrzymuje datę dnia, w którym ją tworzysz. Używa tych samych kont i kodów podatkowych co wiersze faktury i rozkłada na nie rabat proporcjonalnie, więc maleje zarówno przychód, jak i podatek.

::: warning Podatek od rabatu
W większości krajów rabat za wcześniejszą zapłatę obniża podstawę opodatkowania i właśnie to robi nota kredytowa. W niektórych podatek pozostaje należny od pełnej ceny. Jeśli dotyczy to Ciebie, edytuj notę kredytową i usuń kod podatkowy z jej wierszy, tak aby cały rabat pomniejszył przychód. Zapytaj księgowego, która zasada Cię obowiązuje.
:::

### Gdy klient płaci po terminie

Jest winien pełną kwotę. Jeśli mimo to zapłacił kwotę obniżoną, faktura pozostaje częściowo niezapłacona. Upomnij się o różnicę albo ręcznie wystaw na nią notę kredytową.

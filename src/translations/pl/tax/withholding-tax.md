---
title: "Podatek u źródła"
description: "Gdy klienci muszą potrącić część tego, co są Ci winni, i wpłacić ją państwu albo gdy Ty musisz tak samo postąpić wobec dostawców."
sourceHash: "342a3184fd9f"
---
W niektórych krajach płacący fakturę musi potrącić określony procent i wpłacić go do urzędu skarbowego w imieniu dostawcy. Dostawca otrzymuje mniej pieniędzy i dostaje zaświadczenie, na podstawie którego zalicza ten podatek na poczet własnego.

To coś innego niż podatek od sprzedaży, VAT czy GST, które obsługuje się [kodami podatkowymi](/tax/tax-codes/). Jeśli w Twoim kraju nie ma podatku u źródła, pomiń tę stronę.

To także coś innego niż podatek potrącany z wynagrodzeń pracowników, który jest potrąceniem na [odcinku wypłaty](/payroll/payslips/).

Manager obsługuje oba kierunki.

| Kierunek | Kto potrąca | Ustawienie |
|---|---|---|
| Należności | Klienci potrącają podatek z tego, co Ci płacą | `Withholding tax receivable` |
| Zobowiązania | Ty potrącasz podatek z tego, co płacisz dostawcom | `Withholding tax payable` |

## Włączanie

Przejdź do `Settings` → `Withholding tax` i zaznacz jedną lub obie opcje. Każda dodaje swoje konto bilansowe oraz pole wyboru `Withholding tax` na fakturach.

Podatek u źródła rejestruje się wyłącznie na fakturach. Wpływ (w Managerze: „Rachunek”) ani płatność nie mają takiego pola wyboru, więc sprzedaż z podatkiem u źródła trzeba wprowadzić jako fakturę sprzedaży, nawet jeśli jest opłacana od ręki.

## Gdy klienci potrącają podatek Tobie

### Na fakturze

Na fakturze sprzedaży zaznacz `Withholding tax` i wpisz wartość procentową w polu `Rate` albo kwotę w polu `Amount`.

Stawka z pola `Rate` jest stosowana do sumy faktury, łącznie z ewentualnym podatkiem od sprzedaży, VAT lub GST. Jeśli obowiązuje Cię inna zasada, na przykład procent od kwoty przed opodatkowaniem albo różne stawki dla różnych wierszy, oblicz kwotę samodzielnie i wpisz ją w polu `Amount`.

Suma faktury się nie zmienia. Potrącona część jest wyłączana z tego, co klient jest Ci winien, i przenoszona na osobne saldo, również prowadzone dla każdego klienta: `Withholding tax receivable`.

::: example
Faktura na 1,000. Klient musi potrącić 10%.

| Konto | Winien | Ma |
|---|--:|--:|
| Należności (klient) | 900.00 | |
| Należne zaliczki na podatek dochodowy (klient) | 100.00 | |
| Sprzedaż | | 1,000.00 |

Klient płaci Ci 900 i faktura jest opłacona w całości.
:::

Zakładka `Customers` ma kolumnę `Withholding tax receivable`, która pokazuje, ile każdy klient potrącił i jeszcze nie potwierdził zaświadczeniem.

[Nota kredytowa](/sales/credit-notes/) ma to samo pole wyboru `Withholding tax`. Użyj go, gdy korygujesz fakturę, z której potrącono podatek, aby zmniejszyć również potrąconą kwotę.

### Gdy przychodzi zaświadczenie

Klient przekazuje Ci zaświadczenie potwierdzające, że wpłacił 100 do urzędu skarbowego.

Najszybciej zrobisz to z zakładki `Customers`: kliknij kwotę klienta w kolumnie `Withholding tax receivable`, a następnie `New Receipt`. Klient jest już wypełniony. Wypełnij pola `Date`, `Amount` i `Description`, wpisując w tym ostatnim na przykład numer zaświadczenia.

Możesz też włączyć zakładkę `Withholding Tax Receipts` przyciskiem `Customize` i kliknąć `New Withholding Tax Receipt`. Zakładka zawiera listę wszystkich zarejestrowanych zaświadczeń.

| Konto | Winien | Ma |
|---|--:|--:|
| Podatek u źródła | 100.00 | |
| Należne zaliczki na podatek dochodowy (klient) | | 100.00 |

`Withholding tax` to składnik aktywów: podatek już zapłacony w Twoim imieniu, który możesz zaliczyć na poczet własnego zobowiązania podatkowego. Konto pojawia się po zarejestrowaniu pierwszego potwierdzenia poboru podatku u źródła.

### Gdy wykorzystujesz ten podatek w deklaracji podatkowej

Zaliczenie potrąconego podatku następuje w deklaracji podatkowej, a nie w Managerze. Następnie wyksięguj wykorzystaną kwotę [wpisem do księgi](/accountants/journal-entries/) z zapisem po stronie Ma konta `Withholding tax`. To, które konto obciążyć po stronie Winien, zależy od tego, czyj podatek został w ten sposób zapłacony:

| Jest to | Strona Winien |
|---|---|
| Podatek firmy, na przykład podatek dochodowy od osób prawnych | Konto kosztu podatku lub konto zobowiązania podatkowego, które ten podatek zmniejsza |
| Osobisty podatek dochodowy właściciela, jak w jednoosobowej działalności lub spółce osobowej | Konto kapitałowe właściciela, jako wypłata właściciela |

| Konto | Winien | Ma |
|---|--:|--:|
| Podatek dochodowy | 100.00 | |
| Podatek u źródła | | 100.00 |

Księgowy powie Ci, który przypadek Cię dotyczy.

## Gdy Ty potrącasz podatek dostawcom

### Na fakturze zakupowej

Wprowadź fakturę zakupową w pełnej wysokości kosztu, ze zwykłymi kontami i kodami podatkowymi. Następnie zaznacz `Withholding tax` i wpisz stawkę lub kwotę. Potrącony podatek nie jest Twoim kosztem: koszt pozostaje w pełnej wysokości, a zmniejsza się tylko Twoje zobowiązanie wobec dostawcy.

::: example
Faktura dostawcy na 2,000. Musisz potrącić 5%.

| Konto | Winien | Ma |
|---|--:|--:|
| Usługi doradcze | 2,000.00 | |
| Zobowiązania (dostawca) | | 1,900.00 |
| Podatek odliczony do zapłaty (dostawca) | | 100.00 |

Płacisz dostawcy 1,900.
:::

Zakładka `Suppliers` ma kolumnę `Withholding tax payable`.

### Wpłata podatku do urzędu skarbowego

Na zakładce `Suppliers` kliknij kwotę dostawcy w kolumnie `Withholding tax payable`, a następnie `New Payment`. Płatność otwiera się z gotowym wierszem: konto `Withholding tax payable`, dostawca i kwota do zapłaty są już wypełnione. Wybierz konto bankowe i zapisz.

Możesz też zacząć od zakładki `Payments`: w wierszu wybierz konto `Withholding tax payable`, a następnie dostawcę.

| Konto | Winien | Ma |
|---|--:|--:|
| Podatek odliczony do zapłaty (dostawca) | 100.00 | |
| Gotówka i jej ekwiwalenty | | 100.00 |

Nie zmienia to kwoty, którą masz zapłacić dostawcy. Pozostałe 1,900 zapłać mu jak zwykle.

Jeśli musisz wystawiać dostawcom zaświadczenia albo wymieniać ich w deklaracji, ekran, który otwiera się po kliknięciu kwoty w kolumnie `Withholding tax payable`, pokazuje wszystkie kwoty potrącone i zapłacone dla danego dostawcy.

## Co sprawdzić lokalnie

Stawki, rodzaje płatności objętych podatkiem, to, czy procent liczy się przed podatkiem od sprzedaży, czy po nim, oraz wygląd zaświadczeń zależą od Twojego kraju. Zapytaj księgowego lub urząd skarbowy, a gdy obliczenie nie jest prostym procentem od faktury, wpisz kwotę w polu `Amount` zamiast stawki w polu `Rate`.

---
title: "Uzgodnienie salda bankowego"
description: "Wykaż, że Twoje zapisy zgadzają się z wyciągiem bankowym, a gdy się nie zgadzają, znajdź różnicę."
sourceHash: "27eb22e19144"
---
Uzgodnienie polega na sprawdzeniu, czy saldo w Managerze zgadza się z saldem na wyciągu bankowym na ten sam dzień. Wychwytuje brakujące transakcje, duplikaty, błędne kwoty i transakcje zapisane na niewłaściwym koncie. Wykonuj je dla każdego konta, za każdym razem, gdy przychodzi wyciąg.

## Na czym to polega

Twoje księgi i zapisy banku opisują to samo konto, z jedną różnicą: **czas**. Ty zapisujesz płatność w dniu, w którym ją wykonujesz. Bank zapisuje ją w dniu, w którym ją przetwarza.

Manager obsługuje to za pomocą daty rozliczenia każdej transakcji (zobacz [Konta bankowe i gotówkowe](/banking/bank-accounts/)):

- **Saldo rozliczone na dany dzień** = wszystko, co bank przetworzył do tego dnia. To jest liczba, która musi być równa saldu na wyciągu.
- **Oczekujące** transakcje są w Twoich księgach, ale jeszcze nie na wyciągu.

Poćwicz na poniższym przykładzie. Na początku w księgach jest jeden błąd. Gdy go naprawisz, użyj przycisku „+ Dodaj” u góry, aby wypróbować błędnie wpisaną kwotę, a potem czek, którego bank jeszcze nie przetworzył.

<div data-widget="reconciliation"></div>

## Uzgadnianie konta

Włącz zakładkę `Bank Reconciliations` za pomocą `Customize`.

1. Otwórz zakładkę `Bank Reconciliations` i kliknij `New Bank Reconciliation`.
2. Wpisz:
   - `Date`: data końcowa wyciągu bankowego.
   - `Bank account`: konto.
   - `Statement balance`: saldo końcowe wydrukowane na wyciągu.
3. Kliknij `Create`.

Manager porównuje saldo wyciągu z sumą wszystkich transakcji na koncie, które zostały rozliczone w tym dniu lub wcześniej.

| `Status` | Znaczenie |
|---|---|
| `Reconciled` | Obie kwoty się zgadzają. Gotowe |
| `Not reconciled` | Kwoty się różnią. Kolumna `Discrepancy` pokazuje, o ile |

Nie odhacza się tu pojedynczych pozycji. Jeśli sumy zgadzają się na dzień wyciągu, konto jest uzgodnione.

Kliknij `View` przy uzgodnieniu, aby zobaczyć wyliczenie, które możesz wydrukować do swojej dokumentacji:

| Wiersz | Znaczenie |
|---|---|
| `Closing balance as per bank statement` | Kwota wpisana przez Ciebie |
| `Pending deposit`, `Pending withdrawal` | Po jednym wierszu na każdą transakcję, która do tego dnia była w Twoich księgach, ale bank jeszcze jej nie przetworzył |
| `Adjusted closing balance as per bank statement` | Saldo wyciągu po uwzględnieniu tych oczekujących pozycji |
| `Closing balance as per balance sheet` | Saldo konta w Twoich księgach na ten dzień |
| `Discrepancy` | Różnica między dwiema ostatnimi kwotami. Zero, gdy konto jest uzgodnione |

## Szukanie różnicy

Kliknij kwotę w kolumnie `Discrepancy`. Manager przeprowadzi Cię przez sprawdzenie:

1. Pokazuje wpisane przez Ciebie saldo końcowe oraz saldo z poprzedniego uzgodnienia, jeśli takie jest. Upewnij się, że oba są wpisane poprawnie.
2. Wyświetla transakcje, które wciąż są oczekujące. Sprawdź, czy któraś z nich nie dotarła jednak do banku przed datą wyciągu. Jeśli tak, kliknij `Edit` i wpisz datę rozliczenia.
3. Wyświetla transakcje rozliczone od poprzedniego uzgodnienia, z przyciskami `New Receipt` i `New Payment` dla brakujących pozycji. Obrót netto tych transakcji musi być równy różnicy między dwoma saldami końcowymi.

Porównaj listę z wyciągiem.

| Co znajdujesz | Jak to naprawić |
|---|---|
| Pozycja na wyciągu, której nie ma w Managerze | Wprowadź brakujący wpływ lub brakującą płatność. Najczęściej chodzi o opłaty bankowe i odsetki |
| Transakcja w Managerze, której nie ma na wyciągu | Jeśli jeszcze nie dotarła do banku, otwórz ją do edycji i w polu `Cleared` wybierz `On a later date` bez daty, aby była oczekująca. Jeśli nie powinna istnieć, usuń ją |
| Ta sama transakcja dwa razy | Usuń jedną |
| Inna kwota | Popraw kwotę w Managerze |
| Właściwa kwota, niewłaściwe konto | Otwórz transakcję do edycji i wybierz właściwe konto bankowe |
| Data rozliczenia po dacie wyciągu albo przed nią, choć z wyciągu wynika inaczej | Popraw datę rozliczenia |

Przydatne sposoby:

- **Różnica jest równa kwocie jednej transakcji:** tej transakcji brakuje albo jest zdublowana.
- **Różnica jest dwa razy większa od kwoty jednej transakcji:** wpływ został wprowadzony jako płatność albo odwrotnie.
- **Różnica dzieli się przez 9:** zamieniono miejscami dwie cyfry, na przykład zamiast 540 wpisano 450.
- **Lista jest długa:** Manager proponuje podanie salda końcowego na dzień w środku okresu. Odczytaj saldo z tego dnia z wyciągu i wpisz je. Połowa, która się zgadza, jest już uzgodniona i sprawdzasz tylko drugą połowę. Powtarzaj to, a wkrótce zamiast miesiąca będziesz mieć do przejrzenia kilka dni.
- **Różnica istnieje od wcześniejszego wyciągu:** najpierw uzgodnij wcześniejszą datę. Idź do przodu od ostatniej daty, na którą konto było uzgodnione.

Gdy usuniesz przyczynę, status sam zmieni się na `Reconciled`. Nie musisz edytować uzgodnienia.

## Czeki i wpłaty w drodze

Czek wystawiony 28 czerwca, który bank przetwarza 3 lipca, jest poprawny w obu miejscach:

- W Twoich księgach pieniądze wyszły 28 czerwca. Rachunek zysków i strat za czerwiec i bilans na 30 czerwca go uwzględniają.
- Na wyciągu na 30 czerwca go nie ma. Jego data rozliczenia to 3 lipca, więc uzgodnienie na 30 czerwca go pomija.

Dlatego na koncie trzeba zaznaczyć `Can have pending transactions`: dzięki temu każda transakcja ma datę rozliczenia niezależną od swojej własnej daty.

## Jak często

Co najmniej raz w miesiącu, dla każdego konta bankowego i każdej karty kredytowej. Jeśli importujesz wyciągi co tydzień, porównanie `Cleared balance` z saldem w banku zajmuje za każdym razem kilka sekund.

## Po uzgodnieniu

Zakładka `Bank and Cash Accounts` pokazuje datę w kolumnie `Last Bank Reconciliation`. Gdy cały okres jest uzgodniony i sprawdzony, rozważ ustawienie [daty zablokowania](/accountants/lock-date/).

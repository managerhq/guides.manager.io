---
title: "Import wyciągów bankowych"
description: "Pobierz plik wyciągu z banku, zaimportuj go i zamień jego pozycje w skategoryzowane wpływy i płatności."
sourceHash: "620e975c6a2b"
---
Zamiast wpisywać każdy wpływ i każdą płatność, możesz pobrać plik z banku i pozwolić, by Manager utworzył je za Ciebie. Potem wskazujesz Managerowi, czego dotyczyła każda transakcja.

## 1. Pobierz plik z banku

W bankowości internetowej poszukaj funkcji „eksport” albo „pobierz transakcje”. Jeśli to możliwe, wybierz jeden z tych formatów:

| Format | Rozszerzenie pliku | Uwagi |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Niezawodny |
| QIF | `.qif` | Niezawodny |
| MT940 | `.sta`, `.swi`, `.940` | Niezawodny |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Niezawodny |
| IIF | `.iif` | Niezawodny |
| CSV | `.csv` | Działa, jeśli plik ma wiersz nagłówków. Zobacz niżej |

Wyciągów w formacie PDF nie da się zaimportować.

### Jeśli korzystasz z CSV

Plik CSV to zwykła tabela, a każdy bank układa ją inaczej. Manager potrzebuje:

- Pierwszego wiersza z nagłówkami kolumn.
- Kolumny z datą, z nagłówkiem na przykład ``Date`` albo ``Transaction Date``.
- Kolumny z kwotą, z nagłówkiem na przykład ``Amount``. Albo dwóch kolumn: ``Debit`` i ``Credit``.
- Opcjonalnie ``Description``, ``Payee`` i ``Reference``.

Jeśli plik z Twojego banku ma inne nagłówki, otwórz go w arkuszu kalkulacyjnym, zmień nazwy nagłówków i zapisz go ponownie jako CSV.

Plik CSV nie mówi, czy 03/04 to 3 kwietnia, czy 4 marca. Manager ustala to na podstawie wszystkich dat w pliku. Plik, który obejmuje tylko pierwsze dwanaście dni miesiąca, nie daje mu żadnej wskazówki, więc po zaimportowaniu takiego pliku sprawdź daty. Używaj CSV tylko wtedy, gdy bank nie oferuje żadnego z pozostałych formatów.

## 2. Zaimportuj

1. Otwórz zakładkę `Bank and Cash Accounts`.
2. Kliknij `Import bank statement`.
3. Wybierz konto bankowe i plik. Kliknij `Next`.
4. Manager pokaże podsumowanie: saldo przed importem i po nim, liczbę transakcji, które zostaną zaimportowane, oraz liczbę tych, które rozpoznał jako już zaimportowane.
5. Kliknij `Import`.

Możesz też zacząć z poziomu konta: kliknij jego `Cleared balance`, a potem `Import bank statement`. Konto jest wtedy już wybrane.

Pieniądze przychodzące stają się wpływem. Pieniądze wychodzące stają się płatnością. Każda transakcja jest tworzona bez konta, czyli jest **nieskategoryzowana**.

Każda otrzymuje datę, opis i numer referencyjny z wyciągu i jest rozliczona w dniu swojej daty. Pole z informacją, kto zapłacił albo komu zapłacono, pozostaje puste, bo wyciąg nie mówi, czy dana nazwa to klient, dostawca, czy żadne z nich. Pole `Paid by` lub `Payee` wypełnisz regułą bankową albo edytując transakcję.

### Nakładające się wyciągi są bezpieczne

Jeśli pozycja w pliku ma taką samą datę i kwotę jak rozliczona transakcja, która już jest na tym koncie bankowym, Manager uznaje ją za już zaimportowaną i pomija. Możesz więc co tydzień pobierać „ostatnie 30 dni” i nie powstaną duplikaty.

Ten sam test może, choć rzadko, pominąć pozycję, która nie jest duplikatem. Jeśli dwie różne transakcje na tę samą kwotę zostały rozliczone tego samego dnia, a jedną z nich masz już wprowadzoną ręcznie, Manager nie potrafi stwierdzić, której z nich dotyczą pozycje w pliku. Zanim klikniesz `Import`, sprawdź liczbę transakcji rozpoznanych jako już zaimportowane, a po imporcie porównaj `Cleared balance` z wyciągiem.

### Data zablokowania

Pozycje z datą równą [dacie zablokowania](/accountants/lock-date/) lub wcześniejszą są pomijane.

## 3. Skategoryzuj

Po imporcie zakładka `Bank and Cash Accounts` pokazuje liczby w kolumnach `Uncategorized Receipts` i `Uncategorized Payments`. Dopóki się nimi nie zajmiesz, ich kwoty pozostają na koncie `Suspense`.

Kliknij liczbę. Manager wyświetli nieskategoryzowane transakcje tego konta.

Dla każdej pozycji są trzy możliwości:

| Sytuacja | Co zrobić |
|---|---|
| Pasuje reguła bankowa | Manager pokazuje konto, które proponuje reguła. Zaznacz wiersz |
| Nie pasuje żadna reguła, a transakcje tego rodzaju będą się powtarzać | Utwórz regułę z tego wiersza. Opis pozycji zostanie w niej wypełniony za Ciebie. Zobacz [Reguły bankowe](/banking/bank-rules/) |
| Transakcja jednorazowa | Otwórz transakcję przez `Edit` i wybierz konto |

Gdy zaznaczysz wiersze, w których propozycje są trafne, kliknij `Batch Update`. Manager zastosuje proponowane konta do wszystkich naraz.

Powtórz to samo dla płatności.

## 4. Zajmij się pozycjami szczególnymi

Niektóre pozycje nie są zwykłym przychodem ani kosztem.

| Pozycja na wyciągu | Jak ją skategoryzować |
|---|---|
| Klient płaci fakturę | `Accounts receivable` → klient. Zostaw automatyczny wybór faktury albo wskaż ją samodzielnie |
| Płacisz fakturę dostawcy | `Accounts payable` → dostawca |
| Przelew na inne Twoje konto lub z innego Twojego konta | `Inter Account Transfers`. Zobacz [Przelewy między kontami](/banking/transfers/) |
| Wypłacone wynagrodzenia | `Employee clearing account` → pracownik |
| Wypłaty lub wkłady właściciela | `Capital Accounts` → właściciel |
| Jedna wpłata obejmująca kilka faktur | Otwórz wpływ do edycji i dodaj po jednym wierszu na każdą fakturę |

::: warning Nie zapisuj tego samego dwa razy
Jeśli masz już ręcznie wprowadzony wpływ z tytułu zapłaty od klienta, a ta sama zapłata przyjdzie potem w imporcie z inną datą, będziesz ją mieć dwa razy. Dla danego konta albo wprowadzaj płatności ręcznie, albo polegaj na imporcie. Jeśli robisz jedno i drugie, zadbaj, aby data rozliczenia i kwota transakcji wprowadzonej ręcznie zgadzały się z wyciągiem, tak aby Manager rozpoznał pozycję jako już zaimportowaną.
:::

::: tip Import oszczędza wpisywania, nie sprawdzania
Przeczytaj, co zostało zaimportowane i jak zostało skategoryzowane. Reguła może pasować do transakcji, której przy jej pisaniu nie było w planach.
:::

## 5. Sprawdź saldo

Po kategoryzacji porównaj `Cleared balance` konta z saldem końcowym na wyciągu bankowym. Powinny być równe. Następnie potwierdź to formalnie, wykonując [uzgodnienie salda bankowego](/banking/reconciliation/).

## Cofanie importu

Jeśli import objął niewłaściwy plik albo trafił na niewłaściwe konto, otwórz `History` w prawym górnym rogu firmy i cofnij import stamtąd. Możesz też użyć `Batch Delete` na zakładkach `Receipts` i `Payments`, aby usunąć transakcje utworzone przez import.

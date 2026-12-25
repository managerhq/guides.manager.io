---
title: "Zyski i straty kursowe"
description: "Skąd bierze się kwota na koncie „Różnice kursowe (straty)”, czym różnią się różnice zrealizowane od niezrealizowanych i jak ją sprawdzić."
sourceHash: "4ab156596423"
---
Jeśli masz salda w walutach obcych, w rachunku zysków i strat jest wiersz o nazwie `Foreign exchange gains (losses)`. Nigdy nie księgujesz na nim niczego samodzielnie. Ta strona wyjaśnia, jak Manager dochodzi do tej kwoty.

## Wyliczenie

Za każdym razem, gdy raport jest sporządzany na jakiś dzień, Manager wykonuje poniższe kroki dla każdego konta bankowego, klienta, dostawcy, pracownika i konta specjalnego w walucie obcej:

1. Sumuje saldo w **walucie obcej** do dnia raportu.
2. Sumuje wartość, w jakiej to saldo jest zapisane w **walucie podstawowej**, według kursu, po którym wprowadzono każdą transakcję.
3. Przelicza saldo w walucie obcej po **kursie zamknięcia**: najnowszym kursie walutowym z dnia raportu lub wcześniejszym.
4. Różnica między krokiem 3 a krokiem 2 to zysk lub strata.

Bilans pokazuje saldo w wartości według kursu zamknięcia. Zysk lub strata trafia na konto `Foreign exchange gains (losses)`.

Za dany okres rachunek zysków i strat pokazuje **zmianę** tej kwoty między dniem poprzedzającym początek okresu a dniem, w którym okres się kończy.

::: example
Na koncie bankowym w euro jest 5,000 EUR. Euro wpłynęły, gdy kurs wynosił 1.08, więc w księgach są ujęte w kwocie 5,400 USD.

| Dzień raportu | Kurs zamknięcia | Wartość w bilansie | Zysk (strata) narastająco |
|---|--:|--:|--:|
| 31 marca | 1.10 | 5,500 | 100 |
| 30 kwietnia | 1.07 | 5,350 | (50) |

Rachunek zysków i strat za kwiecień pokazuje stratę 150: zmianę z +100 na −50.
:::

## Zrealizowane i niezrealizowane

| | Znaczenie |
|---|---|
| **Niezrealizowane** | Saldo jest wciąż otwarte. Zysk istnieje na papierze i zmieni się wraz z następnym kursem |
| **Zrealizowane** | Saldo zostało rozliczone lub przewalutowane. Zysk jest ostateczny |

Rachunek zysków i strat **nie** rozdziela tych dwóch rodzajów. `Foreign exchange gains (losses)` to kwota łączna.

Aby zobaczyć część zrealizowaną, użyj `Reports` → `Realized Currency Gains and Losses`. Raport wymienia rozliczenia wraz z kolumnami `Acquisition cost`, `Settlement amount` i `Realized Gain`. Część niezrealizowana to kwota z rachunku zysków i strat pomniejszona o sumę z tego raportu.

::: accountant
Raport różnic zrealizowanych łączy wszystkie salda w jedną pulę **dla każdej waluty**, a nie dla każdego konta, i każde zmniejszenie puli wycenia po średnim kursie puli. Przelew między dwoma kontami w tej samej walucie obcej nie jest więc realizacją. Jeśli przepisy podatkowe wymagają innej metody, na przykład „pierwsze weszło, pierwsze wyszło” (FIFO) według faktur, wylicz ją poza Managerem.
:::

## Kurs, który ma największe znaczenie: kurs zamknięcia

Wartość bilansowa każdego salda w walucie obcej zależy od najnowszego kursu walutowego z dnia raportu lub wcześniejszego. Jeśli ostatni kurs euro pochodzi ze stycznia, a sporządzasz bilans na czerwiec, euro są wyceniane po kursie ze stycznia.

Zanim sporządzisz raporty na koniec okresu, wprowadź kurs na dzień kończący okres. Zobacz [Konfiguracja walut](/currencies/setup/).

Jeśli nie ma żadnego kursu, Manager sięga po kurs walutowy z sald początkowych, a jeśli i takiego nie ma, przyjmuje 1.

## Dlaczego kwota się zmienia, chociaż niczego nie zmieniam

Bo jest za każdym razem wyliczana od nowa. Dodanie nowego kursu walutowego zmienia kurs zamknięcia dla każdego raportu z datą równą dacie tego kursu lub późniejszą. Tak ma być: dzięki temu salda są pokazywane w bieżącej wartości.

Raporty za miniony okres nie zmieniają się, chyba że dodasz lub zmienisz kurs z datą w tym okresie albo przed nim lub zmienisz transakcje w tym okresie. Aby temu zapobiec, użyj [daty zablokowania](/accountants/lock-date/).

## Sprawdzanie salda

1. Na zakładce `Summary` kliknij konto kontrolne, na przykład `Accounts receivable`.
2. Kliknij saldo zagranicznego klienta.
3. Lista transakcji pokazuje każdą kwotę w walucie klienta i w walucie podstawowej, a przeszacowanie jako osobny wiersz.

Zerowe saldo w walucie obcej przy niezerowym saldzie w walucie podstawowej jest czymś normalnym: ta kwota w walucie podstawowej to zrealizowany zysk lub strata na rozliczonych transakcjach.

## Typowe problemy

| Objaw | Prawdopodobna przyczyna |
|---|---|
| Ogromny zysk lub ogromna strata | Brak kursu walutowego dla waluty (więc użyto 1), kurs wpisany odwrotnie albo dokument zapisany z błędnym kursem |
| Faktura zapłacona w całości nadal pokazuje niewielkie saldo | We wpływie nie było kwoty w walucie, więc użyto kursu z tabeli. Otwórz wpływ do edycji i wpisz kwotę w walucie obcej |
| Saldo walutowego konta bankowego w Managerze różni się od salda w banku | Porównuj w walucie **obcej**. Wartość w walucie podstawowej nigdy nie będzie zgodna z niczym, co pokazuje bank |
| Zyski pojawiają się na koncie, które Twoim zdaniem jest w walucie podstawowej | Ma ono wypełnione pole `Currency`. Sprawdź jego ustawienia |

## Czy kiedykolwiek księguję przeszacowanie wpisem do księgi?

Nie. I nie rób tego „na wszelki wypadek”: Manager i tak zastosowałby własne przeszacowanie, a zysk zostałby policzony dwa razy.

---
title: "Manager dla księgowych"
description: "Czym Manager różni się od innych programów, jeśli znasz już zasadę podwójnego zapisu. Księga główna, konta kontrolne, koniec roku i to, co może zaskoczyć."
sourceHash: "4dc3ee6ed1d7"
---
Jeśli znasz inne programy księgowe, większość Managera będzie wyglądać znajomo. Kilka decyzji projektowych różni się jednak na tyle, że warto je poznać przed rozpoczęciem pracy. Ta strona je wymienia i odsyła do szczegółów.

## Księga główna jest wyliczana, a nie przechowywana

Manager przechowuje dokumenty: wpływy (w Managerze: „Rachunki”), płatności, faktury, odcinki wypłaty (w Managerze: „Wyciągi”), wpisy do księgi. Nie przechowuje zapisów księgi głównej. Księga jest generowana z dokumentów za każdym razem, gdy potrzebna jest jakaś kwota.

Konsekwencje:

- **Nie ma etapu księgowania, paczek ani stanu „niezaksięgowane”.** Zapisany dokument jest w księdze.
- **Edycja księguje historię od nowa.** Zmiana starej faktury, konta przypisanego do pozycji zapasów, konta kontrolnego klienta czy stawki kodu podatkowego zmienia księgę dla każdej transakcji, której to dotyczy, z pierwotnymi datami.
- **Usunięcie nie zostawia zapisu stornującego.** Ścieżką audytu jest ekran `History`, który rejestruje każde utworzenie, aktualizację i usunięcie wraz z wartościami przed zmianą i po niej, a nie łańcuch storn.
- **O nienaruszalność okresów dbasz samodzielnie.** Gdy dane za okres zostały przekazane dalej, użyj [daty zablokowania](/accountants/lock-date/).

## Nie ma zamknięcia roku

Kont wynikowych nigdy nie zamyka się na kapitał własny. Każdy zapis na koncie wynikowym jest w tej samej chwili liczony w pozycji `Retained earnings` w bilansie. Bilans na dowolny dzień pokazuje więc zyski zatrzymane łącznie z wynikiem do tego dnia i zawsze się bilansuje.

Rachunek zysków i strat po prostu sumuje konta przychodów i kosztów między dwiema datami. Nowy rok zaczyna się od zera, ponieważ wybierasz nowe daty. Zobacz [Koniec roku](/accountants/year-end/).

## Księgi pomocnicze to konta kontrolne, automatycznie

Klienci, dostawcy, konta bankowe, pracownicy, pozycje zapasów, środki trwałe, inwestycje, konta kapitałowe i konta specjalne to księgi pomocnicze. Każda z nich sumuje się do konta kontrolnego, które Manager tworzy po dodaniu pierwszego rekordu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` i tak dalej.

- Nie można zaksięgować na konto kontrolne bez wskazania subkonta. Wiersz z kontem `Accounts receivable` wymaga wskazania klienta. Jeśli subkonta brakuje, kwota trafia na konto `Suspense`.
- Księga pomocnicza zawsze zgadza się ze swoim kontem kontrolnym, ponieważ są to te same dane.
- Można tworzyć dodatkowe konta kontrolne i przypisywać do nich pojedynczych klientów, konta bankowe czy środki trwałe, na przykład aby pokazać kartę kredytową jako zobowiązanie. Zobacz [Konta kontrolne](/accountants/control-accounts/).

## Plan kont jest na początku prawie pusty

Nie ma wzorcowego planu kont ani pola „typ” konta. Charakter konta wynika z miejsca, w którym je umieścisz: po stronie bilansu pod nagłówkiem `Assets`, `Liabilities` lub `Equity` albo po stronie rachunku zysków i strat w grupie dochodów lub wydatków. Układ rachunku zysków i strat buduje się samodzielnie z grup i sum częściowych. Zobacz [Plan kont](/accountants/chart-of-accounts/).

Kody kont są opcjonalne.

## Rachunek zawieszony zamiast błędów walidacji

Manager woli zapisać niekompletny dokument i go oznaczyć, niż odmówić zapisu. Wiersz bez konta, niezbilansowany wpis do księgi czy nieskategoryzowany import bankowy księgują niewyjaśnioną kwotę na konto `Suspense`, które pojawia się na zakładce `Summary` tylko wtedy, gdy ma saldo. Zobacz [Konto „Rachunek zawieszony”](/accountants/suspense/).

## Księgi memoriałowe, metoda kasowa na żądanie

Księgi są zawsze prowadzone metodą memoriałową. Metoda kasowa jest opcją raportowania (`Accounting method`) w sprawozdaniach finansowych i raportach podatkowych, wyliczaną na bieżąco przez ujęcie każdej faktury proporcjonalnie do zapłaconej kwoty. Jedne księgi dają oba obrazy. Zobacz [Zysk to nie gotówka](/concepts/profit-vs-cash/).

## Płatności są rozliczane automatycznie, chyba że zdecydujesz inaczej

Wpływ zaksięgowany na konto `Accounts receivable` dla klienta, bez wybranej faktury, jest rozliczany z fakturami tego klienta, począwszy od najwcześniejszego terminu płatności. To samo dotyczy dostawców. Aby to zmienić, wybierz fakturę w wierszu. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/).

## Waluty obce są przeszacowywane w raportach, nigdy wpisem

Salda w walutach obcych (konta bankowe, klienci, dostawcy, pracownicy, konta specjalne) są przeliczane po najnowszym kursie walutowym z dnia raportu lub wcześniejszym przy każdym uruchomieniu raportu. Różnica trafia na konto `Foreign exchange gains (losses)`. Nigdy nie księguje się wpisu przeszacowującego. Zrealizowane i niezrealizowane różnice kursowe nie są rozdzielone w rachunku zysków i strat; część zrealizowaną podaje osobny raport. Zobacz [Zyski i straty kursowe](/currencies/gains-and-losses/).

## Zapasy: ewidencja ciągła, z wyceną uruchamianą ręcznie

Zapasy są ewidencjonowane w sposób ciągły. Zakupy obciążają konto `Inventory on hand`. Sprzedaż księguje koszt własny sprzedaży z datą faktury według kosztu jednostkowego obowiązującego na ten dzień. Te koszty jednostkowe nie są utrzymywane automatycznie: uruchamia się funkcję `Inventory Cost Correction`, która wylicza ruchomą średnią ważoną z historii transakcji i je aktualizuje. Dopóki tego nie zrobisz, sprzedaż pozycji bez kosztu jednostkowego księguje koszt zerowy. Zobacz [Wycena zapasów](/inventory/costing/).

Ilości są śledzone w dwóch wymiarach, własności i fizycznej lokalizacji, dzięki czemu widać towary zafakturowane, ale niewydane. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

## Amortyzację się wprowadza, nie planuje

Nie ma automatycznego naliczania amortyzacji. Raport w postaci arkusza roboczego wylicza kwoty metodą degresywną i może utworzyć wpis za Ciebie; wszystko inne wprowadza się kwotowo. Zobacz [Środki trwałe i amortyzacja](/assets/fixed-assets/).

## Salda początkowe nie mają daty

Salda otwarcia wprowadza się w `Settings` → `Starting Balances`. Znajdują się one przed każdą datowaną transakcją, a każde z nich jest równoważone kontem `Retained earnings`, więc nie ma wpisu otwarcia, który trzeba by zbilansować. Należności i zobowiązania wprowadza się jako pojedyncze niezapłacone faktury. Zobacz [Salda początkowe](/accountants/starting-balances/).

## Praca z klientami

- Klient korzystający z wersji desktopowej może wysłać Ci plik kopii zapasowej. Importujesz go, pracujesz i odsyłasz kopię zapasową. Dane powinna w danej chwili wprowadzać tylko jedna ze stron.
- W wersji serwerowej lub w chmurze klient dodaje Cię jako użytkownika. Zobacz [Użytkownicy i uprawnienia](/admin/users-and-permissions/).
- Zmiany zbiorcze wykonuje się przez skopiowanie listy do arkusza kalkulacyjnego, edycję i wklejenie z powrotem. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

## Ściągawka

| Chcesz | Przejdź do |
|---|---|
| Zobaczyć bilans próbny (zestawienie obrotów i sald) | `Reports` → `Trial Balance` |
| Zobaczyć zapisy na jednym koncie | Kliknij jego saldo na zakładce `Summary` albo `Reports` → `General Ledger Transactions` |
| Zaksięgować korektę | `Journal Entries` |
| Zobaczyć, co księguje dokument | [Co księguje każda transakcja](/reference/postings/) |
| Zablokować okres | `Settings` → `Lock Date` |
| Zobaczyć, kto co zmienił | `History`, w prawym górnym rogu wewnątrz firmy |

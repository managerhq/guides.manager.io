---
title: "Manager dla księgowych"
description: "Czym Manager różni się od innych programów, jeśli znasz już zasadę podwójnego zapisu, i dlaczego jest tak zbudowany. Księga główna, konta kontrolne, koniec roku i nie tylko."
sourceHash: "aa8c8382c328"
---
Jeśli znasz inne programy księgowe, większość Managera będzie wyglądać znajomo. Kilka rzeczy działa inaczej, każda z konkretnego powodu. Ta strona wyjaśnia, jakie to rzeczy i co dzięki nim zyskujesz, mówi otwarcie, gdzie takie rozwiązanie zostawia pracę Tobie, i odsyła do szczegółów.

## Księga główna jest wyliczana, a nie przechowywana

Manager przechowuje dokumenty: wpływy (w Managerze: „Rachunki”), płatności, faktury, odcinki wypłaty (w Managerze: „Wyciągi”), wpisy do księgi. Nie przechowuje zapisów księgi głównej. Księga jest generowana z dokumentów za każdym razem, gdy potrzebna jest jakaś kwota, więc księga i dokumenty nigdy nie mogą być ze sobą niezgodne.

Co dzięki temu zyskujesz:

- **Zapisany dokument jest w księdze.** Nie ma etapu księgowania, paczek ani stanu „niezaksięgowane”, którego trzeba by pilnować.
- **Błąd poprawiasz tam, gdzie powstał.** Popraw starą fakturę, konto przypisane do pozycji zapasów, konto kontrolne klienta lub stawkę kodu podatkowego, a każda transakcja, której to dotyczy, będzie poprawna z pierwotną datą. Nie ma storn ani ponownych wpisów, które trzeba by później wyjaśniać.
- **Ścieżka audytu jest kompletna bez zapisów stornujących.** Ekran `History` rejestruje każde utworzenie, aktualizację i usunięcie wraz z wartościami przed zmianą i po niej.
- **To Ty decydujesz, kiedy okres jest ostateczny.** Gdy dane za okres zostały przekazane dalej, ustaw [datę zablokowania](/accountants/lock-date/), a nic z tą datą lub wcześniejszą nie będzie mogło się zmienić.

## Koniec roku nie wymaga zapisu zamykającego

Kont wynikowych nigdy nie zamyka się na kapitał własny, ponieważ nie ma takiej potrzeby. Każdy zapis na koncie wynikowym jest w tej samej chwili liczony w pozycji `Retained earnings` w bilansie. Bilans na dowolny dzień pokazuje więc zyski zatrzymane łącznie z wynikiem do tego dnia i zawsze się bilansuje.

Rachunek zysków i strat sumuje konta przychodów i kosztów między dowolnymi dwiema datami, więc nowy rok zaczyna się od zera, ponieważ wybierasz nowe daty. Nie trzeba uruchamiać żadnej procedury zamknięcia ani niczego otwierać ponownie, jeśli kwota z poprzedniego roku wymaga poprawy. Każdy okres można wykazać w ten sam sposób: rok obrotowy, rok kalendarzowy czy ostatnie dwanaście miesięcy. Zobacz [Koniec roku](/accountants/year-end/).

## Księgi pomocnicze to konta kontrolne, automatycznie

Klienci, dostawcy, konta bankowe, pracownicy, pozycje zapasów, środki trwałe, inwestycje, konta kapitałowe i konta specjalne to księgi pomocnicze. Każda z nich sumuje się do konta kontrolnego, które Manager tworzy po dodaniu pierwszego rekordu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` i tak dalej.

- Nie można zaksięgować na konto kontrolne bez wskazania subkonta. Wiersz z kontem `Accounts receivable` wymaga wskazania klienta. Jeśli subkonta brakuje, kwota trafia na konto `Suspense`.
- Księga pomocnicza zawsze zgadza się ze swoim kontem kontrolnym, ponieważ są to te same dane.
- Można tworzyć dodatkowe konta kontrolne i przypisywać do nich pojedynczych klientów, konta bankowe czy środki trwałe, na przykład aby pokazać kartę kredytową jako zobowiązanie. Zobacz [Konta kontrolne](/accountants/control-accounts/).

## Plan kont projektujesz samodzielnie

Plan kont nie ma prawie żadnej sztywnej struktury. Układ rachunku zysków i strat budujesz samodzielnie z grup, grup zagnieżdżonych i sum częściowych, więc wielostopniowy rachunek z zyskiem brutto, zyskiem operacyjnym i każdą inną sumą częściową, którą wykazujesz, to kwestia ułożenia. Nie ma pola „typ” konta: charakter konta wynika z miejsca, w którym je umieścisz, po stronie bilansu pod nagłówkiem `Assets`, `Liabilities` lub `Equity` albo po stronie rachunku zysków i strat w grupie dochodów lub wydatków. Typ konta i jego miejsce w sprawozdaniach nie mogą więc być ze sobą sprzeczne.

Z tego samego powodu nie ma wzorcowego planu kont. Nowa firma zaczyna z zaledwie kilkoma kontami, a konta kontrolne pojawiają się w miarę korzystania z funkcji, więc plan zawiera to, czego firma potrzebuje, a nie domyślną listę, którą trzeba przycinać. Ceną jest to, że pierwszą konfigurację wykonujesz ręcznie. Zobacz [Plan kont](/accountants/chart-of-accounts/).

Kody kont są opcjonalne.

## Niekompletne wpisy są zapisywane i oznaczane, a nie odrzucane

Manager zapisuje niekompletny dokument i go oznacza, zamiast odmówić zapisu. Wiersz bez konta, niezbilansowany wpis do księgi czy nieskategoryzowany import bankowy księgują niewyjaśnioną kwotę na konto `Suspense`. Praca nigdy nie przepada z powodu jednego brakującego szczegółu, księgi nadal się bilansują, a wszystko, co wymaga uwagi, jest w jednym miejscu. Konto `Suspense` pojawia się na zakładce `Summary` tylko wtedy, gdy ma saldo, więc w uporządkowanych księgach go nie widać. Zobacz [Konto „Rachunek zawieszony”](/accountants/suspense/).

## Księgi memoriałowe, metoda kasowa na żądanie

Księgi są zawsze prowadzone metodą memoriałową. Metoda kasowa jest opcją raportowania (`Accounting method`) w sprawozdaniach finansowych i raportach podatkowych, wyliczaną na bieżąco przez ujęcie każdej faktury proporcjonalnie do zapłaconej kwoty. Jedne księgi dają oba obrazy. Zobacz [Zysk to nie gotówka](/concepts/profit-vs-cash/).

## Płatności są rozliczane automatycznie, chyba że zdecydujesz inaczej

Wpływ zaksięgowany na konto `Accounts receivable` dla klienta, bez wybranej faktury, jest rozliczany z fakturami tego klienta, począwszy od najwcześniejszego terminu płatności. To samo dotyczy dostawców. Aby to zmienić, wybierz fakturę w wierszu. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/).

## Waluty obce są przeszacowywane w raportach, nigdy wpisem

Salda w walutach obcych (konta bankowe, klienci, dostawcy, pracownicy, konta specjalne) są przeliczane po najnowszym kursie walutowym z dnia raportu lub wcześniejszym przy każdym uruchomieniu raportu. Różnica trafia na konto `Foreign exchange gains (losses)`. Bilans na dowolny dzień jest więc już przeszacowany: nie ma wpisu przeszacowującego do zaksięgowania na koniec miesiąca ani do wystornowania w następnym miesiącu.

Rachunek zysków i strat pokazuje jedną kwotę różnic kursowych, zrealizowanych i niezrealizowanych łącznie. Sumę oblicza się szybko. Podziału nie, ponieważ wymaga on przejścia przez każdą transakcję w walucie obcej w danym okresie, dlatego jest wyliczany tylko wtedy, gdy o to poprosisz, w osobnym raporcie. Dzięki temu sprawozdania finansowe działają szybko, a podział pozostaje analizą sumy, a nie zapisem w Twoich księgach. Zobacz [Zyski i straty kursowe](/currencies/gains-and-losses/).

## Zapasy: ewidencja ciągła, a koszty zmieniają się tylko wtedy, gdy o tym zdecydujesz

Zapasy są ewidencjonowane w sposób ciągły. Zakupy obciążają konto `Inventory on hand`. Sprzedaż księguje koszt własny sprzedaży z datą faktury według kosztu jednostkowego obowiązującego na ten dzień. Koszty jednostkowe są aktualizowane, gdy uruchomisz funkcję `Inventory Cost Correction`, która wylicza ruchomą średnią ważoną z historii transakcji i przed zapisaniem czegokolwiek pokazuje, co proponuje zmienić.

To celowy krok. Gdyby koszty były przeliczane automatycznie, zakup wprowadzony z datą wsteczną po cichu zmieniłby koszt własny sprzedaży w późniejszych miesiącach, być może w okresach, za które dane zostały już przekazane dalej. Wiele systemów unika tego, nigdy nie przeliczając kosztów po wpisie z datą wsteczną, co nie zostawia żadnej możliwości naprawienia rzeczywistego błędu. Manager pozwala korygować wstecz, ale tylko wtedy, gdy tak zdecydujesz, i po obejrzeniu zmian. Ponieważ koszty jednostkowe są zapisanymi kwotami, Twoje księgi nie zmieniają się też tylko dlatego, że nowa wersja Managera inaczej wylicza koszt.

Czego to od Ciebie wymaga: uruchamiaj tę funkcję regularnie i przed sporządzeniem sprawozdań. Dopóki tego nie zrobisz, sprzedaż pozycji bez kosztu jednostkowego księguje koszt zerowy. Zobacz [Wycena zapasów](/inventory/costing/).

Ilości są śledzone w dwóch wymiarach, własności i fizycznej lokalizacji, dzięki czemu widać towary zafakturowane, ale niewydane, a także towary wydane, ale niezafakturowane.

Własność podąża za fakturą, a nie za ruchem towaru. Faktura sprzedaży księguje sprzedaż i koszt własny sprzedaży. List przewozowy nie księguje niczego. Towary wydane, ale niezafakturowane, pozostają więc na koncie `Inventory on hand` i nie jest jeszcze dla nich ujmowany żaden przychód. Po stronie zakupów towary odebrane, na które nie masz jeszcze faktury, nie znajdują się na koncie `Inventory on hand` i nie jest ujmowane żadne zobowiązanie.

To celowe uproszczenie. O każdym księgowaniu decyduje jeden dokument, więc list przewozowy lub odbiór towaru można wprowadzić, zmienić albo pominąć bez zmiany salda jakiegokolwiek konta, a firma, która nigdy ich nie używa, nadal ma prawidłowe księgi.

Czego to od Ciebie wymaga: jeśli sprzedaż trzeba ująć w chwili, gdy towar wychodzi, wystaw fakturę z datą tego dnia. Kolumny `Qty to invoice` i `Qty awaiting invoice` pokazują, co przemieściło się bez faktury, więc możesz to sprawdzić przed sporządzeniem sprawozdań. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

## Amortyzację się wprowadza, nie planuje

Manager nie przechowuje planu amortyzacji dla każdego środka trwałego i nie księguje amortyzacji samodzielnie. Amortyzację za każdy okres wprowadzasz samodzielnie, więc do ksiąg nie trafia nic, czego wcześniej nie zobaczysz. Raport w postaci arkusza roboczego wylicza kwoty metodą degresywną i może utworzyć wpis za Ciebie; przy każdej innej metodzie kwotę obliczasz i wprowadzasz samodzielnie. Przy wielu środkach trwałych to więcej pracy niż naliczanie według planu. Zobacz [Środki trwałe i amortyzacja](/assets/fixed-assets/).

## Salda początkowe nie mają daty

Salda otwarcia wprowadza się w `Settings` → `Starting Balances`. Znajdują się one przed każdą datowaną transakcją, a każde z nich jest równoważone kontem `Retained earnings`, więc nie ma wpisu otwarcia, który trzeba by zbilansować, i można je wprowadzać sekcja po sekcji, w dowolnej kolejności. Należności i zobowiązania wprowadza się jako pojedyncze niezapłacone faktury. Zobacz [Salda początkowe](/accountants/starting-balances/).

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

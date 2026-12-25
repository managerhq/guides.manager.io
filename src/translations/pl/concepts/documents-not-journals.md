---
title: "Jak Manager prowadzi księgi za Ciebie"
navTitle: "Jak Manager prowadzi księgi"
description: "To, co się wydarzyło, zapisujesz jako wpływ, płatność lub fakturę. Manager zamienia to na podwójny zapis. Oto jak jedno łączy się z drugim."
sourceHash: "1e9c951303ec"
---
Starsze systemy księgowe i większość podręczników zaczynają od dziennika: tworzy się zapis, a potem przenosi go do księgi głównej. Manager działa odwrotnie. Zapisujesz, **co się wydarzyło**, używając takiego dokumentu, jaki firma i tak już ma, a Manager sam wyprowadza z niego zapis księgowy.

## Ty zapisujesz dokumenty

| Co się wydarzyło | Co wprowadzasz w Managerze | Zakładka |
|---|---|---|
| Pieniądze wpłynęły na konto bankowe lub do kasy | Wpływ (w Managerze: „Rachunek”) | `Receipts` |
| Pieniądze wyszły z konta bankowego lub z kasy | Płatność | `Payments` |
| Pieniądze zostały przeniesione między własnymi kontami | Przelew między kontami | `Inter Account Transfers` |
| Klient dostał fakturę i zapłaci później | Faktura sprzedaży | `Sales Invoices` |
| Dostawca wystawił Ci fakturę, którą zapłacisz później | Faktura zakupowa | `Purchase Invoices` |
| Klient dostał zwrot pieniędzy albo zmniejszono kwotę, którą jest winien | Nota kredytowa | `Credit Notes` |
| Dostawca zmniejszył kwotę, którą masz mu zapłacić | Nota debetowa | `Debit Notes` |
| Ktoś pokrył koszt firmowy z własnej kieszeni | Rozliczenie wydatków | `Expense Claims` |
| Naliczono wynagrodzenie pracownika | Odcinek wypłaty | `Payslips` |
| Wszystko, co nie pasuje nigdzie indziej | Wpis do księgi | `Journal Entries` |

Każdą zakładkę włącza się dopiero wtedy, gdy jest potrzebna. Firma, która sprzedaje za gotówkę i nie ma zapasów, może korzystać z zakładek `Bank and Cash Accounts`, `Receipts` i `Payments` i z niczego więcej. Zobacz [Wybierz zakładki](/start/tabs/).

## Manager tworzy zapisy

Każdy dokument ma stały schemat. Kilka przykładów, każdy na kwotę 100 bez podatku:

**Płatność za czynsz z konta bankowego**

| Konto | Winien | Ma |
|---|--:|--:|
| Czynsz | 100.00 | |
| Gotówka i jej ekwiwalenty | | 100.00 |

**Faktura sprzedaży za doradztwo**

| Konto | Winien | Ma |
|---|--:|--:|
| Należności | 100.00 | |
| Przychody z doradztwa | | 100.00 |

**Wpływ od tego klienta, który płaci fakturę**

| Konto | Winien | Ma |
|---|--:|--:|
| Gotówka i jej ekwiwalenty | 100.00 | |
| Należności | | 100.00 |

Na dokumentach trzeba było wybrać tylko „które konto bankowe”, „którego klienta” i „które konto przychodów lub kosztów”. Druga strona zapisu wynikała z rodzaju dokumentu.

Pełna lista jest w przewodniku [Co księguje każda transakcja](/reference/postings/).

## Księga główna jest zawsze aktualna

Manager nie przechowuje zapisów księgi głównej. Wylicza je z Twoich dokumentów za każdym razem, gdy pokazuje jakąś kwotę. Wynikają z tego trzy przydatne rzeczy:

- **Nie ma kroku „księgowania”.** Dokument wpływa na raporty w chwili zapisania.
- **Edycja naprawia wszystko.** Jeśli zmienisz kwotę, datę lub konto na starej fakturze, zmianę uwzględni każdy raport. Niczego nie trzeba stornować ani wprowadzać ponownie.
- **Usunięcie naprawdę usuwa.** Usunięty dokument nie zostawia na kontach żadnego śladu.

Z powodu tej swobody Manager ma też [datę zablokowania](/accountants/lock-date/): gdy okres jest ostatecznie zamknięty, blokujesz go, żeby nikt nie zmienił go przez przypadek.

## Zobacz zapisy stojące za każdą liczbą

Na zakładce `Summary` każde saldo jest odnośnikiem. Kliknij kwotę obok pozycji `Accounts receivable`, a Manager pokaże, kto jest winien te pieniądze. Kliknij saldo klienta, a zobaczysz listę faktur i wpływów, które się na nie składają. Kliknij kwotę obok konta kosztów, a zobaczysz wszystkie zapisane na nim transakcje, z kolumnami `Debit` (Winien) i `Credit` (Ma).

Gdy jakaś liczba wygląda na błędną, właśnie tak można ustalić dlaczego: kliknij ją i klikaj dalej, aż dojdziesz do dokumentu.

## Konta, których nigdy nie trzeba tworzyć

Niektóre konta pojawiają się same, gdy zaczynasz korzystać z jakiejś funkcji:

| Gdy dodajesz | Manager dodaje konto |
|---|---|
| Rachunek bankowy lub kasę | `Cash & cash equivalents` |
| Klienta | `Accounts receivable` |
| Dostawcę | `Accounts payable` |
| Pozycję zapasów | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Pracownika | `Employee clearing account` |
| Środek trwały | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Kod podatkowy | `Tax payable` |

Każde z nich to jedna pozycja bilansu, która sumuje wiele mniejszych sald. Konto `Accounts receivable` to suma kwot należnych od wszystkich klientów; kwota dla każdego klienta jest na zakładce `Customers`. Księgowi nazywają takie konta **kontami kontrolnymi**. Można zmieniać ich nazwy i można je dzielić, ale nie można ich usunąć, dopóki dana funkcja jest w użyciu. Więcej w przewodniku [Konta kontrolne](/accountants/control-accounts/).

Konta przychodów i kosztów projektujesz według własnych potrzeb. Zobacz [Plan kont](/accountants/chart-of-accounts/).

## Gdy Manager nie wie, gdzie coś umieścić

Jeśli zapiszesz wiersz bez wybrania konta, kwota trafia na konto o nazwie `Suspense`. Pojawia się ono na zakładce `Summary` tylko wtedy, gdy coś na nim jest. Traktuj je jak listę spraw do załatwienia: kliknij saldo, otwórz każdą transakcję i wybierz właściwe konto. W uporządkowanych księgach konto `Suspense` nie ma salda. Zobacz [Konto „Rachunek zawieszony”](/accountants/suspense/).

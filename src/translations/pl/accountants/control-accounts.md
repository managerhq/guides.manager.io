---
title: "Konta kontrolne"
description: "Pozycje bilansu, które sumują klientów, dostawców, konta bankowe i inne księgi pomocnicze, oraz sposób ich podziału."
sourceHash: "9ddcd3f29660"
---
Konto kontrolne to jedna pozycja bilansu, która zastępuje wiele pojedynczych sald.

::: owner
Pozycja `Accounts receivable` w bilansie mówi, że klienci są Ci winni łącznie 12,400. Nie mówi, którzy. Mówi to zakładka `Customers`: każdy klient ma własne saldo, a salda te dają razem 12,400. Pozycja w bilansie to konto kontrolne. Stojąca za nią lista klientów nazywa się księgą pomocniczą.
:::

## Konta kontrolne tworzone przez Managera

| Księga pomocnicza (zakładka) | Domyślne konto kontrolne | Gdzie się znajduje |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktywa |
| `Customers` | `Accounts receivable` | Aktywa |
| `Suppliers` | `Accounts payable` | Zobowiązania |
| `Inventory Items` | `Inventory on hand` | Aktywa |
| `Fixed Assets` | `Fixed assets, at cost` oraz `Fixed assets, accumulated depreciation` | Aktywa |
| `Intangible Assets` | `Intangible assets, at cost` oraz `Intangible assets, accumulated amortization` | Aktywa |
| `Investments` | `Investments` | Aktywa |
| `Employees` | `Employee clearing account` | Zobowiązania |
| `Capital Accounts` | `Capital Accounts` | Kapitał własny |
| `Special Accounts` | `Special Accounts` | Aktywa |

Każde z nich pojawia się po dodaniu pierwszego rekordu na swojej zakładce.

## Konto kontrolne w transakcji

Gdy w wierszu wybierzesz konto kontrolne, Manager pyta, o które subkonto chodzi:

- `Accounts receivable` wymaga wskazania w polu `Customer` klienta i opcjonalnie w polu `Invoice` faktury.
- `Accounts payable` wymaga wskazania w polu `Supplier` dostawcy i opcjonalnie w polu `Invoice` faktury.
- `Fixed assets, at cost` wymaga wskazania środka trwałego w polu `Fixed asset`.
- `Capital Accounts` wymaga wskazania konta kapitałowego.
- `Employee clearing account` wymaga wskazania pracownika w polu `Employee`.

Jeśli subkonto pozostanie puste, Manager nie wie, czyje saldo zmienić, i księguje kwotę na konto `Suspense`.

## Po co więcej niż jedno

Domyślnie każda księga pomocnicza ma jedną pozycję w bilansie. Czasem to za mało:

| Sytuacja | Własne konta kontrolne do utworzenia |
|---|---|
| Karta kredytowa to dług, a nie składnik aktywów | Konto kontrolne „Karty kredytowe” w zobowiązaniach, dla kont bankowych |
| Każdy bank ma być pokazany w osobnej pozycji | Jedno konto kontrolne na bank |
| Pożyczki udzielone podmiotom powiązanym i od nich otrzymane, prowadzone jako konta specjalne | „Pożyczki udzielone” w aktywach i „Pożyczki otrzymane” w zobowiązaniach |
| Pojazdy i maszyny pokazywane osobno | „Pojazdy, po cenie zakupu”, „Maszyny, po cenie zakupu” oraz odpowiadające im konta skumulowanej amortyzacji |
| Surowce i wyroby gotowe pokazywane osobno | Dwa konta kontrolne zapasów |
| Należności z tytułu dostaw i usług oraz pozostałe należności | Dwa konta kontrolne klientów |
| Zobowiązania z tytułu wynagrodzeń i pożyczki dla pracowników | Dwa konta kontrolne pracowników |

## Tworzenie własnego konta kontrolnego

1. Przejdź do `Settings` → `Control Accounts`.
2. Wybierz rodzaj księgi pomocniczej, dla której ma być konto.
3. Kliknij `New Control Account`.
4. Wypełnij pole `Name`, opcjonalnie pole `Code`, i w polu `Group` wybierz grupę bilansu, do której konto należy. Kliknij `Create`.

## Przypisywanie rekordów

Gdy dla księgi pomocniczej istnieje przynajmniej jedno własne konto kontrolne, każdy rekord tej księgi ma w formularzu pole `Control account`.

1. Otwórz rekord przyciskiem `Edit`: konto bankowe, klienta, środek trwały i tak dalej.
2. Wybierz konto kontrolne w polu `Control account`.
3. Kliknij `Update`.

Jeśli pole pozostanie puste, rekord zostaje na domyślnym koncie kontrolnym. Środki trwałe mają dwa pola: jedno dla wartości początkowej, drugie dla skumulowanej amortyzacji.

Wszystkie transakcje rekordu, przeszłe i przyszłe, od razu przechodzą na nowe konto kontrolne. Jeśli z domyślnego konta kontrolnego nie korzysta już żaden rekord, znika ono z planu kont. Nadal jest jednak domyślne: nowy rekord z pustym polem `Control account` przywraca je.

::: example Środki trwałe według kategorii
Firma chce mieć grunty i budynki, pojazdy oraz meble w osobnych pozycjach, każdą z własną skumulowaną amortyzacją.

1. W `Settings` → `Control Accounts` utwórz trzy konta kontrolne dla środków trwałych po cenie zakupu: „Grunty i budynki”, „Pojazdy” i „Meble”.
2. Utwórz trzy kolejne dla skumulowanej amortyzacji: „Grunty i budynki, skumulowana amortyzacja” i analogicznie dla dwóch pozostałych.
3. Umieść wszystkie sześć w tej samej grupie bilansu, tak aby każda pozycja ceny zakupu stała przy swojej pozycji amortyzacji.
4. Edytuj każdy środek trwały na zakładce `Fixed Assets` i wybierz jego dwa konta kontrolne.
:::

::: example Karta kredytowa
1. `Settings` → `Control Accounts`, rodzaj: konta bankowe, `New Control Account`, nazwa „Karty kredytowe”, grupa `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nazwa „Firmowa Visa”, `Control account`: „Karty kredytowe”.
3. Zakupy kartą zapisuj jako płatności z konta „Firmowa Visa”. Spłatę karty zapisuj jako przelew między kontami z konta bankowego na konto „Firmowa Visa”.

Saldo karty jest teraz pokazywane w zobowiązaniach.
:::

## Gdy konto nie jest już potrzebne

Otwórz konto kontrolne przyciskiem `Edit` i zaznacz `Inactive`. Konto znika z list wyboru i zachowuje swoją historię. Jako nieaktywne można oznaczyć tylko konta kontrolne utworzone samodzielnie, a nie wbudowane.

---
title: "Konfiguracja na poważnie"
navTitle: "Lista kontrolna konfiguracji"
description: "Lista kontrolna konfiguracji prawdziwej firmy w Managerze, w kolejności, która wymaga najmniej poprawek."
sourceHash: "f716d3b98d47"
---
Przejdź przez tę listę jeden raz. Większość kroków zajmuje minutę. Każdy prowadzi do przewodnika, który go objaśnia.

## Zanim cokolwiek wprowadzisz

| Krok | Gdzie | Przewodnik |
|---|---|---|
| Wpisz nazwę firmy, adres i logo | `Settings` → `Business Details` | [Instalacja i tworzenie firmy](/start/install/) |
| Ustaw walutę podstawową | `Settings` → `Currencies` → `Base Currency` | [Konfiguracja walut](/currencies/setup/) |
| Ustaw formaty dat i liczb | `Settings` → `Date & Number Format` | |
| Włącz potrzebne zakładki | `Customize` | [Wybierz zakładki](/start/tabs/) |
| Zainstaluj ustawienia podatkowe swojego kraju, jeśli istnieją | `Extensions` na górnym pasku | [Rozszerzenia](/customize/extensions/) |

## Zbuduj szkielet

| Krok | Gdzie | Przewodnik |
|---|---|---|
| Utwórz konta przychodów i kosztów | `Settings` → `Chart of Accounts` | [Plan kont](/accountants/chart-of-accounts/) |
| Utwórz kody podatkowe, jeśli naliczasz lub odliczasz podatek | `Settings` → `Tax Codes` | [Kody podatkowe](/tax/tax-codes/) |
| Dodaj konta bankowe i kasy | `Bank and Cash Accounts` | [Konta bankowe i gotówkowe](/banking/bank-accounts/) |
| Dodaj właścicieli | `Capital Accounts` | [Konta kapitałowe](/assets/capital-accounts/) |
| Dodaj klientów i dostawców | `Customers`, `Suppliers` | [Klienci](/sales/customers/), [Dostawcy](/purchases/suppliers/) |
| Dodaj pozycje zapasów, jeśli prowadzisz magazyn | `Inventory Items` | [Podstawy zapasów](/inventory/basics/) |
| Dodaj pracowników i składniki odcinka wypłaty, jeśli zatrudniasz ludzi | `Employees`, `Settings` → `Payslip Items` | [Pracownicy](/payroll/employees/) |
| Dodaj środki trwałe | `Fixed Assets` | [Środki trwałe](/assets/fixed-assets/) |

## Wprowadź stan początkowy

Pomiń tę część, jeśli firma jest zupełnie nowa.

Wybierz datę początkową, zwykle pierwszy dzień roku obrotowego lub miesiąca. Następnie wprowadź to, co firma miała i była winna w dniu poprzedzającym tę datę.

| Krok | Gdzie |
|---|---|
| Salda kont bankowych | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Niezapłacone faktury klientów | Wprowadź każdą na zakładce `Sales Invoices` z jej pierwotną datą |
| Niezapłacone faktury dostawców | Wprowadź każdą na zakładce `Purchase Invoices` z jej pierwotną datą |
| Ilości i koszt zapasów | `Settings` → `Starting Balances` → `Inventory Items` |
| Środki trwałe: koszt i dotychczasowa amortyzacja | `Settings` → `Starting Balances` → `Fixed Assets` |
| Pożyczki, salda właścicieli i inne konta bilansowe | `Settings` → `Starting Balances` |

Pełne instrukcje są w przewodniku [Salda początkowe](/accountants/starting-balances/).

## Zadbaj o wygląd dokumentów

| Krok | Gdzie | Przewodnik |
|---|---|---|
| Włącz automatyczną numerację faktur i domyślny termin płatności | `Form Defaults` na zakładce `Sales Invoices` | [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/) |
| Dodaj do faktur instrukcje płatności | `Settings` → `Footers` | [Motywy i stopki](/customize/themes-and-footers/) |
| Skonfiguruj pocztę e-mail | `Settings` → `Email Settings` | [E-mail](/customize/email/) |

## Zabezpiecz swoją pracę

| Krok | Przewodnik |
|---|---|
| Zrób kopię zapasową i ustal, jak często będziesz ją robić | [Kopia zapasowa i jej przywracanie](/admin/backup/) |
| W wersji serwerowej lub chmurowej dodaj użytkowników i ustal, co każdy z nich może robić | [Użytkownicy i uprawnienia](/admin/users-and-permissions/) |

## Sprawdź wynik

Otwórz zakładkę `Summary`.

- Czy pozycja `Cash & cash equivalents` jest równa sumie prawdziwych sald bankowych na datę początkową, powiększonej lub pomniejszonej o to, co wprowadzono od tamtej pory?
- Czy pozycje `Accounts receivable` i `Accounts payable` zgadzają się z tym, co klienci są winni Tobie, i z tym, co Ty masz do zapłacenia dostawcom?
- Czy jest pozycja `Suspense`? Jeśli tak, kliknij ją i popraw to, co się w niej znajduje. Zobacz [Konto „Rachunek zawieszony”](/accountants/suspense/).

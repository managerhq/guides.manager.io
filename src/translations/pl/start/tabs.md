---
title: "Wybierz zakładki"
description: "Nowa firma ma cztery zakładki. Pozostałe włączasz, gdy są potrzebne. Które wybrać w typowych rodzajach działalności."
sourceHash: "6e2cf40a48ff"
---
Manager potrafi dużo, a większość firm potrzebuje tylko części jego możliwości. Dlatego nowa firma pokazuje cztery zakładki, które są zawsze dostępne:

- `Summary`: sytuacja finansowa i zysk w jednym miejscu.
- `Journal Entries`: do korekt księgowych.
- `Reports`: wszystkie raporty.
- `Settings`: konfiguracja firmy.

Wszystko inne włącza się przyciskiem `Customize`.

## Włączanie i wyłączanie zakładek

1. Kliknij `Customize` pod zakładkami po lewej stronie.
2. Zaznacz zakładki, których potrzebujesz.
3. Kliknij `Update`.

Niektóre zakładki pojawiają się na liście dopiero po zaznaczeniu tej, od której zależą. Zakładki `Receipts` i `Payments` wymagają zakładki `Bank and Cash Accounts`. Zakładka `Sales Invoices` wymaga zakładki `Customers`. Zakładka `Credit Notes` wymaga zakładki `Sales Invoices`.

Wyłączenie zakładki nigdy niczego nie usuwa. Zakładka, w której są rekordy, pozostaje widoczna nawet po odznaczeniu.

## Propozycje według rodzaju działalności

| Kim jesteś | Zacznij od tych zakładek |
|---|---|
| Freelancer lub konsultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Zobacz [Jednoosobowa firma usługowa](/start/service-business/) |
| Sklep sprzedający za gotówkę | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Firma handlowa lub hurtownia | To, co powyżej, oraz `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Firma z pracownikami | Dodaj `Employees` i `Payslips` |
| Firma ze sprzętem lub pojazdami | Dodaj `Fixed Assets` i `Depreciation Entries` |
| Spółka osobowa albo jedyny właściciel, który wpłaca i wypłaca pieniądze | Dodaj `Capital Accounts` |

Zacznij od małego zestawu. Zakładkę można dodać w każdej chwili i nie wpływa to na wcześniejsze rekordy.

Mniej zakładek to także prostszy program we wszystkich innych miejscach. Konta, raporty, ustawienia i pola formularzy należące do zakładki pojawiają się dopiero po jej włączeniu.

## Zakładki, których możesz nie potrzebować

| Zakładka | Można się bez niej obejść, jeśli |
|---|---|
| `Customers`, `Sales Invoices` | Wszyscy płacą Ci od razu. Zapisz wpływ (w Managerze: „Rachunek”) i wpisz nazwę kupującego |
| `Suppliers`, `Purchase Invoices` | Za wszystko płacisz przy zakupie, nawet jeśli sprzedawca wręcza Ci fakturę. Zapisz płatność |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Nie potrzebujesz tych dokumentów. Żaden z nich nie zmienia stanu kont |
| `Inter Account Transfers` | Masz tylko jedno konto bankowe lub jedną kasę |
| `Inventory Transfers` | Cały towar jest w jednym miejscu |
| `Production Orders` | Wszystko, co sprzedajesz, kupujesz jako gotowe |
| `Employees`, `Payslips` | Płace nalicza ktoś inny, a Ty zapisujesz tylko sumy |
| `Capital Accounts` | Firma jest spółką kapitałową z udziałowcami lub akcjonariuszami. Zobacz [Konta kapitałowe](/assets/capital-accounts/) |

## Wszystkie zakładki

| Zakładka | Do czego służy | Wymaga |
|---|---|---|
| `Summary` | Bilans oraz rachunek zysków i strat na jednym ekranie | Zawsze włączona |
| `Bank and Cash Accounts` | Twoje konta bankowe, kasy gotówkowe, karty kredytowe | |
| `Receipts` | Otrzymane pieniądze | `Bank and Cash Accounts` |
| `Payments` | Wypłacone pieniądze | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Pieniądze przenoszone między własnymi kontami | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Sprawdzanie zapisów z wyciągami bankowymi | `Bank and Cash Accounts` |
| `Expense Claims` | Koszty firmowe, które ktoś pokrył z własnej kieszeni | |
| `Customers` | Osoby i firmy, którym sprzedajesz z odroczonym terminem płatności | |
| `Sales Quotes` | Oferty wysyłane klientom | `Customers` |
| `Sales Orders` | Zamówienia złożone przez klientów | `Customers` |
| `Sales Invoices` | Faktury wysyłane klientom | `Customers` |
| `Credit Notes` | Zmniejszenia kwot, które klient jest winien | `Sales Invoices` |
| `Late Payment Fees` | Opłaty naliczane od przeterminowanych faktur | `Sales Invoices` |
| `Delivery Notes` | Towary wydane klientom | `Customers` |
| `Billable Time` | Godziny przepracowane dla klientów, do późniejszego zafakturowania | `Sales Invoices` |
| `Withholding Tax Receipts` | Zaświadczenia o podatku, który klienci potrącili z płatności | `Sales Invoices` |
| `Suppliers` | Osoby i firmy, od których kupujesz z odroczonym terminem płatności | |
| `Purchase Quotes` | Oferty, które otrzymujesz od dostawców lub o które ich prosisz | `Suppliers` |
| `Purchase Orders` | Zamówienia składane u dostawców | `Suppliers` |
| `Purchase Invoices` | Faktury otrzymywane od dostawców | `Suppliers` |
| `Debit Notes` | Zmniejszenia Twojego zadłużenia wobec dostawcy | `Purchase Invoices` |
| `Goods Receipts` | Towary, które dotarły od dostawców | `Suppliers` |
| `Inventory Items` | Towary, które kupujesz, wytwarzasz i sprzedajesz | |
| `Inventory Transfers` | Zapasy przenoszone między magazynami | `Inventory Items` |
| `Inventory Write-offs` | Zapasy utracone, uszkodzone lub zużyte | `Inventory Items` |
| `Production Orders` | Przetwarzanie materiałów w wyroby gotowe | `Inventory Items` |
| `Projects` | Przychody i koszty poszczególnych zleceń | |
| `Employees` | Osoby, którym wypłacasz wynagrodzenie | |
| `Payslips` | Ile każdy pracownik zarobił w okresie rozliczeniowym | `Employees` |
| `Investments` | Akcje i inne papiery wartościowe posiadane przez firmę | |
| `Fixed Assets` | Sprzęt, pojazdy, budynki | |
| `Depreciation Entries` | Coroczne zużycie środków trwałych | `Fixed Assets` |
| `Intangible Assets` | Oprogramowanie, licencje, patenty | |
| `Amortization Entries` | Coroczne zużycie wartości niematerialnych i prawnych | `Intangible Assets` |
| `Capital Accounts` | Udział każdego właściciela w firmie | |
| `Special Accounts` | Pożyczki, kaucje i inne konta, których potrzeba wiele | |
| `Journal Entries` | Ręczne zapisy po stronie Winien i Ma | Zawsze włączona |
| `Folders` | Grupowanie powiązanych rekordów | |
| `Reports` | Wszystkie raporty | Zawsze włączona |
| `Settings` | Konfiguracja | Zawsze włączona |

Każda zakładka jest opisana w osobnym przewodniku. Odnośniki znajdziesz w przewodniku [Wszystkie zakładki](/reference/tabs/).

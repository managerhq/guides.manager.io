---
title: "Konfiguracja jednoosobowej firmy usługowej"
navTitle: "Jednoosobowa firma usługowa"
description: "Konfiguracja dla freelancerów, konsultantów, rzemieślników i innych osób samozatrudnionych, które sprzedają swój czas. Które zakładki włączyć, jakie konta utworzyć i co pominąć."
sourceHash: "dbb04d141310"
---
Ta konfiguracja jest dla Ciebie, jeśli pracujesz na własny rachunek i sprzedajesz usługi: jako księgowy, prawnik, konsultant, hydraulik, stolarz, serwisant, projektant czy programista. Nie masz zapasów ani pracowników, za zakupy płacisz zwykle od razu i nie masz wspólników.

Chcesz przygotowywać oferty, wystawiać faktury, zapisywać czas i koszty każdego zlecenia, naliczać podatek, jeśli musisz, i widzieć, ile udało się zarobić. Wszystko, co opisano poniżej, zajmuje około pół godziny.

## 1. Utwórz firmę

Utwórz firmę i wpisz jej dane oraz logo: zobacz [Instalacja i tworzenie firmy](/start/install/).

## 2. Włącz zakładki

Kliknij `Customize` i zaznacz poniższe zakładki.

| Zakładka | Dlaczego |
|---|---|
| `Bank and Cash Accounts` | Każda firma potrzebuje przynajmniej jednego miejsca, w którym są pieniądze, nawet jeśli jest nim Twoja własna kieszeń |
| `Receipts`, `Payments` | Pieniądze przychodzące i wychodzące |
| `Customers`, `Sales Invoices` | Aby wystawiać klientom faktury i widzieć, kto jeszcze nie zapłacił |
| `Capital Accounts` | Aby zapisywać pieniądze, które wkładasz do firmy i które z niej wyjmujesz |

Poniższe dodaj tylko wtedy, gdy Cię dotyczą.

| Zakładka lub ustawienie | Dodaj, jeśli |
|---|---|
| `Sales Quotes` | Klienci oczekują oferty, wyceny lub propozycji przed rozpoczęciem pracy |
| `Billable Time` | Rozliczasz się za godziny. Zobacz [Czas i koszty do refakturowania](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Płacisz za materiały lub inne koszty w imieniu klienta i potem go nimi obciążasz |
| `Expense Claims` | Często pokrywasz koszty firmowe z prywatnych pieniędzy. Zobacz [Rozliczenia wydatków](/purchases/expense-claims/) |
| `Inter Account Transfers` | Masz więcej niż jedno konto bankowe lub kasę i przenosisz między nimi pieniądze |
| `Fixed Assets` | Masz sprzęt, narzędzia lub pojazd, które amortyzujesz. Zobacz [Środki trwałe](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Kupujesz z odroczonym terminem płatności i faktury dostawców płacisz później |

Jeśli nie masz pewności co do jakiejś zakładki, zostaw ją wyłączoną. Możesz ją dodać w dniu, w którym będzie potrzebna.

## 3. Dodaj konto bankowe

Dodaj każde konto, z którego korzysta firma: zobacz [Konta bankowe i gotówkowe](/banking/bank-accounts/). Firmową kartę kredytową i kasetkę z drobną gotówką dodaje się w ten sam sposób.

## 4. Utwórz konta

Przejdź do `Settings` → `Chart of Accounts` i utwórz konta przychodów i kosztów, których potrzebujesz. Niech lista będzie krótka.

| Rodzaj | Przykłady |
|---|---|
| Przychody | „Honoraria” albo „Praca rozliczana godzinowo” i „Praca za stałą cenę”, jeśli chcesz je widzieć osobno. „Pozostałe przychody” na sporadyczne pozycje |
| Koszty | „Czynsz”, „Telefon i internet”, „Podróże”, „Narzędzia i sprzęt”, „Ubezpieczenia”, „Usługi doradcze”, „Opłaty bankowe” |

::: tip Dopasuj konta do zeznania podatkowego
Spójrz na kategorie kosztów w zeznaniu podatkowym, które składasz jako osoba samozatrudniona, i nazwij konta kosztów tak samo. Na koniec roku liczby wystarczy przepisać.
:::

Konta potrzebne zakładkom dodaje Manager przy pierwszym użyciu zakładki: `Accounts receivable` przy pierwszej fakturze, `Billable time` przy pierwszym wpisie czasu. Można zmienić ich nazwy, ale nie można ich usunąć, dopóki są w użyciu. Dla jedynego właściciela `Retained earnings` oznacza po prostu zysk pozostawiony w firmie. Możesz zmienić nazwę tego konta na przykład na „Kapitał właściciela”. Zobacz [Plan kont](/accountants/chart-of-accounts/).

## 5. Dodaj siebie jako właściciela

Otwórz zakładkę `Capital Accounts` i dodaj jedno konto kapitałowe na swoje nazwisko. Pieniądze, które wkładasz do firmy, to wpływ (w Managerze: „Rachunek”) na to konto. Pieniądze, które bierzesz dla siebie, to płatność z tego konta. Ani jedno, ani drugie nie jest przychodem ani kosztem. Zobacz [Konta kapitałowe](/assets/capital-accounts/).

## 6. Podatek, jeśli go naliczasz

Jeśli od swoich usług musisz naliczać podatek od sprzedaży, VAT lub GST, utwórz kody podatkowe w `Settings` → `Tax Codes` przed pierwszą fakturą: zobacz [Kody podatkowe](/tax/tax-codes/). Najpierw sprawdź `Extensions` na górnym pasku, bo być może istnieje gotowa konfiguracja dla Twojego kraju. Jeśli Twoje usługi nie są opodatkowane, pomiń ten krok, a pola podatkowe nie będą Ci przeszkadzać.

## 7. Zadbaj o wygląd faktur

- Ustaw automatyczną numerację faktur i zwykle stosowany termin płatności przyciskiem `Form Defaults` na zakładce `Sales Invoices`.
- Umieść dane rachunku bankowego i instrukcje płatności w stopce: zobacz [Motywy i stopki](/customize/themes-and-footers/).
- Skonfiguruj [pocztę e-mail](/customize/email/), aby wysyłać faktury z Managera.

## Na co dzień

| Co się dzieje | Co zapisujesz |
|---|---|
| Klient pyta o cenę | Ofertę. Gdy ją przyjmie, utwórz z niej fakturę przyciskiem `Copy to` |
| Pracujesz na godziny | Czas do zafakturowania, na bieżąco. Zafakturuj go, gdy rozliczasz się z klientem |
| Kończysz zlecenie | Fakturę sprzedaży |
| Klient płaci | Wpływ powiązany z fakturą. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/) |
| Kupujesz coś dla firmy z konta firmowego | Płatność, na konto kosztów |
| Kupujesz coś dla firmy za własne pieniądze | Rozliczenie wydatków, w którym w polu `Paid by` wskazujesz siebie |
| Kupujesz materiały do zlecenia jednego klienta | Płatność na konto `Billable expenses`, z wybranym klientem |
| Bierzesz pieniądze dla siebie | Płatność na swoje konto kapitałowe |

## Jak nie komplikować

- Jeśli każdy klient płaci od razu i nikt nie potrzebuje faktury, możesz pominąć zakładki `Customers` i `Sales Invoices` i każdą sprzedaż zapisywać jako wpływ.
- Jeśli zaczynasz w trakcie roku albo przechodzisz z innego programu, wprowadź stan początkowy: zobacz [Konfiguracja na poważnie](/start/setup-checklist/).
- Nie wiesz, jak coś się zachowa? Wypróbuj to najpierw w [firmie testowej](/start/practice-business/).

---
title: "Konfiguracja walut"
description: "Ustaw walutę podstawową, dodaj waluty obce i wprowadź kursy walutowe."
sourceHash: "679d68fe80f9"
---
Ustawienia walut znajdują się w `Settings` → `Currencies`. Składają się z trzech części: `Base Currency`, `Foreign Currencies` i `Exchange Rates`.

## Waluta podstawowa

Waluta, w której są Twoje księgi i raporty. Zwykle jest to waluta kraju, w którym prowadzisz działalność i płacisz podatki.

Otwórz `Base Currency` i wypełnij:

| Pole | Przykład |
|---|---|
| `Code` | USD |
| `Name` | Dolar amerykański |
| Symbol przed kwotą | $ |
| Symbol po kwocie | (puste) |
| Miejsca dziesiętne | 2 |

::: warning Ustaw ją raz
Wybierz walutę podstawową, zanim wprowadzisz transakcje, i później jej nie zmieniaj. Późniejsza zmiana kodu lub liczby miejsc dziesiętnych nie przelicza żadnych kwot.
:::

## Waluty obce

Otwórz `Foreign Currencies` i kliknij `New Foreign Currency` dla każdej waluty, w której się rozliczasz. Pola są takie same jak dla waluty podstawowej.

Gdy przestaniesz używać waluty, oznacz ją jako `Inactive`.

Dodanie pierwszej waluty obcej tworzy konto `Foreign exchange gains (losses)` i sprawia, że pola waluty pojawiają się na kontach bankowych, u klientów, dostawców i pracowników oraz na kontach specjalnych.

## Kursy walutowe

Otwórz `Exchange Rates` i kliknij `New Exchange Rate`.

| Pole | Co wpisać |
|---|---|
| `Date` | Data, od której obowiązuje kurs |
| `Currency` | Waluta obca |
| `Exchange rate` | Ile jednostek waluty podstawowej jest warta jedna jednostka waluty obcej |

Formularz ma postać, na przykład, `1 EUR = [ ] USD`. Jeśli masz kurs podany odwrotnie, użyj przycisku obok pola, aby go odwrócić, tak aby formularz miał postać `1 USD = [ ] EUR`.

### Jak używane są kursy

- Kurs obowiązuje **od swojej daty do następnego kursu**, który wprowadzisz dla tej waluty. Nie potrzebujesz kursu na każdy dzień.
- Gdy dokument potrzebuje kursu, Manager bierze najnowszy kurs z dnia dokumentu lub wcześniejszy.
- Gdy raport wycenia saldo w walucie obcej, bierze najnowszy kurs z dnia raportu lub wcześniejszy.

### Jak często wprowadzać kursy

| Twoja sytuacja | Wprowadzaj kursy |
|---|---|
| Kilka transakcji walutowych w roku | Na dzień każdej transakcji i na koniec roku |
| Regularny handel zagraniczny | Co najmniej raz w miesiącu, na koniec miesiąca |
| Salda bankowe w walutach obcych, które mają znaczenie dla wyniku | Za każdym razem, gdy sporządzasz raporty |

Zawsze wprowadzaj kurs na **dzień kończący rok**, aby bilans wyceniał salda w walutach obcych po kursie zamknięcia.

::: warning Brak kursu oznacza 1
Jeśli Manager nie znajdzie dla waluty żadnego kursu, używa 1: jedno euro jest liczone jako jeden dolar. Nic o tym nie ostrzega. Jeśli saldo w walucie obcej wygląda na rażąco błędne, sprawdź, czy waluta ma kursy.
:::

### Pobieranie kursów

Przejdź do `Settings` → `Web Services` i włącz usługę kursów walutowych. Obok pól kursu walutowego pojawi się wtedy przycisk odświeżania, który pobiera kurs na daną datę.

### Sprawdzanie kursów na dokumentach

Każdy dokument zachowuje kurs, z którym został zapisany. Lista `Exchange Rates` ma kolumnę `Transactions`, która pokazuje, ile transakcji przypada na okres każdego kursu. Kliknij ją, aby porównać własny kurs każdej transakcji z kursem w tabeli i zaktualizować je zbiorczo, jeśli kursy zostały wprowadzone z opóźnieniem.

## Oznacz, kto i co jest w walucie obcej

Przy każdym z poniższych wybierz walutę w polu `Currency`:

- [Konta bankowe i gotówkowe](/banking/bank-accounts/)
- [Klienci](/sales/customers/)
- [Dostawcy](/purchases/suppliers/)
- [Pracownicy](/payroll/employees/)
- [Konta specjalne](/assets/special-accounts/)

Dla waluty podstawowej zostaw pole puste.

::: warning Wybierz walutę przed pierwszą transakcją
Walutę klienta, dostawcy lub konta bankowego ustaw w chwili tworzenia. Późniejsza zmiana sprawia, że każda istniejąca kwota tego klienta, dostawcy lub konta jest odczytywana jako kwota w nowej walucie.
:::

Klient, któremu wystawiasz faktury w dwóch walutach, potrzebuje dwóch kartotek klienta, po jednej na każdą walutę.

## Salda początkowe

Jeśli zaczynasz z saldami w walutach obcych, wprowadź kurs każdej waluty w `Settings` → `Starting Balances` → `Exchange Rates`. Przelicza on salda początkowe w walutach obcych i jest stosowany, dopóki nie wprowadzisz kursu z datą. Zobacz [Salda początkowe](/accountants/starting-balances/).

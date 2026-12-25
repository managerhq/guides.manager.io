---
title: "Pracownicy"
description: "Dodaj osoby, którym wypłacasz wynagrodzenie, i dowiedz się, czym jest saldo, które Manager prowadzi dla każdej z nich."
sourceHash: "8b2e4ff1237c"
---
Zakładka `Employees` zawiera osoby z Twojej listy płac. Dla każdej z nich Manager prowadzi bieżące saldo: ile firma jest jej winna albo ile ona jest winna firmie.

Włącz zakładkę `Employees` za pomocą przycisku `Customize`.

## Czy ta zakładka jest Ci potrzebna?

::: note Kto jest pracownikiem
Decydują o tym lokalne przepisy. Osoba otrzymująca regularne wypłaty może być wspólnikiem lub właścicielem jednoosobowej działalności, a wtedy jej wypłaty to [wypłaty właściciela](/assets/capital-accounts/), albo podwykonawcą, czyli [dostawcą](/purchases/suppliers/). Wprowadź daną osobę jako pracownika wtedy, gdy to, co jej płacisz, jest wynagrodzeniem za pracę.
:::

Jeśli wynagrodzenia oblicza biuro płacowe albo Twój księgowy i to oni prowadzą ewidencję każdej osoby, zakładki `Employees` i `Payslips` mogą w ogóle nie być Ci potrzebne. Każdą listę płac zapisuj wtedy jako kilka kwot zbiorczych, na podstawie danych otrzymanych z biura: wypłacone wynagrodzenia oraz odprowadzony podatek i inne kwoty. To prostsze rozwiązanie tam, gdzie przepisy płacowe są skomplikowane albo często się zmieniają.

Korzystaj z tych zakładek, gdy chcesz, aby Manager tworzył odcinki wypłaty i prowadził saldo każdej osoby.

## Dodaj pracownika

Otwórz zakładkę `Employees`, kliknij `New Employee`, wypełnij formularz i kliknij `Create`.

| Pole | Do czego służy |
|---|---|
| `Name` | Drukowane na odcinkach wypłaty |
| `Code` | Opcjonalne: numer pracownika |
| `Address` | Drukowany na odcinkach wypłaty |
| `Email` | Używany przy wysyłaniu odcinków wypłaty e-mailem |
| `Currency` | Jeśli pracownik otrzymuje wynagrodzenie w walucie obcej |
| `Division` | Jeśli korzystasz z działów |
| `Control account` | Jeśli masz własne konta kontrolne dla pracowników |
| `Inactive` | Ukrywa osobę, która odeszła. Jej historia zostaje. Odznacz pole, jeśli wróci |

Jeśli w dniu rozpoczęcia pracy z Managerem firma była winna pracownikowi wynagrodzenie albo on był winien pieniądze firmie, wprowadź to w `Settings` → `Starting Balances` → `Employees`. Zobacz [Salda początkowe](/accountants/starting-balances/).

## Saldo pracownika

Saldo każdego pracownika jest prowadzone na koncie o nazwie `Employee clearing account`, które widnieje w bilansie wśród zobowiązań.

| Co się dzieje | Wpływ na saldo |
|---|---|
| Wystawiasz odcinek wypłaty | Rośnie o wynagrodzenie netto: tyle należy się pracownikowi |
| Wypłacasz wynagrodzenie | Maleje |
| Pracownik zgłasza do zwrotu wydatki, które sam opłacił | Rośnie |
| Wypłacasz zaliczkę | Maleje, czasem poniżej zera: pracownik jest winien Tobie |

Lista pokazuje saldo i status:

| `Status` | Znaczenie |
|---|---|
| `Paid` | Saldo wynosi zero |
| `Unpaid` | Firma jest winna pracownikowi |
| `Paid in advance` | Pracownik jest winien firmie albo otrzymał wypłatę przed wystawieniem odcinka wypłaty |

Kliknij saldo, aby zobaczyć odcinki wypłaty i płatności, które się na nie składają.

Przycisk `Amount to pay` wyświetla wszystkich pracowników, którym firma jest winna pieniądze, co przydaje się w dniu wypłaty.

## Zwykły tok postępowania

1. **Utwórz odcinek wypłaty** dla każdego pracownika za dany okres płacowy. Zapisuje on koszt wynagrodzeń i kwotę, która należy się pracownikowi. Zobacz [Odcinki wypłaty](/payroll/payslips/).
2. **Wypłać pieniądze** każdemu pracownikowi. Wprowadź płatność z kontem `Employee clearing account` i pracownikiem w wierszu.
3. **Zapłać urzędowi skarbowemu** i funduszom emerytalnym kwoty, które potrącono.

## Zaliczki i pożyczki dla pracowników

Aby wypłacić zaliczkę, wprowadź płatność na konto `Employee clearing account` → pracownik. Jego status zmieni się na `Paid in advance`. Następny odcinek wypłaty zmniejszy to saldo.

Dla dłuższej pożyczki spłacanej przez wiele miesięcy lepsze może być osobne własne konto kontrolne dla pracowników o nazwie na przykład „Pożyczki dla pracowników”, tak aby pożyczki nie mieszały się z należnymi wynagrodzeniami. Zobacz [Konta kontrolne](/accountants/control-accounts/).

Inny sposób to trzymać pożyczkę poza saldem pracownika i potrącać spłaty z jego wynagrodzenia:

1. Utwórz w planie kont konto aktywów, na przykład „Pożyczki dla pracowników”.
2. Gdy wypłacasz pożyczkę, wprowadź płatność na to konto.
3. Utwórz [pozycję odcinka wypłaty](/payroll/payslips/) typu odliczenie, na przykład „Spłata pożyczki”, z kontem „Pożyczki dla pracowników”.
4. Dodawaj to odliczenie do każdego odcinka wypłaty, aż pożyczka zostanie spłacona.

Każdy odcinek wypłaty zmniejsza wtedy pożyczkę i wynagrodzenie netto pracownika o tę samą kwotę. Zwykłe konto zawiera jedną łączną kwotę dla całego personelu, więc ten sposób sprawdza się w firmie, która ma do śledzenia tylko kilka pożyczek.

## Raporty

| Raport | Co pokazuje |
|---|---|
| `Employee Summary` | Sumy z odcinków wypłaty każdego pracownika w danym okresie |
| `Employee Statements (Transactions)` | Każdy odcinek wypłaty i każdą płatność dla pracownika |
| `Payslip Summary` | Sumy każdej pozycji odcinka wypłaty w danym okresie |
| `Payslip Totals per Item and Employee` | To samo w podziale na pracowników |

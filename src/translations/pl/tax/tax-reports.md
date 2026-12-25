---
title: "Raporty podatkowe i zapłata podatku"
description: "Uzyskaj liczby do deklaracji podatkowej, sprawdź je i zarejestruj płatność do urzędu skarbowego."
navTitle: "Raporty podatkowe"
sourceHash: "b35b156167b0"
---
Na koniec każdego okresu rozliczeniowego potrzebujesz dwóch rzeczy: liczb, które wpiszesz do deklaracji, oraz zapisu płatności lub zwrotu.

## Raporty

Gdy masz już kod podatkowy, znajdziesz je na zakładce `Reports` pod nagłówkiem `Tax Codes`.

| Raport | Co pokazuje | Do czego służy |
|---|---|---|
| `Tax Summary` | Dla każdego kodu podatkowego: podatek pobrany od sprzedaży, podatek zapłacony od zakupów i kwotę netto | Główne liczby do deklaracji |
| `Tax Audit` | Dla każdego kodu podatkowego: sprzedaż i zakupy netto oraz podatek, z możliwością przejścia do każdej transakcji | Sprawdzanie liczb i odpowiadanie na pytania o nie |
| `Tax Totals` | Dla każdego kodu podatkowego i składnika: sumę bez podatku, podatek, sumę z podatkiem | Deklaracje, które wymagają podania obrotu opodatkowanego |
| `Tax Transactions` | Każdy opodatkowany wiersz w okresie | Pełny wykaz, do przeglądu lub eksportu |
| `Tax Reconciliation` | Konta podatków: saldo początkowe, podatek wynikający z kodów podatkowych, płatności i zwroty, saldo końcowe | Wykazanie, że bilans zgadza się z deklaracjami |
| `Taxable Sales per Customer` | Sprzedaż opodatkowaną pogrupowaną według klientów | Deklaracje, w których wymienia się klientów |
| `Taxable Purchases per Supplier` | Zakupy opodatkowane pogrupowane według dostawców | Deklaracje, w których wymienia się dostawców |

## Tworzenie raportu

1. Kliknij nazwę raportu, a następnie `New Report`.
2. Wpisz okres w polach `From` i `To`.
3. Wybierz metodę w polu `Accounting method`:
   - `Accrual basis`: podatek liczy się w dniu wystawienia faktury (metoda memoriałowa).
   - `Cash basis`: podatek liczy się w chwili zapłaty faktury, proporcjonalnie do zapłaconej kwoty (metoda kasowa).
4. Kliknij `Create`.

Raporty są zapisywane. W następnym okresie otwórz raport z poprzedniego okresu, kliknij `Clone` i zmień daty.

## Sprawdź przed złożeniem deklaracji

1. **Wyczyść konto `Suspense`** i przypisz kategorie wszystkim zaimportowanym transakcjom bankowym. Nic, co nie ma kategorii, nie ma też kodu podatkowego.
2. **Otwórz `Tax Audit`** i przejrzyj transakcje każdego kodu. Szukaj zakupów z kodem właściwym dla sprzedaży oraz dużych lub nietypowych kwot.
3. **Poszukaj brakujących kodów.** Na ekranie `Summary` kliknij saldo konta przychodów i sprawdź, czy każdy wiersz, który powinien mieć podatek, rzeczywiście go ma.
4. **Uzgodnij saldo.** W raporcie `Tax Reconciliation` saldo końcowe konta `Tax payable` powinno być równe kwocie, którą zamierzasz zapłacić, powiększonej o wszystko, co nie zostało zapłacone za wcześniejsze okresy.

## Rejestrowanie płatności

Gdy płacisz urzędowi skarbowemu:

1. `Payments` → `New Payment`.
2. `Paid from`: Twoje konto bankowe. `Payee`: `Other`, urząd skarbowy.
3. Wiersz: `Account` `Tax payable`. Kwota: tyle, ile zapłacono. **Bez kodu podatkowego.**

| Konto | Winien | Ma |
|---|--:|--:|
| Zobowiązania podatkowe | 1,850.00 | |
| Gotówka i jej ekwiwalenty | | 1,850.00 |

Zwrot z urzędu skarbowego to analogicznie wpływ (w Managerze: „Rachunek”) na konto `Tax payable`.

Po płatności konto `Tax payable` powinno pokazywać tylko podatek powstały po zakończeniu okresu, za który zapłacono.

## Zaokrąglenia i korekty

Kwoty w deklaracjach często zaokrągla się do pełnych jednostek. Jeśli płacisz 1,850, a w księgach jest 1,850.37, to 0.37 zostaje na koncie `Tax payable`. Wyzeruj je niewielkim wpisem do księgi na konto kosztów lub przychodów.

Kary i odsetki naliczone przez urząd skarbowy nie są podatkiem: księguj je na konto kosztów, a nie na `Tax payable`.

## Zablokuj okres

Po złożeniu deklaracji ustaw [datę zablokowania](/accountants/lock-date/) na ostatni dzień okresu, aby wykazanych liczb nie dało się już zmienić.

## Deklaracje właściwe dla poszczególnych krajów

W deklaracjach niektórych krajów są pola, które nie odpowiadają kodom podatkowym jeden do jednego. Sprawdź `Extensions` na górnym pasku pod kątem swojego kraju: kilka rozszerzeń udostępnia arkusz roboczy lub deklarację w oficjalnym układzie. Zobacz [Rozszerzenia](/customize/extensions/).

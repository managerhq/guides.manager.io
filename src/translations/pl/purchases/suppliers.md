---
title: "Dostawcy"
description: "Dodaj firmy, od których kupujesz z odroczonym terminem płatności, i śledź, ile masz do zapłaty każdej z nich."
sourceHash: "d66bb6988759"
---
Dostawca w Managerze to ktoś, kto wystawia Ci faktury płacone później. Dla zakupów opłacanych od ręki nie trzeba zakładać dostawcy: zarejestruj [płatność](/banking/receipts-and-payments/) i wpisz nazwę.

Włącz zakładkę `Suppliers`, klikając `Customize`.

## Dodawanie dostawcy

Otwórz `Suppliers`, kliknij `New Supplier`, wypełnij formularz i kliknij `Create`.

| Pole | Do czego służy |
|---|---|
| `Name` | Nazwa dostawcy |
| `Code` | Opcjonalny. Można go wpisywać zamiast nazwy |
| `Credit limit` | Najwyższy dług, na jaki pozwala Ci dostawca. Manager pokazuje, ile jeszcze zostało |
| `Currency` | Widoczna, jeśli używasz walut obcych. Zamówienia, faktury i noty debetowe dla tego dostawcy są wtedy w tej walucie |
| `Address` | Drukowany na zamówieniach |
| `Email` | Używany przy wysyłaniu zamówienia e-mailem |
| `Division` | Widoczny, jeśli używasz działów |
| `Control account` | Widoczne, jeśli utworzono niestandardowe konta kontrolne dla dostawców |
| `Inactive` | Ukrywa dostawcę na listach |

Dostawcy, który ma transakcje, nie można usunąć, bo transakcje straciłyby swojego dostawcę. Zamiast tego zaznacz `Inactive`. Nieaktywni dostawcy zostają na dole listy `Suppliers`, wyszarzeni. Można ich tam edytować i ponownie odznaczyć to pole.

`Code` przydaje się nie tylko do szybkiego wpisywania: pozwala odróżnić dwóch dostawców o tej samej nazwie albo dwa działy zamówień jednej firmy założone jako osobni dostawcy. Aby zapisać o dostawcy cokolwiek innego, na przykład osobę kontaktową, dodaj [pole niestandardowe](/customize/custom-fields/).

## Jak czytać listę

| Kolumna | Znaczenie |
|---|---|
| `Accounts payable` | Ile masz teraz do zapłaty dostawcy, w jego walucie. Kliknij, aby zobaczyć transakcje |
| `Status` | `Paid`, gdy saldo wynosi zero, `Unpaid`, gdy masz dług u dostawcy, `Overpaid`, gdy to dostawca jest winien pieniądze Tobie |
| `Available credit` | `Credit limit` pomniejszony o `Accounts payable` |
| `Qty to receive` | Towary zafakturowane przez dostawcę, które jeszcze nie dotarły |
| `Qty awaiting invoice` | Towary, które dotarły, ale których dostawca jeszcze nie zafakturował |
| `Withholding tax payable` | Podatek potrącony z płatności dla dostawcy, jeszcze nieodprowadzony do urzędu skarbowego |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Liczba dokumentów każdego rodzaju. Kliknij, aby je zobaczyć |

Suma kolumny `Accounts payable` to pozycja `Accounts payable` w Twoim bilansie.

## Zestawienia i wiekowanie zobowiązań

| Raport | Co pokazuje |
|---|---|
| `Aged Payables` | Niezapłacone faktury dostawców według tego, jak bardzo są przeterminowane. Pomaga planować płatności |
| `Supplier Summary` | Saldo początkowe, kwoty zafakturowane, zapłacone i saldo końcowe każdego dostawcy w wybranym okresie |
| `Supplier Statements (Unpaid Invoices)` | Niezapłacone faktury jednego dostawcy |
| `Supplier Statements (Transactions)` | Wszystkie transakcje z jednym dostawcą w wybranym okresie, do porównania z zestawieniem przysłanym przez dostawcę |

Zestawienia dostawców są na Twój własny użytek. Rzadko wysyła się je dostawcy.

W raporcie `Supplier Statements (Transactions)` strony Winien i Ma są pokazane z punktu widzenia Twojego długu: faktura to zapis po stronie Ma, bo zwiększa dług, a płatność to zapis po stronie Winien.

W zestawieniu jest tylko to, co przeszło przez `Accounts payable`. Rachunku opłaconego zwykłą płatnością na konto kosztów tam nie ma, nawet jeśli dostawca został wybrany w polu `Payee`.

## Kiedy dostawcy w ogóle nie są potrzebni

Jeśli płacisz każdy rachunek od razu po otrzymaniu, możesz pominąć zakładki `Suppliers` i `Purchase Invoices` i rejestrować każdy rachunek jako płatność na konto kosztów. Tracisz wtedy podgląd swoich długów, ale też żaden dług nie trwa u Ciebie długo.

Oba sposoby można łączyć: faktury dla dostawców, którzy dają Ci termin płatności, a zwykłe płatności za zakupy w sklepie, media i wszystko, co kupujesz kartą. Pamiętaj, że zwykła płatność nie wykorzystuje zaliczki ani nadpłaty, którą masz u dostawcy, i nie trafia do historii tego dostawcy. W takim przypadku wprowadź fakturę zakupową i ją opłać.

Używaj dostawców i faktur zakupowych, gdy:

- płacisz rachunki jakiś czas po ich otrzymaniu,
- chcesz, aby koszty były ujmowane w miesiącu, którego dotyczą, a nie w miesiącu zapłaty,
- kupujesz towary z odroczonym terminem płatności lub
- potrzebujesz listy tego, co masz do zapłaty.

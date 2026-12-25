---
title: "Konta wbudowane"
description: "Informator: wszystkie konta, które Manager tworzy sam, gdzie się znajdują, kiedy się pojawiają i do czego służą."
sourceHash: "1efad2ad0ded"
---
Manager dodaje konta do Twojego [planu kont](/accountants/chart-of-accounts/), gdy zaczynasz korzystać z kolejnych funkcji. Możesz zmienić ich nazwę, nadać im kod i przenieść je do innej grupy. Nie możesz ich usunąć, dopóki używana jest funkcja, która ich potrzebuje. Znikają, gdy przestaje być używana.

## Bilans: aktywa

| Konto | Kiedy się pojawia | Co zawiera |
|---|---|---|
| `Cash & cash equivalents` | Po dodaniu konta bankowego lub gotówkowego | Sumę wszystkich kont bankowych i gotówkowych |
| `Accounts receivable` | Po dodaniu klienta | Kwoty, które są Ci winni klienci |
| `Inventory on hand` | Po dodaniu pozycji zapasów | Koszt zapasów, które do Ciebie należą |
| `Negative inventory clearing` | Po dodaniu pozycji zapasów | Koszt przypisany do pozycji, których posiadana ilość jest zerowa lub ujemna. Zwykle puste |
| `Fixed assets, at cost` | Po dodaniu środka trwałego | Cenę, jaką zapłacono za środki trwałe |
| `Fixed assets, accumulated depreciation` | Po dodaniu środka trwałego | Amortyzację naliczoną do tej pory (kwota ujemna) |
| `Intangible assets, at cost` | Po dodaniu wartości niematerialnej i prawnej | Cenę, jaką zapłacono za wartości niematerialne i prawne |
| `Intangible assets, accumulated amortization` | Po dodaniu wartości niematerialnej i prawnej | Amortyzację naliczoną do tej pory |
| `Investments` | Po dodaniu inwestycji | Inwestycje według wartości rynkowej |
| `Special Accounts` | Po dodaniu konta specjalnego | Sumę kont specjalnych przypisanych do domyślnego konta kontrolnego |
| `Billable time` | Po zarejestrowaniu czasu do zafakturowania | Pracę wykonaną i jeszcze niezafakturowaną |
| `Billable expenses` | Po włączeniu kosztów do refakturowania | Koszty, którymi zostaną obciążeni klienci |
| `Withholding tax receivable` | Po włączeniu go w `Settings` → `Withholding tax` | Podatek potrącony przez klientów, oczekujący na zaświadczenia |
| `Withholding tax` | Po zarejestrowaniu potwierdzenia poboru podatku u źródła | Potwierdzony podatek u źródła, który możesz odliczyć |

## Bilans: zobowiązania

| Konto | Kiedy się pojawia | Co zawiera |
|---|---|---|
| `Accounts payable` | Po dodaniu dostawcy | Twoje zobowiązania wobec dostawców |
| `Tax payable` | Po dodaniu kodu podatkowego ze stawką, przypisanego do konta domyślnego | Podatek pobrany pomniejszony o podatek zapłacony: Twoje zobowiązanie wobec urzędu skarbowego |
| `Employee clearing account` | Po dodaniu pracownika | Twoje zobowiązania wobec pracowników albo ich długi wobec Ciebie |
| `Expense claims` | Po dodaniu osoby rozliczającej wydatki | Twoje zobowiązania wobec osób, które zapłaciły za koszty firmy |
| `Withholding tax payable` | Po włączeniu go w `Settings` → `Withholding tax` | Podatek potrącony dostawcom, który trzeba odprowadzić do urzędu skarbowego |
| `Interdivisional loan` | Po dodaniu działu | Wzajemne zobowiązania działów. Dla całej firmy saldo wynosi zero |

## Bilans: kapitał własny

| Konto | Kiedy się pojawia | Co zawiera |
|---|---|---|
| `Retained earnings` | Zawsze | Cały dotychczasowy wynik finansowy oraz drugą stronę sald początkowych i zapisy księgowane bezpośrednio na to konto |
| `Capital Accounts` | Po dodaniu konta kapitałowego | Udziały właścicieli |
| `Inter Account Transfers` | Po dodaniu konta bankowego lub gotówkowego | Konto rozliczeniowe dla przelewów zarejestrowanych jako osobna płatność i osobny wpływ. Powinno wynosić zero |
| `Suspense` | Zawsze, ale jest widoczne tylko wtedy, gdy ma saldo | Kwoty, których Manager nie potrafił przypisać. Powinno wynosić zero |

## Rachunek zysków i strat: przychody

| Konto | Kiedy się pojawia | Co zawiera |
|---|---|---|
| `Inventory - sales` | Po dodaniu pozycji zapasów | Sprzedaż pozycji zapasów |
| `Billable time - invoiced` | Po zarejestrowaniu czasu do zafakturowania | Czas zafakturowany |
| `Billable time - movement` | Po zarejestrowaniu czasu do zafakturowania | Czas zarejestrowany pomniejszony o czas zafakturowany lub odpisany |
| `Billable expenses - invoiced` | Po włączeniu kosztów do refakturowania | Koszty zrefakturowane |
| `Late payment fees` | Po zarejestrowaniu opłaty za zwłokę | Opłaty naliczone klientom |
| `Investment gains (losses)` | Po dodaniu inwestycji | Zmianę wartości rynkowej inwestycji |

## Rachunek zysków i strat: koszty

| Konto | Kiedy się pojawia | Co zawiera |
|---|---|---|
| `Inventory - cost` | Po dodaniu pozycji zapasów | Koszt sprzedanych pozycji zapasów |
| Spisywanie zapasów | Po zarejestrowaniu odpisu zapasów | Koszt odpisanych zapasów |
| `Billable expenses - cost` | Po włączeniu kosztów do refakturowania | Koszt wydatków zrefakturowanych |
| `Fixed assets - depreciation` | Po dodaniu środka trwałego | Amortyzację za okres |
| `Fixed assets - loss on disposal` | Po zbyciu środka trwałego | Wartość księgową zbytych środków trwałych pomniejszoną o przychód ze zbycia |
| `Intangible assets - amortization` | Po dodaniu wartości niematerialnej i prawnej | Amortyzację za okres |
| `Intangible assets - loss on disposal` | Po zbyciu wartości niematerialnej i prawnej | Wartość księgową zbytych wartości niematerialnych i prawnych pomniejszoną o przychód ze zbycia |
| `Foreign exchange gains (losses)` | Po dodaniu waluty obcej | Różnice kursowe, zrealizowane i niezrealizowane |
| `Rounding expense` | Po użyciu opcji `Rounding` na fakturze sprzedaży | Różnice z zaokrągleń |

## Konta kontrolne i ich własne wersje

Wiele z powyższych kont bilansowych to konta kontrolne: jedna pozycja, która sumuje całą księgę pomocniczą. W `Settings` → `Control Accounts` możesz utworzyć kolejne konta każdego rodzaju i przypisać do nich rekordy. Gdy z konta domyślnego nic już nie korzysta, konto znika. Zobacz [Konta kontrolne](/accountants/control-accounts/).

## Konta, które tworzysz samodzielnie

Wszystko pozostałe: konta sprzedaży usług, wszystkie zwykłe koszty, pożyczki i kredyty, kapitał zakładowy, rozliczenia międzyokresowe bierne i czynne. Zobacz [Plan kont](/accountants/chart-of-accounts/).

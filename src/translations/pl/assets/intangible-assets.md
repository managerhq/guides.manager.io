---
title: "Wartości niematerialne i prawne oraz ich amortyzacja"
navTitle: "Wartości niematerialne i prawne"
description: "Oprogramowanie, licencje, patenty i wartość firmy. Ta sama zasada co przy środkach trwałych, tylko dla rzeczy, których nie można dotknąć."
sourceHash: "d767ff305c8a"
---
Wartość niematerialna i prawna to coś wartościowego, co nie ma postaci fizycznej i służy dłużej niż rok: zakupione oprogramowanie, licencja, patent, znak towarowy, opłata franczyzowa, wartość firmy powstała przy zakupie przedsiębiorstwa.

Tak jak przy środku trwałym, jej koszt rozkłada się na okres użytkowania. To rozłożenie kosztu także nazywa się **amortyzacją**, a w Managerze ma osobne zakładki i konta. Wszystko inne działa tak samo.

| Środki trwałe | Wartości niematerialne i prawne |
|---|---|
| Zakładka `Fixed Assets` | Zakładka `Intangible Assets` |
| Zakładka `Depreciation Entries` | Zakładka `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Kolejne kroki

1. Włącz zakładki `Intangible Assets` i `Amortization Entries`, klikając `Customize`.
2. Utwórz składnik: `New Intangible Asset`, wypełniając pola `Item name` i `Amortization rate`.
3. Zarejestruj zakup płatnością albo fakturą zakupową. W wierszu wybierz `Intangible assets, at cost`, a następnie składnik.
4. Na koniec każdego okresu zarejestruj amortyzację przyciskiem `New Amortization Entry` albo pozwól, aby obliczył ją raport `Reports` → `Amortization Calculation Worksheet`, i kliknij w nim `New Amortization Entry`.
5. Gdy składnik zostanie sprzedany albo straci wszelką wartość, edytuj go, zaznacz `Disposed intangible asset` i wpisz datę. Jeśli został sprzedany, najpierw zarejestruj wpływ (w Managerze: „Rachunek”) na `Intangible assets, at cost` → składnik, dokładnie tak jak przy środku trwałym.

Szczegóły każdego kroku znajdziesz w przewodniku [Środki trwałe i amortyzacja](/assets/fixed-assets/). Wystarczy podmienić nazwy według tabeli powyżej.

Jeśli składnik był już w firmie przed rozpoczęciem pracy z Managerem, wpisz jego koszt i dotychczasową amortyzację w `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Składnik, który nie pochodzi z zakupu
Nie każda wartość niematerialna i prawna jest kupowana w jednej transakcji. Częścią ceny kupowanego przedsiębiorstwa może być wartość firmy albo lista klientów. Koszty prac rozwojowych zaksięgowane najpierw jako koszty mogą później wymagać wykazania jako składnik aktywów, na przykład patent. W takich przypadkach kwotę przenosi [wpis do księgi](/accountants/journal-entries/): Winien `Intangible assets, at cost` → składnik, Ma konto, na którym koszt jest teraz. O tym, kiedy jest to dozwolone, decydują stosowane przez Ciebie standardy rachunkowości.
:::

## Co się zalicza

| Zwykle wartość niematerialna i prawna | Zwykle koszt |
|---|---|
| Oprogramowanie kupione na własność z licencją wieloletnią | Miesięczne abonamenty na oprogramowanie |
| Patent lub znak towarowy nabyty odpłatnie | Opłaty za przedłużenie ochrony |
| Opłata franczyzowa lub licencyjna obejmująca kilka lat | Roczne opłaty licencyjne |
| Wartość firmy zapłacona przy zakupie przedsiębiorstwa | Reklama, szkolenia |

Zasady rachunkowe i podatkowe dotyczące wartości niematerialnych i prawnych bywają różne. Zapytaj księgowego, które z Twoich kosztów się kwalifikują.

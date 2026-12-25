---
title: "Oferty zakupu, zamówienia i odbiór towaru"
navTitle: "Zamówienia i odbiór towaru"
description: "Pytaj dostawców o ceny, składaj zamówienia i rejestruj przyjęcie towaru niezależnie od faktury."
sourceHash: "a1ae255f2e3c"
---
Te trzy dokumenty towarzyszą fakturze zakupowej. Żaden z nich nie wpływa na Twoje konta.

| Dokument | Co mówi | Wpływa na konta | Wpływa na ilości zapasów |
|---|---|---|---|
| Oferta zakupu | „Ile by to kosztowało?” albo „Oto, co zaproponował dostawca” | Nie | Nie |
| Zamówienie | „Zamawiamy to” | Nie | `Qty on order` |
| Faktura zakupowa | „Jesteśmy winni dostawcy” | Tak | Tak |
| Odbiór towaru | „Towar dotarł” | Nie | Tak |

Używaj tylko tego, czego potrzebujesz. Firma, która kupuje od ręki, nie potrzebuje żadnego z nich.

## Łańcuch dokumentów

Każdy dokument można skopiować do następnego za pomocą `Copy to`:

1. Oferta zakupu → `New Purchase Order`
2. Zamówienie → `New Goods Receipt`, gdy dociera towar
3. Zamówienie → `New Purchase Invoice`, gdy przychodzi faktura

Nowy dokument jest powiązany z tym, z którego powstał.

`Copy to` działa też między sprzedażą a zakupami. Jeśli kupujesz towar dopiero wtedy, gdy zamówi go klient, otwórz ofertę, zlecenie sprzedaży albo fakturę sprzedaży i użyj `Copy to` → `New Purchase Order`. Wiersze zostaną przeniesione, a Ty wybierasz dostawcę. Gdy wiersze pochodzą od kilku dostawców, skopiuj dokument osobno dla każdego z nich i usuń wiersze, które go nie dotyczą.

## Oferty zakupu

Włącz zakładkę `Purchase Quotes`. Służy do zapisywania ofert od dostawców albo do wysyłania zapytań.

Zaznacz `Request for quotation`, aby utworzyć dokument, który wymienia to, czego potrzebujesz, bez cen, do wysłania dostawcom.

Gdy dostawca odpowie, edytuj zapytanie, odznacz `Request for quotation` i uzupełnij jego ceny albo zostaw zapytanie bez zmian i wprowadź jego ofertę jako drugą ofertę zakupu. Przy drugim sposobie zostaje ślad po obu dokumentach.

| Status | Kiedy |
|---|---|
| `Active` | Otwarta |
| `Accepted` | Utworzono z niej zamówienie albo fakturę zakupową |
| `Cancelled` | Zaznaczono pole `Cancelled` |

## Zamówienia

Włącz zakładkę `Purchase Orders`. Kliknij `New Purchase Order`, wpisz dostawcę i wiersze, a następnie wyślij zamówienie dostawcy za pomocą `Email`, `PDF` lub `Print`.

| Kolumna | Znaczenie |
|---|---|
| `Order Amount` | Wartość zamówienia |
| `Invoice Amount` | Suma powiązanych z nim faktur zakupowych |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` albo `Invoiced` |
| `Qty on order` | Dla pozycji zapasów: ile jeszcze ma dotrzeć |
| `Delivery Status` | `Pending`, dopóki `Qty on order` nie wynosi zero, potem `Delivered` |

Zamówienie na pozycje zapasów zwiększa dla nich wartość `Qty on order`. Dzięki temu wiesz, że towar jest w drodze, i nie zamówisz go przez pomyłkę drugi raz.

Wiersze zamówienia mogą mieć wypełnione pole `Project`. Zakładka [Projekty](/accountants/divisions-and-projects/) pokazuje niezafakturowane zamówienia jako koszty zakontraktowane.

Zaznacz `Cancelled` w zamówieniu, które nie zostanie zrealizowane.

## Odbiór towaru

Odbiór towaru rejestruje, że towar fizycznie dotarł. Zawiera ilości, bez cen.

### Czy potrzebuję odbiorów towaru?

| Twoja sytuacja | Używać odbiorów towaru? |
|---|---|
| Nie utrzymujesz zapasów | Nie |
| Towar i faktura przychodzą razem albo prawie razem | Nie. Zaznaczaj `Also acts as goods receipt` na fakturach zakupowych |
| Towar dociera przed fakturą albo po niej i musisz wiedzieć, co jeszcze nie dotarło | Tak |
| Masz kilka lokalizacji i musisz rejestrować, dokąd trafił towar | Tak |

::: warning Jeśli kupujesz pozycje zapasów, wybierz jedno z dwojga
Faktura zakupowa na pozycje zapasów sprawia, że w Managerze towar jest już Twój, ale nie kładzie go na Twojej półce. Towar czeka w `Qty to receive`, dopóki nie zostanie wprowadzony odbiór towaru albo na fakturze nie zostanie zaznaczone `Also acts as goods receipt`.

Jeśli nie chcesz używać odbiorów towaru, zaznacz `Also acts as goods receipt` w `Form Defaults` dla faktur zakupowych.
:::

### Tworzenie odbioru towaru

Włącz zakładkę `Goods Receipts`. Skopiuj dane z zamówienia lub faktury zakupowej albo kliknij `New Goods Receipt`.

| Pole | Co wpisać |
|---|---|
| `Date` | Kiedy dotarł towar |
| `Reference` | Twój numer albo numer dokumentu dostawy od dostawcy |
| `From` | Dostawca |
| `To` | Lokalizacja inwentarza, do której trafił towar |
| Powiązania z zamówieniem i fakturą | Zamówienie i faktura zakupowa |
| Wiersze | `Item`, `Qty` |

Odbiór towaru zwiększa `Qty on hand` i zmniejsza `Qty to receive`. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

## Niepełne dostawy

Dostawca wysyła 80 sztuk ze 100 zamówionych.

1. Odbiór towaru na 80 sztuk. `Qty on hand` rośnie o 80.
2. Jeśli dostawca zafakturuje całe 100 sztuk, `Qty to receive` pokazuje 20, dopóki nie dotrze reszta.
3. Jeśli zafakturuje tylko 80 sztuk, zamówienie ma status `Partially Invoiced`, a `Qty on order` pokazuje 20.

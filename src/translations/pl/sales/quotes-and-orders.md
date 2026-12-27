---
title: "Oferty i zlecenia sprzedaży"
navTitle: "Oferty i zlecenia"
description: "Wyślij ofertę, zamień ją w zlecenie, a potem w fakturę. Do czego służy każdy dokument i co oznacza jego status."
sourceHash: "543675053929"
---
Oferty i zlecenia poprzedzają fakturę. Żadne z nich nie wpływa na Twoje księgi: rejestrują zamiary, a nie sprzedaż.

| Dokument | Mówi | Wpływa na księgi | Wpływa na ilości w magazynie |
|---|---|---|---|
| Oferta | „Tyle by to kosztowało” | Nie | Nie |
| Zlecenie sprzedaży | „Klient zgodził się kupić” | Nie | Rezerwuje towar |
| Faktura sprzedaży | „Klient jest nam winien” | Tak | Tak |
| List przewozowy | „Towar został przekazany” | Nie | Tak |

Używaj tylko tych, których potrzebujesz. Wiele firm od razu wystawia fakturę.

## Łańcuch dokumentów

Każdy dokument można zamienić w następny poleceniem `Copy to` na ekranie jego podglądu. Manager kopiuje klienta i wiersze oraz łączy nowy dokument ze starym.

1. Utwórz ofertę. Wyślij ją.
2. Klient przyjmuje ofertę: otwórz ją i wybierz `Copy to` → `New Sales Order`.
3. Możesz już fakturować: otwórz zlecenie i wybierz `Copy to` → `New Sales Invoice`.
4. Wysyłasz towar: otwórz fakturę lub zlecenie i wybierz `Copy to` → `New Delivery Note`.

Daty i numery dokumentów nie są kopiowane, więc każdy dokument dostaje własne. Możesz też pomijać kroki: ofertę można skopiować od razu do faktury.

## Oferty

Włącz zakładkę `Sales Quotes`. Kliknij `New Sales Quote`.

Formularz przypomina fakturę, z takimi różnicami:

| Pole | Znaczenie |
|---|---|
| `Valid for` … `Days` | Jak długo oferta obowiązuje. Po tym czasie oferta jest pokazywana jako wygasła |
| `Cancelled` | Zaznacz, aby oznaczyć ofertę, którą klient odrzucił albo którą wycofano |
| `Hide total amount` | Dla ofert, które podają ceny jednostkowe bez sumy końcowej |

Zastosowania wykraczające poza zwykłą ofertę cenową:

- **Oferta dla kogoś, kto jeszcze nie jest klientem.** Zostaw pole `Customer` puste, a nazwę i adres wpisz w polu `Billing address`. Zostaną wydrukowane w zwykłym miejscu. Jeśli z oferty wyniknie współpraca, załóż klienta wtedy. Dopóki tego nie zrobisz, nazwa nie jest przenoszona, gdy kopiujesz ofertę do zlecenia lub faktury.
- **Wybór spośród wariantów.** Wpisz każdy wariant w osobnym wierszu i zaznacz pole `Hide total amount`, aby oferta nie sumowała wariantów, z których klient wybierze tylko jeden.
- **Faktura pro forma, propozycja lub cennik.** Zaznacz pole `Custom title` i wpisz nazwę, którą dokument ma nosić.
- **Zaktualizowane ceny dla ponawianego zamówienia.** Otwórz wcześniejszą fakturę i wybierz `Copy to` → `New Sales Quote`.

### Status oferty

Status ustala Manager. Nie ustawiasz go samodzielnie.

| Status | Kiedy |
|---|---|
| `Active` | Oferta jest otwarta i jeszcze obowiązuje |
| `Accepted` | Utworzono z niej zlecenie sprzedaży lub fakturę sprzedaży |
| `Expired` | Okres ważności minął, a nie powstało ani zlecenie, ani faktura |
| `Cancelled` | Zaznaczono pole `Cancelled` |

Oferta otrzymuje status `Accepted` wyłącznie dzięki powiązaniu ze zleceniem lub fakturą. Powiązanie tworzy polecenie `Copy to`. Jeśli wpisujesz zlecenie lub fakturę samodzielnie, wybierz ofertę w polu `Sales Quote` tego dokumentu.

Oferty o statusie `Active` i `Expired` to te, które czekają na decyzję. Dbaj o rzetelność listy: gdy klient odmawia, zaznacz pole `Cancelled`, zamiast usuwać ofertę. Zachowasz w ten sposób zapis tego, co zaproponowano.

## Zlecenia sprzedaży

Włącz zakładkę `Sales Orders`. Kliknij `New Sales Order` albo skopiuj ofertę.

Zlecenie sprzedaży rejestruje, że klient się zobowiązał. Najbardziej przydaje się wtedy, gdy między zamówieniem a fakturą jest odstęp: towar trzeba wyprodukować lub sprowadzić albo dostawa odbywa się etapami.

### Kolumny zleceń

| Kolumna | Znaczenie |
|---|---|
| `Order Amount` | Wartość zlecenia |
| `Invoice Amount` | Suma powiązanych z nim faktur |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` lub `Invoiced` |
| `Qty reserved` | Dla pozycji zapasów: to, co nie zostało jeszcze ani zafakturowane, ani dostarczone |
| `Status` | `Pending`, `Completed` lub `Cancelled` |

Kolumna `Status` mówi, czy zlecenie nadal wymaga uwagi:

- `Pending`, dopóki jakakolwiek pozycja zapasów ze zlecenia nie została ani zafakturowana, ani dostarczona.
- `Completed`, gdy każda pozycja zapasów ze zlecenia została albo zafakturowana, albo dostarczona, zależnie od tego, co nastąpi wcześniej.
- `Cancelled`, jeśli zaznaczono pole `Cancelled`.

Jedno z dwojga wystarczy, bo od tej chwili Manager śledzi towar dla klienta, a nie dla zlecenia. Towar zafakturowany, ale jeszcze niedostarczony, jest widoczny w kolumnie `Qty to deliver`. Towar dostarczony, ale jeszcze niezafakturowany, jest widoczny w kolumnie `Qty to invoice`. Obie kolumny znajdziesz na zakładkach `Customers` i `Inventory Items`. Zlecenie o statusie `Completed` może więc nadal czekać na dostawę albo na fakturę i właśnie tam należy tego szukać. Powody opisuje część [Dlaczego to tak działa](/inventory/quantities/#why-it-works-this-way).

Zlecenie bez pozycji zapasów otrzymuje status `Completed`, gdy suma powiązanych z nim faktur osiągnie wartość `Order Amount`. Jeśli zlecenie zawiera zarówno pozycje zapasów, jak i inne wiersze, `Status` zależy tylko od pozycji zapasów, więc sprawdź także `Invoice Status`.

Statusy zlecenia nie mówią nic o zapłacie: tę śledzi się na fakturze.

Na zleceniu, które nie zostanie zrealizowane, zaznacz pole `Cancelled`.

### Zlecenia a stan magazynu

Zlecenie sprzedaży na pozycje zapasów rezerwuje je. Wartość `Qty reserved` pozycji rośnie, a `Qty available` maleje, więc widać, że towar na półce jest już komuś obiecany. Gdy fakturujesz lub dostarczasz towar na podstawie zlecenia, rezerwacja zostaje zwolniona, a towar przechodzi do kolumny `Qty to deliver` lub `Qty to invoice`. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

### Fakturowanie części zlecenia

Skopiuj zlecenie do faktury i usuń lub zmniejsz wiersze, których jeszcze nie fakturujesz. Zlecenie pokazuje status `Partially Invoiced`. Później powtórz to dla reszty. Każda faktura musi zachować powiązanie ze zleceniem: pole `Sales Order` na fakturze.

Kolumna `Invoice Status` porównuje kwoty, a nie wiersze. Zlecenie otrzymuje status `Invoiced`, gdy suma powiązanych z nim faktur wynosi co najmniej tyle, ile `Order Amount`. Jeśli ostatecznie fakturujesz mniej, niż przewidywało zlecenie, na przykład po zmianie ceny, zlecenie zachowuje status `Partially Invoiced`, dopóki go odpowiednio nie zmienisz. Faktura wpisana od zera i niepowiązana ze zleceniem w ogóle nie jest liczona.

### Dostawa etapami

Skopiuj zlecenie do listu przewozowego na to, co wysyłasz teraz. Później skopiuj każdy list przewozowy do faktury albo na koniec zafakturuj całe zlecenie. Do tego czasu to, co dostarczono, jest widoczne u klienta w kolumnie `Qty to invoice`.

## Wskazówki

- Nadaj ofertom, zleceniom i fakturom osobne ciągi numeracji. Włącz pole `Automatic reference` w `Form Defaults` na każdej zakładce.
- Oferta, którą chcesz zmienić: kliknij na niej `Clone`, zmień kopię, a na pierwotnej zaznacz pole `Cancelled`.
- Oferty i zlecenia mogą być cykliczne. Zobacz [Transakcje cykliczne](/customize/recurring-transactions/).

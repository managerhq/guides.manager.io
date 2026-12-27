---
title: "Listy przewozowe"
description: "Rejestruj wydanie towaru z firmy niezależnie od jego fakturowania."
sourceHash: "e7ca13e9f2eb"
---
List przewozowy wymienia towary przekazane klientowi. Zawiera ilości, a nie zawiera cen. Towarzyszy towarowi, a klient go podpisuje.

W Managerze list przewozowy zmienia wyłącznie ilości w magazynie. Nigdy nie wpływa na Twoje księgi.

## Czy potrzebuję listów przewozowych?

| Twoja sytuacja | Używać listów przewozowych? |
|---|---|
| Sprzedajesz usługi | Nie |
| Towar wychodzi w chwili fakturowania albo prawie w tej samej chwili | Nie. Zamiast tego zaznaczaj na fakturach pole `Also acts as delivery note` |
| Wysyłasz towar przed fakturowaniem lub po nim i musisz wiedzieć, co jeszcze zostało do dostarczenia | Tak |
| Masz kilka magazynów i musisz rejestrować, z którego towar wyszedł | Tak |

::: warning Jeśli sprzedajesz pozycje zapasów, wybierz jedno z dwojga
Faktura na pozycje zapasów sama nie zdejmuje w Managerze towaru z półki. Rejestruje, że jesteś winien klientowi towar (`Qty to deliver`). Towar ubywa z kolumny `Qty on hand`, gdy wprowadzisz list przewozowy albo gdy na fakturze zaznaczono pole `Also acts as delivery note`.

Jeśli nie zrobisz ani jednego, ani drugiego, wartość `Qty on hand` nigdy nie spadnie. Jeśli nie chcesz listów przewozowych, zaznacz pole `Also acts as delivery note` w ustawieniach `Form Defaults` faktur sprzedaży, aby było włączone na każdej nowej fakturze.
:::

## Tworzenie listu przewozowego

Włącz zakładkę `Delivery Notes`. Zwykle list tworzy się z faktury lub zlecenia sprzedaży: otwórz dokument i wybierz `Copy to` → `New Delivery Note`.

| Pole | Co wpisać |
|---|---|
| `Delivery date` | Kiedy towar wyszedł |
| `Reference` | Numer listu przewozowego |
| `From` | Lokalizację inwentarza, z której towar wyszedł |
| `To` | Klienta |
| `Order number`, `Invoice number` | Powiązania ze zleceniem sprzedaży i fakturą sprzedaży |
| `Delivery address` | Z danych klienta |
| Wiersze | `Item`, `Description`, `Qty` |

Co warto wiedzieć o formularzu:

- Pole `Delivery address` wypełnia się tylko wtedy, gdy klient ma w swoich danych wpisane pole `Delivery address`. Manager nie wstawia w zamian adresu do faktury, więc jeśli pole jest puste, wpisz adres ręcznie.
- List przewozowy pobiera towar z jednej lokalizacji inwentarza. Towar wychodzący z dwóch lokalizacji wymaga dwóch listów przewozowych.
- To dzięki powiązaniu ze zleceniem sprzedaży Manager zwalnia wartość `Qty reserved` zlecenia i ustala wartość w jego kolumnie `Status`. Polecenie `Copy to` wypełnia powiązania za Ciebie. Jeśli wpisujesz list przewozowy od zera, wybierz zlecenie i fakturę samodzielnie.
- Pole `Custom title` zmienia nazwę dokumentu, na przykład na „Lista pakowa”.
- Towar wracający od klienta: wprowadź list przewozowy z ujemną wartością w polu `Qty`, towarzyszący [nocie kredytowej](/sales/credit-notes/), chyba że na nocie kredytowej zaznaczono pole `Also acts as delivery note`.

## Jak to działa

Dla każdej pozycji zapasów na liście przewozowym:

- `Qty on hand` maleje.
- `Qty to deliver` maleje, jeśli klientowi wystawiono już fakturę na ten towar.
- `Qty to invoice` rośnie, jeśli jeszcze nie. Maleje z powrotem, gdy wystawisz fakturę.

Wartość `Qty owned` się nie zmienia: własność przechodzi na klienta razem z fakturą, a nie z dostawą. Wyjaśnia to, na przykładzie, którym możesz się pobawić, przewodnik [Ilości śledzone przez Managera](/inventory/quantities/).

## Sprawdzanie, co jeszcze jest do dostarczenia

- Zakładka `Customers`, kolumna `Qty to deliver`: kliknij liczbę, aby zobaczyć pozycje.
- Zakładka `Inventory Items`, kolumna `Qty to deliver`: kliknij liczbę, aby zobaczyć klientów.
- Zakładka `Sales Orders`, kolumna `Qty reserved`: towar ze zleceń, który nie został ani zafakturowany, ani dostarczony.

## Sprawdzanie, co jeszcze jest do zafakturowania

O towarze dostarczonym przed wystawieniem faktury łatwo zapomnieć. Manager trzyma go na widoku:

- Zakładka `Customers`, kolumna `Qty to invoice`: kliknij liczbę, aby zobaczyć pozycje.
- Zakładka `Inventory Items`, kolumna `Qty to invoice`: kliknij liczbę, aby zobaczyć klientów.

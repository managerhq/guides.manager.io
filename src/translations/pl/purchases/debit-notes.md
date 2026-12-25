---
title: "Noty debetowe"
description: "Rejestruj zmniejszenie kwoty należnej dostawcy z tytułu zwrotów, zawyżonych faktur i rabatów."
sourceHash: "c7f8e7cf32bd"
---
Nota debetowa to po stronie zakupów odpowiednik noty kredytowej. Zmniejsza kwotę, którą masz do zapłaty dostawcy, oraz zarejestrowany wcześniej koszt lub zapas.

Dostawcy zwykle nazywają dokument, który Ci przysyłają, „notą kredytową”, bo z ich strony właśnie tym on jest. W Managerze wprowadzasz go jako notę debetową.

Używaj jej, gdy:

- zwracasz towar dostawcy,
- dostawca zawyżył fakturę i ją koryguje lub
- dostawca przyznaje Ci rabat już po wystawieniu faktury.

Włącz zakładkę `Debit Notes`, klikając `Customize`.

## Tworzenie noty debetowej

Z poziomu faktury zakupowej: `Copy to` → `New Debit Note`. Usuń wiersze, których korekta nie dotyczy, i popraw pozostałe.

Albo kliknij `New Debit Note`.

| Pole | Co wpisać |
|---|---|
| `Issue date` | Data z dokumentu korygującego dostawcy |
| `Reference` | Numer dokumentu dostawcy |
| `Supplier` | Od kogo jest dokument |
| `Purchase Invoice` | Faktura, której dotyczy, albo pozostaw `Automatic` |
| Wiersze | Te same pozycje lub konta co na fakturze, z ilościami i cenami, które są wycofywane |
| `Also acts as goods receipt` | Dla zwracanych pozycji zapasów: towar opuszcza Twój magazyn razem z tą notą debetową |

Wpisuj liczby dodatnie.

Jeśli używasz odbiorów towaru i zwracany towar został przyjęty takim dokumentem, możesz zamiast tego zostawić `Also acts as goods receipt` niezaznaczone i zarejestrować wydanie towaru odbiorem towaru z ujemną ilością.

Nota debetowa jest na Twój własny użytek. Zwykle nie wysyła się jej dostawcy.

## Jak to działa

Nota debetowa na 100 plus 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Zobowiązania (dostawca) | 110.00 | |
| Konto kosztów albo Stan magazynu | | 100.00 |
| Zobowiązania podatkowe | | 10.00 |

- Jeśli faktura jest niezapłacona, jej saldo spada.
- Jeśli faktura była już zapłacona, dostawca jest Ci winien pieniądze. Jego status zmienia się na `Overpaid`. Nadpłatę wykorzysta jego następna faktura.

Jeśli w polu `Purchase Invoice` wybrano zapłaconą fakturę, nadpłata zostaje przy tej fakturze i to sama faktura pokazuje `Overpaid`. Zostaw w tym polu `Automatic`, jeśli chcesz, aby nadpłata przeszła na następną fakturę. Zobacz [Faktury zakupowe](/purchases/purchase-invoices/).

::: note Jeśli zakup nie był fakturą
Nota debetowa zmniejsza `Accounts payable`. Jeśli zakup został opłacony zwykłą płatnością, nic nie przeszło przez `Accounts payable`, więc jej nie używaj. Gdy pieniądze wrócą, zarejestruj wpływ (w Managerze nazywa się on „Rachunek”) na to samo konto kosztów lub tę samą pozycję co przy zakupie.
:::

## Odzyskiwanie pieniędzy

Jeśli dostawca zwraca Ci pieniądze, zamiast zostawić nadpłatę:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, a następnie wybierz dostawcę.
3. Wiersz: `Accounts payable` → dostawca. Kwota: kwota zwrotu.

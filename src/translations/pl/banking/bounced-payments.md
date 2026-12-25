---
title: "Płatności odrzucone i cofnięte"
description: "Co zrobić, gdy czek klienta wraca bez pokrycia albo bank cofa wpłatę, którą masz już zapisaną."
navTitle: "Płatności odrzucone"
sourceHash: "15e4fd83a520"
---
Masz zapisany wpływ od klienta. Potem czek wraca bez pokrycia albo bank cofa wpłatę. Klient nadal jest Ci winien pieniądze i księgi muszą to pokazywać.

To, który z trzech sposobów wybrać, zależy od jednego pytania: **czy pieniądze kiedykolwiek pojawiły się na wyciągu bankowym?**

| Co się stało w banku | Co zrobić w Managerze |
|---|---|
| Jeszcze nic. Czek zostanie przedstawiony do realizacji ponownie | Zostaw wpływ jako oczekujący |
| Nic. Czek jest bezwartościowy i nigdy nie trafił na wyciąg | Usuń wpływ |
| Wpłata pojawiła się na wyciągu, a potem została cofnięta | Zapisz cofnięcie jako płatność |

## Zostaw wpływ jako oczekujący

Użyj tego sposobu, gdy problem jest przejściowy i bank przyjmie czek ponownie.

Otwórz wpływ do edycji, w polu `Cleared` wybierz `On a later date` i zostaw datę pustą. Wpływ ma teraz status `Pending`. Gdy czek zostanie w końcu zrealizowany, wpisz datę.

Działa to tylko dla konta bankowego, na którym zaznaczono `Can have pending transactions`. Zobacz [Konta bankowe i gotówkowe](/banking/bank-accounts/).

## Usuń wpływ

Czek, który nigdy nie został zrealizowany, to tyle samo co brak zapłaty. Jeśli nigdy nie pojawił się na wyciągu bankowym, usuń wpływ. Faktura wraca do stanu niezapłaconej.

::: warning Nie przy sprzedaży gotówkowej
Jeśli wpływ dotyczył sprzedaży gotówkowej, bez faktury sprzedaży, to jest on jedynym zapisem tej sprzedaży i wydanego towaru. Usunięcie go usuwa sprzedaż. Zamiast tego cofnij go w sposób opisany poniżej.
:::

## Zapisz cofnięcie

Jeśli bank zaksięgował wpłatę, a potem ją cofnął, na wyciągu są dwie pozycje: pieniądze przychodzące i pieniądze wychodzące. W księgach potrzebne są obie, inaczej konta nie da się [uzgodnić](/banking/reconciliation/).

Zachowaj pierwotny wpływ. Zapisz płatność na kwotę, która wyszła z konta:

| Pole | Co wpisać |
|---|---|
| `Date` | Data, pod którą bank cofnął wpłatę |
| `Paid from` | Konto bankowe |
| `Payee` | `Customer`, a następnie wybierz klienta |
| `Account` | `Accounts receivable`, potem klient, potem ta sama faktura, do której był przypisany wpływ |
| Kwota | Kwota czeku |
| `Description` | Na przykład „Czek 1234 zwrócony bez pokrycia” |

| Konto | Winien | Ma |
|---|--:|--:|
| Należności (klient) | 550.00 | |
| Gotówka i jej ekwiwalenty (konto bankowe) | | 550.00 |

Faktura jest znowu niezapłacona, a jeśli minął jej termin płatności, jest pokazywana jako przeterminowana.

Jeśli importujesz wyciągi bankowe, cofnięcie pojawi się samo jako nieskategoryzowana płatność. Skategoryzuj je w ten sam sposób.

### Jeśli nie było faktury

Przy sprzedaży gotówkowej nie ma faktury, którą można ponownie otworzyć, a być może nie ma też kartoteki klienta. Utwórz klienta, a następnie zapisz płatność na `Accounts receivable` i tego klienta, bez faktury. Sprzedaż i ruch magazynowy pozostają bez zmian, a klient jest Ci teraz winien pieniądze.

Gdy klient zapłaci jak należy, zapisz wpływ na `Accounts receivable` i tego klienta. Jeśli nie zapłaci nigdy, odpisz saldo jako należność nieściągalną: zobacz [Wpisy do księgi](/accountants/journal-entries/#write-off-a-bad-debt).

## Opłata bankowa

Opłata, którą bank pobiera od Ciebie za zwrócony czek, to osobna płatność: `Payee` to bank, a konto to Twoje konto kosztów opłat bankowych.

Jeśli przenosisz tę opłatę na klienta, wystaw na nią osobną fakturę sprzedaży. Nie dodawaj jej do cofnięcia.

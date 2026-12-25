---
title: "Koniec roku i zyski zatrzymane"
description: "Manager nie ma zapisu zamykającego. Jak działają zyski zatrzymane, co zrobić na koniec roku obrotowego i lista kontrolna."
navTitle: "Koniec roku"
sourceHash: "44fa56712d7b"
---
W wielu systemach księgowych „zamyka się rok”: specjalna procedura przenosi zysk roku do zysków zatrzymanych i zeruje konta przychodów i kosztów. Manager nie ma takiej procedury, bo jej nie potrzebuje.

## Jak to działa

Każda kwota zaksięgowana na konto przychodów lub kosztów jest w tej samej chwili liczona także w pozycji `Retained earnings` w bilansie. Tak Manager nazywa na ekranie zyski zatrzymane.

A zatem:

- **Bilans zawsze zawiera zysk do danego dnia.** Na dowolny dzień pozycja `Retained earnings` to wszystkie zyski i straty zaksięgowane kiedykolwiek do tego dnia oraz wszystko, co zaksięgowano bezpośrednio na konto `Retained earnings`.
- **Rachunek zysków i strat po prostu sumuje zakres dat.** Dla okresu od 1 stycznia do 31 grudnia pokazuje ten rok. Nowy rok zaczyna się od zera, ponieważ prosisz o inne daty.

::: owner
Pomyśl o samochodzie. Licznik przebiegu pokazuje wszystkie przejechane kiedykolwiek kilometry: to zyski zatrzymane. Licznik dzienny pokazuje kilometry od chwili, w której ostatnio postanowiono zacząć liczyć: to rachunek zysków i strat. Rozpoczęcie nowego roku to naciśnięcie przycisku licznika dziennego. Z licznikiem przebiegu nic się nie dzieje.
:::

Na zakładce `Summary` pozycja `Net profit (loss)` po prawej stronie jest już zawarta w pozycji `Retained earnings` po lewej.

## Co w Managerze oznacza „przejście na nowy rok”

Jedno: zmianę dat, na które patrzysz.

1. Na zakładce `Summary` kliknij `Edit`.
2. Zaznacz `Show balances for specified period`.
3. W polu `From` ustaw pierwszy dzień nowego roku obrotowego.
4. Kliknij `Update`.

W przypadku raportów utwórz nowy raport albo zduplikuj zeszłoroczny i zmień jego daty.

## Zysk roku oddzielnie od lat wcześniejszych

Bilans pokazuje jedną kwotę w pozycji `Retained earnings`. Aby zobaczyć, z czego się ona składa, użyj raportu `Reports` → `Statement of Changes in Equity`. Dla zysków zatrzymanych pokazuje on saldo na początek okresu, zysk lub stratę za okres, pozostałe zmiany i saldo na koniec.

## Przekazanie zysku właścicielom

To, co dzieje się z zyskiem, zależy od rodzaju firmy. Nic z tego nie dzieje się automatycznie.

| Firma | Co zwykle się dzieje | Jak |
|---|---|---|
| Jednoosobowa działalność | Zysk należy do właściciela. Wielu zostawia go na koncie `Retained earnings`; niektórzy przenoszą go na konto kapitałowe właściciela | Wpis do księgi: Winien `Retained earnings`, Ma `Capital Accounts` → właściciel |
| Spółka osobowa | Zysk jest dzielony między wspólników zgodnie z umową | Wpis do księgi: Winien `Retained earnings`, Ma konto kapitałowe każdego wspólnika |
| Spółka kapitałowa | Zysk pozostaje na koncie `Retained earnings` do czasu uchwalenia dywidendy | Wpis do księgi: Winien `Retained earnings`, Ma konto „Zobowiązania z tytułu dywidend” |

Przykłady znajdują się w przewodniku [Wpisy do księgi](/accountants/journal-entries/).

## Prostszy układ dla jednoosobowej działalności

Jeśli jesteś jedynym właścicielem, cały zysk należy do Ciebie, podobnie jak wszystko na koncie `Retained earnings`. Można wtedy całkowicie obejść się bez kont kapitałowych i przeksięgowań na koniec roku.

1. Przejdź do `Settings` → `Chart of Accounts`, kliknij `Edit` obok konta `Retained earnings` i zmień jego nazwę, na przykład na „Kapitał właściciela”.
2. Gdy wpłacasz pieniądze do firmy, zaksięguj wpływ na to konto. Gdy wypłacasz pieniądze, zaksięguj na nie płatność.
3. Nadawaj tym wierszom jednolity opis, na przykład „Wypłaty właściciela” i „Wpłaty właściciela”.

Bilans ma wtedy jedną pozycję kapitału własnego. Aby zobaczyć, ile wypłacono w tym roku, utwórz raport `Statement of Changes in Equity` za ten rok: zmiany na koncie są sumowane według opisu, więc wszystkie wiersze z opisem „Wypłaty właściciela” występują jako jedna kwota obok zysku roku.

To rozwiązanie pasuje tylko do firmy z jednym właścicielem. Przy wspólnikach lub udziałowcach trzeba znać udział każdej osoby, a do tego służą [konta kapitałowe](/assets/capital-accounts/).

## Lista kontrolna na koniec roku

| Krok | Przewodnik |
|---|---|
| Uzgodnij każde konto bankowe z wyciągiem na dzień kończący rok | [Uzgodnienie salda bankowego](/banking/reconciliation/) |
| Wyczyść konto `Suspense` i nieskategoryzowane transakcje bankowe | [Konto „Rachunek zawieszony”](/accountants/suspense/) |
| Przejrzyj raport `Aged Receivables`. Odpisz należności, które nie zostaną zapłacone | [Klienci](/sales/customers/) |
| Przejrzyj raport `Aged Payables`. Sprawdź, czy nie ma niewprowadzonych jeszcze faktur od dostawców | [Dostawcy](/purchases/suppliers/) |
| Policz zapasy. Spisz niedobory. Uruchom funkcję `Inventory Cost Correction` | [Wycena zapasów](/inventory/costing/) |
| Wprowadź amortyzację za rok | [Środki trwałe i amortyzacja](/assets/fixed-assets/) |
| Wprowadź rozliczenia międzyokresowe bierne i czynne | [Wpisy do księgi](/accountants/journal-entries/) |
| Wprowadź kursy walutowe na dzień kończący rok, jeśli masz waluty obce | [Konfiguracja walut](/currencies/setup/) |
| Porównaj konto `Tax payable` z deklaracjami podatkowymi | [Raporty podatkowe](/tax/tax-reports/) |
| Sporządź rachunek zysków i strat, bilans i bilans próbny | [Sprawozdania finansowe](/reports/financial-statements/) |
| Zrób kopię zapasową i ją zachowaj | [Kopia zapasowa i jej przywracanie](/admin/backup/) |
| Ustaw datę zablokowania na dzień kończący rok | [Data zablokowania](/accountants/lock-date/) |
| Przesuń okres na zakładce `Summary` na nowy rok | Powyżej |

---
title: "Podatek w transakcjach"
description: "Przypisywanie kodu podatkowego do wiersza, kwoty z podatkiem i bez podatku oraz różnice w działaniu pola wyboru na poszczególnych dokumentach."
sourceHash: "faf4d62d41a2"
---
Gdy masz już przynajmniej jeden [kod podatkowy](/tax/tax-codes/), w wierszach transakcji pojawia się kolumna `Tax Code`. Wybierz kod w wierszu, a Manager obliczy podatek dla tego wiersza.

## Z podatkiem czy bez podatku

Cenę można podać **przed** opodatkowaniem („100 plus podatek”) albo **z** podatkiem („110 z podatkiem”). Wskazujesz Managerowi, który rodzaj kwoty wpisujesz.

<div data-widget="tax"></div>

Obliczenie dla kwoty 110 przy stawce 10%:

| Wpisujesz | Znaczenie | Podatek | Netto | Suma |
|---|---|--:|--:|--:|
| 110, bez podatku | 110 przed opodatkowaniem | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, z podatkiem | 110 łącznie z podatkiem | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Podatek jest obliczany i zaokrąglany w każdym wierszu.

## Pole wyboru jest inne na różnych dokumentach

Łatwo się na tym pomylić.

| Dokument | Kwoty są traktowane jako | Aby to zmienić, zaznacz |
|---|---|---|
| Oferty, zlecenia i faktury sprzedaży; noty kredytowe | **Bez** podatku | `Amounts are tax inclusive` |
| Oferty zakupu, zamówienia i faktury zakupowe; noty debetowe | **Bez** podatku | `Amounts are tax inclusive` |
| Rozliczenia wydatków (w Managerze: „Oświadczenia dotyczące wydatków”) | **Bez** podatku | `Amounts are tax inclusive` |
| Wpływy (w Managerze: „Rachunki”) i płatności | **Z** podatkiem | `Amounts are tax exclusive` |
| Wpisy do księgi | **Z** podatkiem, zawsze | – |

Uzasadnienie: fakturę zwykle buduje się z cen przed opodatkowaniem. Wpływ lub płatność wychodzi od kwoty, która faktycznie przeszła przez bank, a ta zawiera podatek.

Jeśli zawsze pracujesz w jeden sposób, ustaw to pole wyboru w `Form Defaults` dla danej zakładki.

::: warning Ceny pozycji nie są przeliczane
Cena sprzedaży lub cena zakupu zapisana w pozycji zapasów lub pozycji nieinwentaryzowanej jest wstawiana bez zmian. Zaznaczenie lub odznaczenie pola wyboru jej nie przelicza. Zdecyduj, czy ceny Twoich pozycji zawierają podatek, i ustaw pole wyboru odpowiednio do tego.
:::

## Co jest księgowane

Kwota netto trafia na konto wskazane w wierszu. Podatek trafia na konto kodu podatkowego, zwykle `Tax payable`.

Sprzedaż na kwotę 100 plus 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Należności | 110.00 | |
| Sprzedaż | | 100.00 |
| Zobowiązania podatkowe | | 10.00 |

Zakup na kwotę 100 plus 10% podatku:

| Konto | Winien | Ma |
|---|--:|--:|
| Naprawy | 100.00 | |
| Zobowiązania podatkowe | 10.00 | |
| Zobowiązania | | 110.00 |

Po obu transakcjach saldo konta `Tax payable` wynosi zero: pobrano 10 i zapłacono 10.

## Wiersze, w których nie należy używać kodu podatkowego

- **Zapłata faktury.** Wiersz wpływu lub płatności na konto `Accounts receivable` lub `Accounts payable` nie ma kodu podatkowego. Podatek został rozliczony na fakturze.
- **Pieniądze, które nie są sprzedażą ani zakupem:** przelewy, pożyczki, środki właściciela, wynagrodzenia.
- **Płatność do urzędu skarbowego.** To płatność na konto `Tax payable` bez kodu podatkowego.
- **Zakupy, od których nie możesz odliczyć podatku.** Wpisz pełną kwotę bez kodu podatkowego, tak aby podatek stał się częścią kosztu.

## Wydatki częściowo prywatne

Gdy część zakupu służy prywatnym celom właściciela, podatku od tej części zwykle nie można odliczyć. Podziel zakup na dwa wiersze: część firmową z kodem podatkowym oraz część prywatną, łącznie z jej podatkiem, bez kodu podatkowego i zaksięgowaną na właściciela.

::: example Paliwo za 110 z 10% podatku, w połowie na cele prywatne
Wprowadzone na płatności, gdzie kwoty zawierają podatek:

| Wiersz | Konto | Wartość | Kod podatkowy |
|---|---|--:|---|
| Część firmowa | Koszty eksploatacji pojazdów | 55.00 | GST 10% |
| Część prywatna | Konto kapitałowe właściciela, jako wypłata właściciela | 55.00 | Brak |

| Konto | Winien | Ma |
|---|--:|--:|
| Koszty eksploatacji pojazdów | 50.00 | |
| Zobowiązania podatkowe | 5.00 | |
| Rachunki kapitałowe (właściciel) | 55.00 | |
| Gotówka i jej ekwiwalenty | | 110.00 |

Odliczane jest tylko 5 z 10 podatku, a raporty podatkowe pokazują zakup na kwotę 50.
:::

Taki sam podział działa na fakturze zakupowej i w rozliczeniu wydatków. Zapytaj swojego księgowego, jaka część jest dopuszczalna.

## Podatek we wpisach do księgi

Jeśli wiersz wpisu do księgi ma się pojawić w raportach podatkowych, przypisz mu kod podatkowy. Kwota jest traktowana jako zawierająca podatek, a Manager wydziela z niej podatek. W polu `For tax purposes, this is` wskaż, czy wiersz liczy się jako sprzedaż, czy jako zakup.

## Różne stawki na jednym dokumencie

Każdy wiersz ma własny kod podatkowy, więc na jednej fakturze mogą być wiersze ze stawką podstawową, obniżoną i zerową.

## Kolumna podatku na wydrukowanych dokumentach

Zaznacz na dokumencie `Show tax amount column`, aby drukować podatek dla każdego wiersza. Sumy dla poszczególnych kodów podatkowych są drukowane u dołu.

## Podatek rozliczany metodą kasową

Jeśli wykazujesz podatek w chwili otrzymania zapłaty, a nie w chwili wystawienia faktury, i tak wprowadzasz wszystko w ten sam sposób. W raportach podatkowych wybierz `Cash basis` w polu `Accounting method`. Zobacz [Raporty podatkowe](/tax/tax-reports/).

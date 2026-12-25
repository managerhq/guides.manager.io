---
title: "Transakcje w walutach obcych"
description: "Faktury, wpływy, płatności i przelewy z udziałem waluty obcej, w tym zapłata faktury walutowej z konta bankowego w walucie podstawowej."
sourceHash: "0b6732fe6993"
---
Transakcję w walucie obcej wprowadza się tak samo jak każdą inną, z jednym lub dwoma dodatkowymi polami. To, które pola się pojawią, zależy od walut kont i kontrahentów, których dotyczy transakcja.

## Ta sama waluta po obu stronach

Klient rozliczany w euro wpłaca pieniądze na Twoje konto bankowe w euro. Dostawca rozliczany w euro otrzymuje z niego zapłatę.

Dokument jest w euro. U góry pojawia się pole `Exchange rate`.

- Zostaw je puste, a Manager wstawi najnowszy kurs z tabeli `Exchange Rates` z dnia dokumentu lub wcześniejszy.
- Albo wpisz rzeczywisty kurs.

Kurs jest zapisywany na dokumencie i pozostaje z nim. Późniejsza zmiana tabeli nie zmienia zapisanych dokumentów.

To samo dotyczy faktur: faktura sprzedaży dla klienta rozliczanego w euro jest w euro i ma pole `Exchange rate`.

## Różne waluty: pole kwoty w walucie

Często obie strony są w różnych walutach. Płaci klient rozliczany w euro, a pieniądze trafiają na Twoje konto bankowe w dolarach jako dolary.

Gdy konto w wierszu należy do kogoś, czyja waluta różni się od waluty dokumentu, w tym wierszu pojawia się dodatkowe pole, oznaczone kodem tej drugiej waluty. Nazwijmy je **kwotą w walucie**.

Wpisujesz wtedy obie kwoty, czyli dokładnie te informacje, które są na wyciągu bankowym i na fakturze:

| Pole | Co wpisać |
|---|---|
| Kwota wiersza | To, co przeszło przez konto bankowe, w walucie konta bankowego |
| Kwota w walucie | To, co zostaje w ten sposób rozliczone, w walucie klienta lub dostawcy |

Kurs walutowy wynika z tych dwóch kwot. Nigdy nie trzeba go wyliczać.

Pole to pojawia się w wierszach na konta `Accounts receivable`, `Accounts payable`, `Employee clearing account`, na konta specjalne i na konta bankowe.

### Przykład: faktura w euro zapłacona na konto w dolarach

Klient rozliczany w euro dostał od Ciebie fakturę na 1,000 EUR. Bank uznaje Twoje konto kwotą 1,150 USD.

We wpływie:

- `Received in`: konto bankowe w USD.
- Wiersz: `Accounts receivable` → klient → faktura.
- Kwota: 1,150.00.
- Kwota w walucie (EUR): 1,000.00.

Faktura jest zapłacona w całości, w euro. Saldo konta bankowego rośnie o 1,150 dolarów.

### Przykład: zapłata dostawcy rozliczanemu w euro z konta w dolarach

Faktura dostawcy opiewa na 2,000 EUR. Bank obciąża Twoje konto kwotą 2,240 USD.

W płatności:

- `Paid from`: konto bankowe w USD.
- Wiersz: `Accounts payable` → dostawca → faktura.
- Kwota: 2,240.00.
- Kwota w walucie (EUR): 2,000.00.

### Przykład: klient rozliczany w walucie podstawowej płaci na konto walutowe

Klient rozliczany w dolarach wpłaca 500 USD z tytułu swojej faktury na Twoje konto w euro, które zostaje uznane kwotą 455 EUR.

- `Received in`: konto bankowe w EUR. Kwota: 455.00.
- Kwota w walucie (USD): 500.00.

### Jeśli zostawisz kwotę w walucie pustą

Manager przelicza według tabeli `Exchange Rates` na dzień dokumentu. Wynik rzadko będzie dokładnie zgodny z fakturą, więc zostanie na niej niewielkie saldo. Wpisuj kwotę w walucie zawsze, gdy ją znasz.

## Przelewy między własnymi kontami

W [przelewie między kontami](/banking/transfers/) w różnych walutach obok pola `Received in` pojawia się drugie pole `Amount`. Wpisz, ile wyszło z jednego konta i ile dotarło na drugie.

| Konta | Co wpisujesz |
|---|---|
| Waluta podstawowa ↔ waluta obca | Obie kwoty. Kurs wynika z nich |
| Waluta obca ↔ inna waluta obca | Obie kwoty oraz `Exchange rate` dla waluty konta, z którego wychodzą pieniądze, aby przelew można było wycenić w walucie podstawowej |

## Opłaty bankowe i marża banku

Kurs banku jest zwykle gorszy od kursu rynkowego, a bank może też pobrać opłatę. Zapisz to, co faktycznie się stało: kwotę, która rzeczywiście dotarła na konto albo z niego wyszła. Marża banku trafia na konto `Foreign exchange gains (losses)` bez żadnej dodatkowej pracy. Osobna opłata pokazana na wyciągu to osobna płatność albo drugi wiersz w tej samej płatności, na konto opłat bankowych.

## Wpisy do księgi i rozliczenia wydatków

Te dwa dokumenty mają własne pole `Currency`. Wybierz walutę obcą, a wszystkie kwoty na dokumencie będą w niej, przeliczane po kursie z pola `Exchange rate` dokumentu.

## Zapasy i środki trwałe kupione w walucie obcej

Zapasy i środki trwałe są zawsze ujmowane w walucie podstawowej. Faktura zakupowa w walucie obcej jest przeliczana po własnym kursie walutowym, a uzyskana wartość w walucie podstawowej staje się kosztem nabycia danej pozycji. Później nie jest ona przeszacowywana. Upewnij się, że kurs walutowy na takiej fakturze jest prawidłowy, bo to on wyznacza Twój koszt.

## Drukowanie faktury walutowej z sumą w walucie podstawowej

Na fakturze sprzedaży dla klienta zagranicznego zaznacz `Total amount in base currency`, aby wydrukować sumę także we własnej walucie. Wymagają tego niektóre organy podatkowe.

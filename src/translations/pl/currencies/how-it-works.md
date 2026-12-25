---
title: "Jak działa wielowalutowość"
description: "Zasady, na których opierają się waluty obce w Managerze, oraz faktura w euro, na której możesz eksperymentować."
sourceHash: "e65e509fb28f"
---
Jeśli zawsze rozliczasz się tylko w jednej walucie, pomiń tę sekcję. Jeśli masz konto bankowe w innej walucie albo klientów lub dostawców, z którymi faktury i zapłaty są w innej walucie, czytaj dalej.

## Trzy zasady

### 1. Jedna waluta podstawowa

Księgi są prowadzone w jednej walucie, Twojej **walucie podstawowej**. W niej jest każdy raport. Każda kwota w innej walucie jest na potrzeby ksiąg przeliczana na walutę podstawową.

### 2. Salda, które istnieją w walucie obcej

Niektóre rzeczy mają saldo, które naprawdę jest w innej walucie: na koncie bankowym w euro są euro, a klient, któremu wystawiasz faktury w euro, jest Ci winien euro. Manager przechowuje obok siebie **kwotę w walucie obcej** i jej **wartość w walucie podstawowej**.

W walucie obcej mogą być:

- konta bankowe i gotówkowe
- klienci
- dostawcy
- pracownicy
- konta specjalne

Wszystko inne jest zawsze w walucie podstawowej: konta przychodów i kosztów, zapasy, środki trwałe, konta kapitałowe i pozostałe konta bilansowe.

### 3. Kursy walut się zmieniają, więc zmieniają się wartości

Euro, które ktoś jest Ci winien, każdego dnia jest warte inną liczbę dolarów. Dlatego:

- Gdy dochodzi do transakcji, jest ona przeliczana po **kursie z tego dnia**, a jej wartość w walucie podstawowej zostaje ustalona.
- Gdy patrzysz na raport, każde wciąż otwarte saldo w walucie obcej jest pokazane po **najnowszym kursie z dnia raportu lub wcześniejszym**.
- Różnica to **różnica kursowa: zysk lub strata kursowa**.

Manager wykonuje to przeszacowanie sam, za każdym razem, gdy otwierasz raport. Nigdy nie księgujesz go samodzielnie.

## Wypróbuj

Twoje księgi są prowadzone w dolarach amerykańskich. Wystawiasz klientowi fakturę na 1,000 euro. Przykład zaczyna się od dwóch kursów walutowych: z dnia wystawienia faktury i z dnia otrzymania zapłaty. Poprzesuwaj je.

Następnie użyj przycisku „+ Dodaj” u góry przykładu, aby dodać pomiędzy nimi raport na koniec miesiąca, a potem fakturę, która pozostaje niezapłacona.

<div data-widget="currency"></div>

Co warto wypróbować:

- Ustaw oba kursy na tę samą wartość. Nie ma zysku ani straty.
- Podnieś kurs z dnia zapłaty. Euro zamieniają się w więcej dolarów, niż zostało zapisane jako sprzedaż: zysk.
- Po dodaniu raportu na koniec miesiąca podnieś kurs na koniec stycznia. Należność jest warta więcej dolarów: w styczniu pojawia się zysk, chociaż nic nie zostało zapłacone. To zysk **niezrealizowany**.
- Zmień kurs z dnia zapłaty jeszcze raz. Gdy klient zapłaci, o zysku przesądza to, co faktycznie wpłynęło. To zysk **zrealizowany**.
- Po dodaniu niezapłaconej faktury usuń zaznaczenie pola `The customer pays in February`. Należność pozostaje otwarta i jest dalej przeszacowywana.

## Ten sam przykład w liczbach

| Data | Zdarzenie | Kurs (1 EUR =) | W księgach |
|---|---|--:|---|
| 10 sty | Faktura na 1,000 EUR | 1.10 USD | Należność i sprzedaż: 1,100 USD |
| 31 sty | Koniec miesiąca | 1.12 USD | Należność pokazana jako 1,120 USD. Zysk w styczniu: 20 |
| 15 lut | Klient płaci; bank przelicza zapłatę na 1,150 USD | 1.15 USD | Konto bankowe rośnie o 1,150 USD. Należność rozliczona. Zysk w lutym: 30 |

Łączny zysk: 50, czyli 1,150 otrzymane minus 1,100 zapisane jako sprzedaż.

## Co decyduje o walucie dokumentu

Na większości dokumentów nie wybiera się waluty. Wynika ona z tego, kogo lub czego dokument dotyczy.

| Dokument | Jego waluta to waluta |
|---|---|
| Oferta i zlecenie sprzedaży, faktura sprzedaży; nota kredytowa | Klienta |
| Oferta zakupu, zamówienie zakupu, faktura zakupowa; nota debetowa | Dostawcy |
| Wpływ, płatność | Konta bankowego lub gotówkowego |
| Odcinek wypłaty | Pracownika |
| Wpis do księgi, rozliczenie wydatków | Wybierasz ją w formularzu |

Aby więc wystawić komuś fakturę w euro, ustaw go jako klienta rozliczanego w euro.

## Dokąd trafiają zyski i straty

Na jedno konto w rachunku zysków i strat: `Foreign exchange gains (losses)`. Manager dodaje je, gdy tworzysz pierwszą walutę obcą.

## Co trzeba zrobić

1. Ustaw walutę podstawową i dodaj waluty obce. Zobacz [Konfiguracja walut](/currencies/setup/).
2. Regularnie wprowadzaj kursy walutowe: co najmniej na koniec każdego miesiąca i na koniec roku.
3. Oznacz konta bankowe, klientów i dostawców ich walutą.
4. Wprowadzaj transakcje jak zwykle. Zobacz [Transakcje w walutach obcych](/currencies/transactions/).

Jak rozumieć kwoty zysków i strat, wyjaśnia artykuł [Zyski i straty kursowe](/currencies/gains-and-losses/).

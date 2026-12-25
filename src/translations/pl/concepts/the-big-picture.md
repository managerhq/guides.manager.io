---
title: "Rachunkowość w dziesięć minut"
navTitle: "Rachunkowość w dziesięć minut"
description: "Cała idea księgowości na jednej stronie, dla osób, które nigdy się jej nie uczyły. Z małą piekarnią, którą można samodzielnie poprowadzić."
sourceHash: "d15c51860822"
---
Żeby korzystać z Managera, nie trzeba być księgowym. Trzeba jednak z grubsza rozumieć, co znaczą liczby na ekranie, bo Manager pokazuje je od pierwszego dnia. Ta strona daje taki obraz.

## Na jakie pytania odpowiada księgowość

Prowadzenie ksiąg odpowiada na dwa pytania:

1. **W jakim położeniu firma jest teraz?** Co posiada i kto ma do tego prawa?
2. **Jak jej poszło w danym okresie?** Czy zarobiła więcej, niż zużyła?

Każde pytanie ma swoje sprawozdanie. Pierwsze to **bilans**. Drugie to **rachunek zysków i strat**. W Managerze oba znajdują się obok siebie na pierwszym ekranie, który widzisz, czyli na zakładce `Summary`.

## Pięć rodzajów kont

Wszystko, co zapisujesz, trafia na **konta**. Konto to po prostu nazwana przegródka, na przykład „pieniądze w banku” albo „czynsz”. Każde konto należy do jednego z pięciu rodzajów:

| Rodzaj | Co zawiera | Przykłady | Sprawozdanie |
|---|---|---|---|
| **Aktywa** | To, co firma posiada | Pieniądze w banku, pieniądze, które klienci są winni firmie, zapasy, sprzęt | Bilans |
| **Zobowiązania** | To, co firma jest winna innym | Niezapłacone faktury dostawców, pożyczki, podatek pobrany na rzecz państwa | Bilans |
| **Kapitał własny** | To, co zostaje dla właścicieli | Pieniądze wniesione przez właścicieli oraz zysk zatrzymany w firmie | Bilans |
| **Przychody** | To, co firma zarobiła | Sprzedaż, otrzymane odsetki | Rachunek zysków i strat |
| **Koszty** | To, co firma zużyła, żeby zarobić | Czynsz, wynagrodzenia, koszt sprzedanych towarów | Rachunek zysków i strat |

## Jedna zasada

Wszystko, co firma posiada, skądś pochodzi. Albo ktoś to pożyczył, albo wnieśli to właściciele, albo firma to zarobiła. Dlatego zawsze prawdziwe jest równanie:

**Aktywa = Zobowiązania + Kapitał własny**

To zdanie nazywa się równaniem bilansowym. Właśnie dlatego bilans „się bilansuje”. Nie trzeba się starać, żeby było prawdziwe: jeśli każde zdarzenie jest zapisane poprawnie, nie może być fałszywe.

Zysk należy do właścicieli, więc **zysk jest częścią kapitału własnego**. Gdy firma zarabia 100, jej aktywa rosną o 100 i kapitał własny także. To jest powiązanie między oboma sprawozdaniami.

## Każde zdarzenie dotyka dwóch kont

Skoro równanie musi pozostać prawdziwe, nic nie może się zmienić tylko w jednym miejscu. Jeśli na konto bankowe wpływają pieniądze, zawsze jest jakiś powód: zapłacił klient, wpłynęła pożyczka, właściciel dołożył środki. Zapisywanie obu stron każdego zdarzenia nazywa się **podwójnym zapisem**.

Te dwie strony mają osobliwe nazwy: **Winien** (debet) i **Ma** (kredyt). Na razie traktuj je jako „lewą stronę” i „prawą stronę”. Następny przewodnik, [Winien i Ma](/concepts/debits-and-credits/), wyjaśnia je dokładnie.

## Wypróbuj: poprowadź piekarnię

Klikaj poniższe zdarzenia w dowolnej kolejności. Obserwuj dwie rzeczy: zapis, który powstaje, oraz dwa paski, które zawsze mają tę samą długość.

Przykład zaczyna się skromnie, od pięciu zdarzeń. Gdy stanie się zrozumiały, przyciskiem „+ Dodaj” u jego góry dołącz oba sprawozdania, potem sprzedaż z odroczoną płatnością i pożyczki, a potem zapasy.

<div data-widget="ledger"></div>

Co warto wypróbować:

W wersji prostej:

- Kliknij `Owner puts in 10,000`. Gotówki jest 10,000, a nic nie zostało zarobione. **Pieniądze, które wpływają, to nie to samo co przychód.**
- Kliknij `Buy an oven for 3,000`. Długość pasków się nie zmienia. **Zakup czegoś trwałego nie jest kosztem.** Zamienia jeden składnik aktywów na inny.
- Kliknij `Sell 400 of bread for cash`, a potem `Pay 600 rent`. Przychód powiększa stronę właścicieli, koszt ją zmniejsza.

Po dodaniu obu sprawozdań powtórz te kliknięcia i obserwuj, w którym sprawozdaniu pojawia się każde zdarzenie.

Po dodaniu sprzedaży z odroczoną płatnością i pożyczek:

- Kliknij `Borrow 5,000 from the bank`. Gotówki przybywa, a zysku nie. Pożyczka też nie jest przychodem.
- Kliknij `Invoice a café 1,200 for cakes`. Zysk rośnie, chociaż nie wpłynęły żadne pieniądze. **Przychód powstaje w chwili sprzedaży, a nie w chwili zapłaty.**
- Kliknij `The café pays 1,200`. Gotówki przybywa. Zysk się nie zmienia.
- Kliknij `Owner takes out 500`. Gotówki ubywa. Zysk się nie zmienia. **Pieniądze, które bierze właściciel, nie są kosztem.**

Po dodaniu zapasów:

- Kliknij `Buy 800 of flour on credit`. Kosztu jeszcze nie ma: mąka to składnik aktywów leżący na półce.
- Kliknij `Invoice a café 1,200 for cakes`. Tym razem sprzedaż przenosi też składniki o wartości 500 z półki do kosztów, więc zysk rośnie o 700, a nie o 1,200.

::: manager Jak to wygląda w Managerze
Zapisów takich jak powyższe nigdy nie wpisujesz. Wypełniasz wpływ, płatność, fakturę sprzedaży albo fakturę zakupową, a zapis tworzy Manager. Konta piekarni `Cash & cash equivalents`, `Accounts receivable` i `Accounts payable` to konta, które Manager tworzy za Ciebie. Zobacz [Jak Manager prowadzi księgi za Ciebie](/concepts/documents-not-journals/).
:::

## Ten sam przykład w tabeli

Jeśli wolisz czytać niż klikać, oto jedna z możliwych dróg przez miesiąc w piekarni.

| Zdarzenie | Aktywa | Zobowiązania | Kapitał własny | Dotychczasowy zysk |
|---|--:|--:|--:|--:|
| Właściciel wnosi 10,000 | 10,000 | 0 | 10,000 | 0 |
| Pożyczka z banku 5,000 | 15,000 | 5,000 | 10,000 | 0 |
| Zakup pieca za 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Zakup mąki za 800 z odroczoną płatnością | 15,800 | 5,800 | 10,000 | 0 |
| Faktura dla kawiarni na 1,200 (ciasta kosztowały 500) | 16,500 | 5,800 | 10,700 | 700 |
| Kawiarnia płaci 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Zapłata czynszu 600 | 15,900 | 5,800 | 10,100 | 100 |

W każdym wierszu aktywa są równe zobowiązaniom powiększonym o kapitał własny.

## Co warto zapamiętać

- **Bilans** to fotografia zrobiona w jednym dniu. **Rachunek zysków i strat** to film z całego okresu.
- Aktywa = Zobowiązania + Kapitał własny, zawsze.
- Zysk to przyrost kapitału własnego, który firma wypracowała sama.
- Gotówka i zysk to dwie różne rzeczy. Dlaczego, wyjaśnia przewodnik [Zysk to nie gotówka](/concepts/profit-vs-cash/).

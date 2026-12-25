---
title: "Kody podatkowe"
description: "Konfiguracja podatku od sprzedaży, VAT lub GST. Stawki, podatki złożone, odwrotne obciążenie oraz konto, na którym gromadzi się podatek."
sourceHash: "c373a0837853"
---
Jeśli naliczasz podatek od sprzedaży, VAT lub GST albo możesz odliczać podatek od tego, co kupujesz, informujesz o tym Managera za pomocą kodów podatkowych. Kod podatkowy to nazwana stawka, którą przypisujesz do wiersza transakcji. Manager oblicza wtedy podatek i na bieżąco sumuje, ile masz do zapłaty w urzędzie skarbowym.

Jeśli nie jesteś zarejestrowanym podatnikiem żadnego takiego podatku, pomiń ten rozdział. Gdy nie ma kodów podatkowych, pola podatku się nie pojawiają.

::: tip Najpierw sprawdź, czy jest gotowa konfiguracja
Otwórz `Extensions` na górnym pasku. Dla wielu krajów jest pakiet, który tworzy za Ciebie właściwe kody podatkowe, a czasem także raporty do deklaracji podatkowej. Zobacz [Rozszerzenia](/customize/extensions/).
:::

## Jak podatek działa w Twoich księgach

Podatek, który naliczasz klientom, nie jest Twoim przychodem. Pobierasz go dla państwa. Podatek, który płacisz dostawcom, jeśli możesz go odliczyć, nie jest Twoim kosztem. Jedno i drugie trafia na jedno konto bilansowe, `Tax payable`:

- Podatek od sprzedaży zwiększa Twoje zobowiązanie.
- Podatek od zakupów je zmniejsza.
- Saldo to kwota, którą musisz zapłacić urzędowi skarbowemu albo którą urząd musi Ci zwrócić.

## Tworzenie kodu podatkowego

Przejdź do `Settings` → `Tax Codes` i kliknij `New Tax Code`.

| Pole | Co wpisać |
|---|---|
| `Name` | To, co zobaczysz przy wyborze kodu, na przykład „GST 10%” albo „VAT 20% stawka podstawowa” |
| `Label` | Opcjonalnie. To, co jest drukowane na dokumentach zamiast nazwy |
| Stawka podatkowa | `Zero (0%)`, `Pass-through (100%)` lub `Custom %` |
| `Rate` | Dla `Custom %`: wartość procentowa |
| `Account` | Konto, na które trafia podatek. Zostaw `Tax payable`, chyba że potrzebujesz osobnych kont |
| `Reverse charged` | Zobacz niżej |
| `Custom sales invoice title`, `Custom credit note title` | Jeśli faktury z tym kodem muszą mieć na przykład nagłówek „Faktura podatkowa” |
| `Inactive` | Ukrywa kod, którego już nie używasz |

### Jakich kodów potrzebuję?

Utwórz po jednym kodzie dla każdego sposobu opodatkowania, który deklaracja podatkowa każe wykazywać osobno. Typowy zestaw:

| Kod | Stawka | Do czego |
|---|---|---|
| Stawka podstawowa | Stawka obowiązująca w Twoim kraju | Większość sprzedaży i zakupów |
| Stawka obniżona | Niższa stawka | Towary i usługi opodatkowane stawką obniżoną |
| Stawka zerowa | `Zero (0%)` | Opodatkowane stawką 0%, na przykład eksport. Nadal wykazywane |
| Zwolnione | `Zero (0%)` | Dostawy zwolnione z podatku, jeśli deklaracja wymaga podania ich sumy |

Kod ze stawką zerową nie nalicza podatku, ale transakcja pojawia się w raportach podatkowych. Wiersz bez żadnego kodu podatkowego jest w raportach podatkowych pomijany. Na tym polega różnica między „opodatkowane stawką 0%” a „nie ma nic wspólnego z podatkiem”.

## Wiele stawek w jednym kodzie

W niektórych miejscach od tej samej sprzedaży pobiera się dwa podatki, na przykład federalny i stanowy. Wybierz `Custom %`, następnie `Multiple rates` i dodaj wiersz dla każdego składnika, podając `Name`, `Rate` i `Account`. Stawki się sumują, a raporty pokazują każdy składnik.

Każdy składnik jest obliczany od samej kwoty wiersza. Jeśli jeden podatek jest naliczany od kwoty powiększonej o drugi, wpisz dla tego składnika stawkę efektywną.

Jeśli składniki są wpłacane do różnych organów albo w różnych terminach, przypisz każdemu składnikowi osobne konto zobowiązań. Ekran `Summary` pokazuje wtedy, ile masz do zapłaty każdemu organowi, a każdemu z nich płacisz płatnością na jego własne konto.

::: example Podatek stanowy, podatek hrabstwa i podatek transportowy
Sprzedaż jest opodatkowana stawką 4% przez stan, 1.5% przez hrabstwo i 0.75% przez okręg transportu publicznego. Jeden kod, „Podatek od sprzedaży 6.25%”, ma trzy składniki, księgowane na kontach „Zobowiązania z tytułu stanowego podatku od sprzedaży”, „Zobowiązania z tytułu podatku od sprzedaży hrabstwa” i „Zobowiązania z tytułu podatku transportowego”.

Sprzedaż z dostawą poza hrabstwo nie jest obciążona podatkiem hrabstwa. Dla niej utwórz drugi kod, „Podatek od sprzedaży 4.75%”, zawierający tylko składnik stanowy i transportowy, księgowane na tych samych dwóch kontach.
:::

Utwórz po jednym kodzie dla każdej kombinacji składników, która może mieć zastosowanie. Gdy stawka jednego składnika się zmienia, utwórz nowe kody z nową stawką i zachowaj te same konta.

## Przejście (100%)

Przy stawce `Pass-through (100%)` cała kwota wiersza jest podatkiem. Użyj jej, gdy płacisz sam podatek, bez kwoty netto, na przykład VAT importowy płacony urzędowi celnemu lub agentowi spedycyjnemu.

## Odwrotne obciążenie

Przy odwrotnym obciążeniu kupujesz coś bez naliczonego podatku i musisz rozliczyć podatek samodzielnie, występując jednocześnie w roli sprzedawcy i nabywcy. Często dotyczy to usług kupowanych za granicą.

Zaznacz `Reverse charged` w kodzie typu `Custom %`. Manager oblicza wtedy podatek i księguje go dwukrotnie: raz jako podatek należny i raz jako podatek do odliczenia. Obie kwoty znoszą się na koncie `Tax payable`, kwota, którą płacisz dostawcy, pozostaje bez zmian, a obie wartości pojawiają się w raportach podatkowych.

::: example Oprogramowanie kupione za granicą za 1,000, z odwrotnym obciążeniem 5%
| Konto | Winien | Ma |
|---|--:|--:|
| Koszty informatyczne | 1,000.00 | |
| Zobowiązania podatkowe | 50.00 | |
| Zobowiązania podatkowe | | 50.00 |
| Zobowiązania | | 1,000.00 |

Płacisz dostawcy 1,000. Kwota 50 jest wykazywana dla tego kodu zarówno jako podatek od sprzedaży, jak i jako podatek od zakupów.
:::

Kod ze stawką zerową dałby to samo saldo, ale deklaracje podatkowe zwykle wymagają podania obu wartości. Do tego właśnie służy kod odwrotnego obciążenia.

## Rozliczenie ryczałtowe

W systemie ryczałtowym naliczasz klientom stawkę podstawową, ale urzędowi skarbowemu płacisz niższy procent i nie odliczasz podatku od zakupów. Różnica zostaje u Ciebie jako przychód.

Skonfiguruj to jako kod typu `Multiple rates` z dwoma składnikami:

| Składnik | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Podatek, który widzi klient | Na przykład „GST” | 10 | Twoje konto podatku |
| Część, którą zatrzymujesz | Zostaw puste | -3 | To samo konto podatku |

Klient jest obciążany stawką 10%. Na koncie podatku zostaje tylko 7%. Pozostałe 3% zwiększa konto przychodów wskazane w wierszu.

::: example Sprzedaż na kwotę 100 z tym kodem
| Konto | Winien | Ma |
|---|--:|--:|
| Należności | 110.00 | |
| Sprzedaż | | 103.00 |
| Zobowiązania podatkowe | | 7.00 |
:::

Oba składniki są obliczane od kwoty przed opodatkowaniem. Jeśli w Twoim systemie procent jest określony jako część kwoty łącznej z podatkiem, najpierw go przelicz. W takim systemie nie używaj kodu podatkowego przy zakupach: wprowadzaj je z podatkiem wliczonym w koszt.

## Osobne konta podatków

Domyślnie każdy kod księguje na koncie `Tax payable`. Jeśli potrzebujesz osobnych sald, na przykład dla dwóch różnych podatków płaconych do dwóch organów, utwórz konta zobowiązań w [planie kont](/accountants/chart-of-accounts/) i wybierz je w polu `Account` w kodzie podatkowym.

## Automatyczne wypełnianie kodów podatkowych

Rzadko kiedy chcesz ręcznie wybierać kod podatkowy w każdym wierszu.

| Ustaw wartość domyślną dla | Gdzie | Efekt |
|---|---|---|
| Konta | `Settings` → `Chart of Accounts` → konto → `Autofill` → `Tax Code` | Wybór konta w wierszu wypełnia kod |
| Pozycji zapasów lub pozycji nieinwentaryzowanej | Pozycja → `Autofill` → `Tax Code` | Wybór pozycji wypełnia kod |

## Zmiana stawki

Gdy państwo zmienia stawkę, **utwórz nowy kod podatkowy** dla nowej stawki, a stary oznacz jako `Inactive`. Nie zmieniaj stawki w istniejącym kodzie: spowodowałoby to ponowne przeliczenie podatku we wszystkich wcześniejszych transakcjach, w których go użyto.

Nieaktywny kod nie jest już proponowany przy wyborze kodu podatkowego w wierszu. Wcześniejsze transakcje go zachowują, a jeśli kod wróci do użytku, możesz odznaczyć `Inactive`. Kodu, który został użyty, nie można usunąć. Zmiana nazwy starego kodu, na przykład na „GST 10% (do 2025)”, ułatwia czytanie starych raportów.

## Co dalej

- [Podatek w transakcjach](/tax/tax-on-transactions/): kwoty z podatkiem i bez podatku.
- [Raporty podatkowe](/tax/tax-reports/): liczby do deklaracji i zapłata podatku.

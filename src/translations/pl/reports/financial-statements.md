---
title: "Sprawozdania finansowe"
description: "Utwórz rachunek zysków i strat, bilans, sprawozdanie z przepływów pieniężnych i zestawienie zmian w kapitale własnym, z kolumnami porównawczymi."
sourceHash: "3a6493047119"
---
Sprawozdania finansowe to raporty, które przekazujesz właścicielom, bankom i urzędom skarbowym. Znajdują się na zakładce `Reports` pod nagłówkiem `Financial Statements`.

## Jak działają raporty w Managerze

Raporty są zapisywane, tak jak dokumenty.

1. Kliknij nazwę raportu. Zobaczysz utworzone wcześniej raporty tego rodzaju.
2. Kliknij `New Report`.
3. Wypełnij formularz i kliknij `Create`.

Raport jest wyliczany od nowa przy każdym otwarciu, więc zawsze odzwierciedla aktualne dane. Żeby przygotować wersję na ten rok, otwórz raport z zeszłego roku, kliknij `Clone` i zmień daty.

Manager zapisuje definicję raportu: jego daty, tytuł, kolumny i opcje. Nie zapisuje kwot. Wynikają z tego dwie rzeczy:

- Usunięcie zapisanego raportu niczego nie niszczy. Możesz utworzyć go ponownie i otrzymać te same kwoty, bo transakcje pozostają nietknięte.
- Raport na cały rok możesz przygotować już pierwszego dnia roku. Przy każdym otwarciu pokaże dotychczasową część roku.

Każdą kwotę w raporcie można kliknąć, żeby zobaczyć transakcje, które się na nią składają. Raport możesz wydrukować przyciskiem `Print`, zapisać jako `PDF`, wysłać przyciskiem `Email` albo skopiować przyciskiem `Copy to clipboard` i wkleić do arkusza kalkulacyjnego.

## Opcje wspólne dla większości raportów

| Opcja | Do czego służy |
|---|---|
| `Title`, `Description` | Nagłówek raportu |
| Kolumny | Jeden lub więcej okresów. Zobacz niżej |
| `Accounting method` | Metoda księgowania: `Accrual basis` (memoriałowa) albo `Cash basis` (kasowa). Zobacz [Zysk to nie gotówka](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokrągla kwoty, na przykład do pełnych jednostek albo do tysięcy |
| `Groups to collapse` | Pokazuje grupę kont jako jeden wiersz |
| `Show account codes` | Pokazuje kody obok nazw kont |
| `Exclude zero balances` | Pomija puste konta |
| `Footer` | Tekst na dole |

## Kolumny porównawcze

Raport może mieć kilka kolumn. Każda kolumna ma własne daty, a w niektórych raportach także własny dział.

Kliknij `Add comparative column`, żeby dodać kolumnę. Zastosowania:

| Czego potrzebujesz | Kolumny |
|---|---|
| Ten rok w porównaniu z poprzednim | Dwie kolumny z datami każdego roku |
| Miesiąc po miesiącu | Dwanaście kolumn, po jednej na miesiąc |
| Oddział po oddziale | Jedna kolumna na każdy [dział](/accountants/divisions-and-projects/), te same daty |
| Bieżący okres i narastająco | Jedna kolumna dla miesiąca, druga od początku roku do dziś |

## Rachunek zysków i strat

Przychody pomniejszone o koszty za okres. Każda kolumna ma daty `From` i `To`, opcjonalną nazwę i opcjonalny dział.

Jego układ, razem z sumami częściowymi, takimi jak zysk brutto ze sprzedaży, wynika z części Twojego [planu kont](/accountants/chart-of-accounts/) dotyczącej rachunku zysków i strat.

Jak go czytać:

| Wiersz | Na jakie pytanie odpowiada |
|---|---|
| Sprzedaż minus koszt własny sprzedaży = zysk brutto ze sprzedaży | Czy sprzedajesz drożej, niż kosztują Cię towary? |
| Zysk brutto ze sprzedaży minus koszty operacyjne | Czy ta marża pokrywa koszty prowadzenia firmy? |
| `Net profit (loss)` | Co zostaje |

Raport `Profit and Loss Statement by Group` pokazuje szczegóły jednej grupy. Przydaje się, gdy w głównym raporcie ta grupa jest zwinięta.

## Bilans

Aktywa, zobowiązania i kapitał własny na dany dzień. Każda kolumna ma jedną datę w polu `Date`.

Pole `Layout` określa układ:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

Konto `Retained earnings` zawiera cały zysk do dnia raportu. Nie ma osobnego wiersza „zysk roku bieżącego”: taki podział pokazuje raport „Zestawienie zmian w kapitale własnym”.

Raport `Balance Sheet by Group` pokazuje szczegóły jednej grupy.

## Sprawozdanie z przepływów pieniężnych

Wyjaśnia, dlaczego saldo bankowe zmieniło się w danym okresie, w trzech częściach:

| Część | Typowa zawartość |
|---|---|
| Działalność operacyjna | Pieniądze od klientów, pieniądze dla dostawców i pracowników, podatek |
| Działalność inwestycyjna | Kupno i sprzedaż sprzętu oraz inwestycji |
| Działalność finansowa | Pożyczki i kredyty otrzymane i spłacone, wkłady i wypłaty właścicieli |

Występuje w dwóch postaciach: `Direct method`, która wymienia pieniądze otrzymane i wypłacone, oraz `Indirect method`, która wychodzi od zysku i koryguje go o pozycje niepieniężne.

To, do której części trafiają obroty danego konta, ustawia się na koncie, w polu `Cash Flow Statement`. Grupy dla tego sprawozdania tworzy się w `Settings` → `Cash Flow Statement Groups`.

## Zestawienie zmian w kapitale własnym

Dla każdego konta kapitału własnego za okres: saldo na początek, zmiany, saldo na koniec. Dla konta `Retained earnings` pokazuje zysk lub stratę za okres w osobnym wierszu. To tutaj widać zysk danego roku oddzielnie od zysku z lat wcześniejszych.

## Bilans próbny i księga główna

Pod nagłówkiem `General Ledger`:

| Raport | Co pokazuje |
|---|---|
| `Trial Balance` | Każde konto z saldem po stronie Winien albo po stronie Ma. Suma sald Winien równa się sumie sald Ma |
| `General Ledger Summary` | Dla każdego konta: saldo początkowe, obroty Winien, obroty Ma, saldo końcowe |
| `General Ledger Transactions` | Każdy zapis, dla wszystkich kont albo dla jednego |

O te raporty poprosi księgowy albo biegły rewident.

## Sprawozdania z kwot, które już masz

Czasem potrzebne jest sprawozdanie za okres, którego nigdy nie wprowadzono do Managera: bank prosi o rachunek zysków i strat za zeszły rok albo chcesz mieć wcześniejsze lata jako kolumny porównawcze. Jeśli znasz sumy, na przykład z arkusza kalkulacyjnego, nie musisz wprowadzać każdej transakcji.

1. Utwórz jeden wpis do księgi z datą ostatniego dnia okresu.
2. Każde konto przychodów uznaj (strona Ma) jego sumą za okres, a każde konto kosztów obciąż (strona Winien) jego sumą.
3. Zbilansuj wpis kontem `Retained earnings`: po stronie Winien, jeśli okres przyniósł zysk.
4. Utwórz raport `Profit and Loss Statement` za ten okres. Powtórz to dla każdego wcześniejszego okresu i dodaj je jako kolumny porównawcze.

Nie wpływa to na bilans, ponieważ zysk i tak jest częścią konta `Retained earnings`. Zobacz [Wpisy do księgi](/accountants/journal-entries/).

## Budżety i prognozy

Pod nagłówkiem `Forecasts` na zakładce `Reports` znajdują się dwa raporty. Działają one inaczej.

### Budżet

Budżet to plan na jeden okres, który porównujesz z tym, co rzeczywiście się wydarzyło. Wpisuje się go w samym raporcie.

1. Kliknij `Profit and Loss Statement (Actual vs Budget)`, a potem `New Report`.
2. Wypełnij pola `From` i `To`, wybierz metodę księgowania w polu `Accounting method` oraz dział w polu `Division`, jeśli budżet dotyczy jednego działu.
3. Dodaj wiersz dla każdego konta przychodów i kosztów, które obejmujesz budżetem, z kwotą na dany okres w polu `Amount`. Przychody wpisuj jako liczby dodatnie, a koszty jako liczby ujemne.
4. Opcjonalnie zaznacz `Exclude zero balances` i `Round decimals`. Kliknij `Create`.

Raport pokazuje obok siebie kwoty rzeczywiste i budżetowe za ten okres. Jeden raport zawiera jeden budżet. Żeby mieć budżet na każdy miesiąc, utwórz pierwszy, a potem dla każdego kolejnego miesiąca użyj `Clone` i zmień daty oraz kwoty.

Najpierw zbuduj swój [plan kont](/accountants/chart-of-accounts/): budżetem można objąć tylko konta, które istnieją.

### Prognoza

Prognoza przewiduje przyszłe przychody i koszty na podstawie kwoty początkowej i stopy wzrostu.

1. Przejdź do `Settings` → `Forecasts` i kliknij `New Forecast`.
2. W polu `Date` wpisz datę pierwszej prognozowanej kwoty, a w polu `Repeat` wybierz, jak często ma się ona powtarzać: od `Every day` do `Every year`, albo `Never` dla pojedynczej kwoty.
3. Jeśli kwota się powtarza, wypełnij pole `Growth`: procent, o jaki każda kwota jest większa od poprzedniej. Dla spadku wpisz wartość ujemną.
4. Dodaj wiersz dla każdego konta z kwotą początkową w polu `Amount`. Przychody są dodatnie, koszty ujemne.
5. Przejdź do `Reports` → `Forecast Profit & Loss Statement` → `New Report` i dodaj kolumnę dla każdego okresu, który chcesz zobaczyć. Ten raport pojawia się, gdy masz już jakąś prognozę.

::: example
Prognoza z datą 1 kwietnia, `Every month`, `Growth` 5%, ze sprzedażą 10,000 daje 10,000 w kwietniu, 10,500 w maju i 11,025 w czerwcu.
:::

Warto wiedzieć:

- **Każda prognoza liczy się w każdym raporcie prognoz.** Nie da się wybrać, z których prognoz korzysta raport. Zaznacz w prognozie `Inactive`, żeby ją pominąć.
- Można to wykorzystać. Utwórz jedną prognozę dla przychodów rosnących o 5% i drugą dla kosztów rosnących o 2%, a raport je połączy.
- Dopasuj `Repeat` do kolumn, które zamierzasz mieć w raporcie. Dla kolumn miesięcznych wpisz kwoty miesięczne powtarzane `Every month`.

Gdy prognoza Ci odpowiada, przepisz jej kwoty do raportu budżetowego, żeby porównywać z nią rzeczywiste wyniki.

## Przekazywanie sprawozdań

Nadawaj raportom jasne tytuły i podawaj w nich okres. Jeśli co miesiąc wysyłasz ten sam zestaw, trzymaj po jednym zapisanym raporcie każdego rodzaju i co miesiąc go duplikuj.

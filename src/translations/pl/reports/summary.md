---
title: "Zakładka „Podsumowanie”"
description: "Jak czytać pierwszy ekran każdej firmy, ustawić okres, który obejmuje, i wykorzystać go do wyszukiwania problemów."
sourceHash: "8e867a6b164a"
---
`Summary` to pierwsza zakładka każdej firmy. Pokazuje obok siebie Twoje dwa główne sprawozdania finansowe, zawsze aktualne:

| Po lewej: `Balance Sheet` | Po prawej: `Profit and Loss Statement` |
|---|---|
| Co firma ma i co jest winna | Ile zarobiła i ile wydała |
| `Assets`, `Liabilities`, `Equity` | Przychody, koszty, `Net profit (loss)` |
| Stan na dany dzień | Suma za okres |

Konta i ich kolejność wynikają z Twojego [planu kont](/accountants/chart-of-accounts/).

## Jak ją czytać

Zacznij od pięciu liczb.

| Spójrz na | Dowiesz się |
|---|---|
| `Net profit (loss)` | Czy firma w tym okresie zarobiła, czy straciła |
| `Cash & cash equivalents` | Ile masz pieniędzy |
| `Accounts receivable` | Ile są Ci winni klienci |
| `Accounts payable` | Ile wynoszą Twoje długi wobec dostawców |
| Suma pozycji `Equity` | Co zostałoby dla właścicieli, gdyby wszystko sprzedano, a każdy dług spłacono według wartości księgowej |

Dwa sprawdzenia, czy księgi są w porządku:

- Aktywa = Zobowiązania + Kapitał własny. W Managerze jest to zawsze prawdziwe.
- Nie ma wiersza `Suspense`. Jeśli jest, coś pozostało niedokończone: zobacz [Konto „Rachunek zawieszony”](/accountants/suspense/).

Jeśli te słowa są dla Ciebie nowe, przeczytaj [Rachunkowość w dziesięć minut](/concepts/the-big-picture/).

## Każda liczba jest odnośnikiem

Kliknij dowolne saldo, żeby zobaczyć, z czego się składa.

- `Accounts receivable` → lista klientów z saldami → faktury i płatności jednego klienta → dokument.
- Konto kosztów → każda transakcja na nim zaksięgowana.
- `Retained earnings` → zapisy przychodów i kosztów, które się na nie składają.

Przycisk `Transactions` pokazuje listę wszystkich zapisów w firmie.

## Ustawianie okresu

Nowa firma pokazuje wszystko, co kiedykolwiek wprowadzono. W pierwszym roku to wystarcza. Później część z rachunkiem zysków i strat pokazywałaby wszystkie lata zsumowane razem, dlatego ustawia się okres.

1. Na zakładce `Summary` kliknij `Edit` obok tytułu.
2. Zaznacz `Show balances for specified period`.
3. W polu `From` wpisz pierwszy dzień bieżącego roku obrotowego.
4. W polu `To` zostaw dzisiejszą datę albo wybierz inną. Przy dzisiejszej dacie ekran jest zawsze aktualny, a transakcje z datą przyszłą są pomijane, dopóki nie nadejdzie ich dzień.
5. Kliknij `Update`.

Bilans jest wtedy pokazywany na dzień z pola `To`, a rachunek zysków i strat obejmuje okres od daty `From` do daty `To`.

Na początku każdego roku obrotowego wróć tutaj i przesuń datę `From` do przodu. Na tym polega całe rozpoczęcie nowego roku w Managerze: zobacz [Koniec roku](/accountants/year-end/).

::: tip Przenosisz się z innego systemu?
Jeśli wprowadzono stare nieopłacone faktury z datą wcześniejszą niż data rozpoczęcia, ustaw okres od razu. W przeciwnym razie przychód z tych starych faktur będzie wliczony do pokazywanego zysku.
:::

## Inne opcje w formularzu „Edytuj”

| Opcja | Do czego służy |
|---|---|
| `Show balances on cash basis` | Pomija nieopłacone faktury, więc przychody i koszty liczą się w chwili zapłaty. Tylko do wyświetlania. Zobacz [Zysk to nie gotówka](/concepts/profit-vs-cash/) |
| `Show account codes` | Pokazuje kod każdego konta obok jego nazwy |
| `Exclude zero balances` | Ukrywa konta, na których nic nie ma |
| `Groups to collapse` | Pokazuje każdą z wybranych grup jako jeden wiersz, żeby skrócić ekran |

## „Zysk z lat ubiegłych” a zysk netto

Konto `Retained earnings` po lewej stronie zawiera już kwotę `Net profit (loss)` pokazaną po prawej. Zysk należy do właścicieli, więc jest częścią kapitału własnego od chwili, gdy został osiągnięty. W Managerze nie ma kroku, który „przenosi” go na koniec roku.

## „Podsumowanie” to nie raport do wysyłania

To ekran roboczy. Jeśli potrzebujesz sprawozdania do wydrukowania, wysłania e-mailem albo przekazania bankowi, skorzystaj z zakładki `Reports`: zobacz [Sprawozdania finansowe](/reports/financial-statements/).

## Ukrywanie kwot

Dwie małe ikony u góry obszaru roboczego przydają się, gdy ktoś zagląda Ci przez ramię albo gdy udostępniasz ekran: jedna zwija listę zakładek, druga ukrywa kwoty finansowe.

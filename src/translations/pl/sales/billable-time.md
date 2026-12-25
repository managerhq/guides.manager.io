---
title: "Czas rozliczeniowy i koszty do refakturowania"
navTitle: "Czas i koszty do refakturowania"
description: "Na bieżąco rejestruj przepracowane godziny i koszty poniesione w imieniu klienta, a później zafakturuj je w jednym kroku."
sourceHash: "ae06c467bf8b"
---
Jeśli rozliczasz się za godziny albo ponosisz koszty za klienta i potem je na niego przenosisz, potrzebujesz miejsca, w którym te kwoty będą się zbierać do czasu wystawienia faktury. Manager ma takie miejsce dla każdego z tych przypadków.

## Czas rozliczeniowy

### Konfiguracja

Włącz zakładkę `Billable Time` za pomocą opcji `Customize`. Jeśli klient ma swoją zwykłą stawkę godzinową, wpisz ją w danych klienta w `Autofill` → `Billable Time` → `Hourly rate`.

### Rejestrowanie czasu

Otwórz zakładkę `Billable Time` i kliknij `New Billable Time`.

| Pole | Co wpisać |
|---|---|
| `Date` | Dzień, w którym wykonano pracę |
| `Customer` | Dla kogo ją wykonano |
| `Description` | Co zrobiono. Ten tekst trafi do wiersza faktury |
| `Hourly rate` | Wypełniana z danych klienta |
| `Hours`, `Minutes` | Poświęcony czas |
| `Status` | Na początku `Uninvoiced`. Nie zmieniaj go: zrobi to za Ciebie fakturowanie |

Czas rozliczeniowy to zapis pracy, za którą trzeba wystawić fakturę. Nie jest to rejestrator czasu pracy: nie ma godziny rozpoczęcia i zakończenia i nie zasila odcinków wypłaty.

Aby zapisać, kto wykonał pracę albo jakiego była rodzaju, dodaj do czasu rozliczeniowego [pola niestandardowe](/customize/custom-fields/), na przykład nazwisko pracownika albo listę rodzajów usług. Mogą być widoczne jako kolumny na zakładce, gdzie można według nich wyszukiwać i sortować.

### Fakturowanie

1. Otwórz zakładkę `Customers`. Kolumna `Uninvoiced` pokazuje dla każdego klienta wartość czasu, którego jeszcze nie zafakturowano.
2. Kliknij kwotę. Manager wyświetla listę wpisów.
3. Zaznacz te, które chcesz zafakturować, i kliknij `New Sales Invoice`.

Manager tworzy fakturę z wierszem dla każdego wpisu i zmienia status tych wpisów na `Invoiced`. Przy każdym wpisie widać teraz fakturę, na którą trafił.

Jest to zwykła faktura. Zanim ją wyślesz, kliknij `Edit`, aby dodać inne wiersze, zmienić cenę lub udzielić rabatu. Zacznij od listy `Uninvoiced`, a pozostałe wiersze dodaj później: na fakturze nie ma przycisku, którym można by wciągnąć na nią czas.

### Gdy fakturujesz mniej, niż zarejestrowano

| Kiedy | Co zrobić |
|---|---|
| Przed fakturowaniem, gdy nigdy tego nie zafakturujesz | Edytuj wpis i ustaw w polu `Status` wartość `Written-off` |
| Przed fakturowaniem, gdy zafakturujesz część | Edytuj wpis i zmniejsz czas lub stawkę |
| W trakcie fakturowania | Edytuj nową fakturę i obniż cenę albo wpisz w wierszu `Discount` |
| Po zafakturowaniu | [Nota kredytowa](/sales/credit-notes/) z wierszem na konto `Billable time - invoiced` i wybraną fakturą. Jeśli klient po prostu nie jest w stanie zapłacić, odpisz należność: zobacz [Wpisy do księgi](/accountants/journal-entries/) |

### Statusy

| Status | Znaczenie |
|---|---|
| `Uninvoiced` | Zarejestrowany i czeka na zafakturowanie |
| `Invoiced` | Znajduje się na fakturze sprzedaży |
| `Written-off` | Nie zostanie zafakturowany. Edytuj wpis, ustaw status i datę, z którą z niego rezygnujesz |

### Wpływ na księgi

::: accountant
Czas rozliczeniowy jest ujmowany jako przychód w chwili wykonania pracy, a nie w chwili jej zafakturowania.

Gdy rejestrowany jest wpis na 300:

| Konto | Winien | Ma |
|---|--:|--:|
| Płatny czas (aktywa) | 300.00 | |
| Płatny czas - ruch (przychód) | | 300.00 |

Gdy wpis zostaje zafakturowany, ten zapis jest odwracany z datą faktury, a wiersz faktury trafia na stronę Ma konta `Billable time - invoiced`:

| Konto | Winien | Ma |
|---|--:|--:|
| Należności | 300.00 | |
| Płatny czas - fakturowany (przychód) | | 300.00 |
| Płatny czas - ruch (przychód) | 300.00 | |
| Płatny czas (aktywa) | | 300.00 |

Per saldo przychód z obu kroków wynosi 300 i jest ujęty w chwili wykonania pracy. Pozycja `Billable time` w bilansie to Twoja niezafakturowana produkcja w toku. Odpisanie odwraca pierwszy zapis z datą odpisania.

Jeśli zmienisz cenę na fakturze, zmienia się tylko wiersz `Billable time - invoiced`. Odwrócenie zawsze opiewa na zarejestrowane 300. Zafakturuj ten czas za 250, a przychód wyniesie ostatecznie 250: ujęte wcześniej 300, minus odwrócone 300, plus zafakturowane 250.
:::

Prościej mówiąc: niezafakturowany czas jest widoczny jako składnik aktywów na zakładce `Summary` i już liczy się jako przychód.

Raport `Reports` → `Billable Time Summary` podaje sumy według klientów.

## Koszty do refakturowania

Koszt do refakturowania to koszt, który ponosisz za klienta i którym go potem obciążysz: kurier, opłata urzędowa, materiały do jego zlecenia.

### Konfiguracja

Przejdź do `Settings` → `Billable Expenses` i zaznacz pole `Enabled`. Manager dodaje konto `Billable expenses`.

### Rejestrowanie kosztu

Rejestrując płatność, fakturę zakupową lub rozliczenie wydatków na ten koszt, wybierz w wierszu konto `Billable expenses`, a potem wybierz klienta w polu `Customer`.

W tym momencie koszt nie jest Twoim kosztem. Pozostaje w bilansie jako kwota do odzyskania.

To samo możesz zrobić w wierszu wpisu do księgi. [Nota debetowa](/purchases/debit-notes/) od dostawcy dotycząca kosztu, który oznaczono do refakturowania, również trafia na konto `Billable expenses` i na tego samego klienta. Jest widoczna jako ujemna kwota do przeniesienia na klienta.

::: note Podatek od kosztu
- **Podatek, który możesz odliczyć** (VAT lub GST od Twoich zakupów): użyj kodu podatkowego w wierszu zakupu jak zwykle. Podatek trafia na Twoje konto podatku, a do refakturowania pozostaje tylko koszt netto.
- **Podatek, którego nie możesz odliczyć**: nie używaj kodu podatkowego i wpisz pełną cenę. Podatek jest częścią kosztu, który przenosisz na klienta.
:::

### Fakturowanie

Koszt pojawia się w tej samej kolumnie `Uninvoiced` na zakładce `Customers`, obok czasu rozliczeniowego. Kliknij kwotę, zaznacz koszty i kliknij `New Sales Invoice`.

::: accountant
Przy fakturowaniu wiersz faktury trafia na stronę Ma konta `Billable expenses - invoiced` (przychód), a pierwotny koszt zostaje przeniesiony z konta aktywów `Billable expenses` na konto `Billable expenses - cost` (koszt). Rachunek zysków i strat pokazuje wtedy refakturę i jej koszt w osobnych pozycjach.
:::

Jeśli na liście jest ujemna kwota z noty debetowej, zaznacz ją razem z kosztem, którego dotyczy. W przeciwnym razie obciążysz klienta pełnym kosztem, a korekta od dostawcy zostanie u Ciebie.

### Narzut i obniżka

Wiersz faktury ma na początku wartość kosztu. Zmień cenę na fakturze, jeśli doliczasz marżę albo postanawiasz pokryć część kosztu samodzielnie. Zmienia się tylko kwota trafiająca na konto `Billable expenses - invoiced`. Kwota przenoszona na konto `Billable expenses - cost` to zawsze tyle, ile zapłacono, więc różnica między tymi dwoma kontami jest Twoim zyskiem lub stratą na refakturach.

::: example
Zapłacono 350 za materiały dla klienta, a na fakturze obciążasz go kwotą 400. Konto `Billable expenses - invoiced` pokazuje 400, konto `Billable expenses - cost` pokazuje 350, a zysk wynosi 50.
:::

### Koszt, którego nie odzyskasz

| Kiedy | Co zrobić |
|---|---|
| Przed fakturowaniem | Edytuj płatność lub fakturę zakupową i zmień konto w wierszu z `Billable expenses` na zwykłe konto kosztów. Koszt staje się Twoim własnym kosztem |
| W trakcie fakturowania | Obniż cenę albo wpisz w wierszu faktury `Discount`. Rabat 100% oznacza, że koszt pokrywasz w całości |
| Po zafakturowaniu | [Nota kredytowa](/sales/credit-notes/) z wierszem na konto `Billable expenses - invoiced`. Zmniejsza to, co klient jest winien, i zostawia koszt bez zmian. Samego konta `Billable expenses` nie można wybrać na nocie kredytowej |

### Ręczne umieszczanie kosztu na fakturze

Bezpieczną drogą jest lista `Uninvoiced`. Jeśli wpisujesz refakturę na fakturze samodzielnie, wybierz w wierszu konto `Billable expenses - invoiced`. Następnie wskaż Managerowi, którego kosztu ona dotyczy:

- **Koszt był już zarejestrowany.** Edytuj płatność lub fakturę zakupową. W wierszu z kontem `Billable expenses` zmień pole `Invoice` z `Uninvoiced` na tę fakturę sprzedaży.
- **Koszt pojawi się później.** Rejestrując go, wybierz `Billable expenses`, klienta i tę fakturę sprzedaży w polu `Invoice`.

::: warning
Jeśli to pominiesz, koszt pozostanie na koncie `Billable expenses`, jakby wciąż czekał na zafakturowanie. Zarówno Twoje aktywa, jak i zysk będą zawyżone, dopóki go nie powiążesz.
:::

---
title: "Wpływy i płatności"
description: "Zapisuj pieniądze przychodzące i wychodzące. Wszystkie pola formularzy oraz typowe przypadki omówione krok po kroku."
sourceHash: "1afc8d0c0824"
---
**Wpływ** (na ekranach Managera nazywany „Rachunek”) zapisuje pieniądze, które trafiają na konto bankowe lub gotówkowe. **Płatność** zapisuje pieniądze, które z niego wychodzą. Razem obejmują większość tego, co zapisuje mała firma.

Oba formularze są swoim lustrzanym odbiciem, dlatego ten przewodnik opisuje wpływ i zaznacza, czym różni się płatność.

## Zapisywanie wpływu

Otwórz zakładkę `Receipts` i kliknij `New Receipt`.

| Pole | Co wpisać |
|---|---|
| `Date` | Dzień, w którym otrzymano pieniądze |
| `Reference` | Opcjonalnie: numer wpływu albo numer referencyjny z wyciągu bankowego |
| `Paid by` | Kto zapłacił: `Customer`, `Supplier` lub `Other`. Przy `Other` możesz wpisać dowolną nazwę |
| `Received in` | Konto bankowe lub gotówkowe, na które trafiły pieniądze |
| `Cleared` | Tylko dla kont, które mogą mieć oczekujące transakcje. Zobacz [Konta bankowe i gotówkowe](/banking/bank-accounts/) |
| `Description` | Opcjonalne podsumowanie całego wpływu |

Potem wiersze. Każdy wiersz mówi, czego dotyczyła dana część pieniędzy.

| Kolumna | Co wpisać |
|---|---|
| `Item` | Opcjonalnie. Pozycja zapasów lub pozycja nieinwentaryzowana. Wypełnia resztę wiersza |
| `Account` | Czego dotyczyły pieniądze |
| `Description` | Opcjonalne szczegóły |
| `Qty`, `Unit price` | Widoczne, jeśli włączysz te kolumny. W przeciwnym razie jest tylko jedno pole `Amount` |
| `Tax Code` | Widoczne, gdy masz już kody podatkowe |
| `Project`, `Division` | Widoczne, jeśli z nich korzystasz i konto na nie pozwala |

Kliknij `Add line`, aby podzielić jeden wpływ na kilka kont. Na koniec kliknij `Create`.

W **płatności** zamiast `Paid by` jest `Payee`, a zamiast `Received in` jest `Paid from`. Wszystko inne jest takie samo.

## Wybór konta

Konto odpowiada na pytanie: „czego dotyczyły te pieniądze?”.

| Sytuacja | Jakie konto wybrać |
|---|---|
| Sprzedaż gotówkowa | Twoje konto przychodów ze sprzedaży albo wybierz pozycję zapasów |
| Klient płaci fakturę | `Accounts receivable`, potem klient, potem faktura |
| Zapłata faktury dostawcy | `Accounts payable`, potem dostawca, potem faktura |
| Zapłata rachunku, który nigdy nie został wprowadzony jako faktura | Konto kosztów: czynsz, energia elektryczna, paliwo |
| Właściciel wpłaca lub wypłaca pieniądze | `Capital Accounts`, potem właściciel |
| Wypłata wynagrodzenia pracownikowi | `Employee clearing account`, potem pracownik |
| Zakup wyposażenia | `Fixed assets, at cost`, potem środek trwały |
| Zapłata podatku do urzędu | `Tax payable` |
| Otrzymana lub spłacana pożyczka | Konto pożyczki |
| Otrzymane odsetki bankowe, zapłacone opłaty bankowe | Konto przychodów, konto kosztów |

Jeśli nie masz pewności, czy coś w ogóle jest przychodem albo kosztem, przeczytaj [Ani przychód, ani koszt](/concepts/not-income-not-expense/).

Jeśli zostawisz pole `Account` puste, kwota trafi na konto `Suspense`, dopóki nie wrócisz i nie wybierzesz konta.

## Podatek we wpływach i płatnościach

Kwoty we wpływach i płatnościach są traktowane jako **zawierające** podatek, chyba że wskażesz inaczej. Jeśli wpłynęło 110, a kod podatkowy to 10%, wpisz 110, a Manager wyliczy, że 100 to przychód, a 10 to podatek.

Zaznacz `Amounts are tax exclusive`, jeśli wpisywane kwoty są kwotami przed podatkiem.

Na fakturach jest odwrotnie: kwoty nie zawierają podatku, chyba że zaznaczysz `Amounts are tax inclusive`. Zobacz [Podatek w transakcjach](/tax/tax-on-transactions/).

## Opcje pod wierszami

| Opcja | Co robi |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Dodaje te kolumny do wierszy |
| `Amounts are tax exclusive` | Podatek jest doliczany do kwot |
| `Fixed total` | Wpisujesz sumę, która faktycznie przeszła przez bank. Jeśli wiersze sumują się do innej kwoty, różnica trafia na konto `Suspense`. Przydatne, gdy znasz sumę, ale nie masz jeszcze ustalonego podziału |
| `Custom title` | Zmienia nagłówek na drukowanym dokumencie |
| `Footers` | Dodaje tekst na dole drukowanego dokumentu |

## Przykłady krok po kroku

### Sprzedaż gotówkowa

Klient kupuje towar za 55.00, w tym 10% podatku, i płaci gotówką.

- `Received in`: Kasa sklepowa. `Paid by`: `Other`.
- Wiersz: `Account` Sprzedaż, `Tax Code` 10%, kwota 55.00.

Manager zapisuje 50.00 sprzedaży i 5.00 podatku do zapłaty.

Sprzedaż gotówkowa nie musi być opłacona banknotami i monetami. To każda sprzedaż, przy której klient płaci od razu, więc faktura nie jest potrzebna. Sklep z wieloma drobnymi sprzedażami może wprowadzić jeden wpływ na cały dzienny utarg zamiast osobnego wpływu na każdą sprzedaż.

::: note Czego nie obejmuje sprzedaż gotówkowa
Wpływ, który trafia prosto na konto przychodów albo na pozycję, w ogóle nie dotyka konta `Accounts receivable`. Nie wykorzystuje więc nadpłaty, którą klient ma u Ciebie, i nie pojawia się w wyciągu transakcji klienta, nawet jeśli wybierzesz tego klienta w polu `Paid by`. Jeśli potrzebujesz jednego lub drugiego, wystaw fakturę sprzedaży i zapisz wpływ na tę fakturę. To samo dotyczy zakupu od dostawcy zapisanego zwykłą płatnością.
:::

### Klient płaci fakturę

Najszybszy sposób: otwórz fakturę, kliknij `Copy to` → `New Receipt`, wybierz konto bankowe, kliknij `Create`. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/).

### Jedna płatność za kilka rzeczy

Płacisz 1,340 w sklepie z narzędziami: 900 za materiały do zlecenia, 240 za narzędzia i 200 za środki czystości.

- Trzy wiersze, każdy z własnym kontem i kwotą.

Wyciąg bankowy pokazuje jedną wypłatę na 1,340 i tak samo pokazuje ją Manager, a koszty są przy tym poprawnie rozdzielone.

### Zwrot pieniędzy od dostawcy

- `Paid by`: `Supplier`, wybierz dostawcę.
- Wiersz: to samo konto kosztów, na które trafił pierwotny zakup. Zwrot zmniejsza ten koszt.

Jeśli pierwotny zakup był fakturą zakupową z notą debetową, użyj zamiast tego `Accounts payable` i dostawcy. Zobacz [Noty debetowe](/purchases/debit-notes/).

### Płatność, która zostaje odrzucona

Czek klienta wraca bez pokrycia albo bank cofa wpłatę. Zobacz [Płatności odrzucone i cofnięte](/banking/bounced-payments/).

## Listy

Listy na zakładkach `Receipts` i `Payments` pokazują datę, termin rozliczenia transakcji, numer referencyjny, płacącego lub odbiorcę, konto bankowe, opis, użyte konta i kwotę. Użyj `Search`, aby znaleźć transakcję po kwocie, nazwie lub numerze referencyjnym.

Przelewów między kontami nie ma na tych listach. Mają własną zakładkę. Wszystkie trzy rodzaje transakcji pojawiają się razem, gdy klikniesz saldo konta na zakładce `Bank and Cash Accounts`.

## Przenoszenie wielu wierszy na inne konto

`Find & recode`, na dole zakładek `Receipts` i `Payments`, zmienia konto lub kod podatkowy w wielu wierszach naraz.

1. Kliknij `Find & recode`. Manager wyświetli wiersze wpływów (albo wiersze płatności), każdy osobno, dzięki czemu jeden wiersz podzielonej transakcji można zmienić bez ruszania pozostałych.
2. Wpisz tekst w polu wyszukiwania, aby zawęzić listę. Wyszukiwanie obejmuje datę, konto bankowe, opis, konto i kod podatkowy.
3. Zaznacz wiersze, które chcesz zmienić.
4. Na dole wybierz nowe konto w polu `Account`, nowy kod podatkowy albo jedno i drugie. To, co zostawisz puste, pozostaje bez zmian.
5. Kliknij `Bulk Update`.

Wiersze z pozycją nie są wyświetlane, bo o ich koncie decyduje pozycja.

::: example Podział jednego konta przychodów na trzy
Firma cateringowa zapisywała każdą sprzedaż na jednym koncie „Sprzedaż”. Teraz jej właścicielka chce osobno widzieć wesela i imprezy prywatne. Zmienia nazwę konta „Sprzedaż” na „Catering firmowy”, dodaje dwa konta przychodów, odszukuje wpływy z wesel w `Find & recode`, zaznacza je i przenosi na konto „Wesela”. Potem robi to samo dla imprez prywatnych.
:::

To także szybka poprawka, gdy [reguła bankowa](/banking/bank-rules/) skierowała zaimportowane wiersze na niewłaściwe konto albo gdy księgowy na koniec roku uzna, że cała grupa płatności powinna się znaleźć na innym koncie kosztów.

## Wpływy i płatności, których nie wpisujesz

- **Zaimportowane wyciągi bankowe** tworzą wpływy i płatności za Ciebie. Zobacz [Import wyciągów bankowych](/banking/import-bank-statements/).
- **Cykliczne** wpływy i płatności, takie jak czynsz, wystarczy skonfigurować raz. Zobacz [Transakcje cykliczne](/customize/recurring-transactions/).
- **Kopiuj do** na fakturze wypełnia dla niej wpływ lub płatność.

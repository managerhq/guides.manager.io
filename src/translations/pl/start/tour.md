---
title: "Poznaj program"
description: "Części ekranu oraz przyciski, które na każdej zakładce działają tak samo."
sourceHash: "026399421cb0"
---
Manager wygląda tak samo na każdym ekranie. Kto wie, jak działa jedna zakładka, zna je wszystkie.

## Ekran „Firmy”

To pierwszy ekran. Zawiera listę Twoich firm. Kliknij nazwę, aby otworzyć firmę.

U góry:

| Element | Do czego służy |
|---|---|
| `Businesses` | Powrót do listy firm |
| `Users` | Osoby, które mogą się logować (wersja serwerowa i chmurowa) |
| `Extensions` | Dodatki, w tym ustawienia podatkowe dla poszczególnych krajów |
| `Support` | Gdzie szukać pomocy |

Na górnym pasku jest też przełącznik języka i przełącznik trybu ciemnego. W wersji serwerowej i chmurowej widać na nim Twoją nazwę oraz przycisk `Logout`.

## Wewnątrz firmy

| Część ekranu | Co zawiera |
|---|---|
| Lewy górny róg | Nazwa firmy z przyciskiem `Rename` |
| Prawy górny róg | `Backup`, `History`, `Emails` oraz `Attachments`, gdy już jakieś są |
| Lewa strona | Zakładki. Liczba obok zakładki to liczba zapisanych w niej rekordów |
| Pod zakładkami | `Customize`, czyli włączanie i wyłączanie zakładek |
| Prawa strona | Zakładka, w której pracujesz |
| Dół każdego ekranu | Używana wersja Managera, szarą czcionką |

W wierszu nad zakładką, w której pracujesz, znajdują się dwie małe ikony:

| Ikona | Co robi |
|---|---|
| Trzy kreski | Zwija zakładki po lewej do ikon, żeby na małym ekranie zostało więcej miejsca. Wskaż ikonę, aby zobaczyć nazwę zakładki. Kliknij kreski ponownie, aby przywrócić nazwy |
| Maska | Rozmywa kwoty na ekranie `Summary` i na listach, na wypadek gdy ktoś widzi Twój ekran: klient przy ladzie, gość przy biurku. Pojawia się komunikat `Obscure mode is on. Financial figures are concealed.` Wskaż kwotę, aby odczytać tylko ją. Formularze, podglądy i raporty nie są rozmywane |

Oba ustawienia zapamiętuje przeglądarka, nie są one zapisywane w firmie.

## Zakładka to lista

Kliknij zakładkę, na przykład `Customers`, a zobaczysz listę. Każda lista działa tak samo.

| Element | Gdzie | Co robi |
|---|---|---|
| `New Customer`, `New Receipt`, … | U góry po prawej, niebieski | Otwiera pusty formularz do dodania rekordu |
| `Search` | U góry po prawej | Ukrywa wiersze, które nie zawierają wpisanego tekstu |
| `Edit` | Na początku każdego wiersza | Otwiera formularz do zmiany rekordu |
| `View` | Na początku każdego wiersza | Pokazuje gotowy dokument do wydruku lub wysłania e-mailem |
| Nagłówki kolumn | Góra listy | Kliknij, aby posortować |
| Kwoty na niebiesko | Wewnątrz listy | Kliknij, aby zobaczyć, z czego się składają |
| `Edit columns` | U dołu po prawej | Wybór kolumn pokazywanych na liście i ich kolejności |
| `Form Defaults` | U dołu po prawej | Ustawienie wartości, od których mają zaczynać nowe rekordy |
| `Batch Operations` | U dołu po prawej | Tworzenie, zmiana lub usuwanie wielu rekordów naraz |
| `Copy to clipboard` | U dołu po prawej | Kopiuje listę, aby można ją było wkleić do arkusza kalkulacyjnego |

Cztery ostatnie opisano w przewodniku [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

## Formularz tworzy lub zmienia rekord

Formularze mają pola ułożone od góry do dołu i przyciski na dole.

| Przycisk | Co robi |
|---|---|
| `Create` | Zapisuje nowy rekord |
| `Create & add another` | Zapisuje go i otwiera pusty formularz dla następnego |
| `Update` | Zapisuje zmiany w istniejącym rekordzie |
| `Delete` | Usuwa rekord. Manager najpierw pyta `Are you sure?` |

Co warto wiedzieć o formularzach:

- **Pola wyboru odsłaniają kolejne pola.** Wiele funkcji opcjonalnych to pole wyboru. Zaznacz je, a pojawią się pola tej funkcji. Jeśli nie możesz znaleźć pola opisanego w przewodniku, poszukaj pola wyboru o tej nazwie.
- **Pola pojawiają się tylko wtedy, gdy można ich użyć.** Pole `Tax Code` widać dopiero po utworzeniu kodu podatkowego. Pole `Currency` widać dopiero po dodaniu waluty obcej. Pole `Division` widać dopiero po utworzeniu działu.
- **Wiersze.** Dokumenty takie jak faktury mają wiersze. Kliknij `Add line`, aby dodać kolejny.
- **Nie można usunąć czegoś, co jest w użyciu.** Przy próbie usunięcia klienta, który ma faktury, Manager odmawia i wyświetla listę tych faktur.

## Podgląd pokazuje gotowy dokument

Kliknij `View` w wierszu, aby zobaczyć dokument tak, jak zobaczy go klient. Przyciski u góry:

| Przycisk | Co robi |
|---|---|
| `Edit` | Powrót do formularza |
| `Clone` | Rozpoczyna nowy dokument tego samego rodzaju z tą samą treścią |
| `Copy to` | Rozpoczyna na podstawie tego dokumentu dokument innego rodzaju. Na przykład oferta staje się zleceniem sprzedaży, a potem fakturą sprzedaży |
| `Print` | Drukuje go |
| `PDF` | Pobiera go jako plik PDF |
| `Email` | Wysyła go e-mailem jako PDF. Widoczny po skonfigurowaniu [poczty e-mail](/customize/email/) |

Manager pokazuje dokument tak prosty jak to, co w nim wpisano. Kolumna, której nie używa żaden wiersz, jest pomijana: faktura, której wiersze nie mają wypełnionego pola `Qty`, jest drukowana bez kolumn ilości i ceny jednostkowej.

Do każdego rekordu można na ekranie jego podglądu dołączyć pliki, na przykład skan faktury od dostawcy. Mały przycisk `History` u dołu podglądu pokazuje listę wszystkich zmian wprowadzonych w tym rekordzie. Zobacz [Historia](/admin/history-and-updates/).

## Niebieskie liczby to odnośniki

Prawie każdą sumę w Managerze można kliknąć. Na zakładce `Summary` kliknij saldo, aby zobaczyć składające się na nie transakcje. Na zakładce `Customers` kliknij kwotę w kolumnie `Accounts receivable` przy kliencie, aby zobaczyć jego faktury i wpłaty. Nazywa się to przechodzeniem do szczegółów i jest najszybszym sposobem, aby odpowiedzieć na pytanie „skąd się wzięła ta liczba?”.

## Ustawienia

Zakładka `Settings` to zestaw kafelków ułożonych alfabetycznie. Te, których już używasz, są na górze. Te, których jeszcze nie używasz, są wyszarzone i znajdują się pod linią. Niektóre kafelki pojawiają się dopiero po włączeniu zakładki, do której należą: na przykład `Inventory Kits` wymaga zakładki `Inventory Items`. Pełna lista jest w przewodniku [Wszystkie ustawienia](/reference/settings/).

## Gdzie szukać pomocy

- Przeszukaj te przewodniki za pomocą pola u góry tej strony.
- Zapytaj na [forum](https://forum.manager.io).

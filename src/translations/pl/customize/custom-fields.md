---
title: "Pola niestandardowe"
description: "Dodaj do formularzy własne pola: numer zamówienia na fakturach, numer identyfikacji podatkowej u klientów, numer seryjny w wierszach dokumentu."
sourceHash: "5227818c96b7"
---
Formularze Managera zawierają pola potrzebne każdej firmie. Pola niestandardowe pozwalają dodać te, których potrzebuje tylko Twoja.

Przykłady:

- „Numer zamówienia” na fakturach sprzedaży
- „NIP” u klientów i dostawców
- Lista rozwijana „Handlowiec” na fakturach sprzedaży, aby raportować sprzedaż według osób
- „Numer seryjny” w każdym wierszu faktury
- Data „Koniec gwarancji” przy środkach trwałych
- Zdjęcie produktu przy pozycjach zapasów

## Tworzenie pola niestandardowego

Przejdź do `Settings` → `Custom Fields`. Pola są pogrupowane według rodzaju:

| Rodzaj | Co przechowuje | Przykład |
|---|---|---|
| `Text Custom Fields` | Jeden wiersz tekstu, akapit albo wybór z listy rozwijanej | Numer zamówienia, uwagi, handlowiec |
| `Number Custom Fields` | Liczbę | Waga, godziny |
| `Date Custom Fields` | Datę | Koniec gwarancji |
| `Checkbox Custom Fields` | Tak lub nie | „Otrzymano podpisaną umowę” |
| `Multiple Value Custom Fields` | Kilka pozycji wybranych z listy | Tagi |
| `Image Custom Fields` | Obraz | Zdjęcie produktu, podpis |

Otwórz wybrany rodzaj i kliknij `New Custom Field`.

| Ustawienie | Do czego służy |
|---|---|
| `Name` | Etykieta pola w formularzu |
| `Placement` | Formularze, w których pole się pojawia. Jedno pole można umieścić w kilku: pole „NIP” zarówno u klientów, jak i u dostawców |
| `Position` | Liczba. Pola z niższymi liczbami są wyświetlane wcześniej |
| `Description` | Tekst pomocy wyświetlany pod polem |
| `Show custom field on printed documents` | Drukuje pole na dokumencie |
| `Show at the top of printed documents` | Drukuje je u góry dokumentu zamiast na dole |
| `Exclude from copying or cloning` | Wartość nie jest przenoszona, gdy dokument jest duplikowany lub kopiowany do dokumentu innego rodzaju |
| `Inactive` | Ukrywa pole bez utraty wprowadzonych już wartości |

W polach tekstowych można też wybrać typ (jeden wiersz, akapit, lista rozwijana), a dla listy rozwijanej podać opcje, każdą w osobnym wierszu.

## Gdzie można umieszczać pola

W informacjach o firmie; na kontach bankowych, u klientów, dostawców i pracowników, przy pozycjach zapasów, pozycjach nieinwentaryzowanych, środkach trwałych i wartościach niematerialnych i prawnych, kontach kapitałowych i kontach specjalnych, kodach podatkowych i folderach; a także na prawie każdym rodzaju dokumentu.

W ofertach, zleceniach i fakturach sprzedaży, notach kredytowych, listach przewozowych, notach debetowych, odbiorach towaru i przeniesieniach zapasów pole można umieścić albo na dokumencie jako całości, albo w **każdym wierszu**.

## Co można zrobić z polem niestandardowym

| Zastosowanie | Jak |
|---|---|
| Pokazać je jako kolumnę na liście | `Edit columns` na zakładce |
| Wyszukiwać według niego | Pole `Search` przeszukuje także to pole |
| Filtrować i sumować według niego | [Zapytanie zaawansowane](/reports/custom-reports/) |
| Drukować je na dokumentach | `Show custom field on printed documents` albo umieszczenie go w [stopce lub motywie](/customize/themes-and-footers/) |
| Nadać mu wartość domyślną | `Form Defaults` na zakładce |
| Raportować sprzedaż według niego | `Reports` → `Sales Invoice Totals by Custom Field` |
| Wypełnić je w wielu rekordach naraz | `Batch Update`: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/) |

## Pola niestandardowe klienta trafiają na jego dokumenty

Pole u klienta, na przykład jego numer identyfikacji podatkowej, można drukować na jego fakturach za pomocą stopki lub motywu, więc wpisujesz je tylko raz.

## Pola liczbowe w wierszach

Niestandardowe pole liczbowe umieszczone w wierszach pokazuje na wydrukowanym dokumencie sumę u dołu kolumny. Jeśli suma nie ma sensu, jak w przypadku pola „Szerokość”, zaznacz przy tym polu `Hide total amount`.

## Pole niestandardowe, projekt, dział czy konto?

| Chcesz | Użyj |
|---|---|
| Zapisać dodatkowe informacje i ewentualnie filtrować według nich | Pola niestandardowego |
| Zobaczyć zysk ze zlecenia | [Projektu](/accountants/divisions-and-projects/) |
| Zobaczyć rachunek zysków i strat oraz bilans oddziału | [Działu](/accountants/divisions-and-projects/) |
| Zobaczyć sumę w sprawozdaniach finansowych | Konta |

## Starsze firmy

Firmy utworzone dawno temu mogą mieć swoje pola w `Settings` → `Obsolete Features` → `Classic Custom Fields`. Nowe pola należy tworzyć w `Custom Fields`.

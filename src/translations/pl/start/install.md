---
title: "Zainstaluj Managera i utwórz firmę"
navTitle: "Instalacja i tworzenie firmy"
description: "Pobierz wersję desktopową, zainstaluj ją, utwórz pierwszą firmę i wpisz jej dane."
sourceHash: "33e4dbfb909d"
---
Ten przewodnik opiera się na bezpłatnej wersji desktopowej. Jeśli korzystasz z wersji w chmurze lub serwerowej, przejdź od razu do części [Utwórz firmę](#create-a-business): od tego miejsca wszystko wygląda tak samo.

## Pobierz i zainstaluj

1. Wejdź na stronę [www.manager.io/download](https://www.manager.io/download/).
2. Pobierz plik odpowiedni dla swojego komputera i otwórz go.

| System | Wymagania | Plik |
|---|---|---|
| Windows | Windows 10 (64-bitowy) lub nowszy | `Manager-x64.appx` |
| macOS | macOS 12 lub nowszy | `Manager-arm64.dmg` dla Apple Silicon, `Manager-x64.dmg` dla Intela |
| Linux | Ubuntu 20.04, Fedora 38 lub nowsze (64-bitowe) | `Manager-x86_64.AppImage` |

Do korzystania z programu nie trzeba konta, klucza licencyjnego ani połączenia z internetem.

## Utwórz firmę

Po uruchomieniu Managera widać ekran `Businesses`. Zawiera on listę wszystkich firm prowadzonych w Managerze. Za pierwszym razem jest pusty.

1. Kliknij `Add Business`, a następnie `Create New Business`.
2. Wpisz nazwę w polu `Business Name`.
3. Kliknij `Create New Business`.

Manager otwiera nową firmę. Po lewej stronie ma ona cztery zakładki: `Summary`, `Journal Entries`, `Reports` i `Settings`.

::: tip Jedna firma czy kilka?
„Firma” w Managerze to jeden komplet ksiąg. Jeśli prowadzisz dwa odrębne podmioty prawne, utwórz dwie firmy. Jeśli prowadzisz jeden podmiot z kilkoma oddziałami lub rodzajami działalności, utwórz jedną firmę i korzystaj z [działów](/accountants/divisions-and-projects/).
:::

## Wpisz dane firmy

1. Przejdź do zakładki `Settings`.
2. Kliknij `Business Details`.
3. Wpisz nazwę i adres. Są one drukowane u góry faktur i innych dokumentów.
4. Aby dodać logo, użyj pola `Image`.
5. Kliknij `Update`.

`Address` to jedno pole, drukowane dokładnie tak, jak je wypełnisz. Wpisz w nim wszystko, czego klienci potrzebują: adres pocztowy, numer telefonu, adres e-mail. Można tam też umieścić numer identyfikacji podatkowej lub numer rejestrowy firmy albo wpisać go w [polu niestandardowym](/customize/custom-fields/) umieszczonym na formularzu `Business Details`.

::: note Dwie nazwy
Firma ma dwie nazwy. Nazwa podana przy jej tworzeniu jest nazwą jej pliku i to ją pokazuje ekran `Businesses`. Natomiast `Business Name` na formularzu `Business Details` to nazwa drukowana na fakturach i raportach. Mogą się różnić: krótka nazwa na liście, pełna nazwa handlowa na dokumentach. Jeśli pole `Business Name` pozostanie puste, na dokumentach pojawi się pierwsza nazwa.
:::

## Ustaw walutę i formaty

Nadal na zakładce `Settings`:

- `Currencies` → `Base Currency`: wpisz kod (na przykład USD), nazwę i symbol. Waluta podstawowa to waluta, w której sporządzane są raporty. Ustaw ją, zanim wprowadzisz transakcje.
- `Date & Number Format`: wybierz sposób wyświetlania dat, godzin i liczb oraz dzień, od którego zaczyna się tydzień w kalendarzu służącym do wybierania dat. Te formaty należą do tej firmy. Inna firma może używać innych.

Jeśli prowadzisz rozliczenia w więcej niż jednej walucie, przeczytaj później [Jak działa wielowalutowość](/currencies/how-it-works/). Na razie nie jest to potrzebne.

## Dane zapisują się w trakcie pracy

Nie ma przycisku „Zapisz” dla całej firmy. Każde kliknięcie `Create` lub `Update` na formularzu zapisuje zmianę na dysku.

Każda firma to jeden plik o nazwie takiej jak nazwa firmy, z rozszerzeniem `.manager`. W wersji desktopowej pliki te znajdują się w folderze `Manager.io` w folderze Dokumenty. Aby były bezpieczne, rób kopie zapasowe: zobacz [Kopia zapasowa i jej przywracanie](/admin/backup/).

## Co dalej

- [Poznaj program](/start/tour/)
- [Wybierz zakładki](/start/tabs/)
- [Pierwsze transakcje](/start/first-transactions/)
- [Ćwicz w firmie testowej](/start/practice-business/)

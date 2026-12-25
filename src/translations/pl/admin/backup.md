---
title: "Kopia zapasowa i jej przywracanie"
description: "Zrób kopię firmy, którą można przywrócić po pomyłce, awarii komputera albo kradzieży. Jak często ją robić, gdzie ją trzymać i jak odzyskać z niej dane."
sourceHash: "2274e2bbb696"
---
Kopia zapasowa to kopia jednej firmy w jednym pliku. Dzięki niej odzyskasz księgi po awarii dysku, kradzieży laptopa albo pomyłce, której nie da się cofnąć. Bez niej możesz stracić wszystko.

W wersji desktopowej i serwerowej **za kopie zapasowe odpowiadasz Ty**. Nic nie robi ich za Ciebie.

## Zrób kopię zapasową

1. Otwórz firmę.
2. Kliknij `Backup` w prawym górnym rogu.
3. Wybierz opcje:

| Opcja | Co robi |
|---|---|
| `Timestamp` | Dodaje dzisiejszą datę do nazwy pliku, na przykład `Northwind (2026-03-31).manager`. Zaznacz ją, żeby kopie nie nadpisywały się nawzajem |
| `Attachments` | Dołącza pliki załączone do rekordów. Kopia jest wtedy plikiem `.tar`, który zawiera firmę i jej załączniki |

4. Zapisz plik.

Kopia zapasowa obejmuje jedną firmę. Jeśli prowadzisz kilka firm, zrób kopię każdej z nich.

::: warning Załączniki są osobno
Plik `.manager` zawiera wszystkie dane księgowe: transakcje, ustawienia, historię i rejestr wysłanych e-maili. **Nie** zawiera załączonych plików, takich jak zeskanowane faktury od dostawców. Jeśli korzystasz z załączników, zaznacz opcję `Attachments`, bo inaczej nie będzie ich w kopii.
:::

## Gdzie trzymać kopie zapasowe

Kopia na tym samym dysku co oryginał chroni przed pomyłkami, ale nie przed utratą komputera. Trzymaj kopie także gdzie indziej:

- na dysku zewnętrznym, który potem odłączasz,
- w usłudze przechowywania danych w chmurze,
- na innym komputerze.

Przechowuj więcej niż jedną. Jeśli coś poszło źle trzy tygodnie temu, a zauważasz to dopiero dziś, wczorajsza kopia ma ten sam błąd.

## Jak często

Sprawdzian jest prosty: rób kopie na tyle często, żeby w razie potrzeby chcieć i móc wprowadzić ponownie wszystko, co zostało zapisane od ostatniej kopii.

| Sytuacja | Kopia zapasowa |
|---|---|
| Codzienna praca | W każdym dniu, w którym wprowadzasz dane, a przynajmniej raz w tygodniu |
| Przed operacją zbiorczą lub importem wyciągu bankowego | Za każdym razem |
| Przed aktualizacją Managera | Za każdym razem |
| Po zamknięciu miesiąca lub roku | Zachowaj tę kopię na stałe |

Prosty nawyk: zaznacz `Timestamp` i na koniec każdego dnia pracy zapisuj kopię w folderze, który synchronizuje Twoja usługa przechowywania danych w chmurze.

## Przywróć kopię zapasową

Przywrócenie polega na zaimportowaniu kopii jako firmy.

1. Przejdź do ekranu `Businesses`.
2. Kliknij `Add Business` → `Import Business`.
3. Wybierz plik kopii: plik `.manager` albo plik `.tar`, jeśli kopia zawiera załączniki.
4. Kliknij `Import Business`.

Import **nigdy nie nadpisuje** istniejącej firmy. Jeśli firma o tej samej nazwie już istnieje, zaimportowana zostaje dodana z numerem po nazwie, na przykład „Northwind(1)”. Sprawdź, czy to ta, o którą chodzi, a potem usuń starą i zmień nazwę nowej.

Zaimportowana firma dostaje nazwę pliku. Kopia zrobiona z opcją `Timestamp` pojawia się więc z datą w nazwie, na przykład „Northwind (2026-03-31)”, dzięki czemu wiadomo, która to kopia. Aby pozbyć się daty, zmień nazwę pliku przed importem albo użyj potem przycisku `Rename`. Nie ma to wpływu na nazwę drukowaną na dokumentach: jest nią `Business Name` w `Settings` → `Business Details`.

Zanim zaczniesz polegać na zaimportowanej firmie, otwórz ją i obejrzyj ekran `Summary`. Następnie dopilnuj, żeby w użyciu była tylko jedna kopia. Dwie firmy o prawie takiej samej nazwie aż się proszą o wpisy w niewłaściwej.

Przećwicz przywracanie raz, zanim będzie naprawdę potrzebne.

Kopii zrobionej w nowszej wersji Managera nie da się otworzyć w starszej. Najpierw zaktualizuj Managera.

## Cofanie bez kopii zapasowej

Przy pojedynczej pomyłce kopia może w ogóle nie być potrzebna:

- **Popraw lub usuń** błędną transakcję. Raporty skorygują się same.
- **Historia**, w prawym górnym rogu firmy, wymienia każdą zmianę wraz z tym, kto i kiedy ją wprowadził, i pokazuje, jak rekord wyglądał wcześniej. Zobacz [Historia, aktualizacje i konserwacja](/admin/history-and-updates/).
- **Usunięta firma** nie jest kasowana. Trafia do kosza, z którego można ją przywrócić.

## Usuwanie firmy

Na ekranie `Businesses` kliknij `Remove Business`, wybierz firmę i potwierdź. Firma trafia do kosza.

Kliknij ikonę kosza, żeby zobaczyć usunięte firmy. Stamtąd możesz użyć polecenia `Restore Business`. Trwałe usunięcie jest możliwe dopiero wtedy, gdy firma jest w koszu dłużej niż 30 dni.

## Wersja w chmurze

W wersji w chmurze kopie zapasowe robi za Ciebie usługa. Nadal możesz pobrać własną kopię przyciskiem `Backup` i warto to robić na koniec każdego roku.

## Wersja desktopowa: automatyczna kopia poza komputerem

Wersja desktopowa trzyma wszystkie firmy w jednym folderze danych. Jeśli przeniesiesz ten folder do folderu synchronizowanego przez usługę przechowywania danych w chmurze, każda zmiana będzie automatycznie kopiowana poza Twój komputer: zobacz [Przenoszenie firmy](/admin/moving-data/). To przydatny dodatek, ale nie zastępuje datowanych kopii zapasowych, bo pomyłka też zostaje zsynchronizowana.

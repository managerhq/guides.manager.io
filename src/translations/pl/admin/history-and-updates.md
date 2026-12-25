---
title: "Historia, aktualizacje i konserwacja"
navTitle: "Historia i aktualizacje"
description: "Sprawdź, kto, co i kiedy zmienił, dbaj o aktualność Managera i dowiedz się, co oznaczają numery wersji."
sourceHash: "0a3f02673854"
---
## Historia

Manager rejestruje każdą zmianę wprowadzoną w firmie: każdy utworzony, zmieniony lub usunięty rekord.

Otwórz firmę i kliknij `History` w prawym górnym rogu. Potrzebny jest pełny dostęp do firmy.

| Kolumna | Pokazuje |
|---|---|
| `Timestamp` | Kiedy |
| `User` | Kto. W wersji desktopowej jest jeden użytkownik |
| `Description` | Który rekord |
| `Action` | Utworzenie, aktualizacja lub usunięcie |

Listę można filtrować według użytkownika, rodzaju rekordu lub akcji. Kliknij `View` w wierszu, żeby zobaczyć wartości rekordu przed zmianą i po niej; stare wartości są przekreślone.

Aby zobaczyć historię tylko jednego rekordu, otwórz go przyciskiem `View` i kliknij mały przycisk `History` na dole ekranu. Bez szukania odpowiada on na pytanie: „kiedy utworzono tę fakturę i kto ją od tamtej pory zmieniał?”.

Wysłanie e-maila nie jest zmianą w księgach, więc nie ma go na ekranie `History`. Wysłane e-maile mają własną listę: zobacz niżej.

Zastosowania:

- **Coś się zmieniło i nie wiesz dlaczego.** Znajdź rekord na ekranie `History` i sprawdź, kto go zmienił i jak wyglądał wcześniej.
- **Coś zostało usunięte.** `History` pokazuje, co rekord zawierał, więc możesz wprowadzić go ponownie.
- **Zmianę trzeba cofnąć.** Przycisk `Undo` na dole strony historii przywraca poprzednie wartości zmian, które ta strona pokazuje. Jeśli jedna akcja zmieniła kilka rekordów, są one przywracane razem. Samego cofnięcia nie da się cofnąć, więc najpierw przeczytaj, co wymienia strona.
- **Przegląd.** Właściciel lub księgowy może przejrzeć, co wprowadzono od jego ostatniej wizyty.

::: warning Zanim cofniesz
- `Undo` nie ogranicza się do ostatniej zmiany. Możesz cofnąć dowolny wpis z listy, w dowolnej kolejności.
- Działa tylko wtedy, gdy rekord jest nadal w takim stanie, w jakim zostawiła go ta zmiana. Jeśli rekord został potem zmieniony ponownie, nic się nie dzieje: cofnij najpierw późniejszą zmianę albo popraw rekord ręcznie.
- Cofnięty wpis znika z ekranu `History`.
- Rekordy odwołują się do siebie nawzajem. Cofnięcie utworzenia środka trwałego wpływa na przykład na fakturę zakupową, którą go kupiono. Gdy od przywracanego rekordu zależą inne rekordy, zrób najpierw [kopię zapasową](/admin/backup/).
:::

Historia jest częścią pliku firmy, więc przenosi się razem z kopiami zapasowymi.

## E-maile i załączniki

Obok przycisku `History`:

- `Emails` to lista wszystkich e-maili wysłanych z firmy wraz z ich statusem.
- `Attachments` to lista wszystkich plików załączonych do dowolnego rekordu; pojawia się, gdy istnieje co najmniej jeden.

## Aktualizowanie Managera

Manager jest stale ulepszany, a nowe wersje wychodzą często. Nie potrzebujesz każdej. Aktualizuj, gdy wydanie zawiera coś, na czym Ci zależy, albo co miesiąc lub dwa, żeby być na bieżąco.

### Numery wersji

Numer wersji to data i numer kompilacji: `26.5.15.3605` to wersja wydana 15 maja 2026 r. Lista wydań, z opisem zmian w każdym z nich, jest na stronie [www.manager.io/releases](https://www.manager.io/releases/).

Wersja, z której korzystasz, jest wyświetlana szarą czcionką na dole każdego ekranu. W wersji desktopowej znajdziesz ją też w menu `Help` → `About`. Podaj ją, gdy prosisz o pomoc.

### Wersja desktopowa

1. Zrób [kopię zapasową](/admin/backup/) każdej firmy.
2. Pobierz aktualną wersję ze strony [www.manager.io/download](https://www.manager.io/download/).
3. Zainstaluj ją na starej. Niczego wcześniej nie odinstalowuj. W systemie macOS przeciągnij nowego Managera do folderu Aplikacje i pozwól mu zastąpić starą kopię.

Instalacja nie rusza Twoich danych. Każda firma jest automatycznie aktualizowana przy pierwszym otwarciu.

### Wersja serwerowa

Zobacz [Wersja serwerowa](/admin/server-edition/).

### Wersja w chmurze

Zawsze działa w najnowszej wersji. Nie trzeba nic robić.

::: warning Nie można wrócić
Gdy nowsza wersja otworzy firmę, starsza już jej nie otworzy. Ma to znaczenie, gdy w grę wchodzą dwa komputery: jeśli Twój księgowy zaktualizuje program i odeśle Ci firmę, Ty też musisz zaktualizować program, zanim ją zaimportujesz. Wersja w chmurze zawsze działa w najnowszej wersji, więc zaktualizuj wersję desktopową, zanim zaimportujesz kopię zapasową pobraną z chmury.

Jeśli kiedykolwiek trzeba będzie wrócić do starszej wersji, jedynym sposobem jest przywrócenie kopii zapasowej zrobionej przed aktualizacją.
:::

## Język i wygląd

- Przełącznik języka na górnym pasku zmienia dla Ciebie język ekranów Managera. Nie zmienia Twoich danych ani tego, co jest drukowane Twoimi własnymi słowami. Manager jest dostępny w około siedemdziesięciu językach.
- Obok niego jest przełącznik trybu ciemnego.

### Co zmiana języka tłumaczy, a czego nie

Manager tłumaczy własne słowa: nazwy zakładek, etykiety pól, przyciski, tytuły raportów i nazwy wbudowanych kont. Nie tłumaczy niczego, co wpisujesz samodzielnie: utworzonych przez Ciebie kont i grup, nazw pozycji, opisów, nazw pól niestandardowych, stopek.

Wbudowane etykiety na drukowanych dokumentach są w języku, w którym w danej chwili pracujesz. Aby przygotować fakturę po francusku dla jednego klienta, przełącz język na francuski, otwórz fakturę i wydrukuj ją lub wyślij e-mailem, a potem wróć do swojego języka.

Jeśli pracujesz w dwóch językach:

- Własne konta nazywaj w obu, na przykład „Donaciones | Donations”. Wbudowane konta są tłumaczone za Ciebie.
- Opisy, warunki płatności i stopki pisz w języku osoby, która będzie czytać dokument.
- Przełączaj się między językami i obejrzyj dokumenty w każdym z nich, zanim cokolwiek wyślesz.

W językach arabskim, malediwskim, hebrajskim, kurdyjskim, paszto, perskim i urdu cały ekran, a także Twoje dokumenty, biegną od prawej do lewej.

## Odzyskiwanie miejsca na dysku

Na ekranie `Businesses` przy każdej firmie widać rozmiar jej pliku. Kliknij rozmiar, żeby przejść do funkcji `Vacuum`, która przebudowuje plik i zwalnia miejsce pozostałe po usuniętych rekordach. Rzadko jest potrzebna.

## Data zablokowania

Jak zabezpieczyć zamknięte okresy przed zmianami, opisuje przewodnik [Data zablokowania](/accountants/lock-date/).

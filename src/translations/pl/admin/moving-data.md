---
title: "Przenoszenie firmy i miejsce przechowywania danych"
navTitle: "Przenoszenie firmy"
description: "Gdzie Manager przechowuje dane, jak przenieść firmę na inny komputer lub do innej wersji programu i jak udostępnić ją księgowemu."
sourceHash: "5a6219c20207"
---
## Gdzie są Twoje dane

Każda firma to jeden plik z rozszerzeniem `.manager`, nazwany tak jak firma. Wszystkie wersje programu używają tego samego formatu.

W wersji desktopowej i serwerowej pliki znajdują się w **folderze danych**. Domyślnie jest to folder o nazwie `Manager.io` w Twoim folderze Dokumenty.

| W folderze danych | Zawiera |
|---|---|
| ``Businesses`` | Po jednym pliku `.manager` na każdą firmę |
| ``Blobs``, ``Packs`` | Zawartość załączników |
| ``Trash`` | Usunięte przez Ciebie firmy |
| ``Users`` | Konta użytkowników (wersja serwerowa) |

Ekran `Businesses` przy każdym otwarciu pokazuje listę plików `.manager`, które znajdzie w folderze ``Businesses``. W samym programie nie jest przechowywane nic, co dotyczy Twoich ksiąg.

Instalacje z wcześniejszych wersji mogą trzymać dane w systemowym folderze danych aplikacji. Manager nadal korzysta z tego folderu, jeśli znajdzie tam Twoje firmy.

### Zmiana folderu danych (wersja desktopowa)

Użyj menu: `File` → `Change Data Folder...`. Wybierz folder i uruchom Managera ponownie. `File` → `Reset Data Folder` przywraca folder domyślny.

Zmiana folderu nie przenosi plików. Zawartość starego folderu skopiuj do nowego samodzielnie, przy zamkniętym Managerze.

Powody takiej zmiany: umieszczenie danych na innym dysku albo w folderze synchronizowanym przez usługę przechowywania danych w chmurze.

::: warning Jeden komputer naraz
Synchronizacja folderu danych daje Ci kopię w innym miejscu. Nie robi z Managera programu dla wielu użytkowników. Nigdy nie otwieraj tej samej firmy na dwóch komputerach jednocześnie: powstaną kopie pozostające ze sobą w konflikcie. Gdy kilka osób ma pracować w tym samym czasie, użyj wersji serwerowej lub wersji w chmurze.
:::

## Przenieś firmę na inny komputer

1. Na starym komputerze: otwórz firmę, kliknij `Backup`, zaznacz `Attachments`, jeśli z nich korzystasz, i zapisz plik.
2. Przenieś plik na nowy komputer.
3. Na nowym komputerze: zainstaluj Managera, następnie kliknij `Add Business` → `Import Business` i wybierz plik.

Działa to między systemami Windows, macOS i Linux.

Manager na nowym komputerze musi być w tej samej lub nowszej wersji. W razie wątpliwości najpierw zainstaluj tam najnowszą wersję.

## Przenoszenie między wersjami programu

Te same dwa kroki przenoszą firmę między wersją desktopową, serwerową i wersją w chmurze, w dowolnym kierunku:

1. `Backup` tam, gdzie firma jest teraz.
2. `Add Business` → `Import Business` tam, dokąd ma trafić.

| Skąd → dokąd | Uwagi |
|---|---|
| Wersja desktopowa → chmura lub serwer | Potem dodaj użytkowników dla swojego zespołu. Przestań używać kopii w wersji desktopowej albo ją usuń, żeby nikt nie wprowadzał danych w niewłaściwym miejscu |
| Chmura lub serwer → wersja desktopowa | Konta użytkowników nie są częścią pliku firmy, a w wersji desktopowej nie ma logowania |
| Serwer → chmura albo jeden serwer → drugi | Konta użytkowników się nie przenoszą: utwórz je ponownie. Uprawnienia ustawione dla każdej nazwy użytkownika są zapisane w firmie, więc zaczynają obowiązywać ponownie, gdy tylko użytkownik o tej samej nazwie dostanie firmę |

## Współpraca z księgowym

| Układ | Jak |
|---|---|
| Oboje korzystacie z wersji desktopowej | Wyślij kopię zapasową. Księgowy ją importuje, pracuje i odsyła kopię zapasową, którą Ty importujesz. **W tym czasie dane może wprowadzać tylko jedno z was**, bo dwóch kopii nie da się scalić |
| Korzystasz z chmury lub serwera | Dodaj księgowego jako użytkownika. Oboje pracujecie w tej samej firmie, jeśli chcecie, to nawet w tym samym czasie |
| Księgowy ma tylko przejrzeć dane | Wyślij kopię zapasową. Księgowy importuje ją, żeby ją przejrzeć, i przesyła Ci listę zmian do wprowadzenia |

Księgowego, który zna Managera, znajdziesz w katalogu na stronie [www.manager.io](https://www.manager.io/accountants/).

## Skopiuj firmę

Aby wypróbować coś ryzykownego albo założyć nową firmę z taką samą konfiguracją jak istniejąca:

1. Zrób kopię zapasową.
2. Zaimportuj ją. Pojawi się jako druga firma z numerem po nazwie.
3. Zmień jej nazwę: otwórz ją i kliknij `Rename` obok nazwy u góry.

W sekcji `Extensions` jest też narzędzie do kopiowania konfiguracji, bez transakcji, z jednej firmy do drugiej.

## Zmień nazwę firmy

Otwórz firmę i kliknij `Rename` obok jej nazwy. Zmienia się też nazwa pliku na dysku.

Zmienia to nazwę tylko na liście `Businesses`. Nazwa drukowana na fakturach i raportach to `Business Name` w `Settings` → `Business Details` i tam się ją zmienia. Żadna z tych zmian nie narusza danych księgowych ani wcześniej zrobionych kopii zapasowych.

## Plik, który nie chce się otworzyć

| Komunikat | Znaczenie | Co zrobić |
|---|---|---|
| Nowsza wersja wymagana | Plik został ostatnio zapisany przez nowszego Managera niż ten, którego używasz | Zaktualizuj Managera |
| Uszkodzona baza danych | Plik jest uszkodzony, zwykle wskutek problemu z dyskiem albo przerwanej synchronizacji | Przywróć najnowszą kopię zapasową. Komunikat objaśnia też procedurę odzyskiwania dla użytkowników technicznych |

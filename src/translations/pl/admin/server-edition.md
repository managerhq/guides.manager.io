---
title: "Wersja serwerowa"
description: "Uruchom Managera na własnym komputerze, żeby cały zespół mógł z niego korzystać w przeglądarce. Instalacja, opcje i utrzymanie."
sourceHash: "6dc7d03bb100"
---
Wersja serwerowa to Manager działający jako prywatna witryna na komputerze, nad którym masz kontrolę. Każda osoba z zespołu otwiera go w przeglądarce internetowej i wszyscy pracują w tych samych firmach w tym samym czasie.

Jeśli nie chcesz samodzielnie utrzymywać serwera, [wersja w chmurze](https://www.manager.cloud) to to samo, tylko hostowane za Ciebie.

## Czego potrzebujesz

- Komputera, który jest włączony zawsze wtedy, gdy ktoś potrzebuje dostępu: z systemem Windows, macOS lub Linux.
- Przeglądarki internetowej na urządzeniu każdej osoby.

Nie jest potrzebna baza danych ani żadne inne oprogramowanie.

## Instalacja i uruchomienie

1. Pobierz wersję serwerową dla swojego systemu ze strony [www.manager.io](https://www.manager.io/server-edition/) i rozpakuj ją.
2. Uruchom ją:
   - Windows: kliknij dwukrotnie `ManagerServer.exe`.
   - macOS lub Linux: uruchom `./ManagerServer` w terminalu.
3. Pojawi się okno informujące, że serwer działa. Zostaw je otwarte. Zamknięcie okna zatrzymuje serwer.
4. Na tym samym komputerze otwórz przeglądarkę i przejdź pod adres `http://localhost:5000`.

Za pierwszym razem nazwa użytkownika `administrator` jest już wpisana, a Ty wybierasz dla niej hasło.

## Pozwól innym się połączyć

Inne osoby w Twojej sieci otwierają adres złożony z `http://`, nazwy lub adresu komputera z serwerem oraz `:5000`, na przykład `http://office-pc:5000`.

- W zaporze sieciowej komputera z serwerem zezwól na połączenia przychodzące na ten port.
- Utwórz użytkownika dla każdej osoby: zobacz [Użytkownicy i uprawnienia](/admin/users-and-permissions/).

## Opcje

Uruchom serwer z opcjami, żeby zmienić sposób jego działania.

| Opcja | Co robi | Przykład |
|---|---|---|
| `--urls` | Ustawia adres i port, na których serwer nasłuchuje | `--urls http://*:8080` |
| `--path` | Ustawia folder danych | `--path /srv/manager-data` |
| `--smtp` | Pozwala użytkownikom resetować zapomniane hasła przez e-mail | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

Dostępny jest obraz kontenera.

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

Dane są w katalogu `/data` wewnątrz kontenera: trzymaj je na woluminie, jak wyżej, żeby przetrwały aktualizacje. Wewnątrz kontenera serwer nasłuchuje na porcie 8080.

## Dostęp spoza biura

Manager sam nie szyfruje połączenia. Zanim udostępnisz go z internetu, umieść go za odwrotnym serwerem proxy (reverse proxy), który zapewnia HTTPS, albo łącz się z nim przez VPN. Jeśli to zdanie nic Ci nie mówi, wybierz wersję w chmurze: błąd w tym miejscu wystawia Twoje księgi na widok publiczny.

Włącz też uwierzytelnianie wieloskładnikowe dla każdego użytkownika.

## Gdzie są dane

W folderze danych, którego ścieżkę serwer wypisuje przy uruchomieniu. Domyślnie jest to folder `Manager.io` w folderze Dokumenty konta, na którym działa serwer. Co jest w środku, opisuje przewodnik [Przenoszenie firmy](/admin/moving-data/).

## Kopia zapasowa

Regularnie rób kopię **całego folderu danych**: firm, załączników i użytkowników. Kopiuj go na inny komputer albo do chmury. Kopie pojedynczych firm można też robić z przeglądarki przyciskiem `Backup`. Zobacz [Kopia zapasowa i jej przywracanie](/admin/backup/).

## Aktualizacja

1. Zrób kopię zapasową folderu danych.
2. Zatrzymaj serwer.
3. Zastąp pliki programu nową wersją. W przypadku Dockera pobierz nowy obraz i utwórz kontener na nowo.
4. Uruchom serwer.

Folder danych jest oddzielony od programu i pozostaje nietknięty. Firmy są aktualizowane przy pierwszym otwarciu. Potem nie można już wrócić do starszej wersji i właśnie dlatego najpierw robi się kopię zapasową.

## Zapomniane hasło administratora

1. Zatrzymaj serwer.
2. W folderze danych otwórz folder ``Users`` i usuń plik o nazwie `administrator`.
3. Uruchom serwer. Program poprosi o utworzenie nowego hasła administratora.

Serwer wypisuje tę procedurę przy każdym uruchomieniu.

## Przejście z wersji desktopowej na serwerową

Dla każdej firmy: `Backup` w wersji desktopowej, potem `Add Business` → `Import Business` na serwerze. Zobacz [Przenoszenie firmy](/admin/moving-data/).

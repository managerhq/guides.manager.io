---
title: "API i tokeny dostępu"
navTitle: "API"
description: "Pozwól innym programom odczytywać i zapisywać dane w Managerze. Co potrafi API, jak uzyskać token dostępu i gdzie znaleźć dokumentację."
sourceHash: "c3dd9efe36f1"
---
Manager ma interfejs programistyczny, czyli API, dzięki któremu inne programy mogą pracować na Twoich danych: sklep internetowy wystawia faktury, skrypt importuje transakcje, narzędzie raportowe odczytuje salda.

API jest potrzebne tylko wtedy, gdy Ty albo pracujący dla Ciebie programista łączycie Managera z czymś innym. Najbardziej przydaje się w wersji serwerowej i w wersji w chmurze, do których inne programy mogą się dostać przez sieć.

## Co potrafi

Prawie wszystko to, co formularze:

- **Odczytywać** listy i pojedyncze rekordy: klientów, faktury, wpływy (w Managerze nazywane „Rachunkami”), pozycje zapasów, ustawienia.
- **Tworzyć, zmieniać i usuwać** rekordy.
- **Odczytywać raporty** i widoki.
- **Przesyłać załączniki**.

API podlega tym samym regułom co ekrany. Uwzględnia datę zablokowania i uprawnienia użytkowników, a rekord, który zostałby odrzucony na ekranie, zostanie odrzucony także przez API.

## Tokeny dostępu

Program przedstawia się tokenem dostępu: jest to sekret, który zastępuje nazwę użytkownika i hasło.

1. Otwórz firmę i przejdź do `Settings` → `Access Tokens`.
2. Kliknij `New Access Token` i nadaj tokenowi nazwę, która mówi, do czego służy, na przykład „Sklep internetowy”.
3. Otwórz token. Na ekranie zobaczysz adres, na który należy wysyłać żądania, oraz sekret. Sekret jest wyświetlany tylko raz: skopiuj go od razu i przechowuj w bezpiecznym miejscu.

Każdemu programowi daj osobny token, żeby można było cofnąć jeden bez wpływu na pozostałe. Aby cofnąć dostęp, usuń token.

::: warning Traktuj token jak hasło
Każdy, kto zna sekret, może odczytywać i zmieniać Twoje księgi. Nie wysyłaj go e-mailem, nie umieszczaj na stronie internetowej i nie zapisuj w repozytorium kodu.
:::

## Dokumentacja

Na ekranie `Access Tokens` przycisk `API` otwiera dokumentację Twojej własnej instalacji. Wymienia ona wszystkie operacje wraz z polami każdego rekordu, w formacie OpenAPI, który odczytuje większość narzędzi programistycznych.

Specyfikacje są też opublikowane na stronie [www.manager.io](https://www.manager.io/extend/).

## Jak wyglądają żądania

Żądania to zwykłe żądania HTTPS, które wysyłają i odbierają dane w formacie JSON. Sekret tokenu dostępu wysyła się z każdym żądaniem w nagłówku `X-API-KEY`. Rekordy są identyfikowane kluczem, a pola wskazujące inne rekordy, na przykład klienta na fakturze, zawierają klucz tego rekordu.

W zarysie:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Dokładne ścieżki i nazwy pól dla swojej wersji sprawdzaj w dokumentacji: jest generowana z samego programu, więc zawsze jest aktualna.

Jeśli wysyłasz żądania szybciej, niż serwer jest gotów je przyjmować, odpowiada on statusem 429 i prosi o ponowienie próby po sekundzie.

## Wskazówki dla programistów

- **Pracuj na kopii.** Zaimportuj kopię zapasową jako drugą firmę i na czas prac skieruj swój program właśnie na nią.
- **Najpierw obejrzyj prawdziwy rekord.** Utwórz go na ekranie, odczytaj przez API i użyj wyniku jako wzoru tego, co wysyłasz.
- **Nazwy i kody.** Jeśli potrzebujesz własnego, stałego identyfikatora, po którym będziesz wyszukiwać klientów, pozycje i konta, wypełnij w nich pole `Code`.
- **Nie księguj zapisów w księdze głównej.** Twórz dokumenty: fakturę sprzedaży, wpływ. Manager sam wyprowadza z nich zapisy księgowe, dokładnie tak jak z dokumentów wprowadzonych ręcznie. Zobacz [Co księguje każda transakcja](/reference/postings/).
- **Import zbiorczy bez pisania kodu.** Jeśli chodzi o jednorazowy import, może wystarczyć funkcja `Batch Create` z danymi z arkusza kalkulacyjnego: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

## Rozszerzenia korzystają z tego samego API

[Rozszerzenie](/customize/extensions/) to strona internetowa wyświetlana wewnątrz Managera, która wywołuje to API jako zalogowany użytkownik. Jeśli potrzebujesz narzędzia dla osób pracujących w Managerze, a nie połączenia z innym systemem, napisz rozszerzenie.

## Te przewodniki są dostępne dla agentów AI

Każdy przewodnik z tej witryny jest też opublikowany jako zwykły Markdown, ze spisem pod adresem [/llms.txt](/llms.txt) i całością w jednym pliku pod adresem [/llms-full.txt](/llms-full.txt). Asystent AI, który pomaga Ci w pracy z Managerem albo pisze integrację, może je przeczytać.

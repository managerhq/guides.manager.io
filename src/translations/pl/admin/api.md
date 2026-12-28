---
title: "API i tokeny dostępu"
navTitle: "API"
description: "Pozwól innym programom odczytywać i zapisywać dane w Managerze. Co potrafi API, jak loguje się program i gdzie znaleźć dokumentację."
sourceHash: "71ce3c43e84a"
---
Manager ma interfejs programistyczny, czyli API, dzięki któremu inne programy mogą pracować na Twoich danych: sklep internetowy wystawia faktury, skrypt importuje transakcje, narzędzie raportowe odczytuje salda.

API jest potrzebne tylko wtedy, gdy Ty albo pracujący dla Ciebie programista łączycie Managera z czymś innym. Najbardziej przydaje się w wersji serwerowej i w wersji w chmurze, do których inne programy mogą się dostać przez sieć.

## Co potrafi

Prawie wszystko to, co formularze:

- **Odczytywać** listy i pojedyncze rekordy: klientów, faktury, wpływy (w Managerze nazywane „Rachunkami”), pozycje zapasów, ustawienia.
- **Tworzyć, zmieniać i usuwać** rekordy.
- **Odczytywać raporty** i widoki.
- **Przesyłać załączniki**.

Program zalogowany jako użytkownik może robić to, na co pozwalają uprawnienia tego użytkownika: użytkownik, który nie może usuwać wpływów na ekranie, nie może ich usuwać także przez API.

Z datą zablokowania jest inaczej. Sprawdzają ją formularze na ekranie, a nie API, więc program nadal może zapisywać dane w zablokowanym okresie. Jeśli ma to dla Ciebie znaczenie, wbuduj takie sprawdzenie w swój program.

## Jak wyglądają żądania

Żądania to zwykłe żądania HTTPS, które wysyłają i odbierają dane w formacie JSON. Rekordy są identyfikowane kluczem, a pola wskazujące inne rekordy, na przykład klienta na fakturze, zawierają klucz tego rekordu.

W zarysie:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Logowanie.** W wersji serwerowej i w wersji w chmurze wysyłaj z każdym żądaniem nazwę użytkownika i hasło użytkownika Managera, korzystając z uwierzytelniania HTTP Basic. Utwórz dla programu osobnego użytkownika i daj mu tylko taki dostęp, jakiego potrzebuje. Wersja desktopowa nie ma użytkowników i nie wymaga logowania.
- **Wybór firmy.** Podaj nazwę firmy w parametrze zapytania ``business`` albo w nagłówku ``Manager-Business``. ``GET /api4/businesses`` zwraca listę firm i nie wymaga podania żadnej z nich.

Jeśli wysyłasz żądania szybciej, niż serwer jest gotów je przyjmować, odpowiada on statusem 429 i prosi o ponowienie próby po sekundzie.

## Dokumentacja

Każda operacja ma własną specyfikację z listą pól każdego rekordu, w formacie OpenAPI, który odczytuje większość narzędzi programistycznych. Specyfikacje są opublikowane na stronie [www.manager.io](https://www.manager.io/extend/).

Twoja własna instalacja udostępnia te same specyfikacje dla używanej wersji pod adresem ``/openapi/<operation>.json``. Dokładne ścieżki i nazwy pól sprawdzaj właśnie w nich: są generowane z samego programu, więc zawsze są aktualne.

## Tokeny dostępu

Token dostępu to starszy sposób logowania się programu: sekret, który należy do jednej firmy i zastępuje nazwę użytkownika i hasło. Obecne API, pod adresem ``/api4``, nie przyjmuje tokenów dostępu. W nowych projektach używaj nazwy użytkownika i hasła.

Jeśli masz program, który już używa tokenu:

1. Otwórz firmę i przejdź do `Settings` → `Access Tokens`.
2. Kliknij `New Access Token` i nadaj tokenowi nazwę, która mówi, do czego służy, na przykład „Sklep internetowy”.
3. Otwórz token. Na ekranie zobaczysz adres, na który należy wysyłać żądania, oraz sekret. Sekret jest wyświetlany tylko raz: skopiuj go od razu i przechowuj w bezpiecznym miejscu.

Każdemu programowi daj osobny token, żeby można było cofnąć jeden bez wpływu na pozostałe. Aby cofnąć dostęp, usuń token.

::: warning Traktuj token jak hasło
Każdy, kto zna sekret, może odczytywać i zmieniać Twoje księgi. Nie wysyłaj go e-mailem, nie umieszczaj na stronie internetowej i nie zapisuj w repozytorium kodu. To samo dotyczy hasła użytkownika utworzonego dla programu.
:::

## Wskazówki dla programistów

- **Pracuj na kopii.** Zaimportuj kopię zapasową jako drugą firmę i na czas prac skieruj swój program właśnie na nią.
- **Najpierw obejrzyj prawdziwy rekord.** Utwórz go na ekranie, odczytaj przez API i użyj wyniku jako wzoru tego, co wysyłasz.
- **Nazwy i kody.** Jeśli potrzebujesz własnego, stałego identyfikatora, po którym będziesz wyszukiwać klientów, pozycje i konta, wypełnij w nich pole `Code`.
- **Nie księguj zapisów w księdze głównej.** Twórz dokumenty: fakturę sprzedaży, wpływ. Manager sam wyprowadza z nich zapisy księgowe, dokładnie tak jak z dokumentów wprowadzonych ręcznie. Zobacz [Co księguje każda transakcja](/reference/postings/).
- **Import zbiorczy bez pisania kodu.** Jeśli chodzi o jednorazowy import, może wystarczyć funkcja `Batch Create` z danymi z arkusza kalkulacyjnego: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

## Rozszerzenia korzystają z tego samego API

[Rozszerzenie](/customize/extensions/) to strona internetowa wyświetlana wewnątrz Managera, która wywołuje API ``/api4`` jako zalogowany użytkownik. Jeśli potrzebujesz narzędzia dla osób pracujących w Managerze, a nie połączenia z innym systemem, napisz rozszerzenie.

## Te przewodniki są dostępne dla agentów AI

Każdy przewodnik z tej witryny jest też opublikowany jako zwykły Markdown, ze spisem pod adresem [/llms.txt](/llms.txt) i całością w jednym pliku pod adresem [/llms-full.txt](/llms-full.txt). Asystent AI, który pomaga Ci w pracy z Managerem albo pisze integrację, może je przeczytać.

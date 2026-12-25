---
title: "E-mail"
description: "Wysyłaj faktury, wyciągi i odcinki wypłaty prosto z Managera. Konfiguracja serwera pocztowego i pisanie szablonów."
sourceHash: "ade6c2793dca"
---
Po skonfigurowaniu poczty na dokumentach i raportach pojawia się przycisk `Email`. Kliknięcie go otwiera wiadomość z dokumentem załączonym jako PDF, gotową do wysłania.

## Konfiguracja

Przejdź do `Settings` → `Email Settings` → `SMTP server`.

Wybierz `Protocol`:

### SMTP

Użyj serwera poczty wychodzącej swojego dostawcy poczty. Wiadomości są wysyłane z Twojego adresu.

| Pole | Co wpisać |
|---|---|
| Serwer | Serwer poczty wychodzącej Twojego dostawcy, na przykład `smtp.gmail.com` |
| `Port` | 465, 587 lub 25, zgodnie z tym, co podaje dostawca |
| `Username` | Zwykle Twój pełny adres e-mail |
| `Password` | Hasło do poczty albo hasło aplikacji |
| `Email address` | Tylko wtedy, gdy nazwa użytkownika nie jest adresem e-mail |

Na stronach pomocy dostawcy poczty te dane znajdziesz pod hasłem „ustawienia SMTP”.

Opcje:

- `Send a copy of every email to this address`: dzięki temu masz kopię każdej wiadomości we własnej skrzynce.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: tylko dla własnego serwera pocztowego z certyfikatem z podpisem własnym. W przypadku Gmaila, Outlooka i innych dostawców zostaw to pole niezaznaczone.

Dostawca może ograniczać liczbę wiadomości, które możesz wysłać w ciągu dnia. Jeśli wysyłasz dużo wiadomości albo chcesz oddzielić faktury od prywatnej poczty, użyj dla Managera osobnej skrzynki lub usługi przekazywania poczty.

::: warning Gmail, Yahoo, Outlook i logowanie dwuetapowe
Dostawcy stosujący weryfikację dwuetapową nie przyjmą tutaj Twojego zwykłego hasła. W ustawieniach zabezpieczeń konta pocztowego utwórz **hasło aplikacji** i użyj właśnie jego.
:::

### HTTP

Wysyła wiadomości przez usługę pośredniczącą dostępną w sieci zamiast przez Twój serwer pocztowy. Wpisz adres usługi oraz adres `Reply-to`, aby odpowiedzi trafiały do Ciebie. Manager prowadzi bezpłatną publiczną usługę pod adresem `email.manager.io`. Przydaje się to, gdy Twoja sieć blokuje SMTP albo gdy nie chcesz konfigurować skrzynki pocztowej.

### Test

Zanim klikniesz `Update`, użyj przycisku `Test email settings`. Jeśli test się nie powiedzie, komunikat zwykle podaje przyczynę: błędne hasło, błędny port albo odrzucenie logowania przez dostawcę.

## Wysyłanie dokumentu

1. Otwórz dokument lub raport przyciskiem `View`.
2. Kliknij `Email`.
3. Pole `To` jest wypełniane na podstawie pola `Email` klienta, dostawcy lub pracownika. Aby wysłać wiadomość do kilku osób, oddziel adresy przecinkami lub średnikami.
4. Sprawdź pole `Subject` i treść wiadomości. Jedno i drugie możesz zmienić dla tej jednej wiadomości.
5. Kliknij `Send`.

Dokument jest załączany jako PDF. Obok wiadomości widać podgląd pliku PDF, więc widzisz dokładnie to, co otrzyma odbiorca.

Wiadomość jest wysyłana jako tekst sformatowany. Podziały wierszy są zachowywane i działa prosty Markdown: `**bold**` zostanie wysłane jako pogrubienie.

### Wysyłanie plików towarzyszących

Pliki załączone do rekordu można wysłać w tej samej wiadomości. Najpierw załącz je na ekranie podglądu dokumentu: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/). Na ekranie wiadomości każdy plik jest wtedy wymieniony obok pliku PDF, z polem wyboru. Zaznacz te, które chcesz dołączyć.

::: example
Wysyłasz e-mailem ofertę na instalację oświetlenia. Do oferty załączone są rysunek i warunki umowy, więc zaznaczasz oba pliki, a klient dostaje trzy: ofertę, rysunek i warunki.
:::

## Szablony

Aby nie wpisywać za każdym razem tej samej wiadomości, ustaw domyślny temat i treść dla każdego rodzaju dokumentu.

Przejdź do `Settings` → `Email Settings` → `Email Templates`. Szablony są dostępne dla ofert, zleceń i faktur sprzedaży, not kredytowych, listów przewozowych, wyciągów z konta klienta, ofert zakupu, zamówień i faktur zakupowych, not debetowych, wpływów (w Managerze: „Rachunki”), płatności i odcinków wypłaty. Każdy pojawia się na liście po włączeniu odpowiedniej zakładki.

Każdy szablon ma pola `Subject` (temat) i `Message body`. Oba nadal możesz zmienić w każdej wiadomości przed jej wysłaniem.

Podczas tworzenia wiadomości zastępowany jest jeden znacznik: `{{reference}}`, czyli numer dokumentu. Wpisz go dokładnie w tej postaci, bez spacji wewnątrz nawiasów klamrowych. Działa w temacie i w treści wiadomości.

::: example Szablon faktury sprzedaży
**Temat:** Faktura {{reference}} od Northwind Traders

**Treść:**
Szanowni Państwo,

w załączniku przesyłamy fakturę. Dane do płatności znajdują się u dołu faktury.

Dziękujemy za współpracę.
:::

Nie ma znaczników dla nazwy klienta ani dla kwoty. Stosuj ogólne sformułowania albo dopisz nazwę ręcznie przed wysłaniem.

Wszystko, co nie ma szablonu, na przykład raport finansowy, otrzymuje jako temat swój tytuł i pustą treść wiadomości.

## Rejestr wysłanych wiadomości

Każda wysłana wiadomość jest rejestrowana. Otwórz `Emails` w prawym górnym rogu firmy, aby zobaczyć, co wysłano, do kogo i kiedy. Jeśli wiadomości wysyła kilku użytkowników, lista rozwijana filtruje rejestr według użytkownika. `View` pokazuje wiadomość w postaci, w jakiej została wysłana. Wysłanych wiadomości nie można edytować.

Rejestr pokazuje, że Manager przekazał wiadomość serwerowi pocztowemu. Nie dowiesz się z niego, czy odbiorca ją otworzył.

## Wysyłanie wielu wiadomości naraz

Nie ma przycisku zbiorczego „wyślij wszystkie” dla faktur. Aby wysłać wyciągi do wszystkich klientów, otwórz każdy wyciąg i wyślij go. Do drukowania zbiorczego służy `Batch View`, który pokazuje wiele dokumentów na jednej stronie: zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

## Jeśli wiadomości nie docierają

| Objaw | Co sprawdzić |
|---|---|
| Test kończy się błędem logowania | Nazwę użytkownika, hasło, hasło aplikacji |
| Test kończy się błędem połączenia | Nazwę serwera i port. Twoja sieć lub dostawca internetu może blokować port: spróbuj 587 |
| Wysłano, ale klienci nie dostają wiadomości | Ich folder ze spamem. Najlepszą dostarczalność daje wysyłanie z adresu we własnej domenie przez własnego dostawcę |
| Brak przycisku `Email` | Ustawienia poczty nie zostały jeszcze zapisane |

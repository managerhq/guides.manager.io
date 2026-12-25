---
title: "Użytkownicy i uprawnienia"
description: "W wersji serwerowej i w wersji w chmurze daj każdej osobie własne dane logowania i zdecyduj, co może widzieć i robić."
sourceHash: "51271923cc98"
---
Wersja desktopowa ma jednego użytkownika, który może wszystko, i nie wymaga logowania. Zakładka `Users` informuje tam tylko, że dostęp dla wielu użytkowników wymaga wersji serwerowej lub wersji w chmurze.

W **wersji serwerowej i w wersji w chmurze** każda osoba ma własną nazwę użytkownika i hasło, a Ty decydujesz, co każda z nich może widzieć.

## Dwie role

| Rola | Może |
|---|---|
| `Administrator` | Widzieć każdą firmę. Dodawać i usuwać firmy. Dodawać, zmieniać i usuwać użytkowników |
| `Restricted user` | Widzieć tylko przypisane firmy, a w każdej z nich tylko to, na co pozwolisz |

Administratorów powinno być niewielu.

Użytkownik o nazwie „administrator” jest wbudowany. Istnieje zawsze i zawsze jest administratorem. Inni administratorzy, których dodajesz samodzielnie, mają te same uprawnienia.

::: warning Administratorzy widzą każdą firmę
Jeśli na jednym serwerze lub koncie w chmurze prowadzisz księgi kilku niepowiązanych klientów, nie rób z pracowników klienta administratorów: widzieliby pozostałych klientów. Osobie odpowiedzialnej za firmę nadaj rolę `Restricted user`, przypisz jej tylko tę firmę i wybierz dla niej `Full access`.
:::

## Dodaj użytkownika

1. Kliknij `Users` na górnym pasku.
2. Kliknij `New User`.

| Pole | Co wpisać |
|---|---|
| `Name` | Imię i nazwisko osoby |
| `Email address` | Potrzebny do resetowania hasła przez e-mail |
| `Username` | To, co osoba wpisuje przy logowaniu. Jest zapisywana małymi literami |
| `Password` | Pierwsze hasło. Użytkownik może je zmienić |
| `Role` | `Administrator` lub `Restricted user` |
| `Businesses` | Dla użytkownika z ograniczeniami: które firmy może otwierać |
| `Enforce multi-factor authentication` | Wymaga przy logowaniu kodu z aplikacji uwierzytelniającej |

3. Kliknij `Create`.

Użytkownik z ograniczeniami, któremu przypisano firmę, może ją otworzyć, ale nie widzi w niej niczego, dopóki nie ustawisz jego uprawnień.

Użytkownik nie musi być jedną osobą. Zespół, który dzieli się obowiązkami, może korzystać ze wspólnych danych logowania, ale wtedy `History` nie pokaże, kto z zespołu wprowadził zmianę.

## Ustaw uprawnienia

Na ekranie `Users` kliknij firmę pod nazwą użytkownika. Albo, już w samej firmie, przejdź do `Settings` → `User Permissions`.

Wybierz `Access type`:

| Typ dostępu | Daje |
|---|---|
| `Full access` | Wszystko w tej firmie, w tym `Backup`, `History`, `Rename` i `Customize` |
| `Custom access` | Tylko to, co zaznaczysz |

Przy ustawieniu `Custom access` zaznaczasz poszczególne **zakładki**, poszczególne **raporty** i poszczególne **ustawienia**. Dla każdej zakładki wybierasz poziom:

| Poziom | Użytkownik może |
|---|---|
| `View` | Przeglądać |
| `View, Create` | Przeglądać i dodawać |
| `View, Create, Update` | Przeglądać, dodawać i zmieniać |
| `View, Create, Update, Delete` | Wszystko na tej zakładce |

Jeśli dasz dostęp do zakładki `Bank and Cash Accounts`, możesz dodatkowo ograniczyć użytkownika do wybranych kont.

### Kto może ustawiać uprawnienia

Administratorzy oraz każdy użytkownik z ograniczeniami, który ma w danej firmie `Full access`. Taki użytkownik zarządza firmą w pełni, łącznie z uprawnieniami pozostałych jej użytkowników, w `Settings` → `User Permissions`: klika `New User Permissions` i wpisuje dokładnie to, co dana osoba ma w polu `Username`. Nie może natomiast tworzyć użytkowników ani przypisywać im firm. To może zrobić tylko administrator.

Uprawnienia są zapisane w firmie, przy nazwie użytkownika. Możesz je przygotować, zanim użytkownik dostanie firmę. Zaczynają działać, gdy administrator mu ją przypisze.

Użytkownik z ustawieniem `Custom access` nie może otworzyć ekranu `User Permissions`. Jeśli użytkownik z pełnym dostępem zmieni własny dostęp na `Custom access`, nie będzie mógł tego cofnąć. Musi to zrobić administrator.

### Przykłady

| Osoba | Uprawnienia |
|---|---|
| Asystent sprzedaży, który wystawia faktury | `Customers`: Zobacz, Utwórz, Aktualizuj. `Sales Invoices` i `Sales Quotes`: Zobacz, Utwórz, Aktualizuj. Nic poza tym |
| Magazynier | `Inventory Items`: Zobacz. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Zobacz, Utwórz |
| Kierownik produkcji | `Inventory Items`: Zobacz. `Production Orders`: Zobacz, Utwórz |
| Specjalista ds. windykacji, który pilnuje płatności | `Customers` i `Sales Invoices`: Zobacz. `Receipts`: Zobacz, Utwórz. `Credit Notes` i `Late Payment Fees`: Zobacz, Utwórz, Aktualizuj. Raport „Przeterminowane należności”. Bez `Summary` |
| Osoba prowadząca akta pracownicze | Tylko `Employees` |
| Osoba prowadząca księgi | Większość zakładek z poziomem Zobacz, Utwórz, Aktualizuj, Usuń. Raporty. Bez `Settings` → `Lock Date` |
| Twój księgowy | `Full access` |
| Właściciel, który chce tylko przeglądać | `Summary` i raporty: Zobacz |

Poziom `View, Create` bez `Update` pasuje do rekordów, których po wprowadzeniu nie powinno się już zmieniać, na przykład wpływów (w Managerze: „Rachunki”): osoba może dodać wpływ, ale o poprawkę musi poprosić kogoś innego. Zakładki z danymi wrażliwymi, takie jak `Capital Accounts` i `Payslips`, można zostawić właścicielom.

Osoba, która nie ma dostępu do zakładki, w ogóle jej nie widzi. Osoba bez dostępu do ekranu `Summary` i do raportów nie zobaczy Twojego zysku.

## Sprawdź, co widzi użytkownik

Na ekranie `Users` przycisk `Impersonate` loguje Cię jako tego użytkownika, dzięki czemu widzisz dokładnie to, co on. Wyloguj się, żeby wrócić na własne konto.

## Logowanie

Użytkownicy wchodzą pod adres Twojego serwera lub konta w chmurze, wpisują nazwę użytkownika, klikają `Next`, a potem wpisują hasło i klikają `Login`.

### Uwierzytelnianie wieloskładnikowe

Gdy opcja `Enforce multi-factor authentication` jest zaznaczona, użytkownik przy następnym logowaniu zobaczy kod QR. Skanuje go aplikacją uwierzytelniającą w telefonie. Od tej pory logowanie wymaga także sześciocyfrowego kodu z tej aplikacji.

Włącz je przynajmniej dla administratorów.

### Hasła

- Użytkownicy zmieniają własne hasło, klikając swoją nazwę na górnym pasku.
- Administrator może ustawić nowe hasło dowolnej osobie na ekranie `Users`.
- W wersji serwerowej na ekranie logowania pojawia się link `Forgot password?`, jeśli serwer został skonfigurowany do wysyłania e-maili. Zobacz [Wersja serwerowa](/admin/server-edition/).

## Gdy ktoś odchodzi

Usuń jego konto użytkownika na ekranie `Users` albo zmień mu hasło. To, co wprowadził, zostaje, a `History` nadal pokazuje przy tych wpisach jego nazwę.

## Kto co zrobił

`History`, w prawym górnym rogu każdej firmy, rejestruje każde utworzenie, zmianę i usunięcie wraz z nazwą użytkownika i czasem. Zobacz [Historia, aktualizacje i konserwacja](/admin/history-and-updates/).

## Twoje logo na ekranie logowania

Na ekranie `Users` przycisk z obrazkiem obok przycisku `New User` pozwala przesłać logo wyświetlane na stronie logowania. Plik musi być w formacie PNG i mieć mniej niż 1 MB.

Logo logowania jest jedno dla całej instalacji. Widzi je każdy użytkownik każdej firmy, więc biuro rachunkowe, które obsługuje klientów na swoim serwerze, może tam pokazać własne logo. Nie ma ono nic wspólnego z logo drukowanym na dokumentach firmy, które ustawia się w `Settings` → `Business Details`.

## Klienci przeglądający własne faktury

To inna funkcja: portal dla klientów. Zobacz [Klienci](/sales/customers/).

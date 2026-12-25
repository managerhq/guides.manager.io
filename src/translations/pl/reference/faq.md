---
title: "Częste pytania i problemy"
navTitle: "Częste pytania"
description: "Krótkie odpowiedzi na najczęściej zadawane pytania, każda z linkiem do pełnego przewodnika."
sourceHash: "2faf14128f93"
---
## Pierwsze kroki

**Czy wersja desktopowa naprawdę jest darmowa?** Tak. Ma wszystkie funkcje, bez ograniczenia czasowego i bez rejestracji. Zobacz [Czym jest Manager?](/start/what-is-manager/).

**Gdzie są moje dane?** W osobnym pliku dla każdej firmy, w folderze `Manager.io` w folderze Dokumenty. Zobacz [Przenoszenie firmy](/admin/moving-data/).

**Gdzie jest przycisk zapisywania?** Dla całej firmy takiego przycisku nie ma. Każdy formularz zapisuje się po kliknięciu `Create` lub `Update`.

**Widzę tylko cztery zakładki.** Kliknij `Customize` pod zakładkami i zaznacz te, których potrzebujesz. Zobacz [Wybierz zakładki](/start/tabs/).

**Nie mogę znaleźć pola, o którym mowa w przewodniku.** Pola pojawiają się wtedy, gdy można ich użyć. Pole `Tax Code` wymaga istnienia kodu podatkowego, pole `Currency` waluty obcej, pole `Division` działu, a pole `Control account` własnego konta kontrolnego. Inne pola pojawiają się po zaznaczeniu pola wyboru na formularzu.

**Czy dwie osoby mogą jednocześnie korzystać z wersji desktopowej?** Nie. Użyj wersji serwerowej lub wersji w chmurze. Zobacz [Użytkownicy i uprawnienia](/admin/users-and-permissions/).

## Zakładka „Podsumowanie”

**Widzę konto o nazwie „Rachunek zawieszony”.** Coś jest niekompletne. Kliknij saldo i popraw każdą transakcję. Zobacz [Konto „Rachunek zawieszony”](/accountants/suspense/).

**Zysk wydaje się o wiele za wysoki.** Sprawdź po kolei: czy okres na zakładce „Podsumowanie” nie obejmuje więcej niż jednego roku ([Zakładka „Podsumowanie”](/reports/summary/)); czy pożyczki albo pieniądze właściciela nie zostały zaksięgowane jako przychód ([Ani przychód, ani koszt](/concepts/not-income-not-expense/)); czy wpłaty klientów nie zostały zaksięgowane jako sprzedaż obok faktury ([Otrzymywanie zapłaty](/sales/getting-paid/)); czy pozycje zapasów mają koszt jednostkowy ([Wycena zapasów](/inventory/costing/)).

**Zysk wydaje się o wiele za niski.** Sprzęt lub zapasy zaksięgowane jako koszt; płatności dla dostawców zaksięgowane jako koszt obok faktury zakupowej; wypłaty wynagrodzeń zaksięgowane jako koszt obok odcinka wypłaty.

**Saldo bankowe się zgadza, ale zysk jest inny niż kwota, którą mam w banku.** To dwie różne rzeczy. Zobacz [Zysk to nie gotówka](/concepts/profit-vs-cash/).

**Jak rozpocząć nowy rok obrotowy?** Zmień datę `From` na zakładce `Summary`. Nic więcej nie trzeba robić. Zobacz [Koniec roku](/accountants/year-end/).

**Konto „Zysk z lat ubiegłych” zmienia się codziennie.** Zawiera ono zysk osiągnięty do danego dnia. Tak działa Manager. Zobacz [Koniec roku](/accountants/year-end/).

**Na koncie „Przelewy między kontami” jest saldo.** Brakuje jednej strony przelewu. Zobacz [Przelewy między kontami](/banking/transfers/).

## Bank

**Saldo w Managerze nie zgadza się z saldem w banku.** Porównaj z wyciągiem wartość `Cleared balance`, a nie `Actual balance`, a potem uzgodnij konto. Zobacz [Uzgodnienie salda bankowego](/banking/reconciliation/).

**Wyciąg został zaimportowany dwa razy.** Wiersze o tej samej dacie i kwocie co istniejące rozliczone transakcje są pomijane, więc zwykle nic się nie dubluje. Zobacz [Import wyciągów bankowych](/banking/import-bank-statements/).

**Jak zarejestrować kartę kredytową?** Jako konto bankowe przypisane do konta kontrolnego w zobowiązaniach. Zobacz [Konta bankowe i gotówkowe](/banking/bank-accounts/).

**Jak zarejestrować pożyczkę lub kredyt?** Otrzymane pieniądze trafiają na konto zobowiązań, a nie do przychodów. Zobacz [Konta specjalne](/assets/special-accounts/).

## Sprzedaż i zakupy

**Faktura nadal jest nieopłacona, mimo że płatność została zarejestrowana.** Wpływ (w Managerze: „Rachunek”) został prawdopodobnie zaksięgowany na konto przychodów. Powinien trafić na `Accounts receivable` → klient. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/).

**Klient zapłacił z góry.** Zaksięguj wpływ na `Accounts receivable` → klient. Zostanie on rozliczony z następną fakturą tego klienta. Zobacz [Otrzymywanie zapłaty](/sales/getting-paid/).

**Jak zwrócić pieniądze klientowi?** Przy sprzedaży zafakturowanej: nota kredytowa, a potem płatność na `Accounts receivable`. Przy sprzedaży gotówkowej zarejestrowanej jako wpływ: wpływ z kwotą ujemną. Zobacz [Noty kredytowe i zwroty pieniędzy](/sales/credit-notes/).

**Jak uzyskać automatyczną numerację faktur?** Zaznacz `Automatic reference` i ustaw to w `Form Defaults`, żeby opcja była zawsze włączona. Zobacz [Faktury sprzedaży](/sales/sales-invoices/).

**Automatyczny numer faktury przeskoczył do ogromnej liczby.** Któraś z wcześniejszych faktur ma numer zawierający litery lub znaki interpunkcyjne, na przykład „INV2018-45”. Manager odczytuje same cyfry, więc traktuje go jako 201845. Zmień ten numer na zwykłą liczbę. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

**Jak umieścić na fakturach dane mojego rachunku bankowego?** Za pomocą stopki. Zobacz [Motywy i stopki](/customize/themes-and-footers/).

**Czy z fakturą wysyłaną e-mailem mogę wysłać inne pliki?** Tak. Najpierw załącz je do faktury, a potem zaznacz je na ekranie wysyłania wiadomości. Zobacz [E-mail](/customize/email/).

**Czy mogę sprawdzić, czy klient otworzył moją wiadomość?** Nie. Ekran `Emails` pokazuje, co zostało wysłane, do kogo i kiedy.

**Czy w szablonie wiadomości mogę wstawić nazwę klienta?** Nie. Jedynym znacznikiem jest `{{reference}}`, czyli numer dokumentu. Zobacz [E-mail](/customize/email/).

**Jak spisać nieściągalną należność?** Zobacz [Wpisy do księgi](/accountants/journal-entries/).

**Jak zarejestrować rabat?** Na fakturze włącz kolumnę rabatu. Po wystawieniu faktury wystaw notę kredytową.

## Zapasy

**„Ilość na stanie” nigdy się nie zmienia.** Zaznacz `Also acts as delivery note` na fakturach sprzedaży i `Also acts as goods receipt` na fakturach zakupowych albo korzystaj z listów przewozowych i odbiorów towaru. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

**Koszt własny sprzedaży wynosi zero.** Uruchom `Inventory Cost Correction`. Zobacz [Wycena zapasów](/inventory/costing/).

**Na koncie „Negatywne rozliczanie zapasów” jest saldo.** Zobacz [Problemy z zapasami](/inventory/troubleshooting/).

**Czym się różni „Ilość na stanie” od pozycji „Ilość posiadanego”?** Na stanie jest to, co fizycznie masz u siebie. Posiadane jest to, co do Ciebie należy. Zobacz [Ilości śledzone przez Managera](/inventory/quantities/).

## Podatek

**Podatek jest doliczany, chociaż moje ceny już go zawierają.** Zaznacz na fakturze `Amounts are tax inclusive`. Zobacz [Podatek w transakcjach](/tax/tax-on-transactions/).

**Jak zarejestrować zapłatę podatku?** Jako płatność na `Tax payable`, bez kodu podatkowego. Zobacz [Raporty podatkowe](/tax/tax-reports/).

**Zmieniła się stawka podatku.** Utwórz nowy kod podatkowy. Nie zmieniaj starego. Zobacz [Kody podatkowe](/tax/tax-codes/).

**Część wydatku jest prywatna.** Podziel go na dwa wiersze: część firmową z kodem podatkowym i część prywatną bez kodu, zaksięgowaną na właściciela. Zobacz [Podatek w transakcjach](/tax/tax-on-transactions/).

**Kupuję za granicą i muszę samodzielnie rozliczyć podatek.** Użyj kodu podatkowego z zaznaczoną opcją `Reverse charged`. Zobacz [Kody podatkowe](/tax/tax-codes/).

**Klient zapłacił mniej, bo potrącił podatek.** Zarejestruj potrącenie na fakturze sprzedaży, a nie na wpływie. Zobacz [Podatek u źródła](/tax/withholding-tax/).

## Płace

**Saldo konta „Konto rozliczeniowe pracownika” ciągle rośnie.** Wypłaty wynagrodzeń prawdopodobnie trafiają na konto kosztów. Powinny trafiać na `Employee clearing account` → pracownik. Zobacz [Odcinki wypłaty](/payroll/payslips/).

**Czy Manager oblicza podatek od wynagrodzeń?** Nie. Kwoty wpisujesz samodzielnie. Zobacz [Odcinki wypłaty](/payroll/payslips/).

## Waluty

**Saldo w walucie obcej pokazuje ogromny zysk lub stratę.** Brakuje kursu walutowego albo jest on wpisany odwrotnie. Zobacz [Zyski i straty kursowe](/currencies/gains-and-losses/).

**Jak wystawić fakturę w innej walucie?** Ustaw u klienta pole `Currency`. Zobacz [Konfiguracja walut](/currencies/setup/).

## Dane

**Jak zrobić kopię zapasową?** Przyciskiem `Backup` w prawym górnym rogu firmy. Zobacz [Kopia zapasowa i jej przywracanie](/admin/backup/).

**Coś zostało usunięte przez pomyłkę.** Zajrzyj do `History`. Zobacz [Historia i aktualizacje](/admin/history-and-updates/).

**Jak przekazać księgi mojemu księgowemu?** Wyślij plik kopii zapasowej albo dodaj księgowego jako użytkownika. Zobacz [Przenoszenie firmy](/admin/moving-data/).

**Czy mogę zaimportować dane z arkusza kalkulacyjnego?** Tak, za pomocą `Batch Create`. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

**Czy mogę wyeksportować dane do arkusza kalkulacyjnego?** Tak: `Copy to clipboard` na dowolnej liście lub w dowolnym raporcie.

**Czy w polu kwoty mogę wpisać działanie?** Tak. Wpisz `1200/12` albo `(40+25)*2`, a Manager użyje wyniku. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).

**Wyszukiwanie nic nie znajduje, a wiem, że rekord istnieje.** Wyszukiwanie obejmuje tylko widoczne kolumny. Dodaj kolumnę za pomocą `Edit columns`. Zobacz [Listy i narzędzia zbiorcze](/customize/lists-and-bulk-tools/).


**Manager informuje, że wymagana jest nowsza wersja.** Plik został zapisany w nowszej wersji. Zaktualizuj program. Zobacz [Historia i aktualizacje](/admin/history-and-updates/).

## Nadal nie wiesz, co zrobić?

Przeszukaj te przewodniki za pomocą pola u góry strony albo zapytaj na [forum](https://forum.manager.io).

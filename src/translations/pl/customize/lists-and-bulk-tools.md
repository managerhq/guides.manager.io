---
title: "Listy i narzędzia zbiorcze"
description: "Wybieraj kolumny, ustawiaj wartości domyślne nowych rekordów, eksportuj do arkusza kalkulacyjnego oraz twórz, zmieniaj i usuwaj wiele rekordów naraz."
sourceHash: "38eaa623057d"
---
Cztery małe przyciski w prawym dolnym rogu każdej listy wykonują mnóstwo pracy: `Edit columns`, `Form Defaults`, `Batch Operations` i `Copy to clipboard`.

## Edytuj kolumny

Każda lista może pokazywać znacznie więcej kolumn, niż pokazuje na początku.

1. Kliknij `Edit columns`.
2. Zaznacz kolumny, które mają być widoczne. Przeciągnij je, aby zmienić ich kolejność.
3. Kliknij `Update`.

Jako kolumny dostępne są też pola niestandardowe, a także kolumna `Timestamp`, która pokazuje, kiedy dany rekord został ostatnio zmieniony.

Wybór jest zapisywany dla danej zakładki.

## Wyszukiwanie

Pole `Search` ukrywa wiersze, które nie zawierają wpisanego tekstu. Przeszukuje tekst we wszystkich widocznych kolumnach: nazwy, numery dokumentów, opisy, kwoty. Wiersz pod listą informuje, ile wierszy jest ukrytych, i zawiera link do wyczyszczenia wyszukiwania.

Jak działa dopasowanie:

- Wpisz kilka słów, aby zawęzić wynik. Wiersz musi zawierać je wszystkie, w dowolnej kolejności: zarówno „bob ware”, jak i „ware bob” znajdą „Bob's Hardware”.
- Dopasowywane są też fragmenty słów, a wielkość liter nie ma znaczenia.
- Liczby i daty są dopasowywane jako tekst. „55” znajdzie fakturę 55, ale też saldo 1,550.00.
- Cudzysłowy nie mają specjalnego znaczenia. Pomiń je.
- Przeszukiwana jest cała lista, a nie tylko strona, na której jesteś.
- Przeszukiwane są tylko widoczne kolumny. Aby szukać według czegoś innego, najpierw dodaj odpowiednią kolumnę przyciskiem `Edit columns`.
- Sumy kolumn u dołu zmieniają się w sumy znalezionych wierszy.

::: example
Klient pyta o coś, co kupił na początku 2015 roku. Na zakładce `Sales Invoices` wyszukaj jednocześnie jego nazwę i „2015”, aby zobaczyć tylko te faktury.
:::

## Sortowanie

Kliknij nagłówek kolumny, aby posortować listę według tej kolumny. Kliknij go ponownie, aby odwrócić kolejność.

Sortowanie i wyszukiwanie działają razem: najpierw posortuj, a potem wyszukaj albo odwrotnie, a jedno i drugie pozostanie w mocy. `Copy to clipboard` i operacje wsadowe korzystają z listy w takiej postaci, do jakiej ją zawęzisz.

## Przechodzenie między rekordami

Gdy otworzysz rekord z listy przyciskiem `View`, strzałki w prawym górnym rogu ekranu podglądu przenoszą do pierwszego, poprzedniego, następnego i ostatniego rekordu tej listy, bez wracania do niej. Między strzałkami widać, w którym miejscu jesteś, na przykład 5 / 51.

Strzałki trzymają się listy w takiej postaci, w jakiej ją zostawiasz, łącznie z wyszukiwaniem i kolejnością sortowania. Wyszukaj klienta na zakładce `Sales Invoices`, otwórz pierwszą fakturę i przechodź kolejno tylko przez faktury tego klienta.

Do dokładniejszych filtrów użyj [zapytania zaawansowanego](/reports/custom-reports/).

## Domyślne formularze

`Form Defaults` określa, z czym zaczyna nowy rekord na danej zakładce. Kliknij ten przycisk, wypełnij formularz tak, jak ma wyglądać nowy rekord, i kliknij `Update`. `Reset` usuwa wartości domyślne.

Najbardziej przydatne wartości domyślne:

| Zakładka | Wartość domyślna |
|---|---|
| `Sales Invoices` | Zaznaczone `Automatic reference`; Twój zwykły termin płatności w polu `Due date`; stopka z danymi do płatności; `Also acts as delivery note`, jeśli nie używasz listów przewozowych |
| `Purchase Invoices` | `Also acts as goods receipt`, jeśli nie używasz odbiorów towaru |
| `Sales Quotes` | `Automatic reference`; liczba dni w polu `Valid for` |
| `Receipts`, `Payments` | Twoje główne konto bankowe |
| Dowolny dokument | `Custom theme`; wartości pól niestandardowych |

Wartości domyślne wpływają tylko na nowe rekordy. Aby zmienić istniejące, użyj operacji `Batch Update`.

Co warto wiedzieć:

- `Form Defaults` jest dostępne nie tylko na listach dokumentów, ale też na listach rekordów: `Customers`, `Suppliers`, `Inventory Items` i tak dalej.
- Data nie może być wartością domyślną. Nowe rekordy zaczynają z dzisiejszą datą.
- `Clone` i `Copy to` przenoszą zawartość pierwotnego dokumentu, która zajmuje wtedy miejsce wartości domyślnych.

### Numery dokumentów

W polu `Reference` na dokumencie można wpisać dowolny tekst: własny numer, numer czeku, numer faktury dostawcy. Możesz zamiast tego zaznaczyć `Automatic reference`, a Manager wpisze numer, gdy klikniesz `Create`.

Numer automatyczny jest o jeden większy od najwyższego numeru użytego dotąd w dokumentach danego rodzaju. Szukając najwyższego, Manager bierze pod uwagę tylko cyfry w każdym istniejącym numerze, a litery i znaki interpunkcyjne pomija.

::: warning Prefiksy i numery automatyczne nie idą w parze
Jeśli ostatnia faktura dostała wpisany ręcznie numer „INV2018-45”, Manager odczyta go jako 201845, a następnym numerem automatycznym będzie 201846. W każdym rodzaju dokumentów numerowanych automatycznie stosuj same liczby.
:::

Każdy rodzaj dokumentu ma własną numerację. Możesz numerować faktury sprzedaży automatycznie i nadal wpisywać na fakturach zakupowych numery nadane przez dostawców.

Aby zacząć numerację od określonego numeru, wpisz go na pierwszym dokumencie, a od drugiego zaznaczaj `Automatic reference`.

## Skopiuj do schowka

`Copy to clipboard` kopiuje listę w takiej postaci, w jakiej jest wyświetlana, z Twoimi kolumnami, wyszukiwaniem i sortowaniem, aby można ją było wkleić do arkusza kalkulacyjnego. W ten sposób eksportuje się dane z Managera. Działa to na każdej liście i w każdym raporcie.

## Operacje wsadowe

Lista rozwijana `Batch Operations` zawiera:

| Operacja | Co robi |
|---|---|
| `Batch Create` | Tworzy wiele rekordów z wierszy arkusza kalkulacyjnego |
| `Batch Update` | Zmienia wiele istniejących rekordów na podstawie wierszy arkusza kalkulacyjnego |
| `Batch Recode` | Ustawia w jednym polu tę samą wartość w wielu rekordach. O przenoszeniu wierszy wpływów (w Managerze: „Rachunki”) i płatności na inne konto przeczytasz przy funkcji `Find & recode` w artykule [Wpływy i płatności](/banking/receipts-and-payments/) |
| `Batch Delete` | Usuwa zaznaczone rekordy |
| `Batch View` | Pokazuje wiele dokumentów na jednej stronie, do wydruku |

::: warning Najpierw kopia zapasowa
Operacje wsadowe zmieniają dużo naraz i nie da się ich cofnąć jednym ruchem. Przed dużą operacją zrób [kopię zapasową](/admin/backup/).
:::

### Tworzenie wsadowe

Użyj tej operacji, aby zaimportować klientów, dostawców, pozycje zapasów, faktury otwarcia i wszystko inne, co masz w arkuszu kalkulacyjnym.

1. Na zakładce wybierz `Batch Operations` → `Batch Create`.
2. Kliknij `Copy to clipboard`. Skopiujesz w ten sposób **nagłówki kolumn**, których oczekuje Manager.
3. Wklej je do arkusza kalkulacyjnego. Otrzymasz po jednym nagłówku na każde pole.
4. Wypełnij po jednym wierszu na rekord. Kolumny, których nie potrzebujesz, zostaw puste.
5. Zaznacz nagłówki i swoje wiersze, skopiuj je i wklej w polu w Managerze.
6. Kliknij `Next`. Manager pokaże, co odczytał.
7. Sprawdź to, a następnie kliknij `Batch Create`.

Wskazówki:

- Tam, gdzie kolumna odwołuje się do innego rekordu, na przykład do klienta na fakturze, możesz wpisać **nazwę lub kod** tego rekordu.
- Nie masz pewności, czego oczekuje dana kolumna? Utwórz ręcznie jeden rekord z wypełnionymi wszystkimi polami, a potem otwórz `Batch Update` i skopiuj go stamtąd. Ten wiersz posłuży Ci za wzór.
- Zachowaj wiersz nagłówków dokładnie w takiej postaci, w jakiej podał go Manager.
- Najpierw wypróbuj operację na trzech wierszach.
- Daty i liczby powinny mieć format ustawiony w `Settings` → `Date & Number Format`.

### Aktualizacja partii

Ta sama droga w obie strony, tylko że punktem wyjścia są istniejące dane.

1. Wybierz `Batch Update`. Jeśli chcesz zmienić tylko niektóre rekordy, najpierw zawęź listę polem `Search` lub zapytaniem zaawansowanym.
2. `Copy to clipboard` kopiuje rekordy ze wszystkimi polami, łącznie z kolumną klucza, która identyfikuje każdy rekord.
3. Wklej je do arkusza kalkulacyjnego i zmień to, co trzeba. **Nie zmieniaj ani nie usuwaj kolumny klucza** i zachowaj wszystkie pozostałe kolumny, także te, których nie zmieniasz. Wiersze, których nie chcesz zmieniać, możesz usunąć.
4. Skopiuj wszystko z powrotem, kliknij `Next`, sprawdź, kliknij `Batch Update`.

Typowe zastosowania: nowe ceny sprzedaży wszystkich pozycji; konto kontrolne dla wielu klientów; zaznaczenie `Also acts as delivery note` na wszystkich dotychczasowych fakturach.

`Batch Update` nie może dodawać rekordów, ponieważ nowy wiersz nie ma klucza. Do tego użyj operacji `Batch Create`.

### Przebudowa wsadowa

Ustawia w jednym polu jedną wartość we wszystkich wybranych rekordach. Typowe zastosowanie: przeniesienie transakcji z jednego konta na drugie przy łączeniu dwóch kont.

### Usuń seryjnie

Zaznacz rekordy i potwierdź. Nie można usunąć rekordów chronionych [datą zablokowania](/accountants/lock-date/) ani takich, od których zależą inne rekordy.

Typowe zastosowania: usunięcie wyciągu bankowego zaimportowanego dwukrotnie lub na niewłaściwe konto oraz wyczyszczenie przykładowych rekordów. Najpierw użyj pola `Search`, aby na liście były tylko te wiersze, które chcesz usunąć.

### Widok partii

Pokazuje wybrane dokumenty jeden pod drugim na jednej stronie. Wydrukuj tę stronę, aby wydrukować je wszystkie: faktury z całego miesiąca, odcinki wypłaty z jednej listy płac, listy przewozowe z danego dnia. Aby otrzymać wszystko w jednym pliku PDF, wybierz przy drukowaniu drukarkę „Zapisz jako PDF” swojego komputera.

::: example
Klient przestał płacić. Na zakładce `Sales Invoices` wyszukaj jego nazwę, wybierz `Batch View`, zaznacz przeterminowane faktury i wydrukuj jeden komplet kopii, który wyślesz razem z wezwaniem do zapłaty.
:::

## Duplikuj i Kopiuj do

Na ekranie podglądu dokumentu:

- `Clone` rozpoczyna nowy dokument tego samego rodzaju z tą samą zawartością.
- `Copy to` rozpoczyna na jego podstawie dokument innego rodzaju: z oferty zlecenie, ze zlecenia fakturę, z faktury notę kredytową, z faktury wpływ, z dowolnego dokumentu transakcję cykliczną.

Żadna z tych funkcji niczego nie zapisuje, dopóki nie klikniesz `Create`, więc nowy dokument możesz najpierw zmienić.

Duplikat zawiera wszystko oprócz numeru dokumentu. Numer jest na początku pusty albo ma zaznaczone `Automatic reference`, jeśli tak ustawiono w wartościach domyślnych formularza, więc duplikat nigdy nie powtarza numeru oryginału. Przed zapisaniem sprawdź datę.

`Copy to` pokazuje tylko te rodzaje dokumentów, których zakładka jest włączona. Gdy pozycje są kopiowane z dokumentu sprzedaży do dokumentu zakupu lub odwrotnie, sprawdź ceny i konta na nowym dokumencie.

Raporty także mają przycisk `Clone`. Kopiuje on ustawienia raportu, a nie jego liczby: zduplikuj raport z poprzedniego okresu i zmień daty.

## Działania arytmetyczne w polach liczbowych

Pola liczbowe w formularzach, takie jak `Qty`, `Unit price` i `Amount`, przyjmują zamiast liczby działanie. Wpisz `3*12.5`, `1200/12` albo `(40+25)*2`, a Manager użyje wyniku. Używaj znaków `+`, `-`, `*`, `/` i nawiasów, bez znaku równości.

Sumy w formularzu aktualizują się w trakcie pisania. Jeśli działanie jest niepełne lub niepoprawne, pole jest oznaczone jako błędne, dopóki go nie poprawisz. Zapisywany jest tylko wynik: gdy później edytujesz rekord, widzisz liczbę, a nie działanie.

## Załączniki

Na ekranie podglądu dokumentu, a także rekordów takich jak klienci, dostawcy i pozycje zapasów, można załączać pliki: zeskanowany rachunek, podpisaną umowę, zdjęcie paragonu.

- Aby dodać plik, kliknij `New Attachment` u dołu ekranu podglądu i wybierz plik albo przeciągnij go na ten obszar.
- Kliknij nazwę załącznika, aby go otworzyć. Usunięcie go z rekordu nie narusza oryginalnego pliku na Twoim komputerze.
- `Attachments` w prawym górnym rogu firmy pokazuje wszystkie załączone pliki wraz z rekordami, do których należą. Aby zmienić nazwę pliku, użyj tam przycisku `Edit`.
- Gdy wysyłasz dokument [e-mailem](/customize/email/), możesz wysłać razem z nim jego załączniki.

Załączone pliki są przechowywane oddzielnie od pozostałych danych firmy. Robiąc [kopię zapasową](/admin/backup/), zaznacz `Attachments`, bo inaczej zostaną pominięte.

## Foldery

Niektóre pliki nie należą do żadnej konkretnej transakcji: roczna deklaracja podatkowa, umowa najmu, polisa ubezpieczeniowa. Folder to miejsce, w którym można je załączyć.

Włącz zakładkę `Folders` przyciskiem `Customize`, kliknij `New Folder` i wpisz w polu `Description` na przykład „Dokumenty podatkowe 2025”. Następnie otwórz folder przyciskiem `View` i załączaj pliki tak jak w każdym innym rekordzie.

Folder nie ma żadnego wpływu na Twoje konta. Aby zapisywać więcej informacji o każdym folderze, dodaj [pole niestandardowe](/customize/custom-fields/) umieszczone na folderach i pokaż je jako kolumnę.

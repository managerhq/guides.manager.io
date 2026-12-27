---
title: "Ilości śledzone przez Managera"
navTitle: "Rodzaje ilości"
description: "Ilość na stanie, Ilość posiadanego, Ilość do dostarczenia, Ilość do faktury, Ilość do otrzymania, Zarezerwowana ilość i pozostałe. Co każda z nich oznacza, co ją zmienia, oraz symulator do wypróbowania."
sourceHash: "41f0388ef16c"
---
Większość systemów magazynowych przechowuje dla każdej pozycji jedną liczbę: ile jej jest. Manager przechowuje kilka, bo na pytanie „ile tego mamy?” jest więcej niż jedna uczciwa odpowiedź.

Załóżmy, że wczoraj wystawiono klientowi fakturę na 10 krzeseł, a krzesła nadal stoją w Twoim magazynie i czekają na kuriera. Ile masz krzeseł? Dziesięć tam stoi. Żadne nie jest Twoje. Manager pokazuje oba fakty.

## Dwa pytania

**Czyje to jest?** Własność zmienia się wraz z **fakturami**. Faktura zakupowa sprawia, że towar jest Twój. Faktura sprzedaży sprawia, że należy do klienta. To własność liczy się w księgach: wartość zapasów w bilansie to wartość tego, co jest Twoją własnością.

**Gdzie to jest?** Miejsce zmienia się wraz z **dokumentami odbioru towaru i listami przewozowymi**. Odbiór towaru stawia towar na Twojej półce. List przewozowy go z niej zdejmuje. Te dokumenty nie zawierają kwot i nigdy nie wpływają na Twoje konta.

Z rozbieżności między tymi dwoma pytaniami biorą się dwie kolejne liczby: towar, który jest Twoją własnością, ale jeszcze nie dotarł, oraz towar na Twojej półce, który już nie jest Twój.

Rozbieżność może też iść w drugą stronę, gdy towar przemieszcza się przed fakturą: towar na Twojej półce, który jeszcze nie jest Twój, oraz towar, który już wyszedł, ale nadal jest Twój. Stąd jeszcze dwie liczby.

## Kolumny z ilościami

Na zakładce `Inventory Items` kliknij `Edit columns`, aby je wyświetlić.

| Kolumna | Znaczenie | Jak jest obliczana |
|---|---|---|
| `Qty on hand` | Fizycznie w Twoim posiadaniu | Towar odebrany minus towar wydany |
| `Qty to receive` | Dostawca wystawił Ci fakturę, ale towar jeszcze nie dotarł | Faktury zakupowe minus odbiory towaru |
| `Qty awaiting invoice` | Towar dotarł, ale dostawca nie wystawił Ci jeszcze faktury | Odbiory towaru minus faktury zakupowe |
| `Qty to deliver` | Faktura dla klienta jest wystawiona, ale towar nie został jeszcze wydany | Faktury sprzedaży minus listy przewozowe |
| `Qty to invoice` | Towar został wydany, ale faktura dla klienta nie jest jeszcze wystawiona | Listy przewozowe minus faktury sprzedaży |
| `Qty owned` | To, co jest Twoją własnością | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Obiecane w zleceniach sprzedaży, które nie zostały jeszcze zafakturowane ani dostarczone | Ze zleceń sprzedaży |
| `Qty available` | To, co możesz jeszcze obiecać nowemu klientowi | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | W zamówieniach zakupu, które nie zostały jeszcze zafakturowane ani odebrane | Z zamówień zakupu |
| `Qty to be available` | To, co będzie można sprzedać, gdy dotrze wszystko, co jest w drodze | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Poziom zapasu, który chcesz utrzymywać | Punkt ponownego zamówienia ustawiony w pozycji |
| `Qty to order` | Ile kupić, żeby wrócić do żądanego poziomu | `Qty desired` − `Qty to be available`, gdy wynik jest większy od zera |

Kolumny `Qty to deliver` i `Qty to invoice` to dwie strony jednego salda, prowadzonego osobno dla każdego klienta: faktury sprzedaży minus listy przewozowe. Gdy klientowi zafakturowano więcej, niż mu dostarczono, różnica trafia do kolumny `Qty to deliver`. Gdy dostarczono więcej, niż zafakturowano, trafia do kolumny `Qty to invoice`. Klient nigdy nie ma obu naraz dla tej samej pozycji.

Kolumny `Qty to receive` i `Qty awaiting invoice` działają tak samo dla każdego dostawcy.

Saldo jest prowadzone osobno dla każdego klienta i każdego dostawcy, więc jedno nie znosi drugiego. Jeśli jednemu klientowi należy się jeszcze 10 krzeseł, a innemu dostarczono 4 krzesła bez faktury, pozycja pokazuje w kolumnie `Qty to deliver` 10, a w kolumnie `Qty to invoice` 4.

Wzór, który warto zapamiętać, gdy faktura zawsze jest pierwsza:

**Ilość posiadanego = Ilość na stanie + Ilość do otrzymania − Ilość do dostarczenia**

Pełna wersja, gdy towar przemieszcza się także przed fakturą:

**Ilość posiadanego = Ilość na stanie + Ilość do otrzymania − Ilość oczekująca na fakturę − Ilość do dostarczenia + Ilość do faktury**

## Wypróbuj

Wprowadzaj dokumenty dla jednej pozycji i obserwuj liczby.

Przykład zaczyna się od czterech dokumentów i czterech ilości, które mają największe znaczenie. Kliknij fakturę zakupową, odbiór towaru, fakturę sprzedaży i list przewozowy, a potem wypróbuj je w innej kolejności: wydaj towar przed wystawieniem faktury albo odbierz towar, zanim dostawca wystawi Ci fakturę. Kolumny `Qty to invoice` i `Qty awaiting invoice` pojawiają się w przykładzie, gdy po raz pierwszy są potrzebne.

Gdy to będzie jasne, przyciskiem „+ Dodaj” u góry przykładu dołącz faktury, które przemieszczają towar w jednym kroku, potem zlecenia i zamówienia, a na koniec ponowne zamawianie.

<div data-widget="inventory-qty"></div>

## Co zmienia każdy dokument

`q` to ilość w wierszu. Kreska oznacza brak zmiany.

| Dokument | Posiadane | Na stanie | Do otrzymania | Do dostarczenia | Zarezerwowane | Na zamówieniu |
|---|---|---|---|---|---|---|
| Zamówienie zakupu | – | – | – | – | – | +q |
| Faktura zakupowa | +q | – | +q | – | – | −q, jeśli jest powiązana z zamówieniem |
| Faktura zakupowa z zaznaczonym polem `Also acts as goods receipt` | +q | +q | – | – | – | −q, jeśli jest powiązana |
| Odbiór towaru | – | +q | −q | – | – | −q, jeśli jest powiązany i jeszcze nie ma faktury |
| Nota debetowa (zwrot do dostawcy) | −q | – | −q | – | – | – |
| Nota debetowa z zaznaczonym polem `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Zlecenie sprzedaży | – | – | – | – | +q | – |
| Faktura sprzedaży | −q | – | – | +q | −q, jeśli jest powiązana ze zleceniem | – |
| Faktura sprzedaży z zaznaczonym polem `Also acts as delivery note` | −q | −q | – | – | −q, jeśli jest powiązana | – |
| List przewozowy | – | −q | – | −q | −q, jeśli jest powiązany i jeszcze nie ma faktury | – |
| Nota kredytowa (zwrot od klienta) | +q | – | – | −q | – | – |
| Nota kredytowa z zaznaczonym polem `Also acts as delivery note` | +q | +q | – | – | – | – |
| Wpływ z pozycją w wierszu (sprzedaż za gotówkę) | −q | −q | – | – | – | – |
| Płatność lub rozliczenie wydatków z pozycją (zakup za gotówkę) | +q | +q | – | – | – | – |
| Odpis zapasów | −q | −q | – | – | – | – |
| Przeniesienie zapasów | – | −q w jednej lokalizacji, +q w drugiej | – | – | – | – |
| Zlecenie produkcyjne | Wyrób gotowy +, materiały − | To samo | – | – | – | – |

Sprzedaż i zakup za gotówkę przemieszczają towar od razu: nie ma etapu „do dostarczenia”, gdy klient wychodzi z towarem.

### Gdy towar przemieszcza się przed fakturą

Tabela powyżej zakłada, że faktura jest pierwsza. Gdy pierwszy przemieszcza się towar, zmienia się druga ilość z pary:

| Dokument | Co się zmienia |
|---|---|
| List przewozowy na towar jeszcze niezafakturowany | `Qty to invoice` +q, a `Qty to deliver` się nie zmienia |
| Faktura sprzedaży na towar już dostarczony | `Qty to invoice` −q, a `Qty to deliver` się nie zmienia |
| Odbiór towaru jeszcze niezafakturowanego | `Qty awaiting invoice` +q, a `Qty to receive` się nie zmienia |
| Faktura zakupowa na towar już odebrany | `Qty awaiting invoice` −q, a `Qty to receive` się nie zmienia |

Ilość posiadana i ilość na stanie zmieniają się tak jak w tabeli powyżej.

Manager dopasowuje faktury i ruchy towaru według klienta i pozycji albo dostawcy i pozycji, a nie dokument po dokumencie. Faktura sprzedaży nie musi wskazywać listu przewozowego i żaden z tych dokumentów nie musi być powiązany ze zleceniem sprzedaży.

Jeden dokument może zrobić po trochu jednego i drugiego. Jeśli klientowi zafakturowano 6 krzeseł, które nadal są u Ciebie, a dostarczasz 10, wartość `Qty to deliver` spada o 6, a wartość `Qty to invoice` rośnie o 4.

### Jak zwalniane są zlecenia i zamówienia

Wiersz zlecenia lub zamówienia przestaje liczyć się jako zarezerwowany lub zamówiony, gdy tylko zostanie **albo** zafakturowany, **albo** dostarczony, zależnie od tego, co nastąpi wcześniej. Od tej chwili ilość jest śledzona dla klienta lub dostawcy, a nie dla zlecenia czy zamówienia, albo po prostu znika:

| Co nastąpiło wcześniej | Dokąd trafia ilość |
|---|---|
| Faktura sprzedaży | `Qty to deliver`, dopóki nie dostarczysz towaru |
| List przewozowy | `Qty to invoice`, dopóki nie wystawisz faktury |
| Faktura zakupowa | `Qty to receive`, dopóki towar nie dotrze |
| Odbiór towaru | `Qty awaiting invoice`, dopóki dostawca nie wystawi Ci faktury |

Dlatego jedno z dwojga wystarczy, żeby zamknąć sprawę zlecenia lub zamówienia. Którejkolwiek połowy jeszcze brakuje, jest ilość, która wciąż Ci o niej przypomina.

Żeby to działało, faktura lub list przewozowy muszą być powiązane ze zleceniem lub zamówieniem. Tak jest, gdy tworzysz dokument przyciskiem `Copy to` z poziomu zlecenia lub zamówienia albo wybierasz je w formularzu dokumentu.

## Pole wyboru, które decyduje o wszystkim

Na fakturze sprzedaży: `Also acts as delivery note`.
Na fakturze zakupowej: `Also acts as goods receipt`.

| | Pole zaznaczone | Pole niezaznaczone |
|---|---|---|
| Faktura sprzedaży | Towar schodzi z `Qty on hand` od razu | Towar zostaje na stanie i jest widoczny w kolumnie `Qty to deliver`, dopóki nie wprowadzisz listu przewozowego |
| Faktura zakupowa | Towar jest dodawany do `Qty on hand` od razu | Towar jest widoczny w kolumnie `Qty to receive`, dopóki nie wprowadzisz odbioru towaru |

To wybór dokonywany na każdym dokumencie, a nie ustawienie firmy czy pozycji. Manager nie sprawdza, czy zakładki `Delivery Notes` lub `Goods Receipts` są włączone.

::: warning Najczęstszy błąd w zapasach
Jeśli nigdy nie zaznaczasz tego pola i nigdy nie wprowadzasz listów przewozowych ani odbiorów towaru, wartość `Qty on hand` stoi w miejscu, a wartości `Qty to deliver` i `Qty to receive` rosną bez końca. Wartość `Qty owned` nadal jest prawidłowa.

Zdecyduj, w jaki sposób pracujesz, i ustaw to w `Form Defaults`:

- **Towar przemieszcza się razem z fakturą:** zaznacz oba pola w `Form Defaults` faktur sprzedaży i faktur zakupowych.
- **Towar przemieszcza się osobno:** zostaw pola niezaznaczone i korzystaj z zakładek `Delivery Notes` oraz `Goods Receipts`.
:::

## Przykład krok po kroku

Sprzedajesz krzesła. Na stanie nie ma nic.

| Krok | Dokument | Na stanie | Do otrzymania | Do dostarczenia | Posiadane | Zarezerwowane | Na zamówieniu |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Zamówienie zakupu na 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Faktura zakupowa na 20, powiązana z zamówieniem | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Odbiór towaru na 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Zlecenie sprzedaży na 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Faktura sprzedaży na 8, powiązana ze zleceniem | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | List przewozowy na 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Po kroku 4 wartość `Qty available` wynosi 12: dwadzieścia na półce, osiem obiecanych. Po kroku 5 nadal wynosi 12: dwadzieścia na półce, osiem należy do klienta.

Ta sama sprzedaż, gdy towar wychodzi pierwszy. Kroki od 1 do 4 są takie jak powyżej.

| Krok | Dokument | Na stanie | Do dostarczenia | Do faktury | Posiadane | Zarezerwowane |
|---|---|--:|--:|--:|--:|--:|
| 4 | Zlecenie sprzedaży na 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | List przewozowy na 8, powiązany ze zleceniem | 12 | 0 | 8 | 20 | 0 |
| 6 | Faktura sprzedaży na 8 | 12 | 0 | 0 | 12 | 0 |

Po kroku 5 krzesła już wyszły, zlecenie niczego już nie rezerwuje, a Twoją własnością nadal jest 20: osiem widocznych w kolumnie `Qty to invoice` jest Twoich, dopóki nie wystawisz na nie faktury.

## Szczegóły po kliknięciu

Każda ilość jest odnośnikiem.

| Kliknij | Aby zobaczyć |
|---|---|
| `Qty on hand` | Ilość w każdej lokalizacji zapasów, a potem transakcje |
| `Qty owned` | Każdą transakcję dla pozycji, z sumą narastającą |
| `Qty to deliver` | Którzy klienci czekają |
| `Qty to invoice` | Którzy klienci mają towar, na który nie wystawiono jeszcze faktury |
| `Qty to receive` | Którzy dostawcy jeszcze nie dostarczyli towaru |
| `Qty awaiting invoice` | Którzy dostawcy jeszcze nie wystawili Ci faktury |
| `Qty reserved` | Zlecenia sprzedaży |
| `Qty on order` | Zamówienia zakupu |

## Ponowne zamawianie

Zaznacz w pozycji pole `Reorder point` i wpisz wartość w polu `Qty desired`. Dodaj do listy kolumnę `Qty to order`. Posortuj według niej, a otrzymasz listę zakupów, która uwzględnia już towar w drodze i towar wcześniej obiecany.

## Dlaczego to tak działa

Warto znać powody trzech decyzji o tym, jak Manager liczy.

### Zleceniu lub zamówieniu wystarczy jedno z dwojga

Może się wydawać, że zlecenie lub zamówienie powinno pozostać otwarte, dopóki nie zostanie i zafakturowane, i dostarczone. Manager zwalnia je już po pierwszym z dwojga, z następujących powodów:

- **Nie każdy używa obu dokumentów.** Jeśli zaznaczasz pole `Also acts as delivery note` albo w ogóle nie śledzisz dostaw, reguła czekająca na oba dokumenty zostawiałaby każde zlecenie otwarte na zawsze.
- **Tylko jeden dokument musi być powiązany ze zleceniem lub zamówieniem.** Druga połowa jest odnajdywana według klienta i pozycji, więc jest liczona, nawet jeśli nikt nie wybrał na niej zlecenia.
- **Nic nie ginie.** Połowa, której jeszcze brakuje, nie jest zapominana, tylko przenoszona: do kolumny `Qty to deliver` lub `Qty to invoice` przy sprzedaży, do kolumny `Qty to receive` lub `Qty awaiting invoice` przy zakupie. Te liczby pozostają, dopóki nie zostanie wprowadzony drugi dokument.

Zlecenie lub zamówienie odpowiada więc na jedno pytanie: czy jest na nim coś, z czym nikt jeszcze nic nie zrobił? To, co nadal należy się klientowi od Ciebie albo Tobie od klienta, to pytanie o klienta, i właśnie tam Manager na nie odpowiada.

### Faktury i dostawy są dopasowywane według pozycji, a nie jedna do jednej

Dziesięć krzeseł tego samego rodzaju jest wymiennych. Jeśli dostarczono klientowi 10 krzeseł w trzech kursach, a fakturę wystawiasz raz, na koniec miesiąca, nie ma znaczenia, który wiersz faktury dotyczy którego kursu: 10 dostarczonych i 10 zafakturowanych oznacza, że nic nie pozostaje do rozliczenia.

Dlatego faktura sprzedaży nie musi wskazywać swoich listów przewozowych, a zbiorcze fakturowanie wielu małych dostaw działa bez dodatkowych kroków.

### Każdy klient i każdy dostawca jest liczony osobno

Towaru, który należy się jednemu klientowi, nie pokrywa towar dostarczony komuś innemu. Gdyby te dwie ilości zsumować, 10 krzeseł nadal należnych jednemu klientowi i 10 dostarczonych innemu bez faktury wyglądałoby tak, jakby nie było nic do zrobienia, a do zrobienia są dwie rzeczy. To samo dotyczy dostawców.

## Ujemna „Ilość na stanie”

Manager pozwala, by wartość `Qty on hand` spadła poniżej zera, i pokazuje ją na czerwono. Oznacza to, że według wprowadzonych danych wyszło więcej towaru, niż przyszło. Typowe przyczyny: niewprowadzony odbiór towaru, zakup wprowadzony po sprzedaży albo faktura zakupowa bez zaznaczonego pola `Also acts as goods receipt`. Zobacz [Problemy z zapasami](/inventory/troubleshooting/).

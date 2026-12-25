---
title: "Konta specjalne"
description: "Elastyczne miejsce na pożyczki, kaucje, kwoty zatrzymane i wszystko inne, dla czego potrzeba wielu osobnych sald."
sourceHash: "d98f10bb54f2"
---
Czasem potrzeba wielu kont tego samego rodzaju, każdego z własnym saldem, które nie są ani klientami, ani dostawcami, ani pracownikami, ani kontami bankowymi. Zakładanie dla każdego z nich osobnego konta w planie kont zaśmieciłoby bilans. Rozwiązaniem są konta specjalne.

Konto specjalne działa jak klient albo dostawca: ma własne saldo, a wszystkie konta specjalne jednego rodzaju sumują się do jednej pozycji w bilansie.

## Do czego się przydają

| Zastosowanie | Każde konto specjalne to | Konto kontrolne w grupie |
|---|---|---|
| Zaciągnięte pożyczki | Jedna pożyczka | Zobowiązania |
| Udzielone pożyczki | Jeden pożyczkobiorca | Aktywa |
| Kaucje przyjęte od klientów lub najemców | Jeden klient lub najemca | Zobowiązania |
| Wpłacone kaucje | Jeden wynajmujący lub dostawca | Aktywa |
| Kwoty zatrzymane z tytułu umów | Jedna umowa | Aktywa lub zobowiązania |
| Pieniądze przechowywane powierniczo dla klientów | Jeden klient | Zobowiązania |
| Konta pożyczek od członków zarządu lub udziałowców | Jedna osoba | Zobowiązania lub aktywa |
| Karty podarunkowe i saldo sklepowe | Jedna karta lub jeden klient | Zobowiązania |

Konta specjalne są wyłącznie kontami bilansowymi. Nie można ich używać do przychodów ani kosztów.

## Konfiguracja

1. Włącz zakładkę `Special Accounts`, klikając `Customize`.
2. Zdecyduj, gdzie w bilansie mają się znaleźć. Domyślnie wszystkie konta specjalne sumują się do jednej pozycji o nazwie `Special Accounts` w aktywach. Dla zobowiązań albo aby rozdzielić różne rodzaje, utwórz niestandardowe konta kontrolne: `Settings` → `Control Accounts`, dla kont specjalnych, `New Control Account`, z nazwą na przykład „Zobowiązania z tytułu pożyczek” i właściwą grupą bilansową. Zobacz [Konta kontrolne](/accountants/control-accounts/).
3. Kliknij `New Special Account`.

| Pole | Co wpisać |
|---|---|
| `Name` | Na przykład „Kredyt na sprzęt, First Bank” |
| `Code` | Opcjonalny |
| `Currency` | Jeśli saldo jest prowadzone w walucie obcej |
| `Tax Code` | Domyślny kod podatkowy dla transakcji na tym koncie, jeśli jest potrzebny |
| `Division` | Jeśli używasz działów |
| `Control account` | Konto kontrolne, do którego to konto się sumuje |

## Używanie

W wierszu dowolnego wpływu (w Managerze: „Rachunek”), płatności, faktury albo wpisu do księgi wybierz konto kontrolne (na przykład „Zobowiązania z tytułu pożyczek”), a następnie konto specjalne.

::: example Kredyt
1. Konto kontrolne „Zobowiązania z tytułu pożyczek” w zobowiązaniach. W nim konto specjalne „Kredyt na sprzęt, First Bank”.
2. Wpływa kredyt: wpływ 30,000 na „Zobowiązania z tytułu pożyczek” → „Kredyt na sprzęt, First Bank”.
3. Co miesiąc spłacasz 900, z czego 200 to odsetki: płatność z dwoma wierszami, 700 na konto specjalne i 200 na konto „Koszty odsetek”.

Zakładka `Special Accounts` pokazuje saldo pozostałe do spłaty.
:::

::: example Kaucja klienta
1. Konto kontrolne „Kaucje przyjęte od klientów” w zobowiązaniach. Jedno konto specjalne dla każdego klienta.
2. Kaucja przyjęta: wpływ na konto specjalne.
3. Kaucja zwrócona: płatność na konto specjalne.
:::

::: example Pieniądze przechowywane powierniczo
Zarządczyni nieruchomości pobiera czynsz dla właścicieli budynków, którymi się opiekuje. Tworzy konto kontrolne „Środki powiernicze do wypłaty” w zobowiązaniach i po jednym koncie specjalnym dla każdej nieruchomości. Otrzymany czynsz trafia na konto specjalne nieruchomości. Pieniądze przekazane właścicielowi albo wydane na nieruchomość są z niego zdejmowane. Bilans pokazuje jedną pozycję bez względu na to, iloma nieruchomościami zarządza, a zakładka `Special Accounts` pokazuje, ile jest przechowywane dla każdej z nich.
:::

::: example Saldo sklepowe
1. Konto kontrolne „Saldo sklepowe klientów” w zobowiązaniach. Jedno konto specjalne dla każdej karty podarunkowej lub każdego klienta.
2. Karta podarunkowa zostaje sprzedana za 400: wpływ na konto specjalne.
3. Klient kupuje coś za 500 i używa karty: wpływ z dwoma wierszami, 500 na Twoje konto sprzedaży i −400 na konto specjalne. Klient dopłaca pozostałe 100.

Konto specjalne wraca do zera, więc tych samych środków nie da się wykorzystać dwa razy. Saldo klienta można sprawdzić na zakładce `Special Accounts`, nawet jeśli zapomni on karty.
:::

Gdy konto specjalne nie jest już potrzebne, na przykład po spłacie kredytu, edytuj je i zaznacz `Inactive`. Nie można go usunąć, dopóki odwołują się do niego transakcje.

## Konto specjalne czy coś innego?

| Potrzebujesz | Użyj |
|---|---|
| Jednej lub dwóch pożyczek | Wystarczy zwykłe konto zobowiązań w planie kont |
| Wielu sald tego samego rodzaju | Kont specjalnych |
| Salda dla każdego właściciela | [Kont kapitałowych](/assets/capital-accounts/) |
| Salda dla każdego klienta za towary i usługi | [Klientów](/sales/customers/) |
| Przedpłaty od klienta na poczet faktury | Własnego konta klienta: zobacz [Otrzymywanie zapłaty](/sales/getting-paid/) |

---
title: "Konta kapitałowe"
description: "Śledź, ile każdy właściciel wniósł do firmy, ile z niej wypłacił i ile zarobił."
sourceHash: "7187821dab87"
---
Konto kapitałowe rejestruje udział jednego właściciela w firmie. Używaj go dla jednoosobowych przedsiębiorców, wspólników i członków podobnych firm prowadzonych przez właścicieli.

::: owner
W księgach firma i jej właściciel są od siebie oddzieleni, nawet jeśli prawo traktuje ich jak jedno. Gdy przelewasz własne pieniądze na firmowe konto bankowe, firma ich nie zarobiła: jest Ci je winna. Gdy wypłacasz pieniądze dla siebie, firma ich nie wydała: oddała Ci część Twojego udziału. Konto kapitałowe to miejsce, w którym rejestruje się jedno i drugie.
:::

## Konfiguracja

1. Włącz zakładkę `Capital Accounts`, klikając `Customize`.
2. Kliknij `New Capital Account` i wpisz imię i nazwisko właściciela. Dodaj jedno konto dla każdego właściciela.

Wszystkie konta kapitałowe sumują się do pozycji `Capital Accounts` w kapitale własnym w bilansie. Saldo każdego z nich widać na zakładce `Capital Accounts`.

Ile ich potrzeba, zależy od firmy: jedno dla jednoosobowego przedsiębiorcy, po jednym dla każdego wspólnika w spółce osobowej, po jednym dla każdego beneficjenta trustu, po jednym dla każdego uczestnika funduszu.

Pozycję w bilansie można przemianować, na przykład na „Kapitał właściciela” u jednoosobowego przedsiębiorcy. Edytuj konto w `Settings` → `Chart of Accounts`.

Gdy właściciel odchodzi, jego konta kapitałowego nie można usunąć, bo odwołują się do niego transakcje. Edytuj je i zaznacz `Inactive`.

## Rejestrowanie transakcji właściciela

| Co się stało | Zarejestruj | Wiersz |
|---|---|---|
| Właściciel wpłaca pieniądze do firmy | Wpływ (w Managerze: „Rachunek”) | `Capital Accounts` → właściciel |
| Właściciel wypłaca pieniądze | Płatność | `Capital Accounts` → właściciel |
| Firma płaci prywatny rachunek właściciela | Płatność | `Capital Accounts` → właściciel |
| Właściciel płaci koszt firmowy z własnej kieszeni | [Rozliczenie wydatków](/purchases/expense-claims/) z właścicielem w polu `Paid by` | Konto kosztów |
| Właściciel bierze towar dla siebie | [Odpis zapasów](/inventory/locations-and-write-offs/) | Konto: `Capital Accounts` → właściciel |
| Płatność jest częściowo prywatna, na przykład rachunek za telefon | Płatność z dwoma wierszami | Konto kosztów dla części firmowej, `Capital Accounts` → właściciel dla reszty |

Żadna z tych transakcji nie jest przychodem ani kosztem, więc żadna nie zmienia zysku.

## Podkonta: z czego składa się saldo

Saldo konta kapitałowego to jedna kwota. Aby zobaczyć, z czego się składa, użyj podkont. Przejdź do `Settings` → `Capital subaccounts` i utwórz na przykład:

- Wpłacone fundusze
- Wypłaty właściciela
- Udział zysków

Te same podkonta dotyczą wszystkich kont kapitałowych. Księgując na `Capital Accounts`, wybierasz wtedy właściciela i podkonto.

`Reports` → `Capital Accounts Summary` pokazuje saldo początkowe każdego właściciela, obroty według podkont i saldo końcowe.

## Zysk

Zysk nie jest dopisywany do kont kapitałowych automatycznie. Gromadzi się na koncie `Retained earnings`.

- **Jednoosobowy przedsiębiorca:** możesz go tam zostawić. Kapitał własny to `Capital Accounts` plus `Retained earnings`, a jedno i drugie należy do Ciebie.
- **Spółka osobowa:** na koniec roku podziel zysk między wspólników wpisem do księgi. Dzięki temu zysk nie narasta rok po roku na koncie `Retained earnings` i widać, jaka jego część należy teraz do każdego wspólnika.

| Konto | Winien | Ma |
|---|--:|--:|
| Zysk z lat ubiegłych | 60,000.00 | |
| Rachunki kapitałowe → Wspólnik A → Udział zysków | | 36,000.00 |
| Rachunki kapitałowe → Wspólnik B → Udział zysków | | 24,000.00 |

Zobacz [Koniec roku](/accountants/year-end/).

## Wynagrodzenie właściciela

W wielu krajach jednoosobowy przedsiębiorca ani wspólnik nie może być pracownikiem własnej firmy, a pieniądze, które bierze, są wypłatami właściciela, nie wynagrodzeniem. Rejestruj je na jego koncie kapitałowym. Członek zarządu spółki, który jest na liście płac, jest [pracownikiem](/payroll/employees/). Zapytaj księgowego, która zasada dotyczy Ciebie.

## Spółki kapitałowe

Kapitał własny spółki kapitałowej to zwykle kapitał zakładowy i zysk z lat ubiegłych, a nie konta kapitałowe. Utwórz konto „Kapitał zakładowy” w grupie `Equity` w planie kont. Dla konta pożyczki od członka zarządu lub udziałowca użyj [konta specjalnego](/assets/special-accounts/) albo konta zobowiązań.

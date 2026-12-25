---
title: "Motywy i stopki"
description: "Zmień wygląd faktur i innych dokumentów oraz dodaj u dołu tekst, na przykład dane bankowe i warunki."
sourceHash: "6bffc3093548"
---
O wyglądzie wydrukowanego dokumentu decydują trzy rzeczy:

| Co | O czym decyduje | Nakład pracy |
|---|---|---|
| Informacje o firmie | Twoja nazwa, adres i logo u góry | Minuta |
| Stopki | Tekst u dołu: dane do płatności, warunki, uwagi | Kilka minut |
| Motywy | Cały układ | Większy. Potrzebna jest znajomość HTML albo czyjaś pomoc |

Większości firm wystarczają dwie pierwsze.

## Informacje o firmie

`Settings` → `Business Details`. Wpisz nazwę i adres, a w polu `Image` dodaj logo. Pojawiają się one na każdym dokumencie.

## Stopki

Stopka to blok tekstu drukowany u dołu dokumentu. Typowe stopki:

- Dane rachunku bankowego do płatności
- Warunki płatności i zasady naliczania opłat za opóźnienie
- Podziękowanie
- Tekst, którego przepisy Twojego kraju wymagają na fakturach

### Tworzenie stopki

1. Przejdź do `Settings` → `Footers`.
2. Wybierz rodzaj dokumentu: faktury sprzedaży, oferty, zamówienia zakupu, odcinki wypłaty i tak dalej. Każdy rodzaj ma własną listę.
3. Kliknij `New Footer`.
4. Wpisz `Name`, czyli nazwę na własny użytek, oraz `Content`.

`Content` może być zwykłym tekstem albo kodem HTML. Formularz zawiera listę znaczników, które można wstawić: są one zastępowane wartościami z dokumentu, gdy jest on drukowany.

Zwykły tekst zachowuje podziały wierszy. HTML daje kontrolę nad wyglądem:

| Chcesz uzyskać | Zawartość |
|---|---|
| Warunki małym szarym drukiem | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Pustą ramkę na podpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Stopki używaj do tekstu, który jest taki sam na każdym dokumencie, na przykład danych bankowych i warunków. Do tego, co zmienia się z dokumentu na dokument, użyj [pola niestandardowego](/customize/custom-fields/). Tekst sformatowany umieszczaj w stopce, a nie w opisie ani w tekstowym polu niestandardowym: te są drukowane tak, jak zostały wpisane, więc HTML pojawi się w nich jako kod.

### Używanie stopki

Na dokumencie wybierz ją w polu `Footers`. Możesz wybrać więcej niż jedną: są drukowane jedna pod drugą.


Aby stopka była na każdym nowym dokumencie danego rodzaju, ustaw ją w `Form Defaults` na zakładce: otwórz `Sales Invoices`, kliknij `Form Defaults`, wybierz stopkę, kliknij `Update`.

### Obrazy w stopkach

Aby dodać obraz, na przykład podpis lub kod QR do płatności, trzeba go osadzić w kodzie HTML stopki jako znacznik `<img>` z danymi Base64.

## Tytuły

Każdy typ dokumentu ma pole wyboru `Custom title`. Zaznacz je, aby zastąpić domyślny nagłówek: „Faktura podatkowa” zamiast „Faktura”, „Pro forma” dla oferty.

## Motywy

Motyw zastępuje standardowy układ dokumentów Twoim własnym projektem. W ustawieniach Managera motywy są nazwane „Szablony”.

### Gotowy motyw

Otwórz `Extensions` na górnym pasku i poszukaj rozszerzenia z motywami. Oferuje ono projekty, które można zainstalować bez pisania czegokolwiek. Zobacz [Rozszerzenia](/customize/extensions/).

### Tworzenie własnego motywu

1. Przejdź do `Settings` → `Themes` i kliknij `New Theme`.
2. Wpisz `Name`.
3. Pole `Template` zawiera projekt. Nowy motyw zaczyna od działającego szkieletu.

Motyw to kompletna strona HTML z własnymi stylami i skryptem. Gdy dokument jest wyświetlany, strona wczytuje jego dane i je rozmieszcza. Komentarze w szkielecie opisują dane i podpowiadają, by przekazać szkielet asystentowi AI razem z opisem oczekiwanego projektu, co jest praktycznym sposobem na uzyskanie motywu bez nauki HTML.

Motywy ze starszych wersji, napisane w języku szablonów Liquid (rozpoznasz je po znacznikach takich jak `{{ business.name }}`), nadal działają, ale nowe motywy powinny korzystać z obecnego formatu.

### Stosowanie motywu

- Na jednym dokumencie: zaznacz `Custom theme` i wybierz motyw.
- Na każdym nowym dokumencie danego rodzaju: ustaw go w `Form Defaults` na tej zakładce.

Motyw nie ma własnego podglądu. Trzymaj dokument, który używa motywu, otwarty w drugiej karcie przeglądarki i odświeżaj go po każdej zmianie.

## Co pojawia się na dokumencie

O wielu elementach wydrukowanego dokumentu decydują pola wyboru na samym dokumencie, a nie motyw:

| Pole wyboru | Efekt |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Pokazuje te kolumny |
| `Show tax amount column` | Pokazuje podatek w każdym wierszu |
| `Show item images` | Pokazuje w każdym wierszu zdjęcie pozycji |
| `Hide` → `Due date`, `Balance due` | Pomija te elementy |
| `Total amount in base currency` | Dodaje na fakturach w walucie obcej sumę w Twojej walucie |
| `Hide item name on printed documents` (przy pozycji) | Drukuje tylko kod pozycji |

Te, których chcesz używać zawsze, ustaw w `Form Defaults`.

Formaty dat i liczb pochodzą z `Settings` → `Date & Number Format`.

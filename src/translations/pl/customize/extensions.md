---
title: "Rozszerzenia"
description: "Dodatki, które konfigurują podatki Twojego kraju, budują plan kont, dostarczają motywy dokumentów i nie tylko."
sourceHash: "388f8d754fd8"
---
Rozszerzenia dodają do Managera to, co nie jest wbudowane dla wszystkich: konfiguracje podatków i deklaracje dla poszczególnych krajów, gotowe plany kont, wzory dokumentów oraz narzędzia do konkretnych zadań.

## Znajdowanie i otwieranie rozszerzenia

Kliknij `Extensions` na górnym pasku. Katalog pokazuje dostępne rozszerzenia, pogrupowane według regionu i dopasowane do Twojego języka.

Znajdziesz tam między innymi:

| Rodzaj | Przykłady |
|---|---|
| Narzędzia konfiguracyjne | Kreator planu kont; narzędzie kopiujące konfigurację z jednej firmy do drugiej |
| Wygląd | Motywy dokumentów |
| Pakiety krajowe | Kody podatkowe, deklaracje podatkowe i narzędzia płacowe dla poszczególnych krajów, między innymi Australii, Wielkiej Brytanii, Irlandii, Nowej Zelandii, Holandii, Republiki Południowej Afryki, Zjednoczonych Emiratów Arabskich, Arabii Saudyjskiej, Bahrajnu, Omanu i Ghany |
| Społeczność | Rozszerzenia napisane przez innych użytkowników |

Kliknij rozszerzenie, aby je otworzyć. Otwiera się w panelu obok Twojej pracy.

::: tip Zacznij od tego przy konfiguracji
Jeśli istnieje pakiet dla Twojego kraju, uruchom go, zanim zaczniesz ręcznie tworzyć kody podatkowe. Oszczędza to czas i zapewnia poprawne kategorie raportowania.
:::

## Co może zrobić rozszerzenie

Rozszerzenie to mała strona internetowa, która pracuje na danych Twojej firmy przez interfejs programistyczny Managera. Działa jako **Ty**: widzi i zmienia tylko to, do czego uprawnienia ma Twój użytkownik. Nie może samo nadać sobie szerszego dostępu.

Oznacza to również, że rozszerzenie może zmienić Twoje dane. Zanim uruchomisz takie, które wprowadza zmiany, zrób [kopię zapasową](/admin/backup/).

## Przyciski niestandardowe

Przycisk niestandardowy umieszcza rozszerzenie na konkretnym ekranie, więc masz je pod ręką, jednym kliknięciem, tam, gdzie jest potrzebne.

Przejdź do `Settings` → `Custom Buttons` i kliknij `New Custom Button`.

| Pole | Co wpisać |
|---|---|
| `Name` | Etykieta przycisku |
| Źródło | Zewnętrzny adres internetowy zaczynający się od https albo kod HTML samej strony |
| `Placement` | Ekran, na którym pojawia się przycisk, na przykład podgląd faktury sprzedaży |

## Pisanie własnych rozszerzeń

Jeśli umiesz napisać stronę internetową, umiesz też napisać rozszerzenie. Komunikuje się ono z Managerem przez ten sam interfejs, który opisano w artykule [API](/admin/api/). Dokumentacja dla programistów znajduje się na stronie [www.manager.io](https://www.manager.io/extend/).

## Starsze rozszerzenia skryptowe

Firmy, które korzystały z wcześniejszego rodzaju rozszerzeń, znajdą je w `Settings` → `Obsolete Features`. Zachowano je po to, by stare pliki nadal działały, i nie należy ich używać do niczego nowego.

---
title: "Zestawy i zlecenia produkcyjne"
description: "Sprzedawaj kilka pozycji jako jeden pakiet i zamieniaj materiały w wyroby gotowe."
sourceHash: "874ed90b192b"
---
Pozycje złożone z innych pozycji obsługują dwie funkcje. Różni je jedno: **zestaw** sam nigdy nie jest na stanie, a **zlecenie produkcyjne** tworzy nową pozycję, która na stanie jest.

| | Zestaw | Zlecenie produkcyjne |
|---|---|---|
| Czym jest | Pakietem sprzedawanym w jednym wierszu | Zapisem wytworzenia czegoś |
| Ma własną ilość na stanie | Nie | Tak: wyrób gotowy |
| Kiedy składniki schodzą ze stanu | W chwili sprzedaży | W chwili produkcji |
| Do czego się nadaje | Zestawy prezentowe, pakiety startowe, pakiety kompletowane przy sprzedaży | Produkcja, montaż na magazyn, przepakowywanie |

## Zestawy

### Utwórz zestaw

Przejdź do `Settings` → `Inventory Kits` i kliknij `New Inventory Kit`.

| Pole | Co wpisać |
|---|---|
| `Item code`, `Item name` | Jak zestaw ma być widoczny na dokumentach |
| `Unit Name` | Opcjonalne |
| `Bill of materials` | Pozycje zapasów wchodzące w skład jednego zestawu i ilość każdej z nich |
| Pola `Autofill` | Domyślny opis, cena sprzedaży i kod podatkowy |
| `Custom income account` | Jeśli sprzedaż zestawów ma trafiać na inne konto niż `Inventory - sales` |

### Sprzedaj zestaw

Wybierz zestaw w polu `Item` na fakturze sprzedaży, zleceniu sprzedaży lub ofercie. Klient widzi jeden wiersz z jedną ceną.

W tle ilość każdego składnika maleje o jego ilość w zestawie pomnożoną przez liczbę sprzedanych zestawów, a koszt każdego składnika trafia do kosztu własnego sprzedaży.

::: example
„Zestaw startowy do kawy” zawiera 1 młynek i 2 paczki kawy ziarnistej i kosztuje 90. Sprzedajesz 3 zestawy.

- Przychód: 270.
- Stan: młynków ubywa 3, paczek kawy ubywa 6.
- Koszt własny sprzedaży: 3 × koszt jednostkowy młynka + 6 × koszt jednostkowy paczki kawy.
:::

Nie ma żadnego etapu montażu, a samego zestawu nie trzeba liczyć na stanie.

## Zlecenia produkcyjne

Zlecenie produkcyjne mówi: „tego dnia zużyliśmy te materiały i wytworzyliśmy tyle sztuk tej pozycji”.

### Przygotowanie

1. Utwórz pozycje zapasów dla materiałów i dla wyrobu gotowego.
2. Włącz zakładkę `Production Orders` za pomocą przycisku `Customize`.

### Zapisz produkcję

Kliknij `New Production Order`.

| Pole | Co wpisać |
|---|---|
| `Date` | Kiedy zakończono produkcję |
| `Reference` | Opcjonalne |
| `Inventory Location` | Gdzie się odbyła. Materiały są pobierane z tej lokalizacji i do niej trafiają wyroby gotowe |
| `Description` | Opcjonalne |
| `Finished item`, `Qty` | Co i w jakiej ilości wytworzono |
| `Bill of materials` | Każdy materiał i **łączna** ilość zużyta na całą partię, a nie na jedną sztukę |
| `Add non-inventory cost into production` | Zaznacz, aby doliczyć koszty, które nie są materiałami. Każdy wiersz ma pola `Account` i `Amount` |

### Co robi zlecenie

- Ilość każdego materiału maleje.
- Ilość wyrobu gotowego rośnie.
- Koszt materiałów, po ich kosztach jednostkowych z tego dnia, powiększony o doliczone przez Ciebie koszty, staje się kosztem wyrobów gotowych.

::: example
Robisz 100 słoików dżemu z 40 kg owoców (koszt jednostkowy 2.00), 30 kg cukru (koszt jednostkowy 1.00) i 100 słoików (koszt jednostkowy 0.50). Doliczasz 60 za robociznę.

| | Ilość | Koszt jednostkowy | Koszt |
|---|--:|--:|--:|
| Owoce | 40 | 2.00 | 80.00 |
| Cukier | 30 | 1.00 | 30.00 |
| Słoiki | 100 | 0.50 | 50.00 |
| Robocizna (koszt doliczony) | | | 60.00 |
| **100 słoików dżemu** | | | **220.00** |

Jeden słoik dżemu kosztuje 2.20.
:::

### Doliczanie robocizny i kosztów pośrednich

Opcja `Add non-inventory cost into production` przenosi kwotę z innego konta do kosztu wyrobów gotowych. W przykładzie kwota 60 jest księgowana po stronie Ma wybranego konta, zwykle konta kosztów wynagrodzeń, i staje się częścią salda konta `Inventory on hand`. Ten koszt wynagrodzeń trafia potem do rachunku zysków i strat jako koszt własny sprzedaży w chwili sprzedaży dżemu, a nie jako wynagrodzenia w chwili ich wypłaty.

### Potem uruchom korektę kosztów zapasów

Koszt wyrobu gotowego zależy od kosztów jednostkowych jego materiałów, a koszt jednostkowy samego wyrobu gotowego ustala funkcja `Inventory Cost Correction`. Uruchom ją po wprowadzeniu zleceń produkcyjnych. Radzi sobie ona z łańcuchami, w których wyrób z jednego zlecenia produkcyjnego jest materiałem w innym. Zobacz [Wycena zapasów](/inventory/costing/).

### Naprawy i ulepszenia pozycji będącej na stanie

Zlecenie produkcyjne może też doliczyć koszt do pozycji, którą już masz, bez wytwarzania kolejnych sztuk. Wpisz tę pozycję w polu `Finished item`, a w polu `Qty` podaj 0. Użyte części wymień na liście `Bill of materials`, a robociznę dolicz opcją `Add non-inventory cost into production`.

Części schodzą ze stanu. Ich koszt oraz robocizna są doliczane do wartości wyrobu gotowego. Jego ilość się nie zmienia, więc średni koszt rośnie.

::: example
Sprzedawca samochodów prowadzi każdy samochód na sprzedaż jako pozycję zapasów, a części zamienne również jako pozycje zapasów. Przed sprzedażą używanego samochodu warsztat zakłada dwie nowe opony z magazynu i poświęca na to robociznę o wartości 80. Zlecenie produkcyjne ma samochód jako wyrób gotowy z ilością 0, dwie opony na liście materiałów i 80 doliczonego kosztu. Opony schodzą ze stanu, a koszt samochodu rośnie o koszt opon plus 80. Gdy samochód zostanie sprzedany, cały ten koszt stanie się kosztem własnym sprzedaży.
:::

### Co warto wiedzieć

- Produkcję zapisuje się w jednym kroku. Nie ma osobnego etapu „produkcji w toku”: wprowadź zlecenie produkcyjne, gdy wyroby są gotowe.
- Jeśli faktycznie zużyte materiały różnią się od receptury, wpisz to, co faktycznie zużyto.
- Do przepakowania, na przykład podziału worka 25 kg na torebki po 1 kg, użyj zlecenia produkcyjnego: materiałem jest 1 worek, a wyrobem gotowym 25 torebek.

## Co wybrać?

- Trzymasz wyroby gotowe na półce i chcesz wiedzieć, ile ich jest: zlecenie produkcyjne.
- Kompletujesz pakiet dopiero wtedy, gdy ktoś go zamówi: zestaw.

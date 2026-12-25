---
title: "Zysk to nie gotówka"
description: "Dlaczego rentownej firmie mogą skończyć się pieniądze, co oznaczają metoda memoriałowa i kasowa i jak Manager pozwala zobaczyć obie."
sourceHash: "eaab2c916b02"
---
Początkujący właściciele firm często oceniają kondycję firmy po saldzie konta bankowego. To niewłaściwa liczba do tego celu. Firma może być rentowna i nie mieć gotówki albo przynosić straty przy pokaźnym saldzie w banku.

## Dlaczego jedno różni się od drugiego

Cztery rzeczy zmieniają gotówkę, nie ruszając zysku, albo zysk, nie ruszając gotówki:

| Zdarzenie | Gotówka | Zysk |
|---|---|---|
| Wystawiasz fakturę klientowi, który zapłaci w przyszłym miesiącu | Na razie bez zmian | Rośnie teraz |
| Dostawca wystawia Ci fakturę, którą zapłacisz w przyszłym miesiącu | Na razie bez zmian | Maleje teraz |
| Kupujesz sprzęt lub zapasy | Maleje teraz | Na razie bez zmian (kosztem stanie się później, jako amortyzacja albo w chwili sprzedaży zapasów) |
| Zaciągasz pożyczkę, spłacasz pożyczkę albo właściciel wpłaca lub wypłaca pieniądze | Zmienia się | Nigdy się nie zmienia |

## Dwa sposoby liczenia

**Metoda memoriałowa** zalicza przychód w chwili, gdy go zarabiasz (data faktury), a koszt w chwili, gdy go ponosisz (data faktury od dostawcy). Tak księgowi mierzą wyniki i tak Manager prowadzi Twoje księgi.

**Metoda kasowa** zalicza przychód w chwili, gdy pieniądze wpływają, a koszt w chwili, gdy pieniądze wychodzą. Niektóre organy podatkowe pozwalają małym firmom rozliczać się w ten sposób.

Poniższy przykład to ta sama firma policzona na oba sposoby. Zaczyna się od jednej faktury: zmień miesiąc jej wystawienia i miesiąc zapłaty. Następnie przyciskiem „+ Dodaj” u góry dodaj płatności częściowe, a potem fakturę od dostawcy i czynsz.

<div data-widget="cash-accrual"></div>

## Ten sam przykład w tabeli

Klient dostaje w styczniu fakturę na 4,000, połowę płaci w lutym, a resztę w marcu. Faktura od dostawcy na 1,500 ma datę styczniową i zostaje zapłacona w lutym. Czynsz wynosi 500 miesięcznie.

| Miesiąc | Memoriałowo: przychody | Memoriałowo: koszty | Memoriałowo: zysk | Kasowo: przychody | Kasowo: koszty | Kasowo: zysk |
|---|--:|--:|--:|--:|--:|--:|
| Styczeń | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Luty | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marzec | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Kwiecień | 0 | 500 | (500) | 0 | 500 | (500) |
| **Razem** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Sumy się zgadzają. Różni się tylko moment ujęcia.

## W Managerze wybierasz metodę dla każdego raportu

Nigdy nie mówisz Managerowi, że „ta firma rozlicza się kasowo”. Faktury zawsze wprowadzasz z datą wystawienia, a wpływy z datą, w której pieniądze wpłynęły. Potem w każdym raporcie wybierasz w polu `Accounting method` metodę memoriałową (`Accrual basis`) albo kasową (`Cash basis`).

- Raporty `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` oraz raporty podatkowe mają tę opcję.
- Zakładka `Summary` ma w formularzu `Edit` pole wyboru `Show balances on cash basis`.

Przy metodzie kasowej Manager zalicza każdą fakturę proporcjonalnie do tego, jaka jej część została zapłacona. Faktura zapłacona w połowie pokazuje połowę swojego przychodu i połowę podatku. Niezapłacone faktury znikają z pozycji `Accounts receivable` i `Accounts payable`.

::: tip Której metody używać?
Do prowadzenia firmy używaj metody memoriałowej: mówi ona, czy naprawdę zarabiasz. Metody kasowej używaj tylko tam, gdzie wymagają jej przepisy podatkowe. Jeśli nie masz pewności, która Cię dotyczy, zapytaj swojego księgowego albo urząd skarbowy.
:::

## Obserwowanie gotówki

Aby zobaczyć, gdzie podziała się gotówka, skorzystaj z tych narzędzi:

- Zakładka `Bank and Cash Accounts` pokazuje saldo każdego konta.
- Raport `Cash Flow Statement` wyjaśnia zmianę stanu gotówki w okresie, w podziale na działalność operacyjną, inwestycyjną i finansową.
- Raport `Aged Receivables` pokazuje, kto jest Ci winien pieniądze i od jak dawna. Niezapłacone faktury to zysk, którego jeszcze nie można wydać.

Więcej w przewodniku [Sprawozdania finansowe](/reports/financial-statements/).

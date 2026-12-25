---
title: "Vrubopisy"
description: "Zaznamenejte snížení částky, kterou dlužíte dodavateli, při vrácení zboží, chybně vyšší fakturaci a dodatečných slevách."
sourceHash: "c7f8e7cf32bd"
---
Vrubopis je na straně nákupů protějškem dobropisu. Snižuje částku, kterou dlužíte dodavateli, a zároveň snižuje náklad nebo zásoby, které jste zaúčtovali.

Dodavatelé dokladu, který vám posílají, obvykle říkají „dobropis“, protože z jejich pohledu to dobropis je. V Manageru jej zadáváte jako vrubopis (na obrazovce se karta vrubopisů jmenuje „Dluhopisy“).

Použijte jej, když:

- vracíte dodavateli zboží,
- dodavatel vám naúčtoval příliš mnoho a opravuje to, nebo
- vám dodavatel po vystavení faktury poskytne dodatečnou slevu.

Kartu `Debit Notes` zapněte přes `Customize`.

## Vytvoření vrubopisu

Z nákupní faktury: `Copy to` → `New Debit Note`. Odstraňte řádky, kterých se oprava netýká, a ostatní upravte.

Nebo klikněte na `New Debit Note`.

| Pole | Co zadat |
|---|---|
| `Issue date` | Datum uvedené na dobropisu dodavatele |
| `Reference` | Číslo dokladu dodavatele |
| `Supplier` | Od koho doklad je |
| `Purchase Invoice` | Faktura, ke které se doklad vztahuje, nebo ponechte `Automatic` |
| Řádky | Stejné položky nebo účty jako na faktuře, s množstvím a cenami, které se stornují |
| `Also acts as goods receipt` | U vrácených skladových položek: zboží tímto vrubopisem opouští váš sklad |

Zadávejte kladná čísla.

Pokud používáte příjemky a vracené zboží bylo přijato příjemkou, můžete místo toho nechat pole `Also acts as goods receipt` nezaškrtnuté a výdej zboží zaznamenat příjemkou se záporným množstvím.

Vrubopis slouží pro vaši vlastní evidenci. Dodavateli se obvykle neposílá.

## Co doklad udělá

Vrubopis na 100 plus 10% daň:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Závazky (dodavatel) | 110.00 | |
| Nákladový účet nebo Skladové zásoby | | 100.00 |
| Splatná daň | | 10.00 |

- Pokud faktura není zaplacená, její zůstatek se sníží.
- Pokud jste již zaplatili, dluží dodavatel vám. Jeho stav se změní na `Overpaid`. Přeplatek se použije na jeho příští fakturu.

Pokud jste v poli `Purchase Invoice` vybrali zaplacenou fakturu, zůstane přeplatek na této faktuře a stav `Overpaid` se zobrazí u ní. Chcete-li, aby se přeplatek použil na příští fakturu, ponechte v poli `Automatic`. Viz [Nákupní faktury](/purchases/purchase-invoices/).

::: note Pokud nákup nebyl fakturou
Vrubopis snižuje účet `Accounts payable`. Pokud jste nakoupili obyčejnou platbou, přes účet `Accounts payable` nic neprošlo, takže vrubopis nepoužívejte. Až se peníze vrátí, zaznamenejte příjem na stejný nákladový účet nebo položku jako u nákupu.
:::

## Vrácení peněz

Pokud vám dodavatel peníze vrátí, místo aby vám ponechal přeplatek:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier` a vyberte dodavatele.
3. Řádek: `Accounts payable` → dodavatel. Částka: vrácená částka.

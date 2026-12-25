---
title: "Placení dodavatelům"
description: "Zaznamenejte úhradu faktur dodavatelů, částečné úhrady, zálohy a zápočty."
sourceHash: "f6985db32757"
---
Když platíte fakturu dodavatele, zaznamenáte platbu na účet `Accounts payable`. Náklad byl zaúčtován už při zadání nákupní faktury, takže platba nesmí jít znovu na nákladový účet.

## Rychlý způsob

1. Otevřete nákupní fakturu tlačítkem `View`.
2. Klikněte na `Copy to` → `New Payment`.
3. Manager vyplní dodavatele, účet, fakturu a zbývající dlužnou částku. Nastavte pole `Date` a v poli `Paid from` vyberte účet.
4. Klikněte na `Create`.

## Delší způsob

Na nové platbě:

1. `Payee`: `Supplier` a vyberte dodavatele.
2. Na řádku v poli `Account` vyberte `Accounts payable`. Poté vyberte `Supplier` a `Invoice`, nebo ponechte `Automatic`.
3. Zadejte částku.

## Co platba udělá

| Účet | Má dáti | Dal |
|---|--:|--:|
| Závazky (dodavatel) | 550.00 | |
| Hotovost a ekvivalenty hotovosti (bankovní účet) | | 550.00 |

## Několik faktur v jedné platbě

Přidejte jeden řádek za každou fakturu, nebo použijte jediný řádek s polem `Invoice` nastaveným na `Automatic`. Automatické párování funguje stejně jako u zákazníků: peníze jdou na neuhrazené faktury dodavatele v pořadí podle data splatnosti. Pravidlo a příklad, který si můžete vyzkoušet, najdete v návodu [Přijímání plateb](/sales/getting-paid/).

Chcete-li jednomu dodavateli zaplatit vše, co mu dlužíte, a mít přitom každou fakturu uvedenou zvlášť: otevřete `Reports` → `Supplier Statements (Unpaid Invoices)`, zobrazte výpis dodavatele a klikněte na `Copy to` → `New Payment`. Platba má jeden řádek za každou neuhrazenou fakturu. Odstraňte řádky, které neplatíte, v poli `Paid from` vyberte účet a klikněte na `Create`.

## Částečné úhrady

Zadejte, kolik jste zaplatili. U faktury zůstane `Balance due` ve výši zbytku.

## Platba předem

Někteří dodavatelé chtějí před dodáním zálohu.

1. Zaznamenejte platbu na `Accounts payable` → dodavatel, bez faktury.
2. Stav dodavatele se změní na `Overpaid`: dluží vám zboží nebo peníze.
3. Až jeho faktura dorazí a zadáte ji, záloha se na ni automaticky použije.

U zálohy:

- Nevybírejte nic v poli `Item`, ani když je záloha na zboží na sklad. Zatím se nic nekoupilo. Zboží zaznamená až nákupní faktura.
- Pole `Tax Code` nechte prázdné, pokud vaše daňové předpisy nepovažují za zdanitelnou samotnou zálohu. Pokud si nejste jisti, zeptejte se svého účetního.

Stejný postup se hodí pro zálohu hotelu, zálohu dodavateli energií nebo kauci, kterou nájemce platí pronajímateli, pokud vám dodavatel později vystaví fakturu. Zálohu spotřebuje pouze nákupní faktura. Při obyčejné platbě na nákladový účet zůstane záloha nevyužitá.

## Slevy za včasnou úhradu

Dodavatel nabízí slevu 5 %, pokud zaplatíte do 10 dnů. Využijete ji. Sleva je snížením ceny a Manager se o ní musí dozvědět, jinak zůstane 5 % faktury neuhrazeno.

Faktura na 300.00 plus 10% daň činí 330.00. Zaplatíte 313.50. Sleva je 16.50.

**S vrubopisem.** Zadejte pro dodavatele [vrubopis](/purchases/debit-notes/) a v poli `Purchase Invoice` vyberte fakturu:

- Řádek: stejný nákladový účet jako na faktuře, nebo samostatný účet, například „Přijaté slevy“, pokud chcete vidět, kolik ušetříte. `Unit price` 16.50, stejný `Tax Code` a zaškrtnuté pole `Amounts are tax inclusive`.

Zůstatek faktury klesne na 313.50. Tuto částku zaplaťte.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Závazky (dodavatel) | 16.50 | |
| Nákladový účet | | 15.00 |
| Splatná daň | | 1.50 |

**Bez vrubopisu.** Slevu uveďte přímo na platbě jako druhý řádek se zápornou částkou:

| Řádek | Účet | Daňový Kód | Částka |
|---|---|---|--:|
| 1 | `Accounts payable` → dodavatel → faktura | | 330.00 |
| 2 | Nákladový účet | 10% | −16.50 |

Platba činí celkem 313.50, faktura je zaplacena v plné výši a zaúčtování je stejné.

Pokud měla faktura řádky s různými sazbami daně, použijte jeden řádek slevy pro každou sazbu.

::: warning Snižuje sleva daň?
Ve většině zemí sleva za včasnou úhradu snižuje cenu, a tím i daň, kterou si můžete nárokovat, jak je uvedeno výše. V některých zemích nikoli. Pak na řádku slevy daňový kód neuvádějte. Ověřte si pravidlo platné u vás.
:::

## Dodavatel vám sníží dluh

Pokud dodavatel sníží částku, kterou mu dlužíte, zadejte [vrubopis](/purchases/debit-notes/). Pokud vám pošle peníze zpět, zaznamenejte příjem od dodavatele na účet `Accounts payable`.

## Zápočet proti zůstatku zákazníka

Když je tentýž subjekt zákazníkem i dodavatelem a dohodnete se na vzájemném započtení obou zůstatků, použijte účetní zápis:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Závazky → dodavatel | 300.00 | |
| Pohledávky → zákazník | | 300.00 |

## Plánování plateb

`Reports` → `Aged Payables` zobrazuje neuhrazené faktury podle stáří. Na kartě `Purchase Invoices` seřaďte seznam podle sloupce `Due date` nebo `Days overdue`.

## Platby, které přijdou s importem z banky

Pokud platíte z internetového bankovnictví a výpis importujete, platba dorazí nezařazená. Zařaďte ji na `Accounts payable` → dodavatel. U dodavatelů, kterým platíte pravidelně, to může udělat [bankovní pravidlo](/banking/bank-rules/).

---
title: "Příjmy a platby"
description: "Zaznamenávejte peníze, které přicházejí a odcházejí. Všechna pole formulářů a rozbor běžných případů."
sourceHash: "1afc8d0c0824"
---
**Příjem** zaznamenává peníze, které přišly na bankovní nebo hotovostní účet. **Platba** zaznamenává peníze, které z něj odešly. Dohromady pokrývají většinu toho, co malá firma zaznamenává.

Oba formuláře jsou svým zrcadlovým obrazem, proto tento průvodce popisuje příjem a upozorňuje, v čem se platba liší.

## Záznam příjmu

Otevřete kartu `Receipts` a klikněte na `New Receipt`.

| Pole | Co zadat |
|---|---|
| `Date` | Den, kdy jste peníze přijali |
| `Reference` | Nepovinné: číslo příjmového dokladu nebo reference z bankovního výpisu |
| `Paid by` | Kdo zaplatil: `Customer`, `Supplier` nebo `Other`. U volby `Other` můžete napsat jakékoli jméno |
| `Received in` | Bankovní nebo hotovostní účet, na který peníze přišly |
| `Cleared` | Jen u účtů, které mohou mít čekající transakce. Viz [Bankovní a hotovostní účty](/banking/bank-accounts/) |
| `Description` | Nepovinné shrnutí celého příjmu |

Pak následují řádky. Každý řádek říká, za co určitá část peněz byla.

| Sloupec | Co zadat |
|---|---|
| `Item` | Nepovinné. Skladová nebo mimoskladová položka. Vyplní zbytek řádku |
| `Account` | Za co peníze byly |
| `Description` | Nepovinné podrobnosti |
| `Qty`, `Unit price` | Zobrazí se, když tyto sloupce zapnete. Jinak je tu jediné pole `Amount` |
| `Tax Code` | Zobrazí se, jakmile máte daňové kódy |
| `Project`, `Division` | Zobrazí se, když je používáte a účet je umožňuje |

Kliknutím na `Add line` rozdělíte jeden příjem mezi několik účtů. Až budete hotovi, klikněte na `Create`.

U **platby** se z pole `Paid by` stává `Payee` a z pole `Received in` se stává `Paid from`. Všechno ostatní je stejné.

## Výběr účtu

Účet odpovídá na otázku „za co tyto peníze byly?“.

| Situace | Jaký účet zvolit |
|---|---|
| Prodej za hotové | Váš výnosový účet pro tržby, nebo vyberte skladovou položku |
| Zákazník platí fakturu | `Accounts receivable`, pak zákazníka a pak fakturu |
| Platíte fakturu dodavatele | `Accounts payable`, pak dodavatele a pak fakturu |
| Platíte účet, který jste nikdy nezadali jako fakturu | Nákladový účet: nájemné, elektřina, pohonné hmoty |
| Vlastník vkládá peníze nebo si je vybírá | `Capital Accounts`, pak vlastníka |
| Vyplácíte mzdu zaměstnanci | `Employee clearing account`, pak zaměstnance |
| Kupujete vybavení | `Fixed assets, at cost`, pak majetek |
| Platíte daň státu | `Tax payable` |
| Přijatá nebo splácená půjčka | Účet půjčky |
| Přijaté bankovní úroky, zaplacené bankovní poplatky | Výnosový účet, nákladový účet |

Pokud si nejste jistí, zda něco vůbec je výnos nebo náklad, přečtěte si [Co není výnos ani náklad](/concepts/not-income-not-expense/).

Necháte-li pole `Account` prázdné, částka půjde na účet `Suspense`, dokud se nevrátíte a účet nevyberete.

## Daň u příjmů a plateb

Částky na příjmech a platbách se berou jako částky **včetně** daně, pokud neurčíte jinak. Jestliže jste přijali 110 a daňový kód je 10 %, zadejte 110 a Manager spočítá, že 100 je výnos a 10 je daň.

Zaškrtněte `Amounts are tax exclusive`, pokud zadáváte částky před zdaněním.

U faktur je to naopak: tam jsou částky bez daně, dokud nezaškrtnete `Amounts are tax inclusive`. Viz [Daň v transakcích](/tax/tax-on-transactions/).

## Volby pod řádky

| Volba | Co dělá |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Přidá tyto sloupce k řádkům |
| `Amounts are tax exclusive` | Daň se k částkám připočte |
| `Fixed total` | Zadáte celkovou částku, která v bance skutečně proběhla. Pokud řádky dávají dohromady něco jiného, rozdíl půjde na účet `Suspense`. Hodí se, když znáte celkovou částku, ale ještě nemáte spočítané její rozdělení |
| `Custom title` | Změní nadpis na tištěném dokladu |
| `Footers` | Přidá text na konec tištěného dokladu |

## Vzorové příklady

### Prodej za hotové

Zákazník koupí zboží za 55.00 včetně 10% daně a zaplatí hotově.

- `Received in`: Pokladna v prodejně. `Paid by`: `Other`.
- Řádek: `Account` Tržby, `Tax Code` 10 %, částka 55.00.

Manager zaznamená tržby 50.00 a dlužnou daň 5.00.

Prodej za hotové nemusí být zaplacen bankovkami a mincemi. Je to každý prodej, při kterém zákazník platí na místě, takže není potřeba faktura. Prodejna s mnoha drobnými prodeji může místo jednoho příjmu za každý prodej zadat jeden příjem za tržbu celého dne.

::: note Co prodej za hotové vynechává
Příjem, který jde přímo na výnosový účet nebo na položku, se účtu `Accounts receivable` vůbec nedotkne. Nevyčerpá tedy přeplatek, který u vás zákazník má, a neobjeví se na výpisu zákazníka, i když zákazníka v poli `Paid by` vyberete. Pokud potřebujete jedno nebo druhé, vystavte prodejní fakturu a příjem zaznamenejte proti ní. Totéž platí pro nákup od dodavatele prostou platbou.
:::

### Zákazník platí fakturu

Rychlý způsob: otevřete fakturu, klikněte na `Copy to` → `New Receipt`, vyberte bankovní účet a klikněte na `Create`. Viz [Přijímání plateb](/sales/getting-paid/).

### Jedna platba za několik věcí

Zaplatíte 1,340 železářství: 900 za materiál na zakázku, 240 za nářadí a 200 za úklidové prostředky.

- Tři řádky, každý s vlastním účtem a částkou.

Bankovní výpis ukazuje jeden výběr 1,340 a Manager také, přitom jsou vaše náklady správně rozdělené.

### Vrácení peněz od dodavatele

- `Paid by`: `Supplier`, vyberte dodavatele.
- Řádek: stejný nákladový účet, na který šel původní nákup. Vrácené peníze tento náklad sníží.

Pokud byl původním nákupem nákupní faktura s vrubopisem (karta vrubopisů se v Manageru jmenuje „Dluhopisy“), použijte místo toho účet `Accounts payable` a dodavatele. Viz [Vrubopisy](/purchases/debit-notes/).

### Platba, která se vrátí

Šek zákazníka se vrátí neproplacený nebo si banka vezme vklad zpět. Viz [Vrácené a stornované platby](/banking/bounced-payments/).

## Seznamy

Seznamy `Receipts` a `Payments` ukazují datum, kdy byla transakce vyřízena, referenci, kdo platil nebo komu se platilo, bankovní účet, popis, použité účty a částku. Pomocí pole `Search` najdete transakci podle částky, jména nebo reference.

Převody mezi účty v těchto seznamech nejsou. Mají vlastní kartu. Všechny tři druhy se objeví společně, když na kartě `Bank and Cash Accounts` kliknete na zůstatek účtu.

## Přesun mnoha řádků na jiný účet

Funkce `Find & recode`, dole na kartách `Receipts` a `Payments`, změní účet nebo daňový kód u mnoha řádků najednou.

1. Klikněte na `Find & recode`. Manager vypíše řádky příjmů (nebo řádky plateb), každý na samostatném řádku seznamu, takže jeden řádek rozdělené transakce lze změnit bez ostatních.
2. Psaním do vyhledávacího pole seznam zúžíte. Hledá se v datu, bankovním účtu, popisu, účtu a daňovém kódu.
3. Zaškrtněte řádky, které chcete změnit.
4. Dole vyberte nový `Account`, nový daňový kód, nebo obojí. Co necháte prázdné, zůstane beze změny.
5. Klikněte na `Bulk Update`.

Řádky s položkou v seznamu nejsou, protože jejich účet určuje položka.

::: example Rozdělení jednoho výnosového účtu na tři
Majitelka cateringové firmy zaznamenávala každý prodej na jediný účet „Tržby“. Teď chce vidět svatby a soukromé akce zvlášť. Přejmenuje „Tržby“ na „Firemní catering“, přidá dva výnosové účty, ve funkci `Find & recode` najde příjmy ze svateb, zaškrtne je a přesune na účet „Svatby“. Totéž pak udělá pro soukromé akce.
:::

Je to také rychlá oprava, když [bankovní pravidlo](/banking/bank-rules/) poslalo importované řádky na špatný účet nebo když váš účetní na konci roku rozhodne, že celá skupina plateb patří na jiný nákladový účet.

## Příjmy a platby, které nezadáváte ručně

- **Importované bankovní výpisy** vytvářejí příjmy a platby za vás. Viz [Import bankovních výpisů](/banking/import-bank-statements/).
- **Opakující se** příjmy a platby, například nájemné, stačí nastavit jednou. Viz [Opakující se transakce](/customize/recurring-transactions/).
- **Kopírování** z faktury vyplní příjem nebo platbu k této faktuře.

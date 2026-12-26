---
title: "Prodejní faktury"
description: "Vytvořte fakturu, pochopte každou volbu na formuláři a naučte se číst stavy faktur."
sourceHash: "dc61139d94e2"
---
Prodejní faktura říká zákazníkovi, kolik vám dluží a do kdy má zaplatit. Ve vašem účetnictví udělá k datu vydání dvě věci: zaznamená výnos a zaznamená, že vám zákazník dluží.

::: note Zaplaceno na místě? Fakturu nepotřebujete
Faktura je pro zákazníka, který platí později. Pokud zákazník zaplatí v okamžiku prodeje, zaznamenejte místo ní příjem a na jeho řádku vyberte účet prodeje nebo položku: viz [Prodej za hotové](/banking/receipts-and-payments/#a-cash-sale). Výjimkou je prodej se srážkovou daní, který musí být fakturou, i když je zaplacen hned.
:::

Karty `Customers` a `Sales Invoices` zapněte pomocí volby `Customize`.

## Vytvoření faktury

Otevřete kartu `Sales Invoices` a klikněte na `New Sales Invoice`.

### Horní část formuláře

| Pole | Co zadat |
|---|---|
| `Issue date` | Datum faktury. Od tohoto data se počítá výnos |
| `Due date` | `Immediate`, `Net` s počtem dní po datu vydání, nebo `By` s pevným datem |
| `Reference` | Číslo faktury. Zaškrtněte `Automatic reference` a Manager použije číslo následující po nejvyšším dosud použitém. Z existujících čísel se čtou jen číslice, proto se u automatického číslování vyhněte předponám, jako je INV-: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Komu fakturujete. Vyplní se jeho platební podmínky a fakturační adresa |
| `Sales Quote`, `Sales Order` | Nepovinné odkazy na nabídku nebo objednávku, ze které faktura vychází. Zobrazí se, až vyberete zákazníka |
| `Billing address` | Podle zákazníka. Pro tuto fakturu ji můžete změnit |
| `Exchange rate` | Jen u zákazníků v cizí měně |
| `Description` | Nepovinný nadpis celé faktury |

### Řádky

| Sloupec | Co zadat |
|---|---|
| `Item` | Skladová položka, mimoskladová položka nebo sada. Výběrem položky se vyplní popis, cena, účet a daňový kód |
| `Account` | Výnosový účet řádku. Vyplní se, pokud jste vybrali položku |
| `Description` | Za co účtujete |
| `Qty` | Množství |
| `Unit price` | Cena za jeden kus |
| `Discount` | Zobrazí se, pokud zapnete sloupec se slevou. Procento nebo částka |
| `Tax Code` | Zobrazí se, jakmile máte daňové kódy |
| `Project`, `Division` | Zobrazí se, pokud je používáte |

Součet řádku = `Qty` × `Unit price` − `Discount`. Další řádky přidáte kliknutím na `Add line`.

Sleva zadaná ve sloupci `Discount` se neúčtuje na vlastní účet. Zmenší řádek, takže se zaznamená nižší výnos, přesně jako kdybyste napsali nižší cenu. Pokud chcete poskytnuté slevy vidět ve svých účtech jako samostatné číslo, přidejte místo toho zvláštní řádek: vyberte účet, například „Poskytnuté slevy“, slevu popište a zadejte ji jako záporný údaj v poli `Unit price`.

Položky nepotřebujete. V jednoduché firmě stačí napsat popis, vybrat účet prodeje a zadat cenu. Položky šetří psaní, když opakovaně prodáváte totéž: viz [Mimoskladové položky](#non-inventory-items) níže.

### Volby

Pod řádky je seznam zaškrtávacích políček. Každé zapíná pro tuto fakturu nějakou funkci.

| Volba | Co dělá |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zobrazí tyto sloupce |
| `Amounts are tax inclusive` | Ceny, které jste napsali, už obsahují daň. Bez zaškrtnutí se daň připočte navíc |
| `Rounding` | Zaokrouhlí celkovou částku faktury. Rozdíl jde na účet `Rounding expense` |
| `Withholding tax` | Pro zákazníky, kteří vám při platbě musí srazit daň. Viz [Srážková daň](/tax/withholding-tax/) |
| `Early payment discount` | Nabídne slevu při zaplacení do určitého počtu dní |
| `Late payment fees` | Účtuje měsíční procento při pozdní platbě. Viz [Poplatky z prodlení a slevy za včasnou platbu](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | U faktur v cizí měně vytiskne celkovou částku také ve vaší vlastní měně |
| `Custom title` | Nahradí slovo „Faktura“ v záhlaví, například textem „Daňový doklad“ |
| `Custom theme` | Použije jiný vzhled. Viz [Témata a patičky](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Vynechá tyto údaje na vytištěné faktuře |
| `Show item images`, `Show tax amount column` | Přidá je na vytištěnou fakturu |
| `Also acts as delivery note` | Pro faktury se skladovými položkami: zboží opustí váš sklad touto fakturou. Viz [Množství, která Manager sleduje](/inventory/quantities/) |
| `Footers` | Text v dolní části, například bankovní spojení |
| `Closed invoice` | U existujících faktur. Skryje fakturu ze seznamů, ve kterých se faktura vybírá |

Klikněte na `Create`. Uvidíte hotovou fakturu.

::: tip Nastavte to jednou
Pokud na každé faktuře zaškrtáváte stejné volby, nastavte je jako výchozí. V seznamu `Sales Invoices` klikněte na `Form Defaults`, vyplňte formulář tak, jak má nová faktura začínat, a klikněte na `Update`. Obvykle se takto nastavuje automatické číslování, platební podmínky a patičky. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
:::

## Začněte z existujícího dokladu

Fakturu málokdy musíte psát od začátku.

| Výchozí bod | Jak |
|---|---|
| Dřívější faktura na totéž | Otevřete ji a klikněte na `Clone` |
| Nabídka, objednávka nebo dodací list | Otevřete doklad a zvolte `Copy to` → `New Sales Invoice`. Viz [Nabídky a objednávky](/sales/quotes-and-orders/) |
| Nákupní faktura na zboží, které prodáváte dál | Otevřete ji a zvolte `Copy to` → `New Sales Invoice`. Řádky se přenesou s vašimi prodejními cenami. Vyberte zákazníka |
| Fakturovatelný čas a náklady | Ze sloupce `Uninvoiced` na kartě `Customers`. Viz [Fakturovatelný čas a náklady](/sales/billable-time/) |

::: tip Aktualizace staré ceny
Klonovaná nebo zkopírovaná faktura nese ceny dokladu, ze kterého vznikla. Pokud jste od té doby cenu položky změnili, vymažte na řádku pole `Item` a vyberte stejnou položku znovu. Manager vyplní aktuální cenu položky spolu s jejím obvyklým popisem, množstvím a daňovým kódem, takže je potom zkontrolujte. Funguje to na každém formuláři, který má položky.
:::

## Odeslání

Na obrazovce se zobrazenou fakturou:

- `Print` ji vytiskne.
- `PDF` ji stáhne.
- `Email` ji odešle jako přílohu ve formátu PDF, jakmile máte nastavený [e-mail](/customize/email/).

## Co faktura udělá s vašimi účty

Faktura na 1,000 plus 10% daň:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky (zákazník) | 1,100.00 | |
| Prodej | | 1,000.00 |
| Splatná daň | | 100.00 |

Pokud řádky obsahují skladové položky, přesune se ke stejnému datu pořizovací cena tohoto zboží z účtu `Inventory on hand` na účet `Inventory - cost`. Viz [Oceňování zásob](/inventory/costing/).

## Stavy

Sloupec `Status` říká, jak na tom každá faktura je.

| Stav | Význam |
|---|---|
| `Coming due` | Neuhrazená a datum splatnosti ještě neuplynulo |
| `Overdue` | Neuhrazená a datum splatnosti už uplynulo |
| `Paid in full` | Nezbývá nic k úhradě |
| `Overpaid` | K faktuře bylo přijato více, než činí její celková částka |

Sloupec `Balance due` ukazuje, co ještě zbývá uhradit. Kliknutím na něj zobrazíte platby a dobropisy započtené na fakturu. Sloupce `Days to Due Date` a `Days overdue` vám pomohou řadit podle naléhavosti.

Zaznamenání úhrady popisuje návod [Přijímání plateb](/sales/getting-paid/).

## Změna nebo zrušení faktury

- **Chyba, dříve než na fakturu zákazník zareagoval:** fakturu opravte pomocí `Edit`.
- **Zákazník ji už má:** fakturu ponechte a vystavte [dobropis](/sales/credit-notes/), aby vaše i jeho záznamy obsahovaly stejné doklady.
- **Vytvořena omylem:** `Edit` a potom `Delete`. Fakturu, ke které je přiřazena platba, nelze smazat, dokud platbu nezměníte.

Pokud má faktura datum v uzamčeném období, viz [Datum uzamčení](/accountants/lock-date/).

## Mimoskladové položky

Pokud opakovaně fakturujete stejné služby, vytvořte je jednou v `Settings` → `Non-inventory Items`. Každá má název, výchozí popis, prodejní cenu, výnosový účet a daňový kód. Výběrem položky na řádku se vyplní všechny tyto údaje.

Mimoskladová položka nemá žádné množství na skladě ani pořizovací cenu. Pro zboží, které držíte skladem, použijte [skladové položky](/inventory/basics/).

## Opakující se faktury

Pro zákazníka, kterému každý měsíc fakturujete stejnou částku, nastavte opakující se prodejní fakturu v `Settings` → `Recurring Transactions`, nebo otevřete existující fakturu a použijte `Copy to` → `New Recurring Sales Invoice`. Viz [Opakující se transakce](/customize/recurring-transactions/).

## Užitečné sestavy

| Sestava | Co ukazuje |
|---|---|
| `Aged Receivables` | Neuhrazené faktury podle stáří |
| `Sales Invoice Totals by Customer` | Komu jste za období prodali nejvíc |
| `Sales Invoice Totals by Item` | Čeho jste prodali nejvíc |
| `Sales Invoice Totals by Custom Field` | Prodeje seskupené podle vašeho vlastního pole, například podle obchodníka |

Tyto tři součtové sestavy počítají jen prodejní faktury. Prodej zaznamenaný jako příjem bez faktury v nich není, takže jejich součty mohou být nižší než vaše účty prodeje.

Sestava `Sales Invoice Totals by Custom Field` umí seskupovat podle vlastního pole na faktuře, na řádku faktury, u zákazníka, u skladové položky nebo u mimoskladové položky. To pokryje většinu otázek: prodeje podle obchodníka (pole na faktuře), podle země (pole u zákazníka), podle značky (pole u položky). Prodeje, u kterých je pole prázdné, se do sestavy nezahrnou. Viz [Vlastní pole](/customize/custom-fields/).

---
title: "Počáteční zůstatky"
description: "Jak převést existující firmu do Manageru. Volba počátečního data a zadání toho, co jste k tomuto dni měli a dlužili."
sourceHash: "54928ee58f72"
---
Zcela nová firma nemá co převádět: tento návod přeskočte. Firma, která už existuje, má v den, kdy začíná používat Manager, zůstatky na bankovních účtech, neuhrazené faktury, zásoby, vybavení a dluhy. To jsou jeho počáteční zůstatky.

## Zvolte počáteční datum

Vyberte den, od kterého budete všechny transakce zadávat do Manageru. Nejsnazší je první den účetního období, protože údaje převezmete z konečné rozvahy za minulý rok. Lze použít i první den kteréhokoli měsíce.

Vaše počáteční zůstatky jsou zůstatky **na konci předchozího dne**.

Manager nemá pro počáteční datum žádné pole. Počáteční zůstatky jsou jednoduše umístěny před všemi datovanými transakcemi. Počáteční datum dodržíte tak, že nebudete zadávat běžné transakce s dřívějším datem.

## Kde se počáteční zůstatky zadávají

Přejděte na `Settings` → `Starting Balances`. Obrazovka obsahuje oddíl pro každý druh účtu, který může počáteční zůstatek mít. Otevřete oddíl a klikněte na `New Starting Balance`.

| Oddíl | Co zadáváte |
|---|---|
| `Bank and Cash Accounts` | Účet a jeho `Cleared balance`: zůstatek na bankovním výpisu k počátku |
| `Sales Invoices` | U faktury, která byla před počátkem částečně uhrazena: fakturu a pole `Partial payment` |
| `Purchase Invoices` | Totéž pro faktury od dodavatelů |
| `Inventory Items` | Množství a `Average cost` každé položky |
| `Fixed Assets` | `Acquisition cost` a `Accumulated depreciation` každého majetku |
| `Intangible Assets` | Pořizovací cenu a oprávky |
| `Investments` | Množství a pole `Market price` |
| `Employees` | Zda je zůstatek `Debit`, nebo `Credit`, a částku |
| `Capital Accounts` | `Debit`, nebo `Credit`, a částku |
| `Special Accounts` | `Debit`, nebo `Credit`, a částku |
| `Balance Sheet Accounts` | U účtů, které jste vytvořili sami: `Debit`, nebo `Credit`, a částku |
| `Exchange Rates` | Kurz každé cizí měny k počátku |

Výnosové a nákladové účty počáteční zůstatky nemají. Začínají od nuly.

::: tip Má dáti, nebo Dal?
Manager označuje stranu Má dáti na obrazovce slovem „Dluh“ a stranu Dal slovem „Kredit“. Aktiva mají zůstatek na straně Má dáti. Závazky a vlastní kapitál na straně Dal. Úvěr, který dlužíte, tedy patří na stranu Dal. Mzda, kterou dlužíte zaměstnanci, patří na stranu Dal. Peníze, které zaměstnanec dluží vám, patří na stranu Má dáti.
:::

## Bankovní účty

Do pole `Cleared balance` zadejte zůstatek uvedený na bankovním výpisu ke konci dne před vaším počátečním datem.

Pokud na výpisu ještě nebyly šeky, které jste vystavili, nebo vklady, které jste provedli, zadejte každý z nich jako běžnou platbu nebo příjem s datem vystavení a nechte ho jako čekající. Viz [Odsouhlasení bankovního účtu](/banking/reconciliation/).

Pro kontrolu se podívejte na kartu `Bank and Cash Accounts`. Hodnota `Cleared balance` by se měla rovnat výpisu a hodnota `Actual balance` zůstatku ve vašem starém účetnictví, přičemž rozdíl tvoří `Pending deposits` a `Pending withdrawals`.

## Zákazníci a dodavatelé

U zákazníka neexistuje jeden souhrnný „počáteční zůstatek“. Manager potřebuje vědět, které faktury jsou neuhrazené, aby bylo možné přiřazovat úhrady a aby výpisy a přehledy stáří pohledávek byly správné.

1. Každou fakturu, která byla k počátku neuhrazená, vytvořte na kartě `Sales Invoices` s jejím **původním** datem vystavení, datem splatnosti a číslem.
2. Pokud byla faktura částečně uhrazena, přejděte na `Settings` → `Starting Balances` → `Sales Invoices`, klikněte na `New Starting Balance`, vyberte fakturu a do pole `Partial payment` zadejte již přijatou částku.

Totéž udělejte u dodavatelů na kartě `Purchase Invoices`.

Zákazník, který vám zaplatil předem nebo kterému jste dlužili vrácení peněz, se zadává jako dobropis.

::: warning Staré faktury a letošní zisk
Faktura s datem před vaším počátečním datem nese svůj výnos k tomuto dřívějšímu datu. Pokud karta `Summary` zobrazuje celé období, je tento výnos zahrnut v údaji o zisku. Chcete-li ho vynechat, nastavte období Souhrnu na aktuální účetní období: na kartě `Summary` klikněte na `Edit`, zaškrtněte `Show balances for specified period` a nastavte data. Viz [Karta Souhrn](/reports/summary/).
:::

## Zásoby

U každé položky v nabídce `Settings` → `Starting Balances` → `Inventory Items`:

1. Vyberte položku v poli `Inventory Item`.
2. Zaškrtněte `Qty on hand` a zadejte množství na každém místě skladování.
3. Pokud jste nakoupili zboží, které ještě nedorazilo, zaškrtněte `Qty to receive` a zadejte ho podle dodavatelů. Pokud jste prodali zboží, které jste ještě nepředali, zaškrtněte `Qty to deliver` a zadejte ho podle zákazníků.
4. Do pole `Average cost` zadejte průměrnou cenu za jednotku. Manager zobrazí hodnoty `Qty owned` a `Total cost`.

Poté k položce přidejte jednotkové náklady, aby vaše první prodeje měly z čeho převzít náklady: viz [Oceňování zásob](/inventory/costing/).

::: warning Staré faktury také pohybují zásobami
Neuhrazená faktura, kterou zadáte s původním datem, stále započítává své skladové položky. Stará prodejní faktura své jednotky ze skladu odebere a stará nákupní faktura své jednotky na sklad přidá, a to navíc k počátečnímu zůstatku. Počáteční množství položky je tedy množství **před** těmito fakturami:

- k tomu, co jste spočítali, přičtěte jednotky na starých neuhrazených prodejních fakturách a
- vynechte jednotky na starých neuhrazených nákupních fakturách.

Pokud už bylo zboží předáno nebo přijato, zaškrtněte na staré faktuře `Also acts as delivery note` nebo `Also acts as goods receipt`. Pak zkontrolujte, že se hodnota `Qty on hand` na kartě `Inventory Items` rovná tomu, co bylo k vašemu počátečnímu datu skutečně na regálu.
:::

## Dlouhodobý majetek

Nejprve každý majetek vytvořte na kartě `Fixed Assets`. Poté v oddílu `Starting Balances` → `Fixed Assets` zadejte do pole `Acquisition cost` jeho původní pořizovací cenu a do pole `Accumulated depreciation` oprávky k počátečnímu datu. Rozdíl je jeho zůstatková cena.

## Všechno ostatní v rozvaze

Úvěry, dlužná daň, dohadné položky, zaplacené zálohy: vytvořte účet v rozvrhu účtů a jeho zůstatek pak zadejte v oddílu `Balance Sheet Accounts`.

U účtu `Tax payable` je nejjednodušší zadat to, co jste k počátku dlužili finančnímu úřadu, na stranu Dal tohoto účtu.

## Jak se to vyrovná

Každý počáteční zůstatek automaticky zaúčtuje svou druhou stranu na účet `Retained earnings`. Nikdy nezadáváte vyrovnávací částku a nic není „nevyrovnané“, ani když jste teprve v polovině práce.

Až zadáte všechno, bude se `Retained earnings` rovnat aktivům minus závazky minus kapitál vlastníků k počátku, což je správně.

## Zkontrolujte si práci

1. Otevřete `Reports` → `Balance Sheet` a vytvořte sestavu s datem dne před vaším počátečním datem.
2. Porovnejte ji řádek po řádku s konečnou rozvahou ze starého systému.
3. Porovnejte součet účtu `Accounts receivable` se starým seznamem neuhrazených faktur zákazníkům a účtu `Accounts payable` s neuhrazenými fakturami od dodavatelů.

Pokud se `Retained earnings` liší od starého systému, něco chybí nebo je zadáno na nesprávné straně, nebo stará rozvaha nebyla vyrovnaná. Najděte příčinu a opravte příslušný počáteční zůstatek. Neúčtujte opravu na účet `Retained earnings`, abyste čísla násilím srovnali: chyba se tím skryje a jiný účet zůstane špatně.

## Pokud váš starý systém umí exportovat obratovou předvahu

Použijte ji jako kontrolní seznam. Každý její rozvahový řádek se musí do Manageru dostat prostřednictvím některého z výše uvedených oddílů. Výsledkové řádky obratové předvahy ke konci roku jsou už obsaženy v nerozděleném zisku a nezadávají se.

Pokud začínáte v průběhu roku a chcete mít v Manageru letošní výnosy a náklady k danému dni, buď zadejte transakce od začátku roku, nebo zaúčtujte jeden účetní zápis s datem dne před vaším počátečním datem, který obsahuje úhrny každého výnosového a nákladového účtu od začátku roku a je vyrovnán proti účtu `Retained earnings`.

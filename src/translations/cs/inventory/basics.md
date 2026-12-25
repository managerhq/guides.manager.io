---
title: "Základy skladových zásob"
description: "Co je skladová položka, jak ji vytvořit a co se děje, když ji nakupujete a prodáváte."
sourceHash: "8b1343ea0c40"
---
Skladová položka je něco hmotného, co nakupujete nebo vyrábíte, skladujete a prodáváte. Manager u ní sleduje dvě věci: **kolik kusů** máte a **kolik vás stály**.

Skladové položky používejte, když potřebujete znát množství nebo zisk z každého výrobku. Pokud prodáváte jen služby nebo zboží nakupujete a hned spotřebujete, nepotřebujete je. Pro služby a poplatky, které fakturujete opakovaně, použijte mimoskladové položky: viz [Prodejní faktury](/sales/sales-invoices/).

## Princip v jednom odstavci

Nákup zásob není náklad. Vyměníte při něm peníze za zboží a zboží je ve vaší rozvaze na účtu `Inventory on hand`. Když položku prodáte, stanou se dvě věci: prodejní cena je výnos (`Inventory - sales`) a pořizovací náklady této položky se přesunou z účtu `Inventory on hand` do nákladů (`Inventory - cost`). Rozdíl je váš hrubý zisk z prodeje.

## Vytvoření položky

Zapněte kartu `Inventory Items` pomocí tlačítka `Customize`. Otevřete ji a klikněte na `New Inventory Item`.

| Pole | K čemu slouží |
|---|---|
| `Item code` | Nepovinné. Skladový kód nebo SKU. Zobrazuje se jako „kód - název“. Nepoužívejte výrobní čísla: z každého kusu by se stala samostatná položka |
| `Item name` | Jak se položka jmenuje na dokladech |
| `Unit Name` | Nepovinné: kus, krabice, kg, metr. Tiskne se za množstvím. Položka má jednu jednotku, proto ji v této jednotce nakupujte, prodávejte i počítejte |
| `Valuation method` | Označení metody, kterou používáte. Jak Manager náklady počítá, popisuje [Oceňování zásob](/inventory/costing/) |
| `Division` | Pokud používáte divize |
| `Control account` | Pokud jste pro zásoby vytvořili vlastní kontrolní účty |
| `Reorder point` | Zaškrtněte a nastavte `Qty desired`: stav, který chcete udržovat. Manager vám pak řekne, kolik objednat |
| `Custom income account` | Zaškrtněte, pokud se mají prodeje této položky účtovat na jiný účet než `Inventory - sales` |
| `Custom expense account` | Zaškrtněte, pokud se mají její náklady na prodané zboží účtovat na jiný účet než `Inventory - cost` |
| `Autofill` → `Line description` | Text, který se vloží na řádek, když položku vyberete |
| `Autofill` → `Purchases` → `Unit price` | Vaše obvyklá nákupní cena |
| `Autofill` → `Sales` → `Unit price` | Vaše obvyklá prodejní cena |
| `Autofill` → `Tax Code` | Daňový kód, který se vloží na řádek |
| `Hide item name on printed documents` | Tiskne se jen kód |
| `Inactive` | Skryje položku, kterou už neprodáváte |

Pozdější změna cen nebo textu pro automatické vyplnění se projeví jen na nových dokladech. Doklady, které jste už zadali, si své údaje ponechají.

Nová položka nemá žádné množství. Pro zásoby, které už máte, zadejte počáteční zůstatek: viz [Počáteční zůstatky](/accountants/starting-balances/).

Když přidáte první položku, objeví se ve vašem rozvrhu účtů čtyři účty:

| Účet | Druh | Co obsahuje |
|---|---|---|
| `Inventory on hand` | Aktiva | Pořizovací náklady zásob, které vlastníte |
| `Inventory - sales` | Výnosy | Prodeje skladových položek |
| `Inventory - cost` | Náklady | Pořizovací náklady položek, které jste prodali |
| `Negative inventory clearing` | Aktiva | Obvykle prázdný. Viz [Problémy se zásobami](/inventory/troubleshooting/) |

## Nákup zásob

Vyberte položku na řádku nákupní faktury (nebo platby, pokud platíte na místě). Zadejte množství a cenu, kterou jste zaplatili.

Nákup 10 kusů po 5.00:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Skladové zásoby | 50.00 | |
| Závazky | | 50.00 |

Zatím žádný náklad.

## Prodej zásob

Vyberte položku na řádku prodejní faktury (nebo příjmu, při prodeji za hotové). Zadejte množství a prodejní cenu.

Prodej 4 kusů po 12.00, které stály 5.00 za kus:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 48.00 | |
| Inventář - prodej | | 48.00 |
| Inventář - náklady | 20.00 | |
| Skladové zásoby | | 20.00 |

Hrubý zisk: 28.00. Druhou dvojici řádků nikdy nezadáváte. Manager je doplní sám a použije jednotkové náklady položky k datu prodeje.

::: warning Dvě věci, které musíte udělat, aby to fungovalo
**1. Sdělte Manageru, kdy zboží fyzicky přijde a odejde.** Faktura mění to, kdo zboží vlastní. Na váš regál ho nepřidá ani ho z něj neodebere, pokud nezaškrtnete `Also acts as goods receipt` (nákupní faktury) nebo `Also acts as delivery note` (prodejní faktury) nebo nezadáte samostatné příjemky a dodací listy. Viz [Množství, která Manager sleduje](/inventory/quantities/).

**2. Udržujte jednotkové náklady aktuální.** Náklady na prodané zboží vycházejí z jednotkových nákladů položky a ty se aktualizují, když spustíte `Inventory Cost Correction`. Pokud položka žádné jednotkové náklady nemá, zaúčtují se její prodeje s nulovými náklady. Viz [Oceňování zásob](/inventory/costing/).
:::

## Vratky a výměny

Zboží, které vám vrátí zákazník, jemuž jste vystavili fakturu, se zaznamená [dobropisem](/sales/credit-notes/). Zboží, které vracíte dodavateli, jenž vám vystavil fakturu, se zaznamená [vrubopisem](/purchases/debit-notes/).

Když žádná faktura nevznikla, protože zboží bylo zaplaceno na místě, můžete výměnu zaznamenat jedním dokladem. Každé položce dejte vlastní řádek a u vracené položky zadejte **záporné** množství.

| Kdo | Doklad | Kladné množství | Záporné množství |
|---|---|---|---|
| Zákazník vymění položku | Příjem | Položka, kterou si zákazník odnáší | Položka, kterou zákazník vrací |
| Vy vyměníte položku u dodavatele | Platba | Položka, kterou dostanete | Položka, kterou vracíte |

U vracené položky použijte stejnou cenu a daňový kód jako při původním prodeji nebo nákupu. Celková částka je rozdíl v ceně. Záporná celková částka znamená, že peníze jdou opačným směrem: na příjmu vracíte peníze zákazníkovi.

::: example
Zákazník, který zaplatil za lampu 195 v hotovosti, ji přinese zpět a místo ní si vezme stavebnici lampy za 87. Zadejte příjem se dvěma řádky: stavebnice lampy, množství 1, cena 87, a lampa, množství −1, cena 195. Celková částka je −108, tedy částka, kterou zákazníkovi vrátíte. Lamp o jednu přibude a stavebnic lamp o jednu ubude.
:::

Pro zákazníka použijte příjem a pro dodavatele platbu, ne naopak. Příjem bere své řádky jako prodeje, takže vrácená položka stornuje výnos i náklady na prodané zboží. Platba bere své řádky jako nákupy, takže vrácená položka odejde z účtu `Inventory on hand` za cenu, kterou zadáte.

## Jak číst kartu Skladové Položky

Seznam začíná těmito sloupci:

| Sloupec | Význam |
|---|---|
| `Item name` | |
| `Qty owned` | Kolik kusů vlastníte |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Kolik vás stály zásoby, které vlastníte. Součet tohoto sloupce je zůstatek vašeho účtu `Inventory on hand` |

Sloupců s množstvím je mnohem víc. Přidáte je tlačítkem `Edit columns`. Všechny vysvětluje stránka [Množství, která Manager sleduje](/inventory/quantities/).

Kliknutím na kterékoli číslo zobrazíte transakce, ze kterých se skládá.

## Jednoduché nastavení, které funguje

Pro malý obchod nebo obchodníka, který nepotřebuje dodací listy ani příjemky:

1. Zapněte karty `Inventory Items`, `Suppliers`, `Purchase Invoices` a také `Customers` a `Sales Invoices`, pokud prodáváte na fakturu.
2. V nastavení `Form Defaults` pro nákupní faktury zaškrtněte `Also acts as goods receipt`. V nastavení `Form Defaults` pro prodejní faktury zaškrtněte `Also acts as delivery note`.
3. Vytvořte položky s prodejními cenami.
4. Nákupy a prodeje zadávejte průběžně.
5. Jednou za měsíc, nebo než se podíváte na zisk, spusťte `Inventory Cost Correction`.
6. Občas zásoby spočítejte a rozdíl odepište. Viz [Místa skladování, převody a odpisy](/inventory/locations-and-write-offs/).

## Sestavy

| Sestava | Co ukazuje |
|---|---|
| `Inventory Value Summary` | Pro každou položku za období: počáteční hodnotu, nákupy, výrobu, úpravy, náklady na prodané zboží, konečnou hodnotu |
| `Inventory Quantity Summary` | Totéž v jednotkách |
| `Inventory Profit Margin` | Prodeje, náklady na prodané zboží, zisk a marži u každé položky |
| `Inventory Price List` | Vaše prodejní ceny |
| `Inventory Quantity by Location` | Množství na skladě v každém místě skladování |

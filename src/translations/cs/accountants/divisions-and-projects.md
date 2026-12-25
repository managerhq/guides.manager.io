---
title: "Divize a projekty"
description: "Dva způsoby, jak vidět zisk za část firmy. Divize pro trvalé části, například pobočky, projekty pro zakázky, které mají začátek a konec."
sourceHash: "bb71ad9292a0"
---
I jedno účetnictví dokáže odpovědět na otázky „jak se daří pobočce v Sydney?“ nebo „vydělali jsme na rekonstrukci pro Smithovy?“. Manager k tomu má dva nástroje.

| | Divize | Projekty |
|---|---|---|
| K čemu | Trvalé části firmy: pobočky, oddělení, fondy, produktové řady | Zakázky se začátkem a koncem: stavební zakázka, akce, práce pro klienta |
| Sleduje | Výnosy, náklady a také aktiva a závazky | Pouze výnosy a náklady |
| Nastavuje se | `Settings` → `Divisions` | Na kartě `Projects` |
| Poskytuje | Výkaz zisku a ztráty a rozvahu za každou divizi, vedle sebe | Údaj o zisku za každý projekt |

Můžete používat obojí současně.

## Divize

### Vytvoření

`Settings` → `Divisions` → `New Division`. Vyplňte pole `Name` a volitelně pole `Code`.

Když divize zanikne, upravte ji a zaškrtněte `Inactive`. U nových transakcí se už nenabízí a v sestavách za dřívější období zůstává.

### Označování transakcí

Jakmile existuje nějaká divize, objeví se pole `Division` na dvou druzích míst.

**Na řádcích transakcí**, pokud je účtem na řádku výnosový nebo nákladový účet, rozvahový účet, který jste vytvořili, nebo účet `Retained earnings`. Divizi volíte pro daný řádek.

**Na záznamech**, u věcí, které patří jedné divizi jako celek. Divizi nastavíte jednou na záznamu a všechny jeho transakce se jí řídí:

- bankovní a hotovostní účty
- zákazníci a dodavatelé
- zaměstnanci
- dlouhodobý hmotný a nehmotný majetek
- skladové položky
- kapitálové účty a speciální účty
- platitelé nákladů

Záznam bez divize patří firmě jako celku. Jeho zůstatek se objeví ve výkazech za celou firmu, a ne ve sloupci některé divize.

Chcete-li jeden náklad rozdělit mezi divize, zadejte ho na několika řádcích, jeden pro každou divizi, vždy s příslušnou částí částky.

::: tip Přidání divizí do existující firmy
Nemusíte začínat znovu. Vytvořte divize a pak upravte každý bankovní účet, zákazníka, dodavatele, majetek a další záznamy a zvolte jejich divizi. Jejich dřívější transakce se jí budou řídit.
:::

### Když divize obchodují mezi sebou

Pokud bankovní účet jedné divize zaplatí náklad jiné divize, první divize té druhé půjčila peníze. Manager udržuje každou divizi vyrovnanou tak, že rozdíl zaúčtuje na účet s názvem `Interdivisional loan`. Zobrazuje se v rozvaze divize a za celou firmu dává nulu.

### Sestavy podle divizí

Ve výkazech `Profit and Loss Statement`, `Balance Sheet` a `Trial Balance` lze každý sloupec nastavit na určitou divizi. Přidejte sloupec pro každou divizi, abyste je mohli porovnat vedle sebe, a v jednom dalším sloupci nechte pole `Division` prázdné, aby ukazoval celou firmu. Viz [Finanční výkazy](/reports/financial-statements/).

Sloupec divize obsahuje jen to, co je touto divizí označeno. Neoznačené výnosy a náklady se objeví pouze ve sloupci za celou firmu, takže součet sloupců divizí se mu nemusí rovnat.

Sestava `Reports` → `Division Exception Report` najde, co jste zapomněli označit. Za zvolené období vypíše výnosové a nákladové účty, které mají částky bez divize. Klikněte na částku, zobrazí se transakce, a každou otevřete tlačítkem `Edit` a divizi doplňte. Sestava dokáže říct jen to, že divize chybí, ne to, že zvolená divize je správná.

## Projekty

### Vytvoření

Zapněte kartu `Projects` pomocí odkazu `Customize`. Klikněte na `New Project` a vyplňte pole `Name`.

### Označování transakcí

Pole `Project` se objeví na řádcích příjmů, plateb, prodejních a nákupních faktur, dobropisů a vrubopisů, účetních zápisů, nároků na výdaje, výplatních pásek, odpisů zásob a nákupních objednávek. Nabízí se, když je řádek výnosem nebo nákladem. Řádky, které jen přesouvají peníze mezi rozvahovými účty, například úhrada faktury, se neoznačují. Výnos nebo náklad byl označen už na faktuře a označením úhrady by se započítal dvakrát.

Nepřidávejte kvůli projektu účty do rozvrhu účtů. Projekty končí, ale účty zůstávají ve výkazech natrvalo.

### Jak číst kartu Projekty

| Sloupec | Význam |
|---|---|
| `Income` | Výnosy označené tímto projektem |
| `Expenses` | Náklady označené tímto projektem |
| `Profit` | Výnosy minus náklady. Kliknutím zobrazíte výkaz zisku za projekt |
| `Purchase Orders` | Nákupní objednávky k projektu, které ještě nebyly vyfakturovány: náklady, ke kterým jste se zavázali |
| `Revised profit` | Zisk snížený o tyto závazky |

Když je projekt dokončen, zaškrtněte u něj `Inactive`. Zmizí ze seznamů a jeho historie zůstane zachována.

## Co mám použít?

- Pokud byste pro to někdy chtěli **rozvahu**, nebo to bude existovat stejně dlouho jako firma: divizi.
- Pokud to skončí a chcete jen vědět, zda to vydělalo: projekt.
- Pokud chcete věci jen označovat štítkem, například který obchodník prodej uskutečnil, použijte místo toho [vlastní pole](/customize/custom-fields/).

---
title: "Zaměstnanci"
description: "Přidejte lidi, kterým vyplácíte mzdu, a pochopte zůstatek, který Manager u každého z nich vede."
sourceHash: "8b2e4ff1237c"
---
Na kartě `Employees` jsou lidé, kterým vyplácíte mzdu. U každého vede Manager průběžný zůstatek: kolik mu firma dluží nebo kolik dluží on firmě.

Zapněte kartu `Employees` pomocí tlačítka `Customize`.

## Potřebujete tuto kartu?

::: note Kdo se počítá jako zaměstnanec
O tom rozhodují místní předpisy. Někdo, kdo dostává peníze pravidelně, může být přesto společník nebo podnikatel, jehož odměna je [výběr vlastníka](/assets/capital-accounts/), nebo subdodavatel, který je [dodavatelem](/purchases/suppliers/). Jako zaměstnance zadejte člověka tehdy, když to, co mu platíte, je mzda.
:::

Pokud mzdy počítá a záznamy o každém člověku vede mzdová kancelář nebo váš účetní, nemusíte karty `Employees` ani `Payslips` vůbec potřebovat. Každou výplatu místo toho zaznamenejte jako několik souhrnných částek podle údajů, které od mzdové kanceláře dostanete: vyplacené mzdy a odvedená daň a další částky. Je to jednodušší volba tam, kde jsou mzdové předpisy složité nebo se často mění.

Karty používejte, když chcete, aby Manager vytvářel výplatní pásky a vedl zůstatek každého člověka.

## Přidání zaměstnance

Otevřete kartu `Employees`, klikněte na `New Employee`, vyplňte formulář a klikněte na `Create`.

| Pole | K čemu slouží |
|---|---|
| `Name` | Tiskne se na výplatních páskách |
| `Code` | Nepovinné: osobní číslo zaměstnance |
| `Address` | Tiskne se na výplatních páskách |
| `Email` | Použije se, když výplatní pásky posíláte e-mailem |
| `Currency` | Pokud je zaměstnanec placen v cizí měně |
| `Division` | Pokud používáte divize |
| `Control account` | Pokud jste pro zaměstnance vytvořili vlastní kontrolní účty |
| `Inactive` | Skryje člověka, který odešel. Jeho historie zůstane. Pokud se vrátí, zaškrtnutí zrušte |

Pokud jste v den, kdy jste začali Manager používat, dlužili zaměstnanci mzdu nebo on dlužil peníze vám, zadejte to v části `Settings` → `Starting Balances` → `Employees`. Viz [Počáteční zůstatky](/accountants/starting-balances/).

## Zůstatek zaměstnance

Zůstatek každého zaměstnance je na účtu s názvem `Employee clearing account`, který se ve vaší rozvaze zobrazuje mezi závazky.

| Co se stane | Vliv na zůstatek |
|---|---|
| Vystavíte výplatní pásku | Zvýší se o čistou mzdu: dlužíte zaměstnanci |
| Vyplatíte mu mzdu | Sníží se |
| Zaměstnanec si nárokuje výdaje, které zaplatil | Zvýší se |
| Dáte mu zálohu | Sníží se, případně pod nulu: zaměstnanec dluží vám |

Seznam ukazuje zůstatek a stav:

| `Status` | Význam |
|---|---|
| `Paid` | Zůstatek je nulový |
| `Unpaid` | Dlužíte zaměstnanci |
| `Paid in advance` | Zaměstnanec dluží vám nebo dostal zaplaceno dřív, než byla vystavena výplatní páska |

Kliknutím na zůstatek zobrazíte výplatní pásky a platby, ze kterých se skládá.

Tlačítko `Amount to pay` vypíše všechny zaměstnance, kterým dlužíte peníze, což se hodí ve výplatní den.

## Obvyklý postup

1. **Vytvořte výplatní pásku** pro každého zaměstnance za výplatní období. Tím se zaúčtují mzdové náklady a to, co dlužíte. Viz [Výplatní pásky](/payroll/payslips/).
2. **Vyplaťte** každého zaměstnance. Zaznamenejte platbu, která má na řádku účet `Employee clearing account` a zaměstnance.
3. **Odveďte finančnímu úřadu** a penzijním fondům částky, které jste srazili.

## Zálohy a půjčky zaměstnancům

Chcete-li dát zálohu, zaznamenejte platbu na účet `Employee clearing account` → zaměstnanec. Jeho stav se změní na `Paid in advance`. Další výplatní páska zálohu sníží.

Pro delší půjčku splácenou mnoho měsíců může být lepší samostatný vlastní kontrolní účet pro zaměstnance nazvaný například „Půjčky zaměstnancům“, aby se půjčky nemíchaly s dlužnými mzdami. Viz [Kontrolní účty](/accountants/control-accounts/).

Další možnost je vést půjčku mimo zůstatek zaměstnance a splátky mu srážet ze mzdy:

1. Vytvořte v rozvrhu účtů účet aktiv, například „Půjčky zaměstnancům“.
2. Když půjčku předáte, zaznamenejte platbu na tento účet.
3. Vytvořte [položku výplatní pásky](/payroll/payslips/) typu srážka, například „Splátka půjčky“, s účtem „Půjčky zaměstnancům“.
4. Přidávejte tuto srážku na každou výplatní pásku, dokud půjčka nebude splacena.

Každá výplatní páska pak sníží půjčku i čistou mzdu zaměstnance o stejnou částku. Obyčejný účet vede jeden součet za všechny zaměstnance, takže se to hodí pro firmu, která sleduje jen několik půjček.

## Sestavy

| Sestava | Co ukazuje |
|---|---|
| `Employee Summary` | Součty výplatních pásek každého zaměstnance za období |
| `Employee Statements (Transactions)` | Všechny výplatní pásky a platby zaměstnance |
| `Payslip Summary` | Součty jednotlivých položek výplatní pásky za období |
| `Payslip Totals per Item and Employee` | Totéž v členění podle zaměstnanců |

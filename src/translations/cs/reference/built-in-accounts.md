---
title: "Vestavěné účty"
description: "Přehled: každý účet, který Manager vytváří sám, kde se nachází, kdy se objeví a k čemu slouží."
sourceHash: "1efad2ad0ded"
---
Manager přidává účty do vašeho [rozvrhu účtů](/accountants/chart-of-accounts/) postupně, jak začínáte používat jednotlivé funkce. Můžete je přejmenovat, přidělit jim kód a přesunout je do jiné skupiny. Dokud se funkce, která je potřebuje, používá, nelze je smazat. Jakmile se používat přestane, zmizí samy.

## Rozvaha: aktiva

| Účet | Objeví se, když | Obsahuje |
|---|---|---|
| `Cash & cash equivalents` | Přidáte bankovní nebo hotovostní účet | Součet všech bankovních a hotovostních účtů |
| `Accounts receivable` | Přidáte zákazníka | Co vám dluží zákazníci |
| `Inventory on hand` | Přidáte skladovou položku | Pořizovací cenu zásob, které vlastníte |
| `Negative inventory clearing` | Přidáte skladovou položku | Pořizovací cenu připadající na položky, jejichž vlastněné množství je nulové nebo záporné. Obvykle je prázdný |
| `Fixed assets, at cost` | Přidáte dlouhodobý majetek | Kolik jste za dlouhodobý majetek zaplatili |
| `Fixed assets, accumulated depreciation` | Přidáte dlouhodobý majetek | Dosud zaúčtované odpisy (záporná částka) |
| `Intangible assets, at cost` | Přidáte nehmotný majetek | Kolik jste za nehmotný majetek zaplatili |
| `Intangible assets, accumulated amortization` | Přidáte nehmotný majetek | Dosud zaúčtované odpisy nehmotného majetku |
| `Investments` | Přidáte investici | Investice v tržní hodnotě |
| `Special Accounts` | Přidáte speciální účet | Součet speciálních účtů na výchozím kontrolním účtu |
| `Billable time` | Zaznamenáte fakturovatelný čas | Odvedenou práci, která ještě nebyla vyfakturována |
| `Billable expenses` | Zapnete fakturovatelné náklady | Náklady, které přeúčtujete zákazníkům |
| `Withholding tax receivable` | Zapnete ji v `Settings` → `Withholding tax` | Daň, kterou srazili zákazníci a ke které čekáte na potvrzení |
| `Withholding tax` | Zaznamenáte přijímací doklad o srážkové dani | Potvrzenou srážkovou daň, kterou si můžete uplatnit |

## Rozvaha: závazky

| Účet | Objeví se, když | Obsahuje |
|---|---|---|
| `Accounts payable` | Přidáte dodavatele | Co dlužíte dodavatelům |
| `Tax payable` | Přidáte daňový kód se sazbou na výchozím účtu | Vybranou daň minus zaplacenou daň: co dlužíte finančnímu úřadu |
| `Employee clearing account` | Přidáte zaměstnance | Co dlužíte zaměstnancům nebo co dluží oni vám |
| `Expense claims` | Přidáte platitele nákladů | Co dlužíte lidem, kteří zaplatili firemní náklady |
| `Withholding tax payable` | Zapnete ji v `Settings` → `Withholding tax` | Daň, kterou jste srazili dodavatelům a dlužíte ji finančnímu úřadu |
| `Interdivisional loan` | Přidáte divizi | Co si divize dluží navzájem. Za celou firmu dává nulu |

## Rozvaha: vlastní kapitál

| Účet | Objeví se, když | Obsahuje |
|---|---|---|
| `Retained earnings` | Vždy | Veškerý dosavadní zisk a ztrátu, dále protizápisy počátečních zůstatků a přímá zaúčtování |
| `Capital Accounts` | Přidáte kapitálový účet | Podíly vlastníků |
| `Inter Account Transfers` | Přidáte bankovní nebo hotovostní účet | Zúčtovací účet pro převody zaznamenané jako samostatná platba a příjem. Měl by být nulový |
| `Suspense` | Vždy, ale zobrazí se jen tehdy, když má zůstatek | Částky, které Manager nedokázal zařadit. Měl by být nulový |

## Výkaz zisku a ztráty: výnosy

| Účet | Objeví se, když | Obsahuje |
|---|---|---|
| `Inventory - sales` | Přidáte skladovou položku | Prodeje skladových položek |
| `Billable time - invoiced` | Zaznamenáte fakturovatelný čas | Vyfakturovaný čas |
| `Billable time - movement` | Zaznamenáte fakturovatelný čas | Zaznamenaný čas minus čas vyfakturovaný nebo odepsaný |
| `Billable expenses - invoiced` | Zapnete fakturovatelné náklady | Přeúčtované náklady |
| `Late payment fees` | Zaznamenáte poplatek z prodlení | Poplatky účtované zákazníkům |
| `Investment gains (losses)` | Přidáte investici | Změnu tržní hodnoty investic |

## Výkaz zisku a ztráty: náklady

| Účet | Objeví se, když | Obsahuje |
|---|---|---|
| `Inventory - cost` | Přidáte skladovou položku | Pořizovací cenu prodaných skladových položek |
| Odpis zásob | Zaznamenáte odpis zásob | Pořizovací cenu odepsaných zásob |
| `Billable expenses - cost` | Zapnete fakturovatelné náklady | Pořizovací cenu přeúčtovaných nákladů |
| `Fixed assets - depreciation` | Přidáte dlouhodobý majetek | Odpisy za období |
| `Fixed assets - loss on disposal` | Vyřadíte dlouhodobý majetek | Účetní hodnotu vyřazeného majetku minus výnos z prodeje |
| `Intangible assets - amortization` | Přidáte nehmotný majetek | Odpisy nehmotného majetku za období |
| `Intangible assets - loss on disposal` | Vyřadíte nehmotný majetek | Účetní hodnotu vyřazeného nehmotného majetku minus výnos z prodeje |
| `Foreign exchange gains (losses)` | Přidáte cizí měnu | Kurzové zisky a ztráty, realizované i nerealizované |
| `Rounding expense` | Použijete na prodejní faktuře volbu `Rounding` | Zaokrouhlovací rozdíly |

## Kontrolní účty a jejich vlastní verze

Mnohé z výše uvedených rozvahových účtů jsou kontrolní účty: jeden řádek, který sčítá analytickou evidenci. V `Settings` → `Control Accounts` můžete od každého druhu vytvořit další a přiřadit k nim záznamy. Jakmile výchozí účet nic nepoužívá, zmizí. Viz [Kontrolní účty](/accountants/control-accounts/).

## Účty, které vytváříte vy

Všechno ostatní: vaše účty tržeb za služby, všechny běžné náklady, úvěry, základní kapitál, časové rozlišení a zálohy. Viz [Rozvrh účtů](/accountants/chart-of-accounts/).

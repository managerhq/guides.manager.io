---
title: "Výplatní pásky"
description: "Nastavte položky výplatní pásky, vytvořte výplatní pásku, vyplaťte zaměstnance a odveďte to, co jste srazili. S příkladem krok za krokem."
sourceHash: "594e5123bd7a"
---
Výplatní páska uvádí, kolik si zaměstnanec ve výplatním období vydělal, co mu bylo sraženo a kolik dostane. Ve vašem účetnictví zaznamenává mzdové náklady a to, co dlužíte zaměstnanci, finančnímu úřadu a dalším.

Výplatní páska nepřesouvá peníze. Výplata zaměstnanci je samostatný krok.

::: note Manager daň nepočítá
Manager nezná tabulky daně z příjmů ani sazby sociálního pojištění vaší země. Srážky si spočítáte sami nebo použijete kalkulačku svého finančního úřadu a částky zadáte. Podívejte se na `Extensions` v horní liště: pro některé země existuje mzdový doplněk.
:::

## 1. Nastavení položek výplatní pásky

Položky výplatní pásky jsou stavební kameny: druhy příjmů, srážek a příspěvků, které se na vašich výplatních páskách objevují. Nastavíte je jednou v části `Settings` → `Payslip Items`.

| Druh | Co to je | Příklady | Co vybíráte |
|---|---|---|---|
| Příjmy | Co si zaměstnanec vydělá | Plat, hodinová mzda, přesčasy, prémie, provize | Nákladový účet, například „Mzdy“ |
| Srážky (v Manageru „Odečty“) | Strhávají se zaměstnanci ze mzdy | Sražená daň z příjmů, penzijní příspěvek zaměstnance, splátka půjčky | Obvykle účet závazků, například „Závazky z daně ze mezd“ |
| Příspěvky | Platíte je vy nad rámec mzdy zaměstnance | Penzijní příspěvek zaměstnavatele, sociální pojištění placené zaměstnavatelem | Nákladový účet a účet závazků |

Nejdřív vytvořte účty ve svém [rozvrhu účtů](/accountants/chart-of-accounts/). Obvyklé jsou:

- Náklady: „Mzdy a platy“, „Penzijní příspěvky zaměstnavatele“
- Závazky: „Závazky z daně ze mezd“, „Závazky vůči penzijnímu fondu“

Položka bez účtu posílá své částky na účet `Suspense`.

Několik věcí, které pomohou, když se rozhodujete o položkách a účtech:

- **Položky jsou to, co vidí zaměstnanec. Účty jsou to, co vidíte vy.** Několik položek může sdílet jeden účet. „Základní mzda“, „Náhrada za dovolenou“ a „Přesčasy“ mohou všechny jít na účet „Mzdy a platy“, nebo každá na vlastní účet, pokud je chcete mít ve výkazu zisku a ztráty odděleně. Ověřte si, zda váš finanční úřad nepožaduje, aby se některé druhy příjmů vykazovaly zvlášť.
- **Účet srážky vyberte podle toho, kdo peníze dostane.** Daň jde finančnímu úřadu a odborové příspěvky odborům, takže to jsou účty závazků. Srážka, kterou si ponechává sama firma, například splátka půjčky zaměstnanci, jde na účet aktiv, na kterém je půjčka vedena. Viz [Zálohy a půjčky zaměstnancům](/payroll/employees/#advances-and-loans-to-staff).
- **Příspěvek je náklad i dluh zároveň.** Platíte ho nad rámec mzdy zaměstnance, takže je to náklad. Ještě jste ho neodvedli, takže je to také závazek. Proto má položka typu příspěvek dva účty. Penzijní příspěvky zaměstnavatele a zaměstnance mohou sdílet jeden účet závazků, protože oba jdou do stejného fondu.
- **Staré položky.** U položky, kterou už nepoužíváte, zaškrtněte `Inactive`. Na dřívějších výplatních páskách zůstane.

## 2. Vytvoření výplatní pásky

Zapněte kartu `Payslips` pomocí tlačítka `Customize`. Klikněte na `New Payslip`.

| Pole | Co zadat |
|---|---|
| `Date` | Datum výplaty nebo poslední den výplatního období |
| `Reference` | Nepovinné |
| `Employee` | Pro koho je |
| `Description` | Například „Mzda za březen“ |
| Řádky `Earnings` | `Item`, nepovinné pole `Description`, `Units` a sazba (například hodiny × hodinová sazba; u platu 1 × částka) |
| Řádky `Deductions` | `Item`, `Amount` |
| Řádky `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Vytiskne na výplatní pásce součty od začátku roku. Zadejte datum, od kterého se součty počítají |

Klikněte na `Create`. Výplatní páska ukazuje údaje `Gross pay`, `Deduction`, `Net pay` a `Contribution`.

- **Hrubá mzda** (na obrazovce „Brutto plat“) = příjmy celkem
- **Čistá mzda** = hrubá mzda − srážky. To je částka, kterou zaměstnanec dostane.
- **Příspěvky** čistou mzdu nemění.

## 3. Příklad krok za krokem

Maria vydělává 3,000 měsíčně. Srazíte jí 450 na dani z příjmů a 150 na její penzi. Nad rámec mzdy přispíváte na její penzi 240.

| | Částka |
|---|--:|
| Příjmy: plat | 3,000.00 |
| Srážka: daň z příjmů | 450.00 |
| Srážka: penze (zaměstnanec) | 150.00 |
| **Čistá mzda** | **2,400.00** |
| Příspěvek: penze (zaměstnavatel) | 240.00 |

Co výplatní páska udělá s vašimi účty:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Mzdy a platy | 3,000.00 | |
| Penzijní příspěvky zaměstnavatele | 240.00 | |
| Závazky z daně ze mezd | | 450.00 |
| Závazky vůči penzijnímu fondu | | 390.00 |
| Účet pro vyrovnání zaměstnanců (Maria) | | 2,400.00 |

Vaše mzdové náklady za měsíc jsou 3,240. Marii dlužíte 2,400, finančnímu úřadu 450 a penzijnímu fondu 390.

## 4. Výplata zaměstnanci

Platbu lze zahájit třemi způsoby. Všechny končí stejným zaúčtováním.

| Situace | Co udělat |
|---|---|
| Jedna výplatní páska pro jednoho zaměstnance | Otevřete výplatní pásku a klikněte na `Copy to` → `New Payment`. Řádek se vyplní účtem `Employee clearing account`, zaměstnancem a čistou mzdou. V poli `Paid from` vyberte bankovní účet |
| Všichni najednou, ve výplatní den | Na kartě `Employees` otevřete `Amount to pay` a klikněte na `New Payment`. Platba má jeden řádek pro každého zaměstnance, kterému dlužíte, s dlužnou částkou. Do pole `Payee` zadejte něco jako „Mzdy“ |
| Ručně | `Payments` → `New Payment`. `Paid from`: váš bankovní účet. Řádek: `Account` `Employee clearing account`, potom zaměstnanec. Částka: kolik vyplácíte |

Pokud zaměstnanci dlužíte za více než jednu výplatní pásku, nebo i za nároky na výdaje, vyplaťte celý jeho zůstatek jedním řádkem. Kliknutím na zůstatek na kartě `Employees` zjistíte, z čeho se skládá.

Zaznamenáním platby se žádné peníze neodešlou. Je také třeba provést bankovní převody, vypsat šeky nebo naplnit výplatní obálky.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Účet pro vyrovnání zaměstnanců (Maria) | 2,400.00 | |
| Hotovost a ekvivalenty hotovosti | | 2,400.00 |

Zůstatek Marie je zpět na nule.

::: warning Vyplacené mzdy neúčtujte jako náklad
Náklad zaúčtovala výplatní páska. Pokud půjde na účet „Mzdy“ i platba, vaše mzdové náklady se zdvojnásobí a `Employee clearing account` bude stále růst. Platby zaměstnancům patří na účet `Employee clearing account`.
:::

## 5. Odvod srážek

Když platíte finančnímu úřadu, zaznamenejte platbu na účet „Závazky z daně ze mezd“. Když platíte penzijnímu fondu, zaznamenejte platbu na účet „Závazky vůči penzijnímu fondu“. Tyto účty by se po každé platbě měly vrátit na nulu.

## Opakující se výplatní pásky

Pro zaměstnance s pevným platem, jejichž výplatní páska je každý měsíc stejná, nastavte opakující se výplatní pásku v části `Settings` → `Recurring Transactions`. Viz [Opakující se transakce](/customize/recurring-transactions/).

## Odesílání výplatních pásek

Na obrazovce zobrazení výplatní pásky použijte `Print`, `PDF` nebo `Email`. Chcete-li vytisknout celou výplatu najednou, použijte `Batch View` na kartě `Payslips`.

## Projekty a divize

Řádky příjmů mohou mít `Project` a `Division`, takže mzdové náklady lze přiřadit zakázce nebo oddělení.

## Časté otázky

**Zaměstnanec dostal špatnou částku.** Upravte výplatní pásku. Jeho zůstatek ukáže rozdíl, který vyrovnáte další platbou.

**Náhrada za dovolenou, nemocenská, příplatky.** Pro každý druh, který chcete na výplatních páskách a v sestavě `Payslip Summary` vidět zvlášť, vytvořte položku typu příjem.

**Benefity, které se daní, ale nevyplácejí se v hotovosti.** Přidejte je jako položku typu příjem a stejnou částku odečtěte položkou typu srážka, aby čistá mzda zůstala beze změny a součty pro daň byly správně.

**Externí dodavatelé.** Externí dodavatel, který vám fakturuje, je dodavatel, ne zaměstnanec.

---
title: "Dočasný účet"
description: "Co je Dočasný účet, co na něj dostává částky a jak ho vyčistit."
sourceHash: "a7119c5a9774"
---
`Suspense` je místo, kam Manager uloží částku, když neví, kam patří. Díky němu můžete uložit rozpracovanou práci, aniž by účetnictví přestalo být vyrovnané.

Zobrazuje se na kartě `Summary` v části `Equity`, a to jen tehdy, když má zůstatek. **Hotové účetnictví žádný řádek Dočasný účet nemá.**

Účet `Suspense` nelze vytvořit, přejmenovat, přesunout ani smazat a není uveden v rozvrhu účtů. Kdekoli formulář v prázdném poli účtu ukazuje šedě `Suspense`, tam částka půjde, dokud něco nevyberete.

## Co dostává částky na Dočasný účet

| Příčina | Jak to opravit |
|---|---|
| Řádek příjmu, platby nebo faktury nemá vyplněno pole `Account` ani pole `Item` | Otevřete doklad a vyberte účet |
| Importované bankovní transakce, které ještě nejsou zařazeny | Zařaďte je: viz [Import bankovních výpisů](/banking/import-bank-statements/) |
| Řádek používá kontrolní účet, ale chybí analytický účet, například `Accounts receivable` bez zákazníka nebo `Fixed assets, at cost` bez majetku | Vyberte zákazníka, dodavatele, majetek, zaměstnance nebo jiný analytický účet |
| Účetní zápis, jehož strany Má dáti a Dal se nerovnají | Opravte zápis |
| Příjem nebo platba se zaškrtnutou volbou `Fixed total`, kde součet řádků neodpovídá celkové částce | Opravte řádky nebo celkovou částku |
| Příjem nebo platba bez vybraného bankovního účtu | Vyberte účet |
| Neskladová položka, která nemá nastavený účet | Nastavte účet u položky v nabídce `Settings` → `Non-inventory Items` |
| Položka výplatní pásky, která nemá nastavený účet | Nastavte účet v nabídce `Settings` → `Payslip Items` |
| Nárok na výdaje, u kterého není nic vybráno v poli `Paid by` | Otevřete nárok a vyberte, kdo platil |

## Vyčištění

1. Na kartě `Summary` klikněte na zůstatek účtu `Suspense`.
2. Manager vypíše všechny transakce, které se na něm podílejí.
3. Každou otevřete tlačítkem `Edit` a doplňte ji.

Když je opravena poslední, řádek zmizí.

::: warning Nečistěte Dočasný účet účetním zápisem
Účetní zápis, který zůstatek přesune jinam, způsobí, že řádek zmizí, ale všechny vadné transakce zůstanou, jak byly. Rozvaha i výkaz zisku a ztráty jsou pak obojí špatně a problémy se hledají mnohem hůř. Opravte samotné transakce.
:::

::: tip Mnoho najednou
Pokud jsou na Dočasném účtu desítky transakcí ze stejného důvodu, například stovky importovaných bankovních řádků, neopravujte je po jedné. Pro importované řádky použijte [bankovní pravidla](/banking/bank-rules/), pro všechno ostatní funkci `Batch Update`. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
:::

## Mám někdy účtovat na Dočasný účet záměrně?

Někdy, nakrátko. Pokud přijdou peníze a ještě nevíte, za co jsou, je lepší je zaznamenat bez účtu než hádat: zůstanou na účtu `Suspense`, kde na ně nemůžete zapomenout. Jakmile to budete vědět, vraťte se a opravte to.

Nepoužívejte ho jako trvalé místo pro cokoli a vyčistěte ho dřív, než připravíte sestavy pro daňové přiznání nebo pro svého účetního.

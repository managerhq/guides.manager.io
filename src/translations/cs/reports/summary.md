---
title: "Karta Souhrn"
description: "Jak číst první obrazovku každé firmy, jak nastavit období, které pokrývá, a jak s její pomocí hledat problémy."
sourceHash: "8e867a6b164a"
---
`Summary` je první karta každé firmy. Ukazuje vedle sebe vaše dva hlavní finanční výkazy, vždy aktuální:

| Vlevo: `Balance Sheet` | Vpravo: `Profit and Loss Statement` |
|---|---|
| Co firma má a co dluží | Co vydělala a co utratila |
| `Assets`, `Liabilities`, `Equity` | Výnosy, náklady, `Net profit (loss)` |
| Stav k určitému datu | Součet za období |

Účty a jejich pořadí vycházejí z vašeho [rozvrhu účtů](/accountants/chart-of-accounts/).

## Jak ji číst

Začněte pěti čísly.

| Podívejte se na | Řekne vám |
|---|---|
| `Net profit (loss)` | Zda firma v daném období vydělala, nebo prodělala |
| `Cash & cash equivalents` | Kolik máte peněz |
| `Accounts receivable` | Kolik vám dluží zákazníci |
| `Accounts payable` | Kolik dlužíte dodavatelům |
| Součet řádku `Equity` | Co by zbylo vlastníkům, kdyby se vše prodalo a každý dluh uhradil v účetní hodnotě |

Dvě kontroly, že je účetnictví v pořádku:

- Aktiva = Závazky + Vlastní kapitál. V Manageru to platí vždy.
- Není tam řádek `Suspense`. Pokud tam je, něco není dokončeno: viz [Dočasný účet](/accountants/suspense/).

Pokud jsou pro vás ta slova nová, přečtěte si [Účetnictví za deset minut](/concepts/the-big-picture/).

## Každé číslo je odkaz

Kliknutím na kterýkoli zůstatek zjistíte, z čeho se skládá.

- `Accounts receivable` → seznam zákazníků se zůstatky → faktury a platby jednoho zákazníka → doklad.
- Nákladový účet → každá transakce, která na něj byla zaúčtována.
- `Retained earnings` → zápisy výnosů a nákladů, které za ním stojí.

Tlačítko `Transactions` vypíše všechny zápisy ve firmě.

## Nastavení období

Nová firma ukazuje vše, co kdy bylo zadáno. V prvním roce to nevadí. Později by ale strana výkazu zisku a ztráty ukazovala všechny roky sečtené dohromady, a proto se nastavuje období.

1. Na kartě `Summary` klikněte na `Edit` vedle nadpisu.
2. Zaškrtněte `Show balances for specified period`.
3. Do pole `From` zadejte první den svého běžného účetního roku.
4. Pole `To` nechte na dnešku, nebo zvolte datum. S dneškem je obrazovka vždy aktuální a transakce s budoucím datem se vynechají, dokud jejich den nenastane.
5. Klikněte na `Update`.

Rozvaha se pak zobrazuje k datu v poli `To` a výkaz zisku a ztráty pokrývá období od data `From` do data `To`.

Na začátku každého účetního roku se sem vraťte a posuňte datum `From` dopředu. Nic víc k zahájení nového roku v Manageru není potřeba: viz [Konec roku](/accountants/year-end/).

::: tip Přešli jste z jiného systému?
Pokud jste zadali staré neuhrazené faktury s datem před datem zahájení, nastavte období hned. Jinak se výnosy z těchto starých faktur započítají do zobrazeného zisku.
:::

## Další volby ve formuláři Upravit

| Volba | Co dělá |
|---|---|
| `Show balances on cash basis` | Vynechá neuhrazené faktury, takže se výnosy a náklady počítají až při úhradě. Jen pro zobrazení. Viz [Zisk nejsou peníze](/concepts/profit-vs-cash/) |
| `Show account codes` | Zobrazí u názvu každého účtu jeho kód |
| `Exclude zero balances` | Skryje účty, na kterých nic není |
| `Groups to collapse` | Zobrazí každou zvolenou skupinu jako jeden řádek, aby byla obrazovka kratší |

## Zadržený zisk a čistý zisk

`Retained earnings` vlevo už zahrnuje `Net profit (loss)` zobrazený vpravo. Zisk patří vlastníkům, takže je součástí vlastního kapitálu od chvíle, kdy vznikne. Manager nemá žádný krok, který by ho na konci roku „převáděl“.

## Souhrn není sestava k odeslání

Je to pracovní obrazovka. Když potřebujete výkaz k tisku, k odeslání e-mailem nebo pro banku, použijte kartu `Reports`: viz [Finanční výkazy](/reports/financial-statements/).

## Skrytí čísel

Dvě malé ikony u horního okraje pracovní plochy pomohou, když se vám někdo dívá přes rameno nebo když sdílíte obrazovku: jedna sbalí seznam karet, druhá skryje finanční údaje.

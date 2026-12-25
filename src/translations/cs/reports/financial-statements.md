---
title: "Finanční výkazy"
description: "Vytvořte výkaz zisku a ztráty, rozvahu, výkaz o peněžních tocích a výkaz o změnách vlastního kapitálu, včetně porovnávacích sloupců."
sourceHash: "3a6493047119"
---
Finanční výkazy jsou sestavy, které předkládáte vlastníkům, bankám a finančním úřadům. Najdete je na kartě `Reports` pod nadpisem `Financial Statements`.

## Jak v Manageru fungují sestavy

Sestavy se ukládají, stejně jako doklady.

1. Klikněte na název sestavy. Uvidíte sestavy tohoto druhu, které jste už dříve vytvořili.
2. Klikněte na `New Report`.
3. Vyplňte formulář a klikněte na `Create`.

Sestava se při každém otevření vypočítá znovu, takže vždy odpovídá vašim aktuálním datům. Chcete-li vytvořit verzi pro letošní rok, otevřete loňskou, klikněte na `Clone` a změňte data.

Manager ukládá definici sestavy: její data, název, sloupce a volby. Čísla neukládá. Z toho plynou dvě věci:

- Smazáním uložené sestavy o nic nepřijdete. Můžete ji vytvořit znovu a dostanete stejná čísla, protože transakce zůstaly nedotčené.
- Sestavu na celý rok si můžete připravit hned první den roku. Při každém otevření ukáže dosavadní průběh roku.

Na každé číslo v sestavě lze kliknout a zobrazit transakce, které za ním stojí. Sestavu můžete vytisknout tlačítkem `Print`, vytvořit z ní `PDF`, odeslat ji tlačítkem `Email` nebo ji tlačítkem `Copy to clipboard` zkopírovat a vložit do tabulkového procesoru.

## Volby společné většině sestav

| Volba | Co dělá |
|---|---|
| `Title`, `Description` | Záhlaví sestavy |
| Sloupce | Jedno nebo více období. Viz níže |
| `Accounting method` | `Accrual basis` nebo `Cash basis`. Viz [Zisk nejsou peníze](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokrouhlí čísla, například na celé jednotky nebo na tisíce |
| `Groups to collapse` | Zobrazí skupinu účtů jako jediný řádek |
| `Show account codes` | Zobrazí u názvů účtů jejich kódy |
| `Exclude zero balances` | Vynechá prázdné účty |
| `Footer` | Text v dolní části |

## Porovnávací sloupce

Sestava může mít několik sloupců. Každý sloupec má svá vlastní data a u některých sestav i vlastní divizi.

Sloupec přidáte kliknutím na `Add comparative column`. Použití:

| Chcete | Sloupce |
|---|---|
| Letošní rok proti loňskému | Dva sloupce s daty každého roku |
| Měsíc po měsíci | Dvanáct sloupců, jeden pro každý měsíc |
| Pobočku po pobočce | Jeden sloupec pro každou [divizi](/accountants/divisions-and-projects/), stejná data |
| Aktuální a kumulativní hodnoty | Jeden sloupec za měsíc, jeden od začátku roku do dnešního dne |

## Výkaz zisku a ztráty

Výnosy minus náklady za období. Každý sloupec má data `From` a `To`, volitelný název a volitelnou divizi.

Jeho uspořádání včetně mezisoučtů, jako je hrubý zisk, vychází z části vašeho [rozvrhu účtů](/accountants/chart-of-accounts/), která patří k výkazu zisku a ztráty.

Jak ho číst:

| Řádek | Na jakou otázku odpovídá |
|---|---|
| Tržby minus náklady na prodané zboží = hrubý zisk | Prodáváte dráž, než kolik vás zboží stojí? |
| Hrubý zisk minus provozní náklady | Pokryje tato marže náklady na chod firmy? |
| `Net profit (loss)` | Co zbude |

`Profit and Loss Statement by Group` ukazuje podrobnosti jedné skupiny, což se hodí, když je tato skupina v hlavní sestavě sbalená.

## Rozvaha

Aktiva, závazky a vlastní kapitál k určitému datu. Každý sloupec má jediné pole `Date`.

Uspořádání určuje pole `Layout`:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` zahrnuje veškerý zisk až do data sestavy. Samostatný řádek „zisk běžného roku“ tu není: pro takové členění použijte Výkaz o změnách vlastního kapitálu.

`Balance Sheet by Group` ukazuje podrobnosti jedné skupiny.

## Výkaz o peněžních tocích

Vysvětluje, proč se za dané období změnil zůstatek v bance, a to ve třech oddílech:

| Oddíl | Obvyklý obsah |
|---|---|
| Provozní činnosti | Peníze od zákazníků, peníze dodavatelům a zaměstnancům, daně |
| Investiční aktivity | Nákup a prodej vybavení a investic |
| Finanční činnosti | Přijaté a splacené úvěry, vklady a výběry vlastníků |

Existuje ve dvou podobách: `Direct method`, která vypisuje přijaté a vydané peníze, a `Indirect method`, která vychází ze zisku a upravuje ho o položky, které nejsou peněžní.

Do kterého oddílu spadají pohyby určitého účtu, se nastavuje u účtu v poli `Cash Flow Statement`. Skupiny pro tento výkaz se vytvářejí v `Settings` → `Cash Flow Statement Groups`.

## Výkaz o změnách vlastního kapitálu

Pro každý účet vlastního kapitálu za období: zůstatek na začátku, pohyby, zůstatek na konci. U účtu `Retained earnings` ukazuje zisk nebo ztrátu za období na samostatném řádku. Tady uvidíte zisk daného roku odděleně od zisku předchozích let.

## Zkušební Bilance a hlavní kniha

Pod nadpisem `General Ledger`:

| Sestava | Ukazuje |
|---|---|
| `Trial Balance` | Každý účet s jeho zůstatkem na straně Má dáti nebo Dal. Součet strany Má dáti se rovná součtu strany Dal |
| `General Ledger Summary` | Pro každý účet: počáteční zůstatek, obraty strany Má dáti a Dal, konečný zůstatek |
| `General Ledger Transactions` | Každý zápis, pro všechny účty nebo pro jeden |

Právě tyto sestavy si vyžádá účetní nebo auditor.

## Výkazy z čísel, která už máte

Někdy potřebujete výkaz za období, které v Manageru nikdy nebylo zadáno: banka chce loňský výkaz zisku a ztráty, nebo chcete dřívější roky jako porovnávací sloupce. Pokud znáte součty, například z tabulky, nemusíte zadávat každou transakci.

1. Vytvořte jeden účetní zápis s datem posledního dne období.
2. Každý výnosový účet zaúčtujte na stranu Dal jeho součtem za období a každý nákladový účet na stranu Má dáti jeho součtem.
3. Zápis vyrovnejte proti účtu `Retained earnings`: na straně Má dáti, pokud období skončilo ziskem.
4. Vytvořte pro toto období `Profit and Loss Statement`. Postup zopakujte pro každé dřívější období a přidejte je jako porovnávací sloupce.

Rozvahu to neovlivní, protože zisk je tak jako tak součástí účtu `Retained earnings`. Viz [Účetní zápisy](/accountants/journal-entries/).

## Rozpočty a prognózy

Pod nadpisem `Forecasts` na kartě `Reports` jsou dvě sestavy. Každá funguje jinak.

### Rozpočet

Rozpočet je plán na jedno období, který porovnáváte s tím, co se skutečně stalo. Zadává se přímo do sestavy.

1. Klikněte na `Profit and Loss Statement (Actual vs Budget)` a potom na `New Report`.
2. Vyplňte `From` a `To`, zvolte `Accounting method` a také `Division`, pokud je rozpočet určen pro jednu divizi.
3. Přidejte řádek pro každý výnosový a nákladový účet, pro který rozpočet sestavujete, a do pole `Amount` zadejte jeho částku za období. Výnosy zadávejte jako kladná čísla a náklady jako záporná.
4. Podle potřeby zaškrtněte `Exclude zero balances` a `Round decimals`. Klikněte na `Create`.

Sestava ukazuje skutečné a rozpočtované hodnoty za dané období vedle sebe. Jedna sestava obsahuje jeden rozpočet. Chcete-li rozpočet na každý měsíc, vytvořte první, potom ho pro každý další měsíc naklonujte tlačítkem `Clone` a změňte data a částky.

Nejprve si sestavte [rozvrh účtů](/accountants/chart-of-accounts/): rozpočet lze sestavit jen pro účty, které existují.

### Prognóza

Prognóza promítá výnosy a náklady do budoucnosti z výchozí částky a míry růstu.

1. Přejděte do `Settings` → `Forecasts` a klikněte na `New Forecast`.
2. Do pole `Date` zadejte datum první prognózované částky a v poli `Repeat` zvolte, jak často se opakuje, od `Every day` po `Every year`, nebo `Never` pro jednorázovou částku.
3. Pokud se opakuje, vyplňte `Growth`: procento, o které je každá částka vyšší než ta předchozí. Pro pokles použijte záporné číslo.
4. Přidejte řádek pro každý účet a do pole `Amount` zadejte jeho výchozí částku. Výnosy jsou kladné, náklady záporné.
5. Přejděte na `Reports` → `Forecast Profit & Loss Statement` → `New Report` a přidejte sloupec pro každé období, které chcete vidět. Tato sestava se objeví, jakmile máte nějakou prognózu.

::: example
Prognóza s datem 1. dubna, `Every month`, `Growth` 5 % a s tržbami 10,000 dává 10,000 v dubnu, 10,500 v květnu a 11,025 v červnu.
:::

Co je dobré vědět:

- **Každá prognóza se počítá do každé sestavy o prognóze.** Nelze zvolit, které prognózy sestava použije. Chcete-li některou vynechat, zaškrtněte u ní `Inactive`.
- Toho můžete využít ve svůj prospěch. Vytvořte jednu prognózu pro výnosy rostoucí o 5 % a druhou pro náklady rostoucí o 2 % a sestava je spojí.
- Pole `Repeat` nastavte podle sloupců, které chcete v sestavě mít. Pro měsíční sloupce zadejte měsíční částky s opakováním `Every month`.

Až budete s prognózou spokojeni, přepište její čísla do rozpočtové sestavy a sledujte podle ní skutečné výsledky.

## Sdílení výkazů

Dávejte sestavám jasné názvy a uvádějte v nich období. Pokud každý měsíc posíláte stejnou sadu, mějte od každého druhu jednu uloženou sestavu a každý měsíc ji naklonujte.

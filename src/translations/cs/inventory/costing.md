---
title: "Oceňování zásob"
description: "Jak Manager zjišťuje, kolik vás stálo zboží, které jste prodali. Průměrné náklady, jednotkové náklady a Korekce nákladů na zásoby, kterou musíte spouštět."
sourceHash: "88594c6d35e8"
---
Když prodáte položku, Manager potřebuje vědět, kolik vás stála, aby mohl ukázat zisk. Pokud jste tutéž položku v průběhu času nakupovali za různé ceny, která cena platí?

## Průměrné náklady

Manager používá **klouzavý vážený průměr**. Všechny kusy jedné položky se berou jako jeden celek. Každý nákup k němu přidá své množství a své náklady. Náklady na jeden kus jsou celkové náklady tohoto celku dělené jeho množstvím. Každý prodej z něj odebírá kusy za tento průměr.

::: example
Koupíte 10 kusů po 5.00 a potom 10 kusů po 7.00. Máte 20 kusů, které stály 120.00, takže průměr je 6.00. Prodáte 8 kusů: jejich náklady jsou 48.00. Zbývá vám 12 kusů po 6.00 v hodnotě 72.00.
:::

Vyzkoušejte si to. Nakupujte za různé ceny, prodávejte a sledujte průměr.

<div data-widget="average-cost"></div>

Čeho si všimnout:

- Nákup za novou cenu posune průměr u všeho, co je na skladě.
- Prodej průměr neposune.
- Prodejní cena nemá s náklady nic společného.

## Kde Manager náklady uchovává: jednotkové náklady

Manager ukládá náklady na jeden kus každé položky jako seznam s daty v části `Settings` → `Inventory Unit Costs`. Každý záznam má `Date`, `Inventory Item` a `Unit cost` ve vaší základní měně.

Když položku prodáte, odepíšete nebo použijete ve výrobě, Manager vyhledá její jednotkové náklady **k datu transakce nebo dřívější** a použije ty nejnovější. Záznam platí, dokud ho nenahradí záznam s pozdějším datem.

| Pokud | Pak |
|---|---|
| Položka má jednotkové náklady k datu prodeje nebo dřívější | Náklady prodeje = množství × tyto jednotkové náklady |
| Položka nemá žádné jednotkové náklady | Náklady prodeje = nula. Množství se přesto mění. Váš zisk je nadhodnocený, dokud to neopravíte |

## Korekce nákladů na zásoby

Jednotkové náklady se při každém nákupu **neaktualizují** automaticky. Aktualizujete je tím, že spustíte `Inventory Cost Correction`.

Tato funkce projde u každé položky v pořadí podle data všechny nákupy, prodeje, odpisy a výrobní příkazy, v každém bodě spočítá klouzavý průměr a výsledek porovná s jednotkovými náklady, které máte. Potom vám ukáže, co navrhuje změnit.

### Jak ji spustit

1. Přejděte na `Settings` → `Inventory Unit Costs` a klikněte na `Inventory Cost Correction`. Nebo na kartě `Inventory Items` klikněte na `Recalculate` nad sloupcem `Total cost`.
2. Manager vypíše položku po položce jednotkové náklady, které by vytvořil, aktualizoval nebo smazal.
3. Ty, se kterými souhlasíte, nechte zaškrtnuté a klikněte na `Apply Changes`.

Vaše sestavy se změní okamžitě: náklady na prodané zboží, zisk i hodnota zásob používají nové jednotkové náklady.

### Kdy ji spustit

- Než se podíváte na zisk za období: alespoň jednou měsíčně.
- Po zadání nebo opravě nákupů s datem v minulosti.
- Po zadání výrobních příkazů.
- Na konci roku, před uzamčením období.

### Proč to není automatické

Změna jednoho nákupu může změnit náklady každého pozdějšího prodeje dané položky i všeho, co se z ní vyrobilo. Kdyby se to dělo potichu při každém uložení dokladu, měnily by se údaje z minulosti bez varování. Když korekci spouštíte sami, máte pod kontrolou, kdy se čísla změní.

Korekce respektuje [datum uzamčení](/accountants/lock-date/): jednotkové náklady v uzamčeném období zůstávají beze změny.

### Jednotkové náklady můžete nastavit i ručně

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Hodí se to pro oceňování standardními náklady nebo pro první ocenění položky v den, kdy začínáte.

## Stejný příklad s daty

| Datum | Doklad | Množství | Hodnota | Množství vlastněné | Celkové náklady | Průměr |
|---|---|--:|--:|--:|--:|--:|
| 1. 3. | Nákupní faktura, 10 kusů po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. 3. | Nákupní faktura, 10 kusů po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. 3. | Prodejní faktura, 8 kusů po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` vytvoří pro položku jeden záznam jednotkových nákladů: 15. března, 6.00. Prodej z 15. března se pak zaúčtuje takto:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 96.00 | |
| Inventář - prodej | | 96.00 |
| Inventář - náklady | 48.00 | |
| Skladové zásoby | | 48.00 |

Dokud korekci nespustíte, položka nemá žádné jednotkové náklady a poslední dva řádky jsou nulové.

## Co do nákladů vstupuje

| Doklad | Vliv na náklady |
|---|---|
| Nákupní faktura, platba nebo nárok na výdaje s položkou | Přičte částku řádku, přepočtenou na základní měnu kurzem dokladu, na účet `Inventory on hand` |
| `Freight-in` na nákupní faktuře | Přičte dopravu, clo a podobné náklady ke skladovým položkám na této faktuře, rozdělené v poměru hodnoty jednotlivých řádků |
| Řádek nákupu s položkou a prázdným polem `Qty` | Přičte částku k hodnotě položky, aniž změní množství. Viz [Doprava účtovaná někým jiným](#freight-billed-by-someone-else) |
| Vrubopis | Odečte vrácenou částku |
| Výrobní příkaz | Náklady hotové položky tvoří spotřebovaný materiál plus všechny další náklady, které přidáte. Viz [Sady a výrobní příkazy](/inventory/kits-and-production/) |
| Počáteční zůstatek | Vlastněné množství × průměrné náklady, které zadáte |

Daň, na jejíž odpočet máte nárok, do nákladů nepatří.

### Příklad s dopravným

Nákupní faktura má dva řádky: položku A za 600 a položku B za 400. Doprava stojí 100. Zaškrtněte `Freight-in` a přidejte řádek na 100.

- Náklady položky A budou 600 + 60 = 660.
- Náklady položky B budou 400 + 40 = 440.

### Doprava účtovaná někým jiným

`Freight-in` funguje jen tehdy, když je doprava na stejné nákupní faktuře jako zboží. Často tomu tak není: přepravní společnost, celní deklarant nebo celní úřad vám účtují zvlášť, nebo jim platíte na místě.

Tyto náklady k položkám přičtěte sami. Na nákupní faktuře nebo platbě za dopravu:

1. Přidejte řádek a vyberte skladovou položku, ke které náklady patří.
2. Vymažte pole `Qty`, aby bylo prázdné.
3. Náklady zadejte jako částku a do popisu napište, o co jde.

Částka se přičte k hodnotě položky na účtu `Inventory on hand`. Množství se nezmění, takže průměrné náklady položky vzrostou. Pro každou položku, na kterou náklady připadají, přidejte jeden řádek.

::: example
Koupíte od dodavatele 100 kusů po 4.00. Kurýr vám za jejich doručení účtuje 20.00. Na faktuře od kurýra přidejte řádek s položkou, bez množství a s částkou 20.00. Položka teď představuje 100 kusů, které stály 420.00: průměr 4.20.
:::

Stejný druh řádku lze použít i na faktuře samotného dodavatele místo volby `Freight-in`, když se náklady nemají dělit v poměru hodnoty. Těžká a levná položka si může zasloužit větší díl dopravy než lehká a drahá. O rozdělení rozhodujete vy.

Oba doklady mohou mít různá data. Dodatečné náklady se počítají od data dokladu za dopravu. Potom spusťte `Inventory Cost Correction`.

## Kdy se náklady účtují

Náklady na prodané zboží se účtují k **datu faktury** (nebo k datu příjmu při prodeji za hotové), ne k datu dodání. Výnos a související náklady se tak dostanou do stejného období.

## I počáteční zůstatek potřebuje jednotkové náklady

Počáteční zůstatek určuje množství a hodnotu, se kterými začínáte. Jednotkové náklady nevytváří. Po zadání počátečních zůstatků buď spusťte `Inventory Cost Correction`, jakmile budete mít nějaké transakce, nebo pro každou položku přidejte jednotkové náklady s datem vašeho začátku ve výši jejích počátečních průměrných nákladů.

## Pole Metoda oceňování

Každá položka má pole `Valuation method` s možnostmi `First in, first out`, `Weighted average cost` a `Manual`. Zaznamenává, kterou metodu pro položku používáte, a lze ho zobrazit jako sloupec. `Inventory Cost Correction` počítá klouzavý vážený průměr.

Sestava `Inventory Costing Calculation Worksheet` umí ocenit vaše konečné zásoby k určitému datu buď metodou „první dovnitř, první ven“ (FIFO), nebo váženým průměrem. Je to pomůcka pro výpočet a vaše účty nemění.

## Pro účetní

::: accountant
- Systém je průběžný. Nákupy se aktivují na kontrolní účet zásob; náklady na prodané zboží se uvolňují k datu prodeje v jednotkových nákladech platných k tomuto datu.
- Jednotkové náklady jsou časová řada v kmenových datech, nikoli vrstva na úrovni transakcí. Změna nebo smazání záznamu jednotkových nákladů přecení každý výdej v období jeho platnosti.
- Korekce prochází každou položku chronologicky, vede průběžné množství a hodnotu, v každém dni s výdeji nastaví jednotkové náklady na hodnotu ÷ množství a po sobě jdoucí shodné náklady sloučí. Iteruje, aby řetězce výrobních příkazů konvergovaly.
- Výdeje, které by množství snížily pod nulu, se ocení, jakmile pozdější příjmy na sklad obnoví nezáporné množství.
- Při vytváření sestavy se u každé položky s nulovým nebo záporným vlastněným množstvím a zbytkovou hodnotou tato hodnota přesune na účet `Negative inventory clearing`. Viz [Problémy se zásobami](/inventory/troubleshooting/).
- `Inventory Value Summary` by měl souhlasit s kontrolními účty zásob v rozvaze.
:::

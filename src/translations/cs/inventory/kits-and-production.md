---
title: "Sady a výrobní příkazy"
description: "Prodávejte několik položek jako jeden balíček a přeměňujte materiál na hotové výrobky."
sourceHash: "874ed90b192b"
---
Položky složené z jiných položek řeší dvě funkce. Liší se v jedné věci: **sada** sama nikdy na skladě není, kdežto **výrobní příkaz** vytvoří novou položku, která na skladě je.

| | Skladová sada | Výrobní příkaz |
|---|---|---|
| Co to je | Balíček prodávaný jako jeden řádek | Záznam o tom, že jste něco vyrobili |
| Má vlastní množství na skladě | Ne | Ano: hotová položka |
| Kdy součásti opouštějí sklad | V okamžiku prodeje | V okamžiku výroby |
| K čemu se hodí | Dárkové sady, startovací balíčky, balíčky sestavované až při prodeji | Výroba, kompletace na sklad, přebalování |

## Skladové sady

### Vytvoření sady

Přejděte na `Settings` → `Inventory Kits` a klikněte na `New Inventory Kit`.

| Pole | Co zadat |
|---|---|
| `Item code`, `Item name` | Jak se sada zobrazuje na dokladech |
| `Unit Name` | Nepovinné |
| `Bill of materials` | Skladové položky v jedné sadě a množství každé z nich |
| Pole v části `Autofill` | Výchozí popis, prodejní cena a daňový kód |
| `Custom income account` | Pokud se mají prodeje sady účtovat jinam než na účet `Inventory - sales` |

### Prodej sady

Vyberte sadu v poli `Item` na prodejní faktuře, objednávce nebo nabídce. Zákazník vidí jeden řádek s jednou cenou.

Na pozadí se množství každé součásti sníží o její množství v jedné sadě vynásobené počtem prodaných sad a náklady každé součásti přejdou do nákladů na prodané zboží.

::: example
„Startovací sada na kávu“ obsahuje 1 mlýnek a 2 sáčky kávových zrn a prodává se za 90. Prodáte 3 sady.

- Výnos: 270.
- Sklad: mlýnků ubude 3, sáčků zrn ubude 6.
- Náklady na prodané zboží: 3 × jednotkové náklady mlýnku + 6 × jednotkové náklady zrn.
:::

Žádný krok kompletace tu není a u samotné sady není co počítat.

## Výrobní příkazy

Výrobní příkaz říká: „k tomuto datu jsme spotřebovali tento materiál a vyrobili tolik kusů této položky“.

### Nastavení

1. Vytvořte skladové položky pro materiál i pro hotový výrobek.
2. Zapněte kartu `Production Orders` pomocí tlačítka `Customize`.

### Záznam výroby

Klikněte na `New Production Order`.

| Pole | Co zadat |
|---|---|
| `Date` | Kdy byla výroba dokončena |
| `Reference` | Nepovinné |
| `Inventory Location` | Kde výroba proběhla. Z tohoto místa se odebere materiál a na něj se uloží hotové výrobky |
| `Description` | Nepovinné |
| `Finished item`, `Qty` | Co jste vyrobili a kolik kusů |
| `Bill of materials` | Každý materiál a **celkové** množství spotřebované na celou dávku, ne na jeden kus |
| `Add non-inventory cost into production` | Zaškrtněte, chcete-li přidat náklady, které nejsou materiál. Každý řádek má `Account` a `Amount` |

### Co výrobní příkaz udělá

- Množství každého materiálu se sníží.
- Množství hotové položky se zvýší.
- Náklady na materiál, v jeho jednotkových nákladech k tomuto datu, plus všechny náklady, které jste přidali, se stanou náklady hotových výrobků.

::: example
Vyrobíte 100 sklenic džemu ze 40 kg ovoce (jednotkové náklady 2.00), 30 kg cukru (jednotkové náklady 1.00) a 100 sklenic (jednotkové náklady 0.50). Přidáte 60 za práci.

| | Množství | Jednotkové náklady | Náklady |
|---|--:|--:|--:|
| Ovoce | 40 | 2.00 | 80.00 |
| Cukr | 30 | 1.00 | 30.00 |
| Sklenice | 100 | 0.50 | 50.00 |
| Práce (přidané náklady) | | | 60.00 |
| **100 sklenic džemu** | | | **220.00** |

Každá sklenice džemu stojí 2.20.
:::

### Přidání práce a režie

Volba `Add non-inventory cost into production` přesune částku z jiného účtu do nákladů hotových výrobků. V příkladu se 60 zaúčtuje na stranu Dal účtu, který vyberete, obvykle vašeho nákladového účtu mezd, a stane se součástí účtu `Inventory on hand`. Tyto mzdové náklady se pak do výkazu zisku a ztráty dostanou jako náklady na prodané zboží, až se džem prodá, a ne jako mzdy v době, kdy byly vyplaceny.

### Poté spusťte funkci Korekce nákladů na zásoby

Náklady hotové položky závisejí na jednotkových nákladech jejího materiálu a jednotkové náklady samotné hotové položky nastavuje `Inventory Cost Correction`. Spusťte ji po zadání výrobních příkazů. Poradí si i s řetězci, kde je výstup jednoho výrobního příkazu materiálem jiného. Viz [Oceňování zásob](/inventory/costing/).

### Opravy a vylepšení položky na skladě

Výrobní příkaz může také přidat náklady k položce, kterou už máte, aniž byste jí vyrobili víc. Zadejte položku do pole `Finished item` a do pole `Qty` zadejte 0. Použité díly uveďte v části `Bill of materials` a práci přidejte volbou `Add non-inventory cost into production`.

Díly opustí sklad. Jejich náklady a práce se přičtou k hodnotě hotové položky. Její množství zůstane stejné, takže její průměrné náklady vzrostou.

::: example
Prodejce aut vede každé auto na prodej jako skladovou položku a náhradní díly také jako skladové položky. Před prodejem ojetého auta na ně dílna namontuje dvě nové pneumatiky ze skladu a odvede práci za 80. Výrobní příkaz má auto jako hotovou položku s množstvím 0, dvě pneumatiky v seznamu materiálů a 80 přidaných nákladů. Pneumatiky opustí sklad a náklady auta vzrostou o náklady pneumatik plus 80. Až se auto prodá, stanou se tyto celé náklady náklady na prodané zboží.
:::

### Co je dobré vědět

- Výroba se zaznamenává v jednom kroku. Žádná samostatná fáze „nedokončené výroby“ tu není: výrobní příkaz zadejte, až je zboží hotové.
- Pokud se skutečně spotřebovaný materiál liší od receptury, zadejte to, co se skutečně spotřebovalo.
- K přebalení, například k rozdělení 25kg pytle do 1kg sáčků, použijte výrobní příkaz: materiálem je 1 pytel a hotovou položkou 25 sáčků.

## Co mám použít?

- Hotové výrobky máte v regálu a chcete vědět, kolik jich je: výrobní příkaz.
- Balíček skládáte, až když si ho někdo objedná: sada.

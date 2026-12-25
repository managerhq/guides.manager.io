---
title: "Vlastní sestavy a rozšířené dotazy"
navTitle: "Vlastní sestavy"
description: "Vytvořte si z hlavní knihy vlastní sestavu nebo vlastní pohled na libovolný seznam: zvolte sloupce, filtry, řazení a seskupení."
sourceHash: "1ab2f21e90d6"
---
Když na vaši otázku neodpoví žádná vestavěná sestava, má Manager dva nástroje, kterými si navrhnete vlastní. Oba používají stejné čtyři stavební bloky:

| Blok | Určuje |
|---|---|
| `Select` | Které sloupce se zobrazí |
| `Where` | Které řádky se zahrnou |
| `Order by` | Jak se bude řadit |
| `Group by` | Podle čeho se bude sčítat |

Blok `Select` je k dispozici vždy. Ostatní tři jsou zaškrtávací políčka: zaškrtnutím přidáte jejich řádky.

| | Vlastní sestavy | Rozšířené dotazy |
|---|---|---|
| Pracují s | Transakcemi hlavní knihy: každým zápisem ve firmě | Řádky jedné karty, například prodejními fakturami nebo zákazníky |
| Najdete je | `Reports` → `Custom Reports` | V rozbalovací nabídce vedle pole `Search` v každém seznamu |
| Hodí se na | „Náklady podle dodavatelů“, „prodeje podle projektů a měsíců“ | „Neuhrazené faktury nad 1,000“, „zákazníci z jednoho města“ |

## Rozšířené dotazy

Rozšířený dotaz je uložený pohled na seznam.

### Vytvoření dotazu

1. Otevřete kartu, například `Sales Invoices`.
2. Otevřete rozbalovací nabídku vedle pole `Search` a klikněte na `New Advanced Query`.
3. Vyplňte pole `Name`.
4. V bloku `Select` zvolte sloupce.
5. Podle potřeby přidejte podmínky, řazení a seskupení.
6. Klikněte na `Create`.

Dotaz se uloží pro danou kartu. Kdykoli ho potřebujete, vyberte ho ze stejné rozbalovací nabídky.

### Podmínky

Každá podmínka porovnává sloupec s hodnotou: rovná se, obsahuje, je větší než, je prázdné a podobně. Aby se řádek zobrazil, musí platit všechny podmínky.

### Seskupení

Seskupením podle sloupce získáte jeden řádek pro každou hodnotu. Číselné sloupce se sečtou.

### Příklady

| Karta | Dotaz | Nastavení |
|---|---|---|
| `Sales Invoices` | Po splatnosti podle zákazníků | Podmínka: `Status` je `Overdue`. Seskupit podle `Customer`. Vybrat `Customer`, `Balance due` |
| `Sales Invoices` | Faktury tohoto měsíce | Podmínka: `Issue date` je v daném měsíci. Seřadit podle `Issue date` |
| `Payments` | Platby jednomu příjemci | Podmínka: `Payee` obsahuje jméno |
| `Inventory Items` | Položky k doobjednání | Podmínka: `Qty to order` je větší než 0. Vybrat `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Zákazníci nad svým limitem | Podmínka: `Available credit` je menší než 0 |

Vlastní pole lze použít jako sloupce, podmínky i skupiny. To je hlavní důvod, proč je přidávat: viz [Vlastní pole](/customize/custom-fields/).

Pomocí `Copy to clipboard` přenesete výsledek do tabulkového procesoru.

## Vlastní sestavy

Vlastní sestava se dotazuje hlavní knihy: každého zápisu na straně Má dáti a Dal, který Manager odvodí z vašich dokladů.

### Vytvoření sestavy

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Vyplňte pole `Name` a období v polích `From` a `To`.
3. Zvolte `Accounting method`.
4. Sestavte dotaz pomocí bloku `Select` a podle potřeby přidejte podmínky, řazení a seskupení.
5. Klikněte na `Create`.

Každý řádek bloku `Select` se stane sloupcem. Je-li název pole dlouhý, napište pro něj do pole `Alias` kratší záhlaví. Když je zaškrtnuto `Group by`, můžete zaškrtnout také `Groups to collapse`: každá skupina se pak zobrazí jako jediný součtový řádek.

### Na co se můžete ptát

Každý zápis v hlavní knize zná své datum, účet, částku, doklad, ze kterého pochází, a pokud to dává smysl, i zákazníka, dodavatele, skladovou položku, projekt, divizi a daňový kód. Můžete se tedy ptát například takto:

| Otázka | Seskupit podle | Podmínka |
|---|---|---|
| Náklady podle dodavatelů | Dodavatel | Účet patří do vašich nákladových skupin |
| Prodeje podle projektů | Projekt | Účet je váš účet tržeb |
| Výdaje podle divizí a účtů | Divize, účet | – |

Začněte s malým výběrem a krátkým obdobím, podívejte se na výsledek a potom dotaz zpřesňujte.

Dvě věci lidi často zaskočí:

- **Řádky jsou zápisy, ne doklady.** Jedna prodejní faktura na skladovou položku se účtuje na pohledávky, tržby, daň, zásoby a náklady na prodané zboží, takže se bez podmínky objeví několikrát. Přidejte podmínku `Where` na účet, aby zůstaly jen zápisy, které chcete.
- **Podmínky jsou spojeny spojkou „a“.** Zápis musí splnit každou z nich. Spojka „nebo“ neexistuje: chcete-li „toto nebo tamto“, vylučte místo toho všechno ostatní.

Chcete-li vytvořit obměnu sestavy, otevřete ji pomocí `View`, klikněte na `Clone` a upravte kopii.

## Kdy použít co

| Chcete | Použijte |
|---|---|
| Jinou sadu sloupců v seznamu | `Edit columns`: viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |
| Filtrovaný nebo sečtený seznam dokladů | Rozšířený dotaz |
| Součty pohybů na účtech podle nějakého hlediska | Vlastní sestavu |
| Standardní výkazy | [Všechny sestavy](/reports/all-reports/) |

---
title: "Dlouhodobý majetek a odpisy"
description: "Evidujte vybavení, vozidla a budovy, rozložte jejich pořizovací cenu na roky, kdy je používáte, a vyřešte jejich prodej nebo likvidaci."
sourceHash: "60f9b8881bfa"
---
Dlouhodobý majetek je něco, co firma kupuje, aby to používala několik let: vozidlo, stroj, počítač, nábytek, budova. Jeho pořizovací cena není nákladem roku, ve kterém jej koupíte. Rozkládá se na dobu jeho použitelnosti. Části, která se každý rok účtuje do nákladů, se říká **odpis**.

::: owner
Koupíte dodávku za 20,000 a počítáte, že ji budete používat pět let. Kdyby celých 20,000 zatížilo zisk letošního roku, vypadal by letošní rok hrozně a další čtyři příliš dobře, přestože dodávka pracovala v každém z nich stejně. Odpisy přiřadí každému roku jeho díl.
:::

## Tři účty

| Účet | Druh | Obsahuje |
|---|---|---|
| `Fixed assets, at cost` | Aktiva | Co jste za majetek zaplatili |
| `Fixed assets, accumulated depreciation` | Aktiva (záporná) | Všechny dosud zaúčtované odpisy |
| `Fixed assets - depreciation` | Náklady | Odpisy zaúčtované v daném období |

**Účetní hodnota** = pořizovací cena − oprávky (akumulované odpisy). V této hodnotě je majetek veden v rozvaze.

## 1. Vytvoření majetku

Kartu `Fixed Assets` zapněte přes `Customize`. Klikněte na `New Fixed Asset`.

| Pole | Co zadat |
|---|---|
| `Item code` | Nepovinné: inventární číslo majetku |
| `Item name` | Například „Dodávka, ABC-123“ |
| `Description` | Nepovinné: výrobní číslo, umístění |
| `Depreciation rate` | Procento za rok. Používá ji pracovní list pro výpočet odpisů |
| `Division` | Pokud používáte divize |
| Kontrolní účty | Pokud jste si vytvořili vlastní, pro pořizovací cenu a pro oprávky |
| `Custom depreciation expense account` | Chcete-li odpisy tohoto majetku účtovat na jiný nákladový účet |

Pole pro pořizovací cenu zde není. Pořizovací cena vyplyne z transakce, kterou jste majetek koupili.

## 2. Zaznamenání nákupu

Na platbě nebo nákupní faktuře za majetek:

1. Na řádku vyberte účet `Fixed assets, at cost`.
2. V poli `Fixed asset`, které se objeví, vyberte majetek.
3. Zadejte částku.

| Účet | Má dáti | Dal |
|---|--:|--:|
| Dlouhodobý majetek, pořizovací cena (Dodávka) | 20,000.00 | |
| Hotovost a ekvivalenty hotovosti | | 20,000.00 |

Na kartě `Fixed Assets` se nyní u majetku zobrazuje `Acquisition cost`.

Vytvoření majetku ve vašich účtech nic nezaznamená. Dokud nezadáte nákup, je majetek na kartě `Fixed Assets` bez pořizovací ceny. Jaký doklad použijete, záleží na tom, jak jste platili:

| Jak jste majetek koupili | Zaznamenejte |
|---|---|
| Zaplaceno ihned z bankovního nebo pokladního účtu | Platba |
| Na fakturu od dodavatele | [Nákupní faktura](/purchases/purchase-invoices/) |
| Někdo zaplatil z vlastní kapsy | [Nárok na výdaje](/purchases/expense-claims/) |
| Úvěrem, který byl vyplacen přímo prodávajícímu | [Účetní zápis](/accountants/journal-entries/): Má dáti `Fixed assets, at cost` → majetek, Dal účet úvěru |

::: note Splátky úvěru nejsou součástí majetku
Když se majetek platí úvěrem, vytvořte nejprve pro úvěr účet závazků. Splátky jdou na tento účet úvěru a úroky na nákladový účet. Pořizovací cenu, odpisy ani účetní hodnotu majetku nemění.
:::

Pozdější výdaje, které majetek zhodnocují, například nový motor, se přidávají stejným způsobem. Opravy a servis jsou běžné náklady.

Pokud jste majetek vlastnili už před tím, než jste začali používat Manager, zadejte jeho pořizovací cenu a dosavadní odpisy v `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Zaznamenání odpisů

Manager neodepisuje automaticky. Odpisy zadáváte vy, obvykle jednou ročně nebo jednou měsíčně.

Zapněte kartu `Depreciation Entries`. Klikněte na `New Depreciation Entry`.

| Pole | Co zadat |
|---|---|
| `Date` | Poslední den období |
| `Reference`, `Description` | Nepovinné |
| Řádky | `Fixed asset` a `Amount` pro každý majetek |

| Účet | Má dáti | Dal |
|---|--:|--:|
| Dlouhodobý majetek - odpisy | 4,000.00 | |
| Dlouhodobý majetek, akumulované odpisy (Dodávka) | | 4,000.00 |

Manager sčítá to, co zadáte. Kliknutím na částku ve sloupci `Depreciation` u majetku na kartě `Fixed Assets` zobrazíte všechny odpisy, které pro něj byly zadány.

::: example Rovnoměrně, měsíčně
Balicí stroj stojí 10,500 a měl by vydržet 10 let, tedy 120 měsíců. Každý měsíc zadáte 10,500 ÷ 120 = 87.50.
:::

### Nechte výpočet na Manageru

`Reports` → `Depreciation Calculation Worksheet` částky vypočítá za vás.

1. Klikněte na `New Report` a zadejte období.
2. U každého majetku sestava zobrazí odpis, který vypočítala, odpis, který jste už za dané období zadali, a rozdíl.
3. V sestavě klikněte na `New Depreciation Entry`. Manager vyplní zápis odpisů s těmito rozdíly a s datem posledního dne období. Zkontrolujte částky, podle potřeby je změňte a klikněte na `Create`.

Pracovní list používá **metodu zmenšujícího se zůstatku**: v každém období uplatní `Depreciation rate` majetku na účetní hodnotu na začátku období, úměrně počtu dní. Majetek koupený v průběhu období se odepisuje ode dne, kdy jste jej koupili.

Dvě věci, které je dobré vědět:

- **Postupujte podle data.** Pracovní list vychází z účetní hodnoty každého majetku k prvnímu dni období. Pokud odpisy za dřívější období ještě nebyly zadány, je tato účetní hodnota příliš vysoká a výsledek také. Nejprve zadejte dřívější období.
- **Sazba je za 365 dní.** Denní odpis je roční sazba ÷ 365, takže přestupný rok vyjde nepatrně vyšší než běžný rok.

### Srovnání dvou metod

| Metoda | Odpis za každý rok | Průběh |
|---|---|---|
| Rovnoměrné odpisy | Pořizovací cena × sazba | Každý rok stejně, až na nulu |
| Zmenšující se zůstatek | Účetní hodnota × sazba | Nejprve více, později méně, nikdy úplně na nulu |

<div data-widget="depreciation"></div>

Pokud používáte rovnoměrné odpisy nebo jakoukoli metodu, kterou předepisují vaše daňové předpisy, vypočítejte částky sami a zapište je do zápisu odpisů. Pracovní list je pomůcka, ne povinnost.

## Jak číst kartu dlouhodobého majetku

| Sloupec | Význam |
|---|---|
| `Acquisition cost` | Součet toho, co jste zaplatili |
| `Depreciation` | Oprávky (akumulované odpisy) |
| `Book value` | Pořizovací cena minus odpisy |
| `Status` | `Active` nebo `Disposed` |

`Reports` → `Fixed Asset Summary` zobrazuje pořizovací cenu, odpisy a účetní hodnotu za dané období: je to registr dlouhodobého majetku.

## 4. Prodej nebo likvidace majetku

Když je majetek prodán, zlikvidován, ztracen nebo darován, vyřaďte jej z rozvahy. Jinak pořizovací cena a oprávky dál narůstají o majetek, který už nemáte.

Postupujte v tomto pořadí:

1. **Zaúčtujte odpisy** až do data vyřazení, pokud to odpovídá vašim zásadám.
2. **Pokud jste majetek prodali, zaznamenejte nejprve prodej.** Zadejte příjem (nebo prodejní fakturu, pokud kupující platí později) s datem vyřazení nebo dřívějším. Na řádku vyberte účet `Fixed assets, at cost` a poté majetek a zadejte prodejní cenu. Tím se sníží hodnota, ve které je majetek veden ve vašem účetnictví.
3. **Označte jej jako vyřazený.** Manager vyřazení na obrazovce nazývá likvidací. Upravte majetek, zaškrtněte `Disposed fixed asset`, zadejte `Date of disposal` a klikněte na `Update`.

K datu vyřazení Manager odstraní vše, co u majetku zbývá na účtech `Fixed assets, at cost` a `Fixed assets, accumulated depreciation`, a rozdíl převede na nákladový účet `Fixed assets - loss on disposal`. Chcete-li použít jiný účet, vyberte jej v poli `Account`, které se objeví vedle data.

Protože prodejní cena už byla od majetku odečtena, částka, která se dostane na účet `Fixed assets - loss on disposal`, je účetní hodnota minus prodejní cena: vaše ztráta z prodeje. Pokud jste prodali za více, než je účetní hodnota, je to záporný náklad, tedy zisk. Pokud jste majetek zlikvidovali a nic jste nedostali, je to celá účetní hodnota.

::: example
Dodávka stála 20,000 a má oprávky 12,000, takže její účetní hodnota je 8,000. Prodáte ji za 9,500.

Příjem:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Hotovost a ekvivalenty hotovosti | 9,500.00 | |
| Dlouhodobý majetek, pořizovací cena (Dodávka) | | 9,500.00 |

Vyřazení, které provede Manager:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Dlouhodobý majetek, akumulované odpisy (Dodávka) | 12,000.00 | |
| Dlouhodobý majetek, pořizovací cena (Dodávka) | | 10,500.00 |
| Dlouhodobý majetek - ztráta z likvidace | | 1,500.00 |

Částka 1,500 na straně Dal nákladového účtu: zisk z prodeje 1,500.
:::

::: warning Zaznamenejte prodej dříve, než pole zaškrtnete
Vyřazený majetek už nelze vybrat na nových transakcích a do vyřazení se zahrnou jen částky s datem vyřazení nebo dřívějším. Pokud jste už majetek vyřadili, buď zaškrtnutí zrušte, zadejte prodej a pole zaškrtněte znovu, nebo příjem zaznamenejte přímo na účet `Fixed assets - loss on disposal`. Výše zisku je v obou případech stejná.
:::

`Reports` → `Fixed Asset Summary` ukazuje celý průběh za dané období. U každého majetku se nákupy zobrazují ve sloupci `Acquisition cost`, prodej zaznamenaný výše uvedeným způsobem ve sloupci `Consideration received` a částky odstraněné při vyřazení ve sloupci `Profit (loss)`. Prodej zaznamenaný přímo na účet `Fixed assets - loss on disposal` se v této sestavě neobjeví, protože nebyl zaúčtován na majetek.

Vyřazený majetek zůstává na kartě `Fixed Assets` se stavem `Disposed` a jeho historie se uchovává.

## Odepsání celé pořizovací ceny v prvním roce

Některé daňové předpisy umožňují odečíst celou pořizovací cenu majetku v roce, kdy jej koupíte. I tak majetek vytvořte a nákup zaznamenejte výše uvedeným způsobem. Poté zadejte zápis odpisů na celou pořizovací cenu. Majetek zůstane ve vašem registru s nulovou účetní hodnotou, což je přesně to, co chcete: stále jej vlastníte, a pokud jej později prodáte, je prodejní cena ziskem.

Pokud takové předpisy vyžadují, aby majetek zůstal v užívání po určitý počet let, sledujte to pomocí [vlastních polí](/customize/custom-fields/) u dlouhodobého majetku, například datum uvedení do užívání, použitou metodu a datum konce lhůty. Zobrazená jako sloupce promění kartu `Fixed Assets` v registr, který si můžete zkontrolovat dříve, než cokoli vyřadíte.

## Drobný majetek

Většina firem si stanoví hranici, pod kterou je nákup prostě nákladem, i když vydrží roky: sešívačka, židle. Tuto hranici vám mohou stanovit daňové předpisy.

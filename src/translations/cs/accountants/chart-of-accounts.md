---
title: "Rozvrh účtů"
description: "Jak sestavit seznam účtů. Skupiny, mezisoučty, účty, které Manager přidává sám, a jak uspořádání určuje podobu vašich sestav."
sourceHash: "ec0c81c82ef0"
---
Rozvrh účtů je seznam účtů, do kterých se třídí vaše transakce. V Manageru je to zároveň uspořádání karty `Summary`, rozvahy a výkazu zisku a ztráty: pořadí, které nastavíte zde, je pořadí, v jakém se zobrazují.

Otevřete ho přes `Settings` → `Chart of Accounts`.

## Dvě strany

Obrazovka má dva panely.

| Panel | Obsahuje | Tlačítka |
|---|---|---|
| `Balance Sheet` | Tři pevné nadpisy: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Vaše výnosové a nákladové skupiny a účty | `New Group`, `New Account`, `New Total` |

Každý řádek má tlačítko `Edit` a šipky pro posun nahoru nebo dolů.

Žádný „typ účtu“ se nevybírá. Účet je aktivum, protože jste ho umístili pod `Assets`. Je to náklad, protože jste ho zařadili do nákladové skupiny.

Nadpisy `Assets` a `Liabilities` nelze přejmenovat. Nadpis `Equity` ano: klikněte vedle něj na `Edit` a pojmenujte ho například „Členské fondy“ u spolku nebo „Kumulované fondy“ u dobročinné organizace.

## Než začnete, plánujte

Rozvrh účtů rozhoduje o tom, co vám sestavy dokážou říct, proto mu věnujte pár minut, než začnete zadávat transakce.

- **Vyjděte z formulářů, které musíte podávat.** Pokud daňové přiznání požaduje zvlášť náklady na motorová vozidla a zvlášť cestovné, vytvořte pro ně samostatné účty. Je mnohem snazší účtovat na účty, které odpovídají formuláři, než jeden účet rozdělovat těsně před termínem.
- **Promyslete, co budete chtít porovnávat.** Vytvořte jeden účet pro každý údaj, který chcete sledovat měsíc proti měsíci nebo rok proti roku. Nesbírejte podrobnosti, které nikdy nevyužijete.
- **Vytvářejte účty, které vydrží.** Účet, na kterém jsou transakce, nelze smazat. „Akce“ je dobrý účet. „Charitativní večeře 2026“ nikoli: ve výkazech ho budete mít ještě po letech. Pro jednorázové zakázky použijte [projekt](/accountants/divisions-and-projects/) a nikdy nevytvářejte účet pro každého zákazníka.
- **Zapište si, co kam patří.** Jeden řádek ke každému účtu s popisem, které transakce na něj patří, pomůže tomu, kdo povede účetnictví po vás.

::: tip Vyzkoušejte si to ve zkušební firmě
Vytvořte druhou firmu, sestavte v ní rozvrh účtů a zadejte několik typických transakcí. Podívejte se na kartu `Summary` a na sestavy. Zahodit zkušební firmu je snazší než přestavovat skutečné účetnictví.
:::

## Přidání výnosového nebo nákladového účtu

1. Na straně `Profit and Loss Statement` klikněte na `New Account`.
2. Vyplňte formulář a klikněte na `Create`.

| Pole | K čemu slouží |
|---|---|
| `Name` | Jak se účet jmenuje na obrazovce a v sestavách |
| `Code` | Nepovinné. Pokud používáte kódy, účet se v seznamech zobrazuje jako „Kód - Název“ |
| `Group` | Do které skupiny patří. Účet bez skupiny se zobrazuje pod nadpisem `Uncategorized` |
| `Cash Flow Statement` | Zda se pohyby počítají do provozní, investiční nebo finanční činnosti |
| `Autofill` → `Line description` | Text, který se vloží na řádek při výběru tohoto účtu |
| `Autofill` → `Tax Code` | Daňový kód, který se vloží na řádek při výběru tohoto účtu. Zobrazuje se, jakmile máte nějaký daňový kód |
| `Inactive` | Skryje účet ze seznamů, aniž by se dotkl jeho historie |

::: tip Začněte s několika málo účty
Účet vytvořte tehdy, když byste chtěli vidět jeho součet v sestavě. „Náklady na motorová vozidla“ jsou užitečné. Samostatný účet pro každé vozidlo málokdy: k tomu použijte [projekty nebo divize](/accountants/divisions-and-projects/) nebo vlastní pole.
:::

## Skupiny a součty na výsledkové straně

Skupiny sdružují účty pod nadpisem s mezisoučtem. Při vytváření skupiny určíte, zda jde o volbu `Income group`, `Expense group`, nebo `Subgroup of` s uvedením jiné skupiny.

Tlačítko `New Total` přidá mezi skupiny řádek s průběžným součtem. Tak získáte vícestupňový výkaz:

| Řádek | Druh |
|---|---|
| Tržby | Příjmová skupina |
| Náklady na prodané zboží | Nákladová skupina |
| **Hrubý zisk** | Součet |
| Provozní náklady | Nákladová skupina |
| **Provozní zisk** | Součet |
| Ostatní výnosy | Příjmová skupina |
| Finanční náklady | Nákladová skupina |
| **Čistý zisk (ztráta)** | Konečný součet, je tam vždy. Můžete ho přejmenovat |

## Přidání rozvahového účtu

Klikněte na `New Account` na straně `Balance Sheet`. Pole jsou stejná. Vlastní rozvahové účty používejte pro věci, pro které Manager nemá vyhrazenou funkci, například úvěr, náklady příštích období, dohadné položky pasivní nebo zaplacenou kauci.

Tlačítkem `New Group` vytvoříte nadpisy jako „Oběžná aktiva“ a „Dlouhodobá aktiva“. Skupiny mohou být vnořené do jiných skupin.

Než vytvoříte rozvahový účet, ověřte, že pro něj Manager už nemá funkci:

| Pro | Místo obyčejného účtu použijte |
|---|---|
| Bankovní účty, hotovost, kreditní karty | Kartu `Bank and Cash Accounts` |
| Peníze, které vám dluží zákazníci | `Customers` a `Sales Invoices` |
| Peníze, které dlužíte dodavatelům | `Suppliers` a `Purchase Invoices` |
| Vybavení a vozidla | `Fixed Assets` |
| Zásoby | `Inventory Items` |
| Vklady a výběry vlastníků | `Capital Accounts` |
| Mnoho úvěrů nebo kaucí stejného druhu | `Special Accounts` |
| Mzdy, které dlužíte zaměstnancům | `Employees` a `Payslips` |

Každá z těchto funkcí vede zůstatek zvlášť za každý bankovní účet, zákazníka, majetek nebo osobu, což obyčejný účet nedokáže.

::: warning Nevytvářejte si vlastní účet „Pohledávky“
Pokud vytvoříte obyčejný účet s tímto názvem, Manager nedokáže propojit prodejní faktury se zákazníky, sledovat stáří pohledávek ani započíst zálohu nebo přeplatek na fakturu. Totéž platí pro podomácku vytvořený účet „Závazky“ vůči dodavatelům. Přidejte zákazníka nebo dodavatele a skutečný účet se objeví sám.
:::

## Účty, které Manager přidá za vás

Když začnete používat některou funkci, účty, které potřebuje, se objeví v rozvrhu účtů. Můžete je přejmenovat, přidělit jim kód a přesunout je do jiné skupiny. Smazat je nemůžete, dokud se funkce používá. Přejmenovaný vestavěný účet na této obrazovce stále ukazuje vedle nového názvu i ten původní, přeškrtnutý, takže vždy poznáte, o jaký účet jde. Příklady:

| Účet | Objeví se, když |
|---|---|
| `Retained earnings` | Vždy |
| `Cash & cash equivalents` | Přidáte bankovní nebo hotovostní účet |
| `Accounts receivable` | Přidáte zákazníka |
| `Accounts payable` | Přidáte dodavatele |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Přidáte skladovou položku |
| `Tax payable` | Přidáte daňový kód se sazbou |
| `Employee clearing account` | Přidáte zaměstnance |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Přidáte dlouhodobý majetek |
| `Capital Accounts` | Přidáte kapitálový účet |
| `Foreign exchange gains (losses)` | Přidáte cizí měnu |

Úplný seznam je v článku [Vestavěné účty](/reference/built-in-accounts/).

::: tip Uspořádejte si vestavěné účty předem
Vestavěný účet se objeví až ve chvíli, kdy jeho funkce má nějaký záznam. Chcete-li ho umístit, přejmenovat a přidělit mu kód ještě před začátkem práce, přidejte jeden záznam hned: bankovní účet, zákazníka, dlouhodobý majetek. Účet se objeví a můžete ho zařadit.
:::

## Seřaďte si to

Účty a skupiny přesouvejte šipkami na jednotlivých řádcích. Pořadí zde je pořadím na kartě `Summary` i ve finančních výkazech. Obvykle se aktiva řadí od nejlikvidnějších po nejméně likvidní (banka, pohledávky, zásoby, dlouhodobý majetek) a závazky od nejdříve splatných po nejpozději splatné.

## Pozdější změny rozvrhu účtů

- **Přejmenování nebo přesunutí** účtu je bezpečné kdykoli. Sestavy za dřívější období použijí nový název a umístění, protože hlavní kniha se pokaždé sestavuje znovu.
- **Sloučení** dvou účtů: žádné tlačítko pro sloučení neexistuje. Pomocí funkce `Batch Recode` na kartách s transakcemi nebo pomocí vyhledání a přeúčtování přesuňte transakce z jednoho účtu na druhý a prázdný účet pak smažte. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).
- **Smazání** účtu funguje jen tehdy, když ho nic nepoužívá. Jinak ho označte volbou `Inactive`.

## Hotové účtové rozvrhy

Pokud nechcete začínat od nuly, podívejte se do nabídky `Extensions` v horní liště. Najdete tam nástroj pro sestavení rozvrhu účtů a některé balíčky pro jednotlivé země rozvrh účtů obsahují. Viz [Rozšíření](/customize/extensions/).

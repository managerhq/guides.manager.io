---
title: "Konec roku a nerozdělený zisk"
navTitle: "Konec roku"
description: "Manager nemá žádný uzávěrkový zápis. Jak funguje nerozdělený zisk, co udělat na konci účetního období a kontrolní seznam."
sourceHash: "44fa56712d7b"
---
V mnoha účetních systémech se „uzavírá rok“: postup, který převede zisk za rok do nerozděleného zisku a vynuluje výnosové a nákladové účty. Manager žádný takový postup nemá, protože ho nepotřebuje.

## Jak to funguje

Každá částka zaúčtovaná na výnosový nebo nákladový účet se v tomtéž okamžiku započítá také do řádku `Retained earnings` v rozvaze. Tak Manager na obrazovce nazývá nerozdělený zisk.

Takže:

- **Rozvaha vždy obsahuje zisk k danému dni.** K libovolnému datu je `Retained earnings` veškerý zisk a ztráta, které kdy byly do tohoto data zaznamenány, plus vše, co bylo zaúčtováno na účet `Retained earnings` přímo.
- **Výkaz zisku a ztráty jen sečte rozmezí dat.** Za období od 1. ledna do 31. prosince ukazuje daný rok. Nový rok začíná od nuly, protože si vyžádáte jiná data.

::: owner
Představte si auto. Počitadlo celkových kilometrů ukazuje každý kilometr, který kdy auto ujelo: to je nerozdělený zisk. Denní počitadlo ukazuje kilometry od chvíle, kdy jste ho naposledy vynulovali: to je výkaz zisku a ztráty. Začít nový rok znamená stisknout tlačítko denního počitadla. S celkovým počitadlem se nic nestane.
:::

Na kartě `Summary` je `Net profit (loss)` vpravo už obsažen v řádku `Retained earnings` vlevo.

## Co v Manageru znamená „přechod do nového roku“

Jedinou věc: změnit data, na která se díváte.

1. Na kartě `Summary` klikněte na `Edit`.
2. Zaškrtněte `Show balances for specified period`.
3. V poli `From` nastavte první den nového účetního období.
4. Klikněte na `Update`.

U sestav vytvořte novou sestavu, nebo naklonujte loňskou a změňte její data.

## Zisk za rok odděleně od dřívějších let

Rozvaha ukazuje jeden údaj `Retained earnings`. Chcete-li vidět, z čeho se skládá, použijte `Reports` → `Statement of Changes in Equity`. U nerozděleného zisku ukazuje zůstatek na začátku období, zisk nebo ztrátu za období, ostatní pohyby a zůstatek na konci.

## Převod zisku vlastníkům

Co se se ziskem stane, závisí na druhu firmy. Nic z toho se neděje automaticky.

| Firma | Co se obvykle děje | Jak |
|---|---|---|
| Živnostník | Zisk patří vlastníkovi. Mnozí ho nechávají na účtu `Retained earnings`; někteří ho převádějí na kapitálový účet vlastníka | Účetní zápis: Má dáti `Retained earnings`, Dal `Capital Accounts` → vlastník |
| Společnost osob | Zisk se dělí mezi společníky podle smlouvy | Účetní zápis: Má dáti `Retained earnings`, Dal kapitálový účet každého společníka |
| Kapitálová společnost | Zisk zůstává na účtu `Retained earnings`, dokud není schválena dividenda | Účetní zápis: Má dáti `Retained earnings`, Dal účet „Závazky z dividend“ |

Řešené příklady najdete v návodu [Účetní zápisy](/accountants/journal-entries/).

## Jednodušší uspořádání pro živnostníky

Pokud jste jediným vlastníkem, patří vám celý zisk a stejně tak vše na účtu `Retained earnings`. Pak se můžete obejít bez kapitálových účtů i bez převodů na konci roku.

1. Přejděte na `Settings` → `Chart of Accounts`, klikněte na `Edit` vedle účtu `Retained earnings` a přejmenujte ho, například na „Vlastní kapitál majitele“.
2. Když do firmy vložíte peníze, zaznamenejte příjem na tento účet. Když si peníze vyberete, zaznamenejte na něj platbu.
3. Dávejte těmto řádkům jednotný popis, například „Výběry“ a „Vklady“.

Rozvaha pak má jediný řádek vlastního kapitálu. Chcete-li vidět, kolik jste letos vybrali, vytvořte za daný rok sestavu `Statement of Changes in Equity`: pohyby na účtu se sčítají podle popisu, takže všechny řádky s popisem „Výběry“ se objeví jako jeden údaj vedle zisku za rok.

Toto se hodí jen pro firmu s jedním vlastníkem. U společníků nebo akcionářů potřebujete znát podíl každé osoby, a právě k tomu slouží [kapitálové účty](/assets/capital-accounts/).

## Kontrolní seznam ke konci roku

| Krok | Návod |
|---|---|
| Odsouhlaste každý bankovní účet s výpisem k datu konce roku | [Odsouhlasení bankovního účtu](/banking/reconciliation/) |
| Vyčistěte účet `Suspense` a nezařazené bankovní transakce | [Dočasný účet](/accountants/suspense/) |
| Projděte sestavu `Aged Receivables`. Odepište pohledávky, které nebudou uhrazeny | [Zákazníci](/sales/customers/) |
| Projděte sestavu `Aged Payables`. Zkontrolujte, zda nechybí dosud nezadané faktury od dodavatelů | [Dodavatelé](/purchases/suppliers/) |
| Proveďte inventuru zásob. Odepište manka. Spusťte funkci `Inventory Cost Correction` | [Oceňování zásob](/inventory/costing/) |
| Zadejte odpisy za rok | [Dlouhodobý majetek a odpisy](/assets/fixed-assets/) |
| Zadejte časové rozlišení a dohadné položky | [Účetní zápisy](/accountants/journal-entries/) |
| Zadejte měnové kurzy k datu konce roku, pokud máte cizí měny | [Nastavení měn](/currencies/setup/) |
| Zkontrolujte účet `Tax payable` podle daňových přiznání | [Daňové sestavy](/tax/tax-reports/) |
| Sestavte výkaz zisku a ztráty, rozvahu a obratovou předvahu | [Finanční výkazy](/reports/financial-statements/) |
| Vytvořte zálohu a uschovejte ji | [Zálohování a obnova](/admin/backup/) |
| Nastavte datum uzamčení na datum konce roku | [Datum uzamčení](/accountants/lock-date/) |
| Posuňte období na kartě `Summary` na nový rok | Výše |

---
title: "Manager pro účetní"
description: "Čím se Manager liší, pokud už podvojné účetnictví znáte. Hlavní kniha, kontrolní účty, konec roku a věci, které vás překvapí."
sourceHash: "4dc3ee6ed1d7"
---
Pokud jste už pracovali s jinými účetními programy, bude vám většina Manageru povědomá. Několik návrhových rozhodnutí se ale liší natolik, že je dobré o nich vědět předem. Tato stránka je vyjmenovává a odkazuje na podrobnosti.

## Hlavní kniha se odvozuje, neukládá se

Manager ukládá doklady: příjmy, platby, faktury, výplatní pásky, účetní zápisy. Zápisy v hlavní knize neukládá. Hlavní kniha se z dokladů sestaví pokaždé, když je potřeba nějaký údaj.

Důsledky:

- **Žádný krok zaúčtování, žádné dávky, žádný nezaúčtovaný stav.** Uložený doklad je v hlavní knize.
- **Úpravy přeúčtují minulost.** Změna staré faktury, účtu přiřazeného skladové položce, kontrolního účtu zákazníka nebo sazby daňového kódu změní hlavní knihu u všech dotčených transakcí, a to k jejich původním datům.
- **Smazání nezanechá žádný stornovací zápis.** Auditní stopou je obrazovka `History`, která zaznamenává každé vytvoření, úpravu a smazání včetně hodnot před změnou a po ní, nikoli řetězec storen.
- **Neměnnost uzavřených období je na vás.** Jakmile za období odevzdáte výkazy, použijte [datum uzamčení](/accountants/lock-date/).

## Rok se neuzavírá

Výsledkové účty se nikdy nepřevádějí do vlastního kapitálu. Každá částka zaúčtovaná na výsledkový účet se v tomtéž okamžiku započítá do řádku `Retained earnings` v rozvaze. Rozvaha k libovolnému datu proto ukazuje nerozdělený zisk včetně výsledku hospodaření do tohoto data a je vždy vyrovnaná.

Výkaz zisku a ztráty jednoduše sečte výnosové a nákladové účty mezi dvěma daty. Nový rok začíná od nuly, protože zvolíte nová data. Viz [Konec roku](/accountants/year-end/).

## Analytická evidence má kontrolní účty automaticky

Zákazníci, dodavatelé, bankovní účty, zaměstnanci, skladové položky, dlouhodobý majetek, investice, kapitálové účty a speciální účty tvoří analytickou evidenci. Každá z nich se sčítá do kontrolního účtu, který Manager vytvoří při přidání prvního záznamu: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` a tak dále.

- Na kontrolní účet nelze účtovat bez uvedení analytického účtu. Řádek s účtem `Accounts receivable` se zeptá na zákazníka. Pokud analytický účet chybí, částka se zaúčtuje na účet `Suspense`.
- Analytická evidence vždy souhlasí se svým kontrolním účtem, protože jde o tatáž data.
- Můžete vytvořit další kontrolní účty a přiřadit k nim jednotlivé zákazníky, bankovní účty nebo majetek, například abyste kreditní kartu vykázali jako závazek. Viz [Kontrolní účty](/accountants/control-accounts/).

## Rozvrh účtů je na začátku téměř prázdný

Neexistuje žádný vzorový rozvrh účtů ani pole „typ“ účtu. Povaha účtu vyplývá z toho, kam ho umístíte: na rozvahové straně pod `Assets`, `Liabilities` nebo `Equity`, nebo na výsledkové straně do výnosové či nákladové skupiny. Uspořádání výkazu zisku a ztráty si sestavíte sami pomocí skupin a mezisoučtů. Viz [Rozvrh účtů](/accountants/chart-of-accounts/).

Čísla účtů jsou nepovinná.

## Dočasný účet místo chybových hlášení

Manager raději neúplný doklad uloží a označí, než aby ho odmítl uložit. Řádek bez účtu, nevyrovnaný účetní zápis nebo nezařazený bankovní import zaúčtuje nevysvětlenou částku na účet `Suspense`, který se na kartě `Summary` objeví jen tehdy, když má zůstatek. Viz [Dočasný účet](/accountants/suspense/).

## Účetnictví na akruální bázi, hotovostní metoda na vyžádání

Účetnictví se vždy vede na akruální bázi. Hotovostní metoda je volba při sestavování výkazů (`Accounting method`) u finančních výkazů a daňových sestav. Počítá se průběžně tak, že se každá faktura zohlední v poměru k uhrazené částce. Jedno účetnictví tak poskytuje oba pohledy. Viz [Zisk nejsou peníze](/concepts/profit-vs-cash/).

## Úhrady se přiřazují automaticky, pokud neurčíte jinak

Příjem zaúčtovaný na účet `Accounts receivable` u zákazníka bez vybrané faktury se započte na faktury tohoto zákazníka počínaje tou s nejstarším datem splatnosti. Totéž platí pro dodavatele. Chcete-li to změnit, vyberte na řádku fakturu. Viz [Přijímání plateb](/sales/getting-paid/).

## Cizí měna se přeceňuje v sestavách, nikdy zápisem

Zůstatky v cizí měně (bankovní účty, zákazníci, dodavatelé, zaměstnanci, speciální účty) se při každém spuštění sestavy přepočtou posledním měnovým kurzem platným k datu sestavy nebo před ním. Rozdíl jde na účet `Foreign exchange gains (losses)`. Přeceňovací zápis nikdy neúčtujete. Realizované a nerealizované částky se ve výkazu zisku a ztráty neoddělují; realizovanou část ukazuje samostatná sestava. Viz [Kurzové zisky a ztráty](/currencies/gains-and-losses/).

## Zásoby: průběžná evidence, ocenění spouštíte sami

Zásoby se evidují průběžně. Nákupy se účtují na stranu Má dáti účtu `Inventory on hand`. Prodeje účtují náklady na prodané zboží k datu faktury podle jednotkových nákladů platných k tomuto datu. Tyto jednotkové náklady se neudržují automaticky: spouštíte funkci `Inventory Cost Correction`, která z historie transakcí vypočítá klouzavý vážený průměr a jednotkové náklady aktualizuje. Dokud to neuděláte, prodeje položky bez jednotkových nákladů zaúčtují nulové náklady. Viz [Oceňování zásob](/inventory/costing/).

Množství se sledují ve dvou rozměrech, podle vlastnictví a podle fyzického umístění, takže je vidět zboží, které bylo vyfakturováno, ale ještě nedodáno. Viz [Množství, která Manager sleduje](/inventory/quantities/).

## Odpisy se zadávají, neplánují se

Žádný automatický výpočet odpisů neexistuje. Pracovní sestava vypočítá částky metodou zmenšujícího se základu a může zápis vytvořit za vás; cokoli jiného zadáváte částkou. Viz [Dlouhodobý majetek a odpisy](/assets/fixed-assets/).

## Počáteční zůstatky nemají datum

Počáteční zůstatky se zadávají v nabídce `Settings` → `Starting Balances`. Leží před všemi datovanými transakcemi a každý z nich má protizápis na účtu `Retained earnings`, takže není potřeba žádný otevírací zápis, který by se musel vyrovnávat. Pohledávky a závazky se zadávají jako jednotlivé neuhrazené faktury. Viz [Počáteční zůstatky](/accountants/starting-balances/).

## Spolupráce s klienty

- Klient s desktopovou edicí vám může poslat soubor se zálohou. Naimportujete ho, pracujete a pošlete zálohu zpět. Data by měl v jednu chvíli zadávat jen jeden z vás.
- V serverové nebo cloudové edici vás klient přidá jako uživatele. Viz [Uživatelé a oprávnění](/admin/users-and-permissions/).
- Hromadné změny se provádějí zkopírováním seznamu do tabulkového procesoru, úpravou a vložením zpět. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

## Rychlý přehled

| Chcete | Přejděte na |
|---|---|
| Zobrazit obratovou předvahu | `Reports` → `Trial Balance` |
| Zobrazit hlavní knihu jednoho účtu | Klikněte na jeho zůstatek na kartě `Summary`, nebo `Reports` → `General Ledger Transactions` |
| Zaúčtovat opravu | `Journal Entries` |
| Zjistit, co který doklad účtuje | [Co která transakce účtuje](/reference/postings/) |
| Uzamknout období | `Settings` → `Lock Date` |
| Zjistit, kdo co změnil | `History`, vpravo nahoře uvnitř firmy |

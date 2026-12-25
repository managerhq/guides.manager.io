---
title: "Jak Manager vede účetnictví za vás"
navTitle: "Jak Manager vede účetnictví"
description: "Zaznamenáte, co se stalo, jako příjem, platbu nebo fakturu. Manager z toho udělá podvojný zápis. Zde je vysvětleno, jak spolu obojí souvisí."
sourceHash: "1e9c951303ec"
---
Starší účetní systémy a většina učebnic vycházejí z deníku: napíšete zápis a potom ho zaúčtujete do hlavní knihy. Manager pracuje obráceně. Zaznamenáte, **co se stalo**, pomocí dokladu, jaký firma stejně má, a Manager z něj zápis odvodí.

## Vy zaznamenáváte doklady

| Co se stalo | Co zadáte v Manageru | Karta |
|---|---|---|
| Na bankovní nebo hotovostní účet přišly peníze | Příjem | `Receipts` |
| Z bankovního nebo hotovostního účtu odešly peníze | Platbu | `Payments` |
| Převedli jste peníze mezi svými vlastními účty | Převod mezi účty | `Inter Account Transfers` |
| Vyfakturovali jste zákazníkovi, který zaplatí později | Prodejní fakturu | `Sales Invoices` |
| Dodavatel vám vyfakturoval a vy zaplatíte později | Nákupní fakturu | `Purchase Invoices` |
| Vrátili jste zákazníkovi peníze nebo jste snížili částku, kterou dluží | Dobropis | `Credit Notes` |
| Dodavatel snížil částku, kterou dlužíte | Vrubopis | `Debit Notes` |
| Někdo zaplatil firemní náklad z vlastní kapsy | Nárok na výdaje | `Expense Claims` |
| Vypočítali jste mzdu zaměstnance | Výplatní pásku | `Payslips` |
| Cokoli, co se nehodí nikam jinam | Účetní zápis | `Journal Entries` |

Každá karta se zapíná, až když ji potřebujete. Firma, která prodává za hotové a nemá zásoby, může používat karty `Bank and Cash Accounts`, `Receipts` a `Payments` a nic dalšího. Viz [Vyberte si karty](/start/tabs/).

## Zápisy vytváří Manager

Každý doklad má pevný vzor. Několik příkladů, každý na částku 100 bez daně:

**Platba nájmu z bankovního účtu**

| Účet | Má dáti | Dal |
|---|--:|--:|
| Nájem | 100.00 | |
| Hotovost a ekvivalenty hotovosti | | 100.00 |

**Prodejní faktura za poradenství**

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky | 100.00 | |
| Výnosy z poradenství | | 100.00 |

**Příjem od tohoto zákazníka, kterým fakturu uhradil**

| Účet | Má dáti | Dal |
|---|--:|--:|
| Hotovost a ekvivalenty hotovosti | 100.00 | |
| Pohledávky | | 100.00 |

Na dokladech jste vybrali pouze „který bankovní účet“, „který zákazník“ a „který výnosový nebo nákladový účet“. Druhá strana vyplynula z druhu dokladu.

Úplný seznam je v návodu [Co která transakce účtuje](/reference/postings/).

## Hlavní kniha je vždy aktuální

Manager zápisy v hlavní knize neukládá. Vypočítá je z vašich dokladů pokaždé, když zobrazuje nějakou částku. Plynou z toho tři užitečné věci:

- **Neexistuje žádný krok „zaúčtovat“.** Doklad ovlivní sestavy v okamžiku, kdy ho uložíte.
- **Úprava opraví vše.** Pokud na staré faktuře změníte částku, datum nebo účet, změna se projeví v každé sestavě. Není co stornovat a zadávat znovu.
- **Smazání doklad opravdu odstraní.** Smazaný doklad nezanechá v účtech žádnou stopu.

Právě kvůli této volnosti má Manager také [datum uzamčení](/accountants/lock-date/): jakmile je období uzavřené, zamknete ho, aby ho nikdo omylem nezměnil.

## Podívejte se na zápisy za kterýmkoli číslem

Na kartě `Summary` je každý zůstatek odkazem. Klikněte na částku vedle řádku `Accounts receivable` a Manager ukáže, kdo peníze dluží. Klikněte na zůstatek zákazníka a vypíše faktury a příjmy, ze kterých se skládá. Klikněte na částku vedle nákladového účtu a uvidíte všechny jeho transakce se sloupci `Debit` a `Credit`, tedy Má dáti a Dal.

Když nějaké číslo vypadá špatně, takto zjistíte proč: klikněte na ně a klikejte dál, dokud se nedostanete k dokladu.

## Účty, které nikdy nemusíte vytvářet

Některé účty se objeví samy, když začnete používat určitou funkci:

| Když přidáte | Manager přidá účet |
|---|---|
| Bankovní nebo hotovostní účet | `Cash & cash equivalents` |
| Zákazníka | `Accounts receivable` |
| Dodavatele | `Accounts payable` |
| Skladovou položku | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Zaměstnance | `Employee clearing account` |
| Dlouhodobý majetek | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Daňový kód | `Tax payable` |

Každý z nich je jediný řádek v rozvaze, který sčítá mnoho menších zůstatků. Účet `Accounts receivable` je součet toho, co dluží všichni zákazníci; částka za každého zákazníka je na kartě `Customers`. Účetní jim říkají **kontrolní účty**. Můžete je přejmenovat a můžete je rozdělit, ale dokud se funkce používá, nemůžete je smazat. Více v návodu [Kontrolní účty](/accountants/control-accounts/).

Výnosové a nákladové účty si navrhujete sami. Viz [Rozvrh účtů](/accountants/chart-of-accounts/).

## Když Manager neví, kam něco zařadit

Pokud uložíte řádek, aniž vyberete účet, částka jde na účet nazvaný `Suspense`. Na kartě `Summary` se objeví jen tehdy, když na něm něco je. Berte ho jako seznam úkolů: klikněte na zůstatek, otevřete každou transakci a vyberte správný účet. Hotové účetnictví nemá na účtu `Suspense` žádný zůstatek. Viz [Dočasný účet](/accountants/suspense/).

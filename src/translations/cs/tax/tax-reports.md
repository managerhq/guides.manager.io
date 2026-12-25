---
title: "Daňové sestavy a placení daně"
description: "Získejte údaje pro daňové přiznání, zkontrolujte je a zaznamenejte platbu správci daně."
navTitle: "Daňové sestavy"
sourceHash: "b35b156167b0"
---
Na konci každého zdaňovacího období potřebujete dvě věci: údaje, které uvedete v přiznání, a záznam o platbě nebo vrácení daně.

## Sestavy

Jakmile máte nějaký daňový kód, najdete je na kartě `Reports` pod nadpisem `Tax Codes`.

| Sestava | Ukazuje | K čemu ji použít |
|---|---|---|
| `Tax Summary` | Pro každý daňový kód: daň vybranou z prodejů, daň zaplacenou z nákupů a čistou částku | Hlavní údaje pro přiznání |
| `Tax Audit` | Pro každý daňový kód: prodeje a nákupy bez daně a daň, s možností rozkliknout se až k jednotlivým transakcím | Kontrola údajů a odpovědi na dotazy k nim |
| `Tax Totals` | Pro každý daňový kód a složku: součet bez daně, daň, součet včetně daně | Přiznání, která požadují zdanitelný obrat |
| `Tax Transactions` | Každý zdaněný řádek v období | Úplný výpis ke kontrole nebo exportu |
| `Tax Reconciliation` | Daňové účty: počáteční zůstatek, daň vzniklou z daňových kódů, platby a vrácené částky, konečný zůstatek | Doložení, že rozvaha souhlasí s vašimi přiznáními |
| `Taxable Sales per Customer` | Zdanitelné prodeje seskupené podle zákazníků | Přiznání, která uvádějí zákazníky |
| `Taxable Purchases per Supplier` | Zdanitelné nákupy seskupené podle dodavatelů | Přiznání, která uvádějí dodavatele |

## Vytvoření sestavy

1. Klikněte na název sestavy a potom na `New Report`.
2. Zadejte období do polí `From` a `To`.
3. Zvolte `Accounting method`:
   - `Accrual basis`: daň se počítá k datu faktury.
   - `Cash basis`: daň se počítá ve chvíli, kdy je faktura uhrazena, v poměru k uhrazené částce.
4. Klikněte na `Create`.

Sestavy se ukládají. V dalším období otevřete sestavu za minulé období, klikněte na `Clone` a změňte data.

## Kontrola před podáním

1. **Vyčistěte účet `Suspense`** a zatřiďte všechny importované bankovní transakce. Co není zatříděno, nemá daňový kód.
2. **Otevřete `Tax Audit`** a projděte transakce každého kódu. Hledejte nákupy s kódem určeným pro prodeje a vysoké nebo neobvyklé částky.
3. **Hledejte chybějící kódy.** Na kartě `Summary` klikněte na zůstatek výnosového účtu a zkontrolujte, že každý řádek, který má být zdaněn, daň opravdu má.
4. **Odsouhlaste.** V sestavě `Tax Reconciliation` má konečný zůstatek účtu `Tax payable` odpovídat částce, kterou se chystáte zaplatit, plus všemu, co zůstalo neuhrazeno z dřívějších období.

## Zaznamenání platby

Když platíte správci daně:

1. `Payments` → `New Payment`.
2. `Paid from`: váš bankovní účet. `Payee`: `Other`, správce daně.
3. Řádek: `Account` `Tax payable`. Částka: kolik jste zaplatili. **Bez daňového kódu.**

| Účet | Má dáti | Dal |
|---|--:|--:|
| Splatná daň | 1,850.00 | |
| Hotovost a ekvivalenty hotovosti | | 1,850.00 |

Vrácení daně od správce daně je stejným způsobem příjem na účet `Tax payable`.

Po platbě by měl účet `Tax payable` ukazovat jen daň vzniklou po konci období, za které jste platili.

## Zaokrouhlení a úpravy

Přiznání se často zaokrouhlují na celé jednotky. Pokud zaplatíte 1,850 a v účetnictví je 1,850.37, zůstane 0.37 na účtu `Tax payable`. Vyrovnejte to malým účetním zápisem na nákladový nebo výnosový účet.

Pokuty a úroky vyměřené správcem daně nejsou daň: účtujte je na nákladový účet, ne na `Tax payable`.

## Uzamčení období

Po podání přiznání nastavte [datum uzamčení](/accountants/lock-date/) na poslední den období, aby se údaje, které jste vykázali, nemohly změnit.

## Přiznání podle jednotlivých zemí

Přiznání některých zemí mají řádky, které daňovým kódům neodpovídají jedna ku jedné. Podívejte se do `Extensions` v horní liště, zda tam není něco pro vaši zemi: několik rozšíření nabízí pracovní list nebo přiznání v úřední podobě. Viz [Rozšíření](/customize/extensions/).

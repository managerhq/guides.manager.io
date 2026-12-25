---
title: "Kontrolní účty"
description: "Řádky rozvahy, které sčítají vaše zákazníky, dodavatele, bankovní účty a další analytickou evidenci, a jak je rozdělit."
sourceHash: "9ddcd3f29660"
---
Kontrolní účet je jeden řádek rozvahy, který zastupuje mnoho jednotlivých zůstatků.

::: owner
Řádek `Accounts receivable` ve vaší rozvaze říká, že vám zákazníci dluží celkem 12,400. Neříká kdo. To říká karta `Customers`: každý zákazník má vlastní zůstatek a tyto zůstatky dávají dohromady 12,400. Řádek v rozvaze je kontrolní účet. Seznamu zákazníků, který za ním stojí, se říká analytická evidence.
:::

## Kontrolní účty, které Manager vytváří

| Analytická evidence (karta) | Výchozí kontrolní účet | Kde se nachází |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Aktiva |
| `Customers` | `Accounts receivable` | Aktiva |
| `Suppliers` | `Accounts payable` | Závazky |
| `Inventory Items` | `Inventory on hand` | Aktiva |
| `Fixed Assets` | `Fixed assets, at cost` a `Fixed assets, accumulated depreciation` | Aktiva |
| `Intangible Assets` | `Intangible assets, at cost` a `Intangible assets, accumulated amortization` | Aktiva |
| `Investments` | `Investments` | Aktiva |
| `Employees` | `Employee clearing account` | Závazky |
| `Capital Accounts` | `Capital Accounts` | Vlastní kapitál |
| `Special Accounts` | `Special Accounts` | Aktiva |

Každý se objeví, když na příslušné kartě přidáte první záznam.

## Použití kontrolního účtu v transakci

Když na řádku vyberete kontrolní účet, Manager se zeptá, který analytický účet máte na mysli:

- Účet `Accounts receivable` vyžaduje pole `Customer` a volitelně pole `Invoice`.
- Účet `Accounts payable` vyžaduje pole `Supplier` a volitelně pole `Invoice`.
- Účet `Fixed assets, at cost` vyžaduje pole `Fixed asset`.
- Účet `Capital Accounts` vyžaduje kapitálový účet.
- Účet `Employee clearing account` vyžaduje pole `Employee`.

Pokud analytický účet nevyplníte, Manager nepozná, čí zůstatek má změnit, a částku zaúčtuje na účet `Suspense`.

## Proč jich můžete chtít víc

Ve výchozím stavu máte jeden řádek na každou analytickou evidenci. Někdy to nestačí:

| Situace | Vlastní kontrolní účty, které vytvoříte |
|---|---|
| Kreditní karta je dluh, ne aktivum | Závazkový kontrolní účet „Kreditní karty“ pro bankovní účty |
| Chcete každou banku na samostatném řádku | Jeden kontrolní účet pro každou banku |
| Půjčky spřízněným stranám a od nich, vedené jako speciální účty | „Poskytnuté půjčky“ v aktivech a „Přijaté půjčky“ v závazcích |
| Vozidla a stroje vykázané zvlášť | „Vozidla, pořizovací cena“, „Stroje, pořizovací cena“ a odpovídající účty oprávek |
| Materiál a hotové výrobky vykázané zvlášť | Dva kontrolní účty zásob |
| Pohledávky z obchodních vztahů a ostatní pohledávky | Dva kontrolní účty zákazníků |
| Závazky ze mezd a půjčky zaměstnancům | Dva kontrolní účty zaměstnanců |

## Vytvoření vlastního kontrolního účtu

1. Přejděte na `Settings` → `Control Accounts`.
2. Zvolte druh analytické evidence, pro který je určen.
3. Klikněte na `New Control Account`.
4. Vyplňte pole `Name`, volitelně pole `Code`, a v poli `Group` zvolte skupinu v rozvaze, kam účet patří. Klikněte na `Create`.

## Přiřazení záznamů

Jakmile pro některou analytickou evidenci existuje alespoň jeden vlastní kontrolní účet, má každý její záznam ve formuláři pole `Control account`.

1. Otevřete záznam tlačítkem `Edit`: bankovní účet, zákazníka, dlouhodobý majetek a podobně.
2. V poli `Control account` zvolte kontrolní účet.
3. Klikněte na `Update`.

Pokud pole necháte prázdné, záznam zůstane na výchozím kontrolním účtu. Dlouhodobý majetek má dvě pole, jedno pro pořizovací cenu a jedno pro oprávky (Manager jim říká „akumulované odpisy“).

Všechny transakce záznamu, minulé i budoucí, se okamžitě přesunou na nový kontrolní účet. Pokud už výchozí kontrolní účet nepoužívá žádný záznam, zmizí z rozvrhu účtů. Výchozím účtem ale zůstává: nový záznam s prázdným polem `Control account` ho vrátí zpět.

::: example Dlouhodobý majetek podle kategorií
Firma chce mít pozemky a budovy, motorová vozidla a nábytek na samostatných řádcích, každý s vlastními oprávkami.

1. V nabídce `Settings` → `Control Accounts` vytvořte tři kontrolní účty pro dlouhodobý majetek v pořizovací ceně: „Pozemky a budovy“, „Motorová vozidla“ a „Nábytek“.
2. Vytvořte další tři pro oprávky: „Pozemky a budovy, oprávky“ a totéž pro zbylé dva.
3. Všech šest zařaďte do stejné skupiny v rozvaze, aby každý řádek pořizovací ceny stál u svého řádku oprávek.
4. Upravte každý majetek na kartě `Fixed Assets` a zvolte jeho dva kontrolní účty.
:::

::: example Kreditní karta
1. `Settings` → `Control Accounts`, druh bankovní účty, `New Control Account`, název „Kreditní karty“, skupina `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, název „Firemní Visa“, `Control account` „Kreditní karty“.
3. Nákupy kartou zaznamenávejte jako platby z účtu „Firemní Visa“. Splacení karty zaznamenejte jako převod mezi účty z vašeho bankovního účtu na účet „Firemní Visa“.

Zůstatek karty se teď zobrazuje v závazcích.
:::

## Když už ho nepotřebujete

Otevřete kontrolní účet tlačítkem `Edit` a zaškrtněte `Inactive`. Skryje se z výběrových seznamů a jeho historie zůstane zachována. Jako neaktivní lze označit jen kontrolní účty, které jste vytvořili sami, nikoli ty vestavěné.

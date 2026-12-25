---
title: "Nároky na výdaje"
description: "Zaznamenejte náklady firmy, které někdo zaplatil z vlastních peněz, a vraťte mu je."
sourceHash: "c3de8b983313"
---
Zaměstnanec koupí papír do tiskárny vlastní kartou. Majitel zaplatí pracovní oběd hotově z vlastní peněženky. Firma neplatila, takže není žádná platba, kterou by bylo třeba zaznamenat, ale náklad existuje a firma nyní této osobě dluží.

Nárok na výdaje zaznamená obojí.

Použijte jej také pro firemní náklad zaplacený osobní kreditní kartou. Osobní kartu nezakládejte jako bankovní účet.

Nároky na výdaje se hodí i pro paušální náhrady: sazbu za kilometr při použití soukromého auta nebo denní stravné. Žádnému obchodu se neplatilo, ale firmě vznikl náklad a dluží dané osobě. Náhradu popište v poli `Payee` nebo `Description`, například „Náhrada za použití vozidla“, a na řádku zadejte množství a sazbu.

Kartu `Expense Claims` zapněte přes `Customize`.

## Kdo může být plátcem

| Plátce | Kde se zakládá | Firma mu pak dluží přes |
|---|---|---|
| Zaměstnanec | Karta `Employees` | `Employee clearing account` |
| Majitel | Karta `Capital Accounts` | Jeho kapitálový účet |
| Kdokoli jiný | `Settings` → `Expense Claim Payers` | `Expense claims` |

Jedna osoba může být založena na více těchto místech. Společník může být přidán také jako platitel nákladů, aby se běžné nároky nedostávaly na jeho kapitálový účet. V seznamu `Paid by` se pak objeví dvakrát, proto oba záznamy pojmenujte tak, abyste je od sebe rozeznali.

## Zadání nároku

Otevřete kartu `Expense Claims` a klikněte na `New Expense Claim`.

| Pole | Co zadat |
|---|---|
| `Date` | Datum na účtence |
| `Reference` | Nepovinné |
| `Paid by` | Osoba, která platila |
| `Payee` | Obchod nebo dodavatel, kterému peníze šly |
| `Description` | Nepovinné |
| Řádky | `Account` (nákladový účet), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Zaškrtněte, pokud částky na účtence obsahují daň, jak tomu obvykle bývá |

Po uložení přiložte fotografii účtenky.

Pokud náklad přeúčtujete zákazníkovi, vyberte jako účet `Billable expenses` a poté zákazníka. Viz [Fakturovatelný čas a náklady](/sales/billable-time/).

## Co nárok udělá

Nárok zaměstnance na 66.00 za kancelářské potřeby včetně 10% daně:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Kancelářské potřeby | 60.00 | |
| Splatná daň | 6.00 | |
| Účet pro vyrovnání zaměstnanců (zaměstnanec) | | 66.00 |

## Vrácení peněz dané osobě

Zaznamenejte platbu na stejný účet, na jehož stranu Dal byl nárok zaúčtován:

| Plátcem byl | Řádek platby |
|---|---|
| Zaměstnanec | `Employee clearing account` → zaměstnanec. Nebo částku přidejte k jeho příští výplatě mzdy: nárok už je součástí jeho zůstatku |
| Majitel | Často nic. Nárok zvýšil částku, kterou firma majiteli dluží, stejně jako vklad. Pokud ji přece jen vyplatíte: `Capital Accounts` → majitel |
| Platitel nákladů | `Expense claims` → platitel |

Jednatel nebo podnikatel (fyzická osoba) založený jako platitel nákladů možná peníze zpět nechce. Pak nárok vyrovnejte [účetním zápisem](/accountants/journal-entries/): Má dáti `Expense claims` → platitel, Dal účet půjčky od jednatele nebo účet vlastního kapitálu majitele.

## Nárok na výdaje, nebo platba?

| Kdo platil | Použijte |
|---|---|
| Firma, ze svého bankovního účtu, kartou nebo z pokladny | Platbu |
| Osoba, z vlastních peněz | Nárok na výdaje |
| Dodavatel na fakturu se splatností | Nákupní fakturu |

`Reports` → `Expense Claims Summary` zobrazuje nároky, úhrady a dlužný zůstatek za každého platitele nákladů. Neobsahuje nároky zaměstnanců, které jsou součástí zůstatku každého zaměstnance na kartě `Employees`, ani nároky majitelů, které jsou na jejich kapitálových účtech. Chcete-li mít nároky všech v jedné sestavě, založte všechny jako platitele nákladů.

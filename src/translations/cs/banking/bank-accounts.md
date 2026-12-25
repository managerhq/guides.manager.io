---
title: "Bankovní a hotovostní účty"
description: "Přidejte své bankovní účty, pokladny a kreditní karty a zjistěte, co znamenají zůstatky, které u nich Manager zobrazuje."
sourceHash: "cf1b30d7cb99"
---
Bankovní nebo hotovostní účet je v Manageru jakékoli místo, kde firma drží peníze: běžný účet, spořicí účet, pokladna, příruční pokladna, platební služba jako PayPal nebo kreditní karta. Manager se všemi zachází stejně.

Pokud jste to ještě neudělali, zapněte kartu `Bank and Cash Accounts` pomocí tlačítka `Customize`.

## Přidání účtu

1. Otevřete kartu `Bank and Cash Accounts` a klikněte na `New Bank or Cash Account`.
2. Vyplňte formulář a klikněte na `Create`.

| Pole | Co zadat |
|---|---|
| `Name` | Jak účtu říkáte, například „Firemní účet ANZ“ nebo „Pokladna v prodejně“ |
| `Code` | Nepovinný krátký kód |
| `Currency` | Zobrazí se jen tehdy, když máte cizí měny. U základní měny nechte prázdné |
| `Division` | Zobrazí se jen tehdy, když používáte divize |
| `Control account` | Zobrazí se jen tehdy, když jste pro bankovní účty vytvořili vlastní kontrolní účty. Pomocí něj vykážete kreditní kartu jako závazek: viz [Kontrolní účty](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Zaškrtněte, chcete-li zapsat IBAN |
| `Can have pending transactions` | Zaškrtněte u účtů, kde lze platbu zaznamenat dřív, než ji banka zpracuje. Vysvětlení najdete níže |
| `Credit limit` | Zaškrtněte, chcete-li zapsat limit kontokorentu nebo karty |
| `Inactive` | Skryje zrušený účet ze seznamů |

Nový účet má nulový zůstatek. Peníze, které na něm už jsou, zadáte v nabídce `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Viz [Počáteční zůstatky](/accountants/starting-balances/).

::: note Přidávejte jen účty, které patří firmě
Nepřidávejte osobní bankovní účet ani osobní kartu, které pro firmu používáte jen občas. To, co jste jimi zaplatili, zaznamenejte raději jako [nárok na výdaje](/purchases/expense-claims/).
:::

Přidáním prvního účtu vzniknou ve vašem rozvrhu účtů dva účty: `Cash & cash equivalents`, který v rozvaze sčítá všechny vaše bankovní a hotovostní účty, a `Inter Account Transfers`, vysvětlený v průvodci [Převody mezi účty](/banking/transfers/).

## Peníze dovnitř, peníze ven

Pohyby na bankovním nebo hotovostním účtu se zaznamenávají na třech kartách:

| Karta | Co zaznamenává |
|---|---|
| `Receipts` | Přijaté peníze |
| `Payments` | Zaplacené peníze |
| `Inter Account Transfers` | Peníze přesunuté z jednoho vašeho účtu na jiný |

Viz [Příjmy a platby](/banking/receipts-and-payments/).

## Sloupce

| Sloupec | Význam |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Importované transakce, kterým ještě chybí účet. Kliknutím na číslo je vyřídíte |
| `Cleared balance` | Součet transakcí, které banka zpracovala. Měl by souhlasit s vaším bankovním výpisem |
| `Pending deposits` | Peníze, které jste zaznamenali jako přijaté, ale banka je ještě nezpracovala |
| `Pending withdrawals` | Platby, které jste zaznamenali, ale banka je ještě nezpracovala |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Tolik bude na účtu, až všechno projde. To je zůstatek ve vašem účetnictví |
| `Last Bank Reconciliation` | Datum posledního odsouhlasení účtu |

Pomocí tlačítka `Edit columns` zvolíte, které sloupce se zobrazí.

## Čekající a vyřízené transakce

Některé transakce chvíli trvají. Šek vystavíte 28. a dodavatel ho předloží bance 4. V pátek přijmete platby kartou a peníze dorazí na váš účet v pondělí.

Je-li u účtu zaškrtnuto `Can have pending transactions`, má každý příjem, platba i převod na tomto účtu pole `Cleared`:

| Volba | Význam |
|---|---|
| `On the same date` | Banka transakci zpracovala v den transakce |
| `On a later date` | Zadejte datum, kdy se objevila na bankovním výpisu. Dokud čekáte, nechte datum prázdné: transakce je pak `Pending` |

Ve vašem účetnictví se transakce počítá od svého vlastního data. Při porovnávání s bankovním výpisem se počítá od data vyřízení. Právě díky tomuto rozdílu funguje [odsouhlasení bankovního účtu](/banking/reconciliation/).

U pokladny nechte `Can have pending transactions` nezaškrtnuté. Hotovost nikdy nečeká. Nezaškrtnuté ho můžete nechat i u bankovního účtu, který plníte výhradně importem výpisů: importované transakce jsou vždy vyřízené ke svému vlastnímu datu.

### Když se čekající transakce vyřídí

Na kartě `Bank and Cash Accounts` klikněte u daného účtu na částku ve sloupci `Pending deposits` nebo `Pending withdrawals`. Manager vypíše transakce, které ještě čekají. U té, která už do banky dorazila, klikněte na `Edit` a zadejte datum z výpisu.

## Hotovostní účty

Pro každé místo, kde držíte fyzickou hotovost, vytvořte hotovostní účet: „Pokladna v prodejně“, „Příruční pokladna“. Prodeje za hotové zaznamenávejte jako příjmy do pokladny a odvod tržby do banky jako převod mezi účty z pokladny na bankovní účet.

Hotovost pravidelně přepočítávejte a porovnávejte se zůstatkem v Manageru. Pokud se liší, zaznamenejte platbu (manko) nebo příjem (přebytek) na účet nazvaný například „Manka a přebytky pokladny“.

## Kreditní karty

Kreditní karta, která patří firmě, je bankovní účet se záporným zůstatkem. Nákupy jsou platby z karty, takže zůstatek klesá. Vrácené peníze a úhrada vyúčtování karty ho zase zvyšují.

1. Přidejte kartu jako bankovní účet. Zaškrtněte `Credit limit`, chcete-li zapsat limit karty.
2. Každý nákup zaznamenejte jako platbu z karty.
3. Úhradu vyúčtování karty zaznamenejte jako převod mezi účty z bankovního účtu na kartu.

Pokud jste na kartě dlužili už v době, kdy jste Manager začali používat, zadejte její počáteční zůstatek jako zápornou částku.

Kartu můžete v rozvaze vykázat dvěma způsoby. Oba jsou správné.

| Kde se karta zobrazí | Jak | K čemu se hodí |
|---|---|---|
| Uvnitř účtu `Cash & cash equivalents`, který snižuje | Nedělejte nic. Toto je výchozí stav | Na první pohled vidíte, kolik peněz vám zbude po zaplacení karty |
| Jako závazek | V závazcích vytvořte vlastní kontrolní účet pro bankovní účty, nazvaný například „Kreditní karty“, a vyberte ho u karty v poli `Control account`. Viz [Kontrolní účty](/accountants/control-accounts/) | Vidíte odděleně, co máte a co dlužíte. Lepší, pokud kartu nesplácíte každý měsíc celou |

Na kartě `Bank and Cash Accounts` je zůstatek kreditní karty v obou případech záporný. V závazcích na kartě `Summary` se stejný zůstatek zobrazuje jako kladná dlužná částka.

## Import výpisů místo ručního zadávání

Pokud vám banka umožňuje stahovat výpisy, můžete je importovat a jednotlivé řádky zařazovat na účty, místo abyste každý příjem a platbu zadávali ručně. Viz [Import bankovních výpisů](/banking/import-bank-statements/).

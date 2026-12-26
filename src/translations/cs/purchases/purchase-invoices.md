---
title: "Nákupní faktury"
description: "Zadávejte faktury, které vám posílají dodavatelé, aby se náklad zaúčtoval ke správnému datu a abyste věděli, kolik dlužíte."
sourceHash: "508da6b0f6c5"
---
Nákupní faktura je faktura od dodavatele, kterou zaplatíte později. Nevystavujete ji vy, ale dodavatel. Do Manageru ji zadáváte, aby vaše účetnictví ukazovalo náklad i dluh.

::: note Zaplaceno na místě? Nákupní fakturu nepotřebujete
Pokud platíte v okamžiku nákupu, nevzniká žádný dluh k zaznamenání. Zadejte místo ní platbu a na jejím řádku vyberte nákladový účet nebo položku: viz [Výběr účtu](/banking/receipts-and-payments/#choosing-the-account). Výjimkou je nákup se srážkovou daní, který musí být fakturou, i když je zaplacen hned.
:::

Karty `Suppliers` a `Purchase Invoices` zapněte přes `Customize`.

## Zadání nákupní faktury

Otevřete kartu `Purchase Invoices` a klikněte na `New Purchase Invoice`.

| Pole | Co zadat |
|---|---|
| `Issue date` | Datum vytištěné na faktuře dodavatele |
| `Due date` | `Immediate`, `Net` s počtem dní, nebo `By` s datem |
| `Reference` | Číslo faktury dodavatele |
| `Supplier` | Od koho faktura je |
| `Purchase Quote`, `Purchase Order` | Nepovinné vazby |
| `Description` | Nepovinné |

Řádky:

| Sloupec | Co zadat |
|---|---|
| `Item` | Skladová nebo mimoskladová položka, pokud je používáte. Mimoskladové položky fungují i pro nákupy: u něčeho, co kupujete pravidelně, položce v `Settings` → `Non-inventory Items` nastavte nákupní účet a cenu a jejím výběrem se řádek vyplní |
| `Account` | Co bylo předmětem nákupu: nákladový účet, nebo aktivum, například `Fixed assets, at cost` |
| `Description` | Nepovinné podrobnosti |
| `Qty`, `Unit price` | Množství a cena za kus |
| `Discount` | Pokud je zapnutý sloupec slevy |
| `Tax Code` | Daň na řádku, pokud si ji můžete nárokovat zpět |
| `Project`, `Division` | Pokud je používáte |

Volby pod řádky:

| Volba | Co dělá |
|---|---|
| `Amounts are tax inclusive` | Ceny, které jste zadali, obsahují daň |
| `Freight-in` | Přičte dopravné a podobné náklady k pořizovací ceně skladových položek na faktuře. Viz [Oceňování zásob](/inventory/costing/). Pokud dopravu fakturuje někdo jiný než dodavatel zboží, viz [Doprava fakturovaná někým jiným](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Pokud musíte při placení tomuto dodavateli srazit daň |
| `Also acts as goods receipt` | U skladových položek: zboží dorazilo spolu s touto fakturou. Viz [Množství, která Manager sleduje](/inventory/quantities/) |
| `Closed invoice` | Skryje fakturu v seznamech, ve kterých se vybírá faktura |

Klikněte na `Create`.

::: warning Čísla dodavatele, nebo vlastní, ne obojí
Do pole `Reference` můžete zadat číslo faktury dodavatele, nebo můžete zaškrtnout `Automatic reference` a nechat faktury číslovat Manager. Automatické číslování vezme nejvyšší již použité číslo a přičte jedničku, takže jediné číslo faktury dodavatele, například 884213, způsobí, že příští automatické číslo bude 884214. Zvolte jeden způsob a držte se ho.
:::

U faktury podobné té, kterou jste už zadali, otevřete dřívější fakturu a klikněte na `Clone`. Pokud jste vystavili nákupní objednávku, otevřete ji a použijte `Copy to` → `New Purchase Invoice`. Viz [Nákupní nabídky, objednávky a příjemky](/purchases/purchase-orders/).

::: tip Přiložte originál
Po uložení přiložte na obrazovce zobrazení faktury sken nebo fotografii faktury dodavatele. Vždy ji pak najdete a váš účetní ji uvidí, aniž by se musel ptát.
:::

## Co faktura udělá s vašimi účty

Faktura za opravy na 500 plus 10% daň:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Opravy a údržba | 500.00 | |
| Splatná daň | 50.00 | |
| Závazky (dodavatel) | | 550.00 |

Daň, kterou jste zaplatili, snižuje částku, kterou dlužíte finančnímu úřadu, a proto se účtuje na stranu Má dáti účtu `Tax payable`.

Pokud je na řádku skladová položka, jde částka místo do nákladů na účet `Inventory on hand`. Nákladem se stane, až se zboží prodá.

## Jaký účet vybrat

| Faktura je za | Účet |
|---|---|
| Provozní náklad: nájem, energie, telefon, opravy | Nákladový účet |
| Zboží k dalšímu prodeji, které evidujete na skladě | Na řádku vyberte skladovou položku |
| Vybavení, vozidla, nábytek | `Fixed assets, at cost` a poté daný majetek. Majetek nejprve vytvořte na kartě `Fixed Assets` |
| Něco, co přeúčtujete zákazníkovi | `Billable expenses` a poté zákazníka. Viz [Fakturovatelný čas a náklady](/sales/billable-time/) |
| Náklad na budoucí měsíce, například roční pojištění | Účet aktiv „Náklady příštích období“, rozpouštěný měsíc po měsíci [účetním zápisem](/accountants/journal-entries/) |

## Stavy

Stejné jako u prodejních faktur, jen z vaší strany:

| Stav | Význam |
|---|---|
| `Coming due` | Nezaplacená, zatím není splatná |
| `Overdue` | Nezaplacená, po datu splatnosti |
| `Paid in full` | Nezbývá nic k zaplacení |
| `Overpaid` | Zaplatili jste více, než činí celková částka faktury |

Placení popisuje návod [Placení dodavatelům](/purchases/paying-suppliers/).

### Faktura, která ukazuje přeplatek

Stav `Overpaid` u faktury znamená, že k ní bylo přiřazeno více, než činí její celková částka. Kliknutím na `Balance due` faktury zobrazíte všechny transakce, které k ní byly přiřazeny. Příčinou bývá obvykle jedna z těchto:

| Příčina | Náprava |
|---|---|
| Platba byla zadána se špatnou částkou | Upravte platbu |
| Platba byla přiřazena ke špatné faktuře | Upravte platbu a vyberte správnou fakturu |
| Opravdu jste zaplatili příliš mnoho | Upravte platbu a rozdělte ji na dva řádky: jeden na celkovou částku faktury s vybranou fakturou, druhý na přebytek s polem `Invoice` ponechaným na `Automatic`. Přebytek se použije na další neuhrazené faktury dodavatele, od nejstaršího data splatnosti, nebo počká jako přeplatek na tu příští |
| Vrubopis přišel až po zaplacení faktury | Buď si nechte peníze vrátit a příjem zaznamenejte k faktuře, nebo upravte vrubopis a vymažte jeho pole `Purchase Invoice`, aby přeplatek zůstal pro příští fakturu |

Sdělte dodavateli, co z toho chcete: vrácení peněz, nebo ponechání přeplatku na vašem účtu.

## Když se váš součet liší od dodavatelova o haléř

Manager počítá slevu a daň po jednotlivých řádcích a každý řádek zaokrouhluje. Někteří dodavatelé nejprve řádky sečtou a slevu nebo daň pak uplatní jednou. Oba postupy se mohou lišit o haléř nebo dva.

::: example
Dva řádky po 11.55 a 24.59 se slevou 3 %.

- Po řádcích: 11.20 + 23.85 = **35.05**
- Z celkové částky: 36.14 × 0.97 = 35.0558, zaokrouhleno na **35.06**
:::

Vaše faktura se musí shodovat s fakturou dodavatele, jinak jeho výpis a váš účet `Accounts payable` nikdy nebudou souhlasit. V takovém případě nepoužívejte procentní slevu. Buď:

- zadejte do pole `Unit price` ceny po slevě a k jedné z nich přičtěte chybějící haléř, nebo
- přepněte sloupec `Discount` na `Exact amount` a zadejte slevy, které dají dohromady částku dodavatele.

Na kterém řádku haléř skončí, není důležité.

Pokud rozdíl vzniká u daně, zaškrtněte `Amounts are tax inclusive` a zadejte ceny včetně daně z faktury dodavatele.

## Faktury, které se opakují

Nájem, předplatné a leasing lze nastavit jako opakující se nákupní faktury v `Settings` → `Recurring Transactions`. Viz [Opakující se transakce](/customize/recurring-transactions/).

## Rychlé zadání mnoha faktur

Funkce `Batch Create` na kartě `Purchase Invoices` umožňuje vložit řádky z tabulkového procesoru. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

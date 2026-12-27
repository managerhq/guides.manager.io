---
title: "Dodavatelé"
description: "Přidejte firmy, od kterých nakupujete na fakturu, a sledujte, kolik každé z nich dlužíte."
sourceHash: "d66bb6988759"
---
Dodavatel je v Manageru někdo, kdo vám posílá faktury, které platíte později. Pro věci, které platíte na místě, záznam dodavatele nepotřebujete: zaznamenejte [platbu](/banking/receipts-and-payments/) a jméno napište ručně.

Kartu `Suppliers` zapněte přes `Customize`.

## Přidání dodavatele

Otevřete kartu `Suppliers`, klikněte na `New Supplier`, vyplňte formulář a klikněte na `Create`.

| Pole | Co dělá |
|---|---|
| `Name` | Název dodavatele |
| `Code` | Nepovinné. Můžete jej psát místo názvu |
| `Credit limit` | Nejvyšší částka, kterou vám dodavatel dovolí dlužit. Manager ukazuje, kolik zbývá |
| `Currency` | Zobrazuje se, pokud máte cizí měny. Objednávky, faktury a vrubopisy dodavatele jsou pak v této měně |
| `Address` | Tiskne se na nákupních objednávkách |
| `Email` | Používá se při odeslání nákupní objednávky e-mailem |
| `Division` | Zobrazuje se, pokud používáte divize |
| `Control account` | Zobrazuje se, pokud jste pro dodavatele vytvořili vlastní kontrolní účty |
| `Inactive` | Skryje dodavatele v seznamech |

Dodavatele s transakcemi nelze smazat, protože by transakce o svého dodavatele přišly. Místo toho zaškrtněte `Inactive`. Neaktivní dodavatelé zůstávají na konci seznamu `Suppliers`, zobrazeni šedě, a tam je můžete upravit a zaškrtnutí opět zrušit.

Pole `Code` se hodí nejen k rychlému zadávání: odliší dva dodavatele se stejným názvem nebo dvě objednávající oddělení jedné společnosti, která jste založili jako samostatné dodavatele. Chcete-li o dodavateli evidovat cokoli dalšího, například kontaktní osobu, přidejte [vlastní pole](/customize/custom-fields/).

## Jak číst seznam

| Sloupec | Význam |
|---|---|
| `Accounts payable` | Kolik dodavateli nyní dlužíte, v jeho měně. Kliknutím zobrazíte transakce |
| `Status` | `Paid`, když je zůstatek nulový, `Unpaid`, když dlužíte vy jemu, `Overpaid`, když dluží on vám |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Zboží, které dodavatel vyfakturoval a které ještě nedorazilo |
| `Qty awaiting invoice` | Zboží, které dorazilo, ale které dodavatel ještě nevyfakturoval |
| `Withholding tax payable` | Daň, kterou jste srazili z plateb dodavateli a kterou stále dlužíte finančnímu úřadu |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Počet dokladů každého druhu. Kliknutím je zobrazíte |

Součet sloupce `Accounts payable` je řádek `Accounts payable` ve vaší rozvaze.

## Výpisy a stáří závazků

| Sestava | Zobrazuje |
|---|---|
| `Aged Payables` | Neuhrazené faktury dodavatelů podle toho, jak dlouho jsou po splatnosti. Použijte ji k plánování plateb |
| `Supplier Summary` | Počáteční zůstatek, fakturováno, zaplaceno a konečný zůstatek za každého dodavatele v daném období |
| `Supplier Statements (Unpaid Invoices)` | Neuhrazené faktury jednoho dodavatele |
| `Supplier Statements (Transactions)` | Vše s jedním dodavatelem v daném období, pro kontrolu proti výpisu, který vám poslal |

Výpisy dodavatelů slouží pro vaši vlastní potřebu. Dodavateli se posílají jen zřídka.

V sestavě `Supplier Statements (Transactions)` jsou strany Má dáti a Dal uvedeny z pohledu toho, co dlužíte: faktura je na straně Dal, protože dluh zvyšuje, a platba je na straně Má dáti.

Na výpisu je jen to, co prošlo účtem `Accounts payable`. Faktura, kterou jste zaplatili obyčejnou platbou na nákladový účet, tam není, ani když jste dodavatele vybrali v poli `Payee`.

## Kdy dodavatele vůbec nepotřebujete

Pokud každou fakturu platíte hned, jak přijde, můžete karty `Suppliers` a `Purchase Invoices` vynechat a každou fakturu zaznamenat jako platbu na nákladový účet. Přijdete o možnost vidět, kolik dlužíte, protože nikdy nedlužíte nic dlouho.

Oba způsoby můžete kombinovat: faktury u dodavatelů, kteří vám poskytují splatnost, obyčejné platby u obchodu, dodavatelů energií a všeho, co kupujete kartou. Mějte na paměti, že obyčejná platba nespotřebuje zálohu ani přeplatek, který u dodavatele máte, a není součástí historie tohoto dodavatele. K tomu zadejte nákupní fakturu a zaplaťte ji.

Dodavatele a nákupní faktury používejte, když:

- faktury platíte až nějakou dobu po jejich obdržení,
- chcete, aby se náklady počítaly do měsíce, do kterého patří, ne do měsíce, kdy platíte,
- nakupujete zboží na sklad na fakturu, nebo
- potřebujete seznam toho, co dlužíte.

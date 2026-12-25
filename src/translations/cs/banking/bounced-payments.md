---
title: "Vrácené a stornované platby"
navTitle: "Vrácené platby"
description: "Co dělat, když se šek zákazníka vrátí neproplacený nebo si banka vezme zpět vklad, který jste už zaznamenali."
sourceHash: "15e4fd83a520"
---
Zaznamenali jste příjem od zákazníka. Pak se šek vrátí neproplacený nebo banka vklad stornuje. Zákazník vám stále dluží a vaše účetnictví to musí ukazovat.

Který ze tří způsobů nápravy použít, závisí na jediné otázce: **objevily se peníze vůbec někdy na vašem bankovním výpisu?**

| Co se stalo v bance | Co udělat v Manageru |
|---|---|
| Zatím nic. Šek bude předložen znovu | Nechte příjem čekající |
| Nic. Šek je bezcenný a na váš výpis se nikdy nedostal | Smažte příjem |
| Vklad se na výpisu objevil a pak byl vzat zpět | Zaznamenejte storno jako platbu |

## Ponechání příjmu jako čekajícího

Tento způsob použijte, když je problém dočasný a banka šek přijme znovu.

Upravte příjem, v poli `Cleared` nastavte `On a later date` a datum nechte prázdné. Příjem je teď `Pending`. Až šek konečně projde, zadejte datum.

Funguje to jen u bankovního účtu, u kterého je zaškrtnuto `Can have pending transactions`. Viz [Bankovní a hotovostní účty](/banking/bank-accounts/).

## Smazání příjmu

Šek, který nikdy nebyl proplacen, je totéž jako žádná platba. Pokud se na vašem bankovním výpisu nikdy neobjevil, příjem smažte. Faktura bude opět neuhrazená.

::: warning Ne u prodeje za hotové
Pokud byl příjem prodejem za hotové, bez prodejní faktury, je tento příjem jediným záznamem o prodeji a o zásobách, které odešly ze skladu. Jeho smazáním smažete i prodej. Místo toho ho stornujte, jak je popsáno níže.
:::

## Záznam storna

Pokud banka vklad zaznamenala a pak ho vzala zpět, jsou na vašem výpisu dva řádky: peníze dovnitř a peníze ven. Vaše účetnictví potřebuje oba, jinak účet nepůjde [odsouhlasit](/banking/reconciliation/).

Původní příjem ponechte. Na peníze, které odešly, zaznamenejte platbu:

| Pole | Co zadat |
|---|---|
| `Date` | Datum, kdy banka vklad stornovala |
| `Paid from` | Bankovní účet |
| `Payee` | `Customer` a vyberte zákazníka |
| `Account` | `Accounts receivable`, pak zákazníka a pak tutéž fakturu, ke které byl příjem přiřazen |
| Částka | Částka šeku |
| `Description` | Například „Šek 1234 vrácen neproplacený“ |

| Účet | Má dáti | Dal |
|---|--:|--:|
| Pohledávky (zákazník) | 550.00 | |
| Hotovost a ekvivalenty hotovosti (bankovní účet) | | 550.00 |

Faktura je znovu neuhrazená, a pokud už uplynulo datum její splatnosti, zobrazuje se jako po splatnosti.

Pokud importujete bankovní výpisy, dorazí storno samo jako nezařazená platba. Zařaďte ji stejným způsobem.

### Pokud nebyla žádná faktura

U prodeje za hotové není žádná faktura, kterou by šlo znovu otevřít, a možná ani záznam zákazníka. Vytvořte zákazníka a pak zaznamenejte platbu na účet `Accounts receivable` a zákazníka, bez faktury. Prodej i pohyb zásob zůstanou tak, jak byly, a zákazník vám teď peníze dluží.

Až řádně zaplatí, zaznamenejte příjem na účet `Accounts receivable` a zákazníka. Pokud nezaplatí nikdy, odepište zůstatek jako nedobytnou pohledávku: viz [Účetní zápisy](/accountants/journal-entries/#write-off-a-bad-debt).

## Poplatek banky

Poplatek, který vám banka za vrácený šek účtuje, je samostatná platba: `Payee` je banka, účtem je váš nákladový účet pro bankovní poplatky.

Pokud poplatek přeúčtujete zákazníkovi, vystavte na něj samostatnou prodejní fakturu. Nepřidávejte ho ke stornu.

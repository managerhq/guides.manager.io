---
title: "Dodací listy"
description: "Zaznamenávejte zboží, které opouští vaši provozovnu, odděleně od jeho fakturace."
sourceHash: "e7ca13e9f2eb"
---
Dodací list uvádí zboží předané zákazníkovi. Obsahuje množství, ale žádné ceny. Putuje se zbožím a zákazník ho podepisuje.

V Manageru dodací list mění jen množství na skladě. Vašich účtů se nikdy nedotkne.

## Potřebuji dodací listy?

| Vaše situace | Používat dodací listy? |
|---|---|
| Prodáváte služby | Ne |
| Zboží odchází ve chvíli, kdy fakturujete, nebo skoro ve stejnou dobu | Ne. Místo toho na fakturách zaškrtněte `Also acts as delivery note` |
| Expedujete před fakturací nebo po ní a potřebujete vědět, co ještě zbývá dodat | Ano |
| Máte několik skladů a potřebujete zaznamenat, ze kterého zboží odešlo | Ano |

::: warning Pokud prodáváte skladové položky, zvolte jednu z těchto dvou možností
Faktura na skladové položky sama o sobě v Manageru zboží z vašeho regálu neodebere. Zaznamená, že zákazníkovi zboží dlužíte (`Qty to deliver`). Zboží ubude z údaje `Qty on hand` ve chvíli, kdy zadáte dodací list, nebo když je na faktuře zaškrtnuto `Also acts as delivery note`.

Pokud neuděláte ani jedno, údaj `Qty on hand` se nikdy nesníží. Pokud dodací listy nechcete, zaškrtněte `Also acts as delivery note` ve `Form Defaults` pro prodejní faktury, aby byla volba zapnutá na každé nové faktuře.
:::

## Vytvoření dodacího listu

Zapněte kartu `Delivery Notes`. Obvyklá cesta vede z faktury nebo z prodejní objednávky: otevřete ji a zvolte `Copy to` → `New Delivery Note`.

| Pole | Co zadat |
|---|---|
| `Delivery date` | Kdy zboží odešlo |
| `Reference` | Číslo dodacího listu |
| `From` | Místo skladování, ze kterého zboží odešlo |
| `To` | Zákazník |
| `Order number`, `Invoice number` | Odkazy na prodejní objednávku a prodejní fakturu |
| `Delivery address` | Ze záznamu zákazníka |
| Řádky | `Item`, `Description`, `Qty` |

Co je dobré o formuláři vědět:

- Pole `Delivery address` se vyplní jen tehdy, když má zákazník ve svém záznamu vyplněno pole `Delivery address`. Manager nepoužije náhradou fakturační adresu, takže pokud je pole prázdné, adresu napište.
- Dodací list odebírá zboží z jednoho místa skladování. Pro zboží odcházející ze dvou míst jsou potřeba dva dodací listy.
- Právě díky odkazu na prodejní objednávku dokáže Manager u objednávky uvolnit `Qty reserved` a určit její `Status`. Volba `Copy to` vyplní odkazy za vás. Pokud dodací list píšete od začátku, vyberte objednávku a fakturu sami.
- Volba `Custom title` doklad přejmenuje, například na „Balicí list“.
- Zboží, které se vrací od zákazníka: zadejte k [dobropisu](/sales/credit-notes/) dodací list se záporným údajem v poli `Qty`, pokud na dobropisu není zaškrtnuto `Also acts as delivery note`.

## Co dodací list udělá

U každé skladové položky na dodacím listu:

- Údaj `Qty on hand` se sníží.
- Údaj `Qty to deliver` se sníží, pokud zákazník už na zboží dostal fakturu.
- Údaj `Qty to invoice` se zvýší, pokud ji nedostal. Zase se sníží, až zboží vyfakturujete.

Údaj `Qty owned` se nemění: vlastnictví přechází na zákazníka fakturou, ne dodáním. Vysvětlení s příkladem, který si můžete sami vyzkoušet, najdete v návodu [Množství, která Manager sleduje](/inventory/quantities/).

## Jak zjistit, co ještě zbývá dodat

- Karta `Customers`, sloupec `Qty to deliver`: kliknutím na číslo zobrazíte položky.
- Karta `Inventory Items`, sloupec `Qty to deliver`: kliknutím na číslo zobrazíte zákazníky.
- Karta `Sales Orders`, sloupec `Qty reserved`: zboží na objednávkách, které nebylo vyfakturováno ani dodáno.

## Přehled toho, co zbývá vyfakturovat

Na zboží, které jste dodali před vystavením faktury, se snadno zapomene. Manager ho drží na očích:

- Karta `Customers`, sloupec `Qty to invoice`: kliknutím na číslo zobrazíte položky.
- Karta `Inventory Items`, sloupec `Qty to invoice`: kliknutím na číslo zobrazíte zákazníky.

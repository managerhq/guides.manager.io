---
title: "Prodejní nabídky a prodejní objednávky"
navTitle: "Nabídky a objednávky"
description: "Pošlete nabídku, změňte ji na objednávku a potom na fakturu. K čemu každý doklad slouží a co znamená jeho stav."
sourceHash: "a3e31f9e1ec4"
---
Nabídky a objednávky předcházejí faktuře. Ani jedny neovlivňují vaše účty: zaznamenávají záměry, ne prodeje.

| Doklad | Co říká | Ovlivňuje účty | Ovlivňuje množství na skladě |
|---|---|---|---|
| Prodejní nabídka | „Tolik by to stálo“ | Ne | Ne |
| Prodejní objednávka | „Zákazník souhlasil, že koupí“ | Ne | Rezervuje zásoby |
| Prodejní faktura | „Zákazník nám dluží“ | Ano | Ano |
| Dodací list | „Zboží bylo předáno“ | Ne | Ano |

Používejte jen ty, které potřebujete. Mnoho firem vystavuje rovnou fakturu.

## Řetězec dokladů

Každý doklad lze změnit na následující pomocí volby `Copy to` na obrazovce s jeho zobrazením. Manager zkopíruje zákazníka i řádky a propojí nový doklad s původním.

1. Vytvořte nabídku. Odešlete ji.
2. Zákazník nabídku přijme: otevřete ji a zvolte `Copy to` → `New Sales Order`.
3. Jste připraveni fakturovat: otevřete objednávku a zvolte `Copy to` → `New Sales Invoice`.
4. Expedujete: otevřete fakturu nebo objednávku a zvolte `Copy to` → `New Delivery Note`.

Data a referenční čísla se nekopírují, takže každý doklad dostane vlastní. Kroky můžete také přeskakovat: nabídku lze zkopírovat rovnou do faktury.

## Prodejní nabídky

Zapněte kartu `Sales Quotes`. Klikněte na `New Sales Quote`.

Formulář se podobá faktuře, s těmito rozdíly:

| Pole | Význam |
|---|---|
| `Valid for` … `Days` | Jak dlouho nabídka platí. Potom se nabídka zobrazuje jako vypršelá |
| `Cancelled` | Zaškrtněte u nabídky, kterou zákazník odmítl nebo kterou jste stáhli |
| `Hide total amount` | Pro nabídky, které uvádějí jednotkové ceny bez celkového součtu |

Další využití kromě prosté cenové nabídky:

- **Nabídka pro někoho, kdo ještě není zákazníkem.** Nechte pole `Customer` prázdné a jméno i adresu napište do pole `Billing address`. Vytisknou se na obvyklém místě. Pokud z nabídky vzejde obchod, zákazníka vytvořte až tehdy. Dokud to neuděláte, jméno se při kopírování nabídky do objednávky nebo faktury nepřenese.
- **Výběr z několika variant.** Každou variantu uveďte na vlastním řádku a zaškrtněte `Hide total amount`, aby nabídka nesčítala alternativy, z nichž si zákazník vybere jen jednu.
- **Zálohová (pro forma) faktura, návrh nebo ceník.** Zaškrtněte `Custom title` a napište název, který má doklad nést.
- **Aktualizované ceny pro opakovanou objednávku.** Otevřete dřívější fakturu a zvolte `Copy to` → `New Sales Quote`.

### Stav nabídky

Stav určuje Manager. Vy ho nenastavujete.

| Stav | Kdy |
|---|---|
| `Active` | Nabídka je otevřená a ještě platí |
| `Accepted` | Byla z ní vytvořena prodejní objednávka nebo prodejní faktura |
| `Expired` | Doba platnosti uplynula bez objednávky nebo faktury |
| `Cancelled` | Zaškrtli jste `Cancelled` |

Nabídka získá stav `Accepted` jen díky propojení s objednávkou nebo fakturou. Toto propojení vytvoří volba `Copy to`. Pokud objednávku nebo fakturu píšete sami, vyberte nabídku v jejím poli `Sales Quote`.

Nabídky ve stavu `Active` a `Expired` jsou ty, které čekají na rozhodnutí. Udržujte seznam pravdivý: když zákazník řekne ne, zaškrtněte `Cancelled` a nabídku nemažte, aby vám zůstal záznam o tom, co jste nabídli.

## Prodejní objednávky

Zapněte kartu `Sales Orders`. Klikněte na `New Sales Order`, nebo objednávku zkopírujte z nabídky.

Prodejní objednávka zaznamenává, že se zákazník zavázal. Nejvíc se hodí, když mezi objednávkou a fakturou uplyne nějaký čas: zboží je třeba vyrobit nebo nakoupit, nebo se dodává po částech.

### Sloupce objednávek

| Sloupec | Význam |
|---|---|
| `Order Amount` | Hodnota objednávky |
| `Invoice Amount` | Součet faktur, které jsou s ní propojeny |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` nebo `Invoiced` |
| `Delivery Status` | U objednávek se skladovými položkami: `Pending`, dokud není vše vyfakturováno nebo dodáno, potom `Delivered` |

Objednávka je vyřízená, když má stavy `Invoiced` a `Delivered`. Stavy objednávky neříkají nic o úhradě: ta se sleduje na faktuře.

U objednávky, která se neuskuteční, zaškrtněte `Cancelled`.

### Objednávky a zásoby

Prodejní objednávka na skladové položky je rezervuje. Údaj `Qty reserved` u položky vzroste a údaj `Qty available` klesne, takže vidíte, že zboží v regálu je už přislíbeno. Když podle objednávky fakturujete nebo dodáte, rezervace se uvolní. Viz [Množství, která Manager sleduje](/inventory/quantities/).

### Fakturace části objednávky

Zkopírujte objednávku do faktury a odstraňte nebo snižte řádky, které zatím nefakturujete. Objednávka ukazuje `Partially Invoiced`. Se zbytkem postup později zopakujte. Každá faktura si musí zachovat propojení s objednávkou: pole `Sales Order` na faktuře.

`Invoice Status` porovnává částky, ne řádky. Objednávka má stav `Invoiced`, jakmile součet propojených faktur dosáhne alespoň hodnoty `Order Amount`. Pokud nakonec vyfakturujete méně, než objednávka uváděla, například po změně ceny, zůstane objednávka ve stavu `Partially Invoiced`, dokud ji neupravíte, aby odpovídala. Faktura napsaná od začátku a s objednávkou nepropojená se nezapočítává vůbec.

### Dodávání po částech

Zkopírujte objednávku do dodacího listu na to, co expedujete teď. Později zkopírujte každý dodací list do faktury, nebo na konci vyfakturujte objednávku jako celek.

## Tipy

- Dejte nabídkám, objednávkám a fakturám vlastní číselné řady. Na každé kartě zapněte `Automatic reference` ve `Form Defaults`.
- Nabídka, kterou chcete přepracovat: použijte `Clone`, upravte kopii a na původní nabídce zaškrtněte `Cancelled`.
- Nabídky a objednávky se mohou opakovat. Viz [Opakující se transakce](/customize/recurring-transactions/).

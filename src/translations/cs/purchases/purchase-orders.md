---
title: "Nákupní nabídky, objednávky a příjemky"
navTitle: "Objednávky a příjemky"
description: "Poptávejte u dodavatelů ceny, zadávejte objednávky a evidujte příchod zboží odděleně od faktury."
sourceHash: "a1ae255f2e3c"
---
Tyto tři doklady doprovázejí nákupní fakturu. Žádný z nich neovlivňuje vaše účty.

| Doklad | Říká | Ovlivňuje účty | Ovlivňuje množství na skladě |
|---|---|---|---|
| Nákupní nabídka | „Kolik by to stálo?“ nebo „Toto dodavatel nabídl“ | Ne | Ne |
| Nákupní objednávka | „Toto objednáváme“ | Ne | `Qty on order` |
| Nákupní faktura | „Dlužíme dodavateli“ | Ano | Ano |
| Příjemka | „Zboží dorazilo“ | Ne | Ano |

Používejte jen to, co potřebujete. Firma, která nakupuje přímo u pultu, nepotřebuje žádný z nich.

## Řetězec

Každý doklad lze pomocí `Copy to` zkopírovat do následujícího:

1. Nákupní nabídka → `New Purchase Order`
2. Nákupní objednávka → `New Goods Receipt`, když zboží dorazí
3. Nákupní objednávka → `New Purchase Invoice`, když dorazí faktura

Nový doklad je propojen s tím, ze kterého vznikl.

`Copy to` vede také z prodeje do nákupu. Pokud zboží kupujete až poté, co si je zákazník objednal, otevřete prodejní nabídku, prodejní objednávku nebo prodejní fakturu a použijte `Copy to` → `New Purchase Order`. Řádky se přenesou a vy vyberete dodavatele. Pokud řádky pocházejí od několika dodavatelů, kopírujte jednou pro každého z nich a smažte řádky, které se ho netýkají.

## Nákupní nabídky

Zapněte kartu `Purchase Quotes`. Používejte ji k evidenci nabídek od dodavatelů nebo k odeslání poptávky.

Zaškrtnutím `Request for quotation` vytvoříte doklad, který uvádí, co chcete, bez cen, a který pošlete dodavatelům.

Až dodavatel odpoví, buď poptávku upravte, zrušte zaškrtnutí `Request for quotation` a vyplňte jeho ceny, nebo poptávku ponechte tak, jak je, a jeho nabídku zadejte jako druhou nákupní nabídku. Při druhém způsobu zůstane záznam o obojím.

| Stav | Kdy |
|---|---|
| `Active` | Otevřená |
| `Accepted` | Byla z ní vytvořena nákupní objednávka nebo nákupní faktura |
| `Cancelled` | Zaškrtli jste `Cancelled` |

## Nákupní objednávky

Zapněte kartu `Purchase Orders`. Klikněte na `New Purchase Order`, zadejte dodavatele a řádky a pošlete objednávku dodavateli pomocí `Email`, `PDF` nebo `Print`.

| Sloupec | Význam |
|---|---|
| `Order Amount` | Hodnota objednávky |
| `Invoice Amount` | Součet nákupních faktur, které jsou s ní propojeny |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` nebo `Invoiced` |
| `Qty on order` | U skladových položek: co má teprve přijít |
| `Delivery Status` | `Pending`, dokud `Qty on order` není nula, poté `Delivered` |

Nákupní objednávka na skladové položky zvyšuje u těchto položek hodnotu `Qty on order`, takže víte, že zboží je na cestě, a neobjednáte je omylem znovu.

Řádky nákupní objednávky mohou mít vyplněné pole `Project`. Karta [Projekty](/accountants/divisions-and-projects/) zobrazuje nevyfakturované nákupní objednávky jako smluvně vázané náklady.

U objednávky, která nebude splněna, zaškrtněte `Cancelled`.

## Příjemky

Příjemka zaznamenává, že zboží fyzicky dorazilo. Obsahuje množství, ale žádné ceny.

### Potřebuji příjemky?

| Vaše situace | Používat příjemky? |
|---|---|
| Nedržíte zásoby | Ne |
| Zboží a faktura přicházejí společně nebo téměř současně | Ne. Na nákupních fakturách zaškrtněte `Also acts as goods receipt` |
| Zboží přichází před fakturou nebo po ní a potřebujete vědět, co ještě nedorazilo | Ano |
| Máte několik míst skladování a potřebujete evidovat, kam zboží přišlo | Ano |

::: warning Pokud kupujete skladové položky, zvolte jednu z obou možností
Nákupní faktura na skladové položky udělá v Manageru zboží vaším, ale nepoloží je do vašeho regálu. Čeká v hodnotě `Qty to receive`, dokud nezadáte příjemku nebo dokud na faktuře nezaškrtnete `Also acts as goods receipt`.

Pokud příjemky používat nechcete, zaškrtněte `Also acts as goods receipt` ve `Form Defaults` pro nákupní faktury.
:::

### Vytvoření příjemky

Zapněte kartu `Goods Receipts`. Zkopírujte nákupní objednávku nebo fakturu, nebo klikněte na `New Goods Receipt`.

| Pole | Co zadat |
|---|---|
| `Date` | Kdy zboží dorazilo |
| `Reference` | Vaše číslo nebo číslo dodacího listu dodavatele |
| `From` | Dodavatel |
| `To` | Místo skladování, na které bylo zboží uloženo |
| Vazby na objednávku a fakturu | Nákupní objednávka a nákupní faktura |
| Řádky | `Item`, `Qty` |

Příjemka zvyšuje `Qty on hand` a snižuje `Qty to receive`. Viz [Množství, která Manager sleduje](/inventory/quantities/).

## Neúplné dodávky

Dodavatel pošle 80 ze 100 objednaných kusů.

1. Příjemka na 80. `Qty on hand` se zvýší o 80.
2. Pokud vyfakturuje všech 100, ukazuje `Qty to receive` 20, dokud nedorazí zbytek.
3. Pokud vyfakturuje jen 80, objednávka ukazuje `Partially Invoiced` a `Qty on order` ukazuje 20.

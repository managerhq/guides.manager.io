---
title: "Co která transakce účtuje"
description: "Přehled: zápisy na straně Má dáti a Dal, které Manager odvozuje z každého druhu dokladu, včetně dopadů daně, zásob a cizí měny."
sourceHash: "68c539744401"
---
Manager ukládá doklady a hlavní knihu z nich odvozuje. Tato stránka uvádí, co který doklad účtuje. Použijte ji, když chcete předvídat dopad dokladu, vysvětlit nějaké číslo nebo když píšete software, který vytváří doklady přes [API](/admin/api/).

Zásady:

- **MD** je strana Má dáti, **D** strana Dal.
- Zápisy mají datum dokladu, není-li uvedeno jinak.
- „Účet řádku“ znamená účet zvolený na řádku nebo účet, který vyplývá z položky na řádku.
- Na kontrolní účty se účtuje vždy společně s jejich analytickým účtem: zákazníkem, dodavatelem, zaměstnancem, majetkem a podobně.
- Částky se přepočítávají na základní měnu měnovým kurzem dokladu.

## Doklady, které neúčtují nic

Tyto doklady zaznamenávají záměry nebo fyzické pohyby. Zůstatek žádného účtu nikdy neovlivní.

| Doklad | Účinek |
|---|---|
| Prodejní nabídka, nákupní nabídka | Žádný |
| Prodejní objednávka | `Qty reserved` |
| Nákupní objednávka | `Qty on order` |
| Dodací list | `Qty on hand` klesne. `Qty to deliver` klesne, nebo vzroste `Qty to invoice`, pokud zboží ještě není vyfakturováno |
| Příjemka | `Qty on hand` vzroste. `Qty to receive` klesne, nebo vzroste `Qty awaiting invoice`, pokud zboží ještě není vyfakturováno |
| Převod zásob | `Qty on hand` se přesune mezi místy skladování |

Viz [Množství, která Manager sleduje](/inventory/quantities/).

## Banka a hotovost

### Příjem

| | Účet |
|---|---|
| MD | Bankovní nebo hotovostní účet (v rámci `Cash & cash equivalents`), celková částka |
| D | Účet řádku, čistá částka každého řádku |
| D | Účet daňového kódu (obvykle `Tax payable`), daň z každého řádku |

Další účinky:

- Řádek se skladovou položkou je prodej za hotové: zaúčtuje navíc dvojici zápisů nákladů na prodané zboží uvedenou u prodejní faktury a sníží `Qty on hand` a `Qty owned`.
- Řádek bez účtu se zaúčtuje na `Suspense`.
- Při volbě `Fixed total` se případný rozdíl mezi celkovou částkou a řádky zaúčtuje na `Suspense`.

### Platba

| | Účet |
|---|---|
| MD | Účet řádku, čistá částka každého řádku |
| MD | Účet daňového kódu, daň z každého řádku |
| D | Bankovní nebo hotovostní účet, celková částka |

Řádek se skladovou položkou se účtuje na stranu Má dáti účtu `Inventory on hand` a zvyšuje `Qty on hand` a `Qty owned`.

### Převod mezi účty

| | Účet |
|---|---|
| MD | Bankovní účet, na který peníze přišly |
| D | Bankovní účet, ze kterého byly zaplaceny |

Na oba bankovní účty se účtuje přímo. Účet `Inter Account Transfers` se použije jen tehdy, když je převod zaznamenán jako samostatná platba a příjem a obojí je zaúčtováno na něj: viz [Převody mezi účty](/banking/transfers/).

### Odsouhlasení bankovního účtu

Neúčtuje nic. Porovnává zůstatek z výpisu s vyřízenými transakcemi. Na obrazovce se tento doklad jmenuje „Bankovní vyúčtování“.

## Prodej

### Prodejní faktura

| | Účet |
|---|---|
| MD | `Accounts receivable` (zákazník, tato faktura), celková částka |
| D | Účet řádku, čistá částka každého řádku. U skladové položky: `Inventory - sales` nebo vlastní výnosový účet položky |
| D | Účet daňového kódu, daň |

U každého řádku se skladovou položkou navíc:

| | Účet | Částka |
|---|---|---|
| MD | `Inventory - cost` nebo vlastní nákladový účet položky | Množství × jednotkové náklady položky k datu faktury |
| D | `Inventory on hand` | Stejná |

Volby:

| Volba | Zaúčtování |
|---|---|
| `Rounding` | Zaokrouhlovací rozdíl na `Rounding expense` |
| `Withholding tax` | MD `Withholding tax receivable` (zákazník), D `Accounts receivable`, sražená částka |

Množství: `Qty owned` klesne. `Qty to deliver` vzroste, nebo klesne `Qty on hand`, pokud je zaškrtnuto `Also acts as delivery note`. Pokud bylo zboží dodáno před fakturou, klesne `Qty to invoice` a `Qty to deliver` se nemění.

### Dobropis

Opak prodejní faktury.

| | Účet |
|---|---|
| MD | Účet řádku, čistá částka |
| MD | Účet daňového kódu, daň |
| D | `Accounts receivable` (zákazník; zvolená faktura nebo automaticky spárovaná) |

U skladových položek: MD `Inventory on hand`, D `Inventory - cost`, v jednotkových nákladech k datu dobropisu.

### Poplatek z prodlení

| | Účet |
|---|---|
| MD | `Accounts receivable` (zákazník, příslušná faktura) |
| D | `Late payment fees` |

### Fakturovatelný čas

| Kdy | MD | D |
|---|---|---|
| Při zadání | `Billable time` (zákazník) | `Billable time - movement` |
| Při vyfakturování, k datu faktury | `Billable time - movement` | `Billable time` (zákazník) |
| | (a řádek faktury se účtuje na stranu Dal účtu `Billable time - invoiced`) | |
| Při odepsání, k datu odpisu | `Billable time - movement` | `Billable time` (zákazník) |

### Přijímací doklad o srážkové dani

| | Účet |
|---|---|
| MD | `Withholding tax` |
| D | `Withholding tax receivable` (zákazník) |

## Nákup

### Nákupní faktura

| | Účet |
|---|---|
| MD | Účet řádku, čistá částka. U skladové položky: `Inventory on hand` |
| MD | Účet daňového kódu, daň |
| D | `Accounts payable` (dodavatel, tato faktura), celková částka |

Volby:

| Volba | Zaúčtování |
|---|---|
| `Freight-in` | Částka dopravného se rozdělí na řádky se skladovými položkami v poměru jejich hodnoty |
| `Withholding tax` | MD `Accounts payable`, D `Withholding tax payable` (dodavatel) |

Množství: `Qty owned` vzroste. `Qty to receive` vzroste, nebo vzroste `Qty on hand`, pokud je zaškrtnuto `Also acts as goods receipt`. Pokud bylo zboží přijato před fakturou, klesne `Qty awaiting invoice` a `Qty to receive` se nemění.

### Vrubopis

Opak nákupní faktury: MD `Accounts payable`; D účet řádku nebo `Inventory on hand`; D daň.

### Nárok na výdaje

| | Účet |
|---|---|
| MD | Účet řádku, čistá částka |
| MD | Účet daňového kódu, daň |
| D | Podle pole `Paid by`: zaměstnanec → `Employee clearing account`; kapitálový účet → `Capital Accounts`; platitel nákladů → `Expense claims` |

## Mzdy

### Výplatní páska

| | Účet | Částka |
|---|---|---|
| MD | Nákladový účet každé položky příjmů | Příjmy |
| D | Účet každé položky srážek | Srážky |
| D | `Employee clearing account` (zaměstnanec) | Čistá mzda = příjmy − srážky |
| MD | Nákladový účet každé položky příspěvků | Příspěvky |
| D | Účet závazků každé položky příspěvků | Příspěvky |

## Majetek

### Zápis o odpisu

| | Účet |
|---|---|
| MD | `Fixed assets - depreciation` nebo vlastní nákladový účet majetku |
| D | `Fixed assets, accumulated depreciation` (majetek) |

### Záznam o amortizaci

| | Účet |
|---|---|
| MD | `Intangible assets - amortization` |
| D | `Intangible assets, accumulated amortization` (majetek) |

### Vyřazení dlouhodobého nebo nehmotného majetku

Nejde o doklad: vyplývá ze zaškrtnutí políčka pro vyřazení u majetku. K datu vyřazení:

| | Účet | Částka |
|---|---|---|
| MD | Oprávky (majetek) | Oprávky |
| MD | `Fixed assets - loss on disposal` nebo zvolený účet | Účetní hodnota |
| D | `Fixed assets, at cost` (majetek) | Pořizovací cena |

Výnos z prodeje zaúčtovaný proti pořizovací ceně majetku s datem nejpozději v den vyřazení snižuje částku, která jde do ztráty z vyřazení. Viz [Dlouhodobý majetek](/assets/fixed-assets/).

## Zásoby

### Odpis zásob

| | Účet | Částka |
|---|---|---|
| MD | Zvolený účet odpisu (výchozí: nákladový účet odpisů zásob) | Množství × jednotkové náklady k danému datu |
| D | `Inventory on hand` | Stejná |

### Výrobní příkaz

| | Účet | Částka |
|---|---|---|
| D | `Inventory on hand`, za každý materiál | Množství × jednotkové náklady |
| D | Každý přidaný účet mimoskladových nákladů | Zadaná částka |
| MD | `Inventory on hand`, za hotový výrobek | Součet výše uvedeného |

### Jednotkové náklady

Všechny „jednotkové náklady“ uvedené výše jsou záznam položky v `Settings` → `Inventory Unit Costs` s nejpozdějším datem, které nenastalo po datu transakce. Pokud žádný záznam není, jsou náklady nulové. Viz [Oceňování zásob](/inventory/costing/).

## Účetní zápis

Přesně ty zápisy na straně Má dáti a Dal, které zadáte, a k nim řádky daně tam, kde je použit daňový kód. Nevyrovnaný rozdíl se zaúčtuje na `Suspense`.

## Počáteční zůstatky

Každý počáteční zůstatek se zaúčtuje na svůj vlastní účet a protizápis bere z účtu `Retained earnings`. Počáteční zůstatky předcházejí všem datovaným transakcím. Viz [Počáteční zůstatky](/accountants/starting-balances/).

## Daň

| Na řádku | Zaúčtování |
|---|---|
| Částka bez daně | Čistá částka na účet řádku; daň se přičte a zaúčtuje na účet daňového kódu |
| Částka včetně daně | Daň = částka ÷ (100 + sazba) × sazba, vyjme se z částky; zbytek na účet řádku |
| Kód s volbou `Reverse charged` | Daň se zaúčtuje dvakrát, na stranu Má dáti i Dal, takže výsledek je nula |
| Kód `Pass-through (100%)` | Celá částka řádku na účet daňového kódu |
| Kód s více sazbami | Každá složka na svůj vlastní účet |

## Zápisy, které Manager doplňuje při vytváření sestav

Tyto zápisy se neukládají a nejsou vázány na žádný doklad. Vypočítají se pokaždé, když se sestava vytváří.

| Zápis | Co dělá | Viz |
|---|---|---|
| Zisk do vlastního kapitálu | Každý zápis na výnosový nebo nákladový účet se v rozvaze započítá také do účtu `Retained earnings` | [Konec roku](/accountants/year-end/) |
| Přecenění cizí měny | Přepočítá každý zůstatek v cizí měně nejnovějším kurzem platným k datu sestavy; rozdíl jde na `Foreign exchange gains (losses)` | [Kurzové zisky a ztráty](/currencies/gains-and-losses/) |
| Přecenění investic | Přepočítá každou investici jako množství × nejnovější tržní cena; rozdíl jde na `Investment gains (losses)` | [Investice](/assets/investments/) |
| Záporné zásoby | Přesune hodnotu položek s nulovým nebo záporným vlastněným množstvím z účtu `Inventory on hand` na `Negative inventory clearing` | [Problémy se zásobami](/inventory/troubleshooting/) |
| Automatické párování faktur | Přiřadí příjmy, platby a dobropisy, u nichž není uvedena faktura, k fakturám v pořadí podle data splatnosti | [Přijímání plateb](/sales/getting-paid/) |
| Hotovostní metoda | Když sestava používá `Cash basis`: odstraní neuhrazený podíl výnosů, nákladů a daně každé faktury | [Zisk nejsou peníze](/concepts/profit-vs-cash/) |
| Mezioddělový úvěr | Vyrovná každou divizi, když transakce zasahuje do více divizí | [Divize a projekty](/accountants/divisions-and-projects/) |

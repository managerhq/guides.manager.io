---
title: "Množství, která Manager sleduje"
navTitle: "Druhy množství"
description: "Množství na skladě, Množství vlastněné, Množství k dodání, Množství k přijetí, Rezervované množství a další. Co každé znamená, co ho mění, a simulátor, na kterém si to vyzkoušíte."
sourceHash: "7a78d14c9cc2"
---
Většina skladových systémů vede u každé položky jedno číslo: kolik kusů je. Manager jich vede několik, protože otázka „kolik toho máme?“ má víc než jednu poctivou odpověď.

Dejme tomu, že jste včera zákazníkovi vyfakturovali 10 židlí a ty židle jsou stále ve vašem skladu a čekají na kurýra. Kolik židlí máte? Deset jich tam stojí. Žádná z nich není vaše. Manager ukazuje obě skutečnosti.

## Dvě otázky

**Kdo to vlastní?** Vlastnictví se mění **fakturami**. Nákupní fakturou se zboží stává vaším. Prodejní fakturou se stává zákazníkovým. Pro vaše účty je podstatné vlastnictví: hodnota zásob ve vaší rozvaze je hodnota toho, co vlastníte.

**Kde to je?** Umístění se mění **příjemkami a dodacími listy**. Příjemka dá zboží na váš regál. Dodací list ho z něj odebere. Na těchto dokladech nejsou žádné peníze a vašich účtů se nikdy nedotknou.

Rozdíl mezi oběma otázkami dává další dvě čísla: zboží, které vlastníte, ale ještě nedorazilo, a zboží na vašem regálu, které už není vaše.

## Sloupce s množstvím

Na kartě `Inventory Items` je zobrazíte kliknutím na `Edit columns`.

| Sloupec | Význam | Jak se počítá |
|---|---|---|
| `Qty on hand` | Fyzicky ve vašem držení | Přijaté zboží minus dodané zboží |
| `Qty to receive` | Dostali jste fakturu, ale zboží ještě nedorazilo | Nákupní faktury minus příjemky |
| `Qty to deliver` | Vystavili jste fakturu, ale zboží jste ještě nepředali | Prodejní faktury minus dodací listy |
| `Qty owned` | Co vám patří | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Přislíbeno na prodejních objednávkách, které ještě nejsou vyfakturované ani dodané | Z prodejních objednávek |
| `Qty available` | Co ještě můžete slíbit novému zákazníkovi | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na nákupních objednávkách, které ještě nejsou vyfakturované ani přijaté | Z nákupních objednávek |
| `Qty to be available` | Co budete moci prodat, až dorazí všechno, co je na cestě | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Stav zásob, který chcete udržovat | Bod pro opětovné objednání nastavený u položky |
| `Qty to order` | Kolik nakoupit, abyste se vrátili na požadovaný stav | `Qty desired` − `Qty to be available`, když je výsledek větší než nula |

To, co si zapamatovat:

**Množství vlastněné = Množství na skladě + Množství k přijetí − Množství k dodání**

## Vyzkoušejte si to

Zadávejte doklady pro jednu položku a sledujte čísla.

Příklad začíná čtyřmi doklady a čtyřmi množstvími, na kterých záleží nejvíc. Klikněte na nákupní fakturu, příjemku, prodejní fakturu a dodací list a potom je zkuste v jiném pořadí: dodejte dřív, než vyfakturujete, nebo vyfakturujte dřív, než zboží dorazí.

Až to bude jasné, tlačítkem „+ Přidat“ v horní části příkladu přidejte faktury, které pohnou zásobami v jednom kroku, potom objednávky a nakonec opětovné objednávání.

<div data-widget="inventory-qty"></div>

## Co který doklad mění

`q` je množství na řádku. Pomlčka znamená žádnou změnu.

| Doklad | Vlastněné | Na skladě | K přijetí | K dodání | Rezervované | Na objednávce |
|---|---|---|---|---|---|---|
| Nákupní objednávka | – | – | – | – | – | +q |
| Nákupní faktura | +q | – | +q | – | – | −q, je-li propojena s objednávkou |
| Nákupní faktura s volbou `Also acts as goods receipt` | +q | +q | – | – | – | −q, je-li propojena |
| Příjemka | – | +q | −q | – | – | −q, je-li propojena a ještě nebylo vyfakturováno |
| Vrubopis (vrácení dodavateli) | −q | – | −q | – | – | – |
| Vrubopis s volbou `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Prodejní objednávka | – | – | – | – | +q | – |
| Prodejní faktura | −q | – | – | +q | −q, je-li propojena s objednávkou | – |
| Prodejní faktura s volbou `Also acts as delivery note` | −q | −q | – | – | −q, je-li propojena | – |
| Dodací list | – | −q | – | −q | −q, je-li propojen a ještě nebylo vyfakturováno | – |
| Dobropis (vrácení od zákazníka) | +q | – | – | −q | – | – |
| Dobropis s volbou `Also acts as delivery note` | +q | +q | – | – | – | – |
| Příjem s položkou na řádku (prodej za hotové) | −q | −q | – | – | – | – |
| Platba nebo nárok na výdaje s položkou (nákup za hotové) | +q | +q | – | – | – | – |
| Odpis zásob | −q | −q | – | – | – | – |
| Převod zásob | – | −q na jednom místě, +q na druhém | – | – | – | – |
| Výrobní příkaz | Hotová položka +, materiál − | Totéž | – | – | – | – |

Prodeje a nákupy za hotové pohnou zbožím okamžitě: když zákazník odchází se zbožím, žádná fáze „k dodání“ neexistuje.

### Jak se objednávky uvolňují

Řádek objednávky se přestane počítat jako rezervovaný nebo objednaný, jakmile je **buď** vyfakturován, **nebo** dodán, podle toho, co nastane dřív. Od té chvíle se množství sleduje ve sloupci `Qty to deliver` nebo `Qty to receive`, nebo už prostě není.

Aby to fungovalo, musí být faktura nebo dodací list propojeny s objednávkou. To platí, když je vytvoříte z objednávky pomocí `Copy to` nebo když objednávku vyberete na jejich formuláři.

## Zaškrtávací políčko, které o všem rozhoduje

Na prodejní faktuře: `Also acts as delivery note`.
Na nákupní faktuře: `Also acts as goods receipt`.

| | Políčko zaškrtnuto | Políčko nezaškrtnuto |
|---|---|---|
| Prodejní faktura | Zboží odejde ze sloupce `Qty on hand` hned | Zboží zůstane na skladě a zobrazuje se ve sloupci `Qty to deliver`, dokud nezadáte dodací list |
| Nákupní faktura | Zboží se přičte do sloupce `Qty on hand` hned | Zboží se zobrazuje ve sloupci `Qty to receive`, dokud nezadáte příjemku |

Je to volba na každém dokladu, ne nastavení firmy nebo položky. Manager nezjišťuje, jestli jsou zapnuté karty `Delivery Notes` nebo `Goods Receipts`.

::: warning Nejčastější chyba u zásob
Pokud políčko nikdy nezaškrtnete a nikdy nezadáte dodací listy ani příjemky, `Qty on hand` zůstane tam, kde začalo, zatímco `Qty to deliver` a `Qty to receive` porostou bez omezení. `Qty owned` je přesto správně.

Rozhodněte se, jak pracujete, a pak to nastavte v části `Form Defaults`:

- **Zboží se pohybuje s fakturou:** zaškrtněte obě políčka v nastavení `Form Defaults` pro prodejní faktury a nákupní faktury.
- **Zboží se pohybuje zvlášť:** nechte políčka nezaškrtnutá a používejte karty `Delivery Notes` a `Goods Receipts`.
:::

## Příklad krok za krokem

Prodáváte židle. Na skladě nic není.

| Krok | Doklad | Na skladě | K přijetí | K dodání | Vlastněné | Rezervované | Na objednávce |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Nákupní objednávka na 20 kusů | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Nákupní faktura na 20 kusů, propojená s objednávkou | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Příjemka na 20 kusů | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Prodejní objednávka na 8 kusů | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Prodejní faktura na 8 kusů, propojená s objednávkou | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Dodací list na 8 kusů | 12 | 0 | 0 | 12 | 0 | 0 |

Po kroku 4 je `Qty available` 12: dvacet v regálu, osm přislíbeno. Po kroku 5 je to stále 12: dvacet v regálu, osm patří zákazníkovi.

## Rozpad na podrobnosti

Každé množství je odkaz.

| Klikněte na | A uvidíte |
|---|---|
| `Qty on hand` | Množství v každém místě skladování, potom transakce |
| `Qty owned` | Všechny transakce položky s průběžným součtem |
| `Qty to deliver` | Kteří zákazníci čekají |
| `Qty to receive` | Kteří dodavatelé ještě nedodali |
| `Qty reserved` | Prodejní objednávky |
| `Qty on order` | Nákupní objednávky |

## Opětovné objednávání

U položky zaškrtněte `Reorder point` a zadejte `Qty desired`. Přidejte do seznamu sloupec `Qty to order`. Seřaďte seznam podle něj a máte nákupní seznam, který už počítá se zásobami na cestě i se zásobami, které jsou už přislíbené.

## Záporné Množství na skladě

Manager dovolí, aby `Qty on hand` kleslo pod nulu, a zobrazí ho červeně. Znamená to, že podle toho, co jste zadali, odešlo víc, než přišlo. Obvyklé příčiny: příjemka, která nebyla zadána, nákup zadaný až po prodeji nebo nákupní faktura bez volby `Also acts as goods receipt`. Viz [Problémy se zásobami](/inventory/troubleshooting/).

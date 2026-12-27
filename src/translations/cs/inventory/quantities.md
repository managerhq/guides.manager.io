---
title: "Množství, která Manager sleduje"
navTitle: "Druhy množství"
description: "Množství na skladě, Množství vlastněné, Množství k dodání, Množství k fakturaci, Množství k přijetí, Rezervované množství a další. Co každé znamená, co ho mění, a simulátor, na kterém si to vyzkoušíte."
sourceHash: "41f0388ef16c"
---
Většina skladových systémů vede u každé položky jedno číslo: kolik kusů je. Manager jich vede několik, protože otázka „kolik toho máme?“ má víc než jednu poctivou odpověď.

Dejme tomu, že jste včera zákazníkovi vyfakturovali 10 židlí a ty židle jsou stále ve vašem skladu a čekají na kurýra. Kolik židlí máte? Deset jich tam stojí. Žádná z nich není vaše. Manager ukazuje obě skutečnosti.

## Dvě otázky

**Kdo to vlastní?** Vlastnictví se mění **fakturami**. Nákupní fakturou se zboží stává vaším. Prodejní fakturou se stává zákazníkovým. Pro vaše účty je podstatné vlastnictví: hodnota zásob ve vaší rozvaze je hodnota toho, co vlastníte.

**Kde to je?** Umístění se mění **příjemkami a dodacími listy**. Příjemka dá zboží na váš regál. Dodací list ho z něj odebere. Na těchto dokladech nejsou žádné peníze a vašich účtů se nikdy nedotknou.

Rozdíl mezi oběma otázkami dává další dvě čísla: zboží, které vlastníte, ale ještě nedorazilo, a zboží na vašem regálu, které už není vaše.

Rozdíl může vzniknout i opačně, když se zboží pohne dřív, než přijde faktura: zboží na vašem regálu, které ještě není vaše, a zboží, které odešlo, ale stále je vaše. To dává další dvě čísla.

## Sloupce s množstvím

Na kartě `Inventory Items` je zobrazíte kliknutím na `Edit columns`.

| Sloupec | Význam | Jak se počítá |
|---|---|---|
| `Qty on hand` | Fyzicky ve vašem držení | Přijaté zboží minus dodané zboží |
| `Qty to receive` | Dostali jste fakturu, ale zboží ještě nedorazilo | Nákupní faktury minus příjemky |
| `Qty awaiting invoice` | Zboží dorazilo, ale dodavatel vám ho ještě nevyfakturoval | Příjemky minus nákupní faktury |
| `Qty to deliver` | Vystavili jste fakturu, ale zboží jste ještě nepředali | Prodejní faktury minus dodací listy |
| `Qty to invoice` | Zboží jste předali, ale ještě jste nevystavili fakturu | Dodací listy minus prodejní faktury |
| `Qty owned` | Co vám patří | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Přislíbeno na prodejních objednávkách, které ještě nejsou vyfakturované ani dodané | Z prodejních objednávek |
| `Qty available` | Co ještě můžete slíbit novému zákazníkovi | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na nákupních objednávkách, které ještě nejsou vyfakturované ani přijaté | Z nákupních objednávek |
| `Qty to be available` | Co budete moci prodat, až dorazí všechno, co je na cestě | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Stav zásob, který chcete udržovat | Bod pro opětovné objednání nastavený u položky |
| `Qty to order` | Kolik nakoupit, abyste se vrátili na požadovaný stav | `Qty desired` − `Qty to be available`, když je výsledek větší než nula |

`Qty to deliver` a `Qty to invoice` jsou dvě strany jednoho zůstatku, který se vede za každého zákazníka: prodejní faktury minus dodací listy. Když jste zákazníkovi vyfakturovali víc, než jste dodali, je rozdíl ve sloupci `Qty to deliver`. Když jste dodali víc, než jste vyfakturovali, je ve sloupci `Qty to invoice`. U jedné položky nemá zákazník nikdy obojí.

`Qty to receive` a `Qty awaiting invoice` fungují stejně za každého dodavatele.

Protože se zůstatek vede za každého zákazníka a každého dodavatele, jeden druhého neruší. Pokud jednomu zákazníkovi dlužíte 10 židlí a jinému jste dodali 4 židle bez faktury, ukazuje položka `Qty to deliver` 10 a `Qty to invoice` 4.

To, co si zapamatovat, když faktura přichází vždy první:

**Množství vlastněné = Množství na skladě + Množství k přijetí − Množství k dodání**

Úplná verze pro případ, že se zboží pohybuje i před fakturou:

**Množství vlastněné = Množství na skladě + Množství k přijetí − Množství čekající na fakturu − Množství k dodání + Množství k fakturaci**

## Vyzkoušejte si to

Zadávejte doklady pro jednu položku a sledujte čísla.

Příklad začíná čtyřmi doklady a čtyřmi množstvími, na kterých záleží nejvíc. Klikněte na nákupní fakturu, příjemku, prodejní fakturu a dodací list a potom je zkuste v jiném pořadí: dodejte dřív, než vyfakturujete, nebo přijměte zboží dřív, než vám ho dodavatel vyfakturuje. `Qty to invoice` a `Qty awaiting invoice` se v příkladu objeví, jakmile je poprvé potřebujete.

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

### Když se zboží pohne dřív než faktura

Tabulka výše předpokládá, že faktura přichází první. Když se nejdřív pohne zboží, mění se druhé množství z dvojice:

| Doklad | Co se mění |
|---|---|
| Dodací list na zboží, které ještě nebylo vyfakturováno | `Qty to invoice` +q a `Qty to deliver` se nemění |
| Prodejní faktura na zboží, které už bylo dodáno | `Qty to invoice` −q a `Qty to deliver` se nemění |
| Příjemka na zboží, které ještě nebylo vyfakturováno | `Qty awaiting invoice` +q a `Qty to receive` se nemění |
| Nákupní faktura na zboží, které už bylo přijato | `Qty awaiting invoice` −q a `Qty to receive` se nemění |

Vlastněné množství a množství na skladě se mění jako v tabulce výše.

Manager páruje faktury a pohyby podle zákazníka a položky nebo podle dodavatele a položky, ne doklad po dokladu. Prodejní faktura nemusí uvádět dodací list a ani jeden z nich nemusí být propojen s prodejní objednávkou.

Jeden doklad může udělat od každého něco. Pokud jste zákazníkovi vyfakturovali 6 židlí, které jsou stále u vás, a dodáte 10, `Qty to deliver` klesne o 6 a `Qty to invoice` vzroste o 4.

### Jak se objednávky uvolňují

Řádek objednávky se přestane počítat jako rezervovaný nebo objednaný, jakmile je **buď** vyfakturován, **nebo** dodán, podle toho, co nastane dřív. Od té chvíle se množství sleduje za zákazníka nebo dodavatele, ne za objednávku, nebo už prostě není:

| Co nastalo dřív | Kam množství přejde |
|---|---|
| Prodejní faktura | `Qty to deliver`, dokud nedodáte |
| Dodací list | `Qty to invoice`, dokud nevyfakturujete |
| Nákupní faktura | `Qty to receive`, dokud zboží nedorazí |
| Příjemka | `Qty awaiting invoice`, dokud vám dodavatel nevystaví fakturu |

Proto k vyřízení objednávky stačí jedno nebo druhé. Ať už zbývá kterákoli polovina, existuje množství, které vám ji stále připomíná.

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

Tentýž prodej, když zboží odejde jako první. Kroky 1 až 4 jsou stejné jako výše.

| Krok | Doklad | Na skladě | K dodání | K fakturaci | Vlastněné | Rezervované |
|---|---|--:|--:|--:|--:|--:|
| 4 | Prodejní objednávka na 8 kusů | 20 | 0 | 0 | 20 | 8 |
| 5 | Dodací list na 8 kusů, propojený s objednávkou | 12 | 0 | 8 | 20 | 0 |
| 6 | Prodejní faktura na 8 kusů | 12 | 0 | 0 | 12 | 0 |

Po kroku 5 židle odešly, objednávka už nic nerezervuje a vy stále vlastníte 20 kusů: osm kusů ve sloupci `Qty to invoice` je vašich, dokud je nevyfakturujete.

## Rozpad na podrobnosti

Každé množství je odkaz.

| Klikněte na | A uvidíte |
|---|---|
| `Qty on hand` | Množství v každém místě skladování, potom transakce |
| `Qty owned` | Všechny transakce položky s průběžným součtem |
| `Qty to deliver` | Kteří zákazníci čekají |
| `Qty to invoice` | Kteří zákazníci mají zboží, které jste ještě nevyfakturovali |
| `Qty to receive` | Kteří dodavatelé ještě nedodali |
| `Qty awaiting invoice` | Kteří dodavatelé vám ještě nevystavili fakturu |
| `Qty reserved` | Prodejní objednávky |
| `Qty on order` | Nákupní objednávky |

## Opětovné objednávání

U položky zaškrtněte `Reorder point` a zadejte `Qty desired`. Přidejte do seznamu sloupec `Qty to order`. Seřaďte seznam podle něj a máte nákupní seznam, který už počítá se zásobami na cestě i se zásobami, které jsou už přislíbené.

## Proč to funguje takto

U tří rozhodnutí o tom, jak Manager počítá, stojí za to znát důvody.

### Objednávce stačí jedno z obou

Může se zdát, že by objednávka měla zůstat otevřená, dokud není vyfakturována i dodána. Manager ji pustí po prvním z obou, a to z těchto důvodů:

- **Ne každý používá oba doklady.** Pokud zaškrtáváte `Also acts as delivery note` nebo dodávky nesledujete vůbec, pravidlo, které by čekalo na obojí, by nechalo každou objednávku otevřenou navždy.
- **S objednávkou musí být propojen jen jeden doklad.** Druhá polovina se najde podle zákazníka a položky, takže se započítá, i když na ní objednávku nikdo nevybral.
- **Nic se neztratí.** Polovina, která teprve přijde, se nezapomene, jen se přesune: u prodeje do sloupce `Qty to deliver` nebo `Qty to invoice`, u nákupu do sloupce `Qty to receive` nebo `Qty awaiting invoice`. Tato čísla zůstanou, dokud nezadáte druhý doklad.

Objednávka tedy odpovídá na jednu otázku: je na ní něco, s čím ještě nikdo nic neudělal? Co ještě dlužíte zákazníkovi nebo co zákazník ještě dluží vám, je otázka o zákazníkovi, a tam na ni Manager odpovídá.

### Faktury a dodávky se párují podle položky, ne jedna po druhé

Deset židlí stejného druhu je zaměnitelných. Pokud jste zákazníkovi dodali 10 kusů na tři cesty a vyfakturujete je najednou na konci měsíce, nezáleží na tom, který řádek faktury pokrývá kterou cestu: 10 dodaných a 10 vyfakturovaných znamená, že nic nezbývá.

Proto prodejní faktura nemusí uvádět své dodací listy a proto hromadná fakturace mnoha malých dodávek funguje bez dalších kroků.

### Každý zákazník a každý dodavatel se počítá zvlášť

Zboží, které dlužíte jednomu zákazníkovi, není pokryto zbožím, které jste dodali někomu jinému. Kdyby se obojí sečetlo, 10 židlí, které stále dlužíte jednomu zákazníkovi, a 10 židlí dodaných bez faktury jinému by se ukázalo jako nic k vyřízení, přestože jsou k vyřízení dvě věci. Totéž platí pro dodavatele.

## Záporné Množství na skladě

Manager dovolí, aby `Qty on hand` kleslo pod nulu, a zobrazí ho červeně. Znamená to, že podle toho, co jste zadali, odešlo víc, než přišlo. Obvyklé příčiny: příjemka, která nebyla zadána, nákup zadaný až po prodeji nebo nákupní faktura bez volby `Also acts as goods receipt`. Viz [Problémy se zásobami](/inventory/troubleshooting/).

---
title: "Dobropisy a vracení peněz"
description: "Snižte částku, kterou zákazník dluží, kvůli vrácenému zboží, chybám nebo slevám, a vraťte mu peníze."
sourceHash: "d6652e82c708"
---
Dobropis je opakem faktury. Snižuje částku, kterou vám zákazník dluží, a o stejnou částku snižuje vaše výnosy. Použijte ho, když:

- zákazník vrací zboží,
- jste účtovali příliš mnoho,
- se po vystavení faktury dohodnete na slevě, nebo
- faktura neměla být vystavena a zákazník ji už má.

Kartu `Credit Notes` zapněte pomocí volby `Customize`.

## Vytvoření dobropisu

Nejrychlejší cesta vede z faktury: otevřete ji a zvolte `Copy to` → `New Credit Note`. Manager zkopíruje zákazníka i řádky a propojí dobropis s fakturou. Odstraňte řádky, které se nedobropisují, a upravte množství nebo ceny.

Nebo klikněte na `New Credit Note` na kartě `Credit Notes`.

| Pole | Co zadat |
|---|---|
| `Issue date` | Datum dobropisu |
| `Reference` | Číslo dobropisu |
| `Customer` | Komu se dobropisuje |
| `Sales Invoice` | Faktura, ke které se dobropis vztahuje. Pokud v poli necháte `Automatic`, Manager dobropis započte na nejstarší faktury zákazníka |
| Řádky | Co se dobropisuje: stejná položka nebo účet, množství a cena jako na faktuře |
| `Amounts are tax inclusive` | Stejně jako na faktuře |
| `Also acts as delivery note` | Pro vrácené skladové položky: zboží se tímto dobropisem vrátí na sklad |

Množství a částky zadávejte jako kladná čísla. Dobropis už sám znamená „minus“.

::: tip Snížení ceny, když se nic nevrací
Pokud dáváte slevu na skladovou položku a zákazník si zboží ponechá, nechte na tomto řádku pole `Qty` prázdné a výši slevy zadejte do pole `Unit price`. Bez množství dobropis sníží výnosy a zásob se nedotkne.
:::

Pokud používáte dodací listy a nezaškrtnete `Also acts as delivery note`, zaznamenejte vrácení zboží [dodacím listem](/sales/delivery-notes/) se záporným údajem v poli `Qty`.

## Co dobropis udělá

Dobropis na 200 plus 10% daň:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Prodej | 200.00 | |
| Splatná daň | 20.00 | |
| Pohledávky (zákazník) | | 220.00 |

- Pokud faktura není uhrazena, její zůstatek k úhradě klesne o 220.
- Pokud už byla faktura uhrazena, má teď zákazník na svém účtu přeplatek 220. Jeho stav se změní na `Overpaid`.

U skladových položek se vrácené zboží vrátí na účet `Inventory on hand` a náklady na prodané zboží se stornují.

## Vrácení peněz

Pokud má zákazník přeplatek a chce ho vrátit, místo aby si ho nechal na příště, zaznamenejte platbu:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer` a vyberte zákazníka.
3. Řádek: `Account` `Accounts receivable`, potom zákazník. Částka: vracená suma.
4. `Create`.

Zůstatek zákazníka se vrátí na nulu. Částku zadejte jako kladné číslo. Pokud vracená částka patří k jedné faktuře, vyberte ji v poli `Invoice`, jinak tam nechte `Automatic`.

::: warning Platba jen přesouvá peníze
Platba vracející peníze na účet `Accounts receivable` nesníží vaše výnosy ani daň a nevrátí zboží na sklad. To dělá dobropis. Pokud máte zákazníkovi vrátit peníze kvůli vrácenému zboží nebo příliš vysoké ceně, vystavte nejprve dobropis a teprve potom vyplaťte přeplatek, který jím vznikne.
:::

## Vrácení peněz za prodej za hotové

Prodej zaznamenaný příjmem bez faktury nikdy neprošel účtem `Accounts receivable`, takže dobropis nemá co snížit. Stornujte prodej tak, jak byl zaznamenán: příjmem se zápornými čísly.

1. Otevřete původní příjem a klikněte na `Clone`, nebo začněte `New Receipt`.
2. Ponechte jeden řádek pro každou věc, za kterou vracíte peníze, se stejným údajem v poli `Item` nebo `Account` a se stejným údajem v poli `Tax Code` jako při prodeji.
3. U zboží, které se vrací, zadejte záporné `Qty`. Pokud sloupec `Qty` chybí, zaškrtněte `Column` → `Qty`. U slevy, při které se nic nevrací, nechte `Qty` prázdné a částku zadejte jako záporné číslo.
4. `Create`. Příjem má záporný součet: peníze odcházejí z bankovního účtu a výnosy i daň se sníží.

::: warning Peníze za prodej položek nevracejte platbou
Skladová položka na platbě znamená, že ji kupujete. S vrácením peněz zadaným tímto způsobem se zachází jako s nákupem: nestornuje prodej ani jeho náklady a změní průměrnou cenu položky. S příjmem se záporným množstvím se zachází jako s prodejem naruby. Zboží se vrátí na účet `Inventory on hand` a náklady na prodané zboží se odúčtují.
:::

Pokud je kupující, který platil hotově, veden také jako zákazník a má raději přeplatek na svém účtu než vrácené peníze, můžete místo toho vystavit dobropis.

## Co kdy použít

| Situace | Co udělat |
|---|---|
| Na faktuře je chyba a faktura ještě nebyla odeslána | Upravte fakturu |
| Faktura byla odeslána a její část je třeba stornovat | Dobropis na tuto část |
| Faktura byla odeslána a je celá špatně | Dobropis na celou částku a potom nová správná faktura |
| Vracejí se peníze za prodej za hotové bez faktury | Záporný příjem. Viz [Vrácení peněz za prodej za hotové](#refunding-a-cash-sale) |
| Zákazník omylem zaplatil příliš mnoho | Žádný dobropis. Přeplatek už je evidován ve prospěch zákazníka. Vraťte ho platbou, nebo ho nechte na další fakturu |
| Zákazník nikdy nezaplatí | Dobropis, pokud vám daňové předpisy umožňují nárokovat daň zpět; jinak [účetní zápis](/accountants/journal-entries/) odpisu nedobytné pohledávky |

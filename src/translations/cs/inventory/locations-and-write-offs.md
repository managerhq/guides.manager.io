---
title: "Místa skladování, převody a odpisy"
description: "Sledujte zásoby na více místech, přesouvejte je mezi nimi a zaznamenávejte zásoby, které se ztratily, poškodily nebo spotřebovaly."
sourceHash: "83c1ffe0bb75"
---
## Místa skladování

Pokud máte zásoby na více místech, například ve skladu a v prodejně, ve dvou skladech nebo v dodávce, Manager umí sledovat množství na skladě v každém z nich.

### Nastavení míst

Přejděte na `Settings` → `Inventory Locations`. Vždy existuje jedno vestavěné místo, výchozí, které můžete přejmenovat. Další přidáte kliknutím na `New Inventory Location`. Každé má pole `Name` a nepovinné pole `Code`.

Když přidáte první místa, je všechno, co už máte, ve výchozím místě. Spočítejte, co kde je, a pak to přesuňte pomocí [převodů zásob](#inventory-transfers).

Když některé místo přestanete používat, upravte ho a zaškrtněte `Inactive`. Zmizí ze seznamů a jeho historie zůstane.

### Jak je používat

Jakmile máte více než jedno místo, doklady, které zbožím fyzicky pohybují, se ptají kde:

| Doklad | Pole |
|---|---|
| Příjemka | `To` |
| Dodací list | `From` |
| Prodejní faktura s volbou `Also acts as delivery note` | `Inventory Location` |
| Nákupní faktura s volbou `Also acts as goods receipt` | `Inventory Location` |
| Příjem, platba nebo nárok na výdaje se skladovou položkou | `Inventory Location` |
| Odpis zásob, výrobní příkaz | `Inventory Location` |

Pokud pole necháte prázdné, použije se výchozí místo.

### Zobrazení množství podle místa

- Klikněte na kartě `Inventory Items` na hodnotu ve sloupci `Qty on hand` u položky.
- `Reports` → `Inventory Quantity by Location`.

Místa se týkají jen sloupce `Qty on hand`. Vlastnictví a náklady se sledují za položku jako celek: průměrné náklady jsou stejné, ať je položka kdekoli.

## Převody zásob

Převod přesune zásoby z jednoho místa na jiné. Nemění, kolik vlastníte ani jakou to má hodnotu, a vašich účtů se nedotkne.

Zapněte kartu `Inventory Transfers` pomocí tlačítka `Customize`. Klikněte na `New Inventory Transfer`.

| Pole | Co zadat |
|---|---|
| `Date` | Kdy se zboží přesunulo |
| `Reference` | Nepovinné |
| `From` | Místo, které zboží opustilo |
| `To` | Místo, kam zboží přišlo |
| Řádky | `Item`, `Qty` |

`Qty on hand` se na jednom místě sníží a na druhém zvýší. Celkový součet se nezmění.

Převod přesouvá všechno, co na místě fyzicky je, ať to ještě vlastníte, nebo jste to už vyfakturovali zákazníkovi.

## Odpisy zásob

Odpis odstraní zásoby, které ubyly z jiného důvodu než prodejem:

- poškozené, prošlé nebo ukradené zboží,
- manko zjištěné při inventuře,
- zboží, které spotřebovala sama firma nebo které se rozdalo jako vzorky.

Zapněte kartu `Inventory Write-offs`. Klikněte na `New Write-off`.

| Pole | Co zadat |
|---|---|
| `Date` | Kdy ke ztrátě došlo nebo kdy byla zjištěna |
| `Reference` | Nepovinné |
| `Inventory Location` | Kde zásoby byly |
| `Description` | Důvod |
| Řádky | `Inventory Item`, `Qty` |
| `Account` | Nákladový účet, na který se náklady zaúčtují. U běžných ztrát ponechte výchozí |
| `Tax Code` | Pokud vaše daňové předpisy vyžadují daň ze zboží odebraného pro vlastní potřebu |
| `Project`, `Division` | Pokud je používáte |

### Co odpis udělá

`Qty on hand` a `Qty owned` se sníží. Náklady položek, v jejich jednotkových nákladech k tomuto datu, odejdou z účtu `Inventory on hand`.

Odpis 3 kusů s jednotkovými náklady 6.00:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Odpis Zásob | 18.00 | |
| Skladové zásoby | | 18.00 |

### Volba jiného účtu

| Situace | Účet |
|---|---|
| Rozdané vzorky | Nákladový účet pro marketing |
| Zboží spotřebované v kanceláři | Příslušný nákladový účet |
| Zásoby, ze kterých se stalo vybavení firmy | `Fixed assets, at cost`, potom daný majetek |
| Zboží, které si vzal majitel | `Capital Accounts` → majitel, jako výběr vlastníka |

## Zásoby, které najdete: zaúčtování přebytku

Někdy máte víc, než uvádějí vaše záznamy: inventura najde kusy navíc, dodavatel dodal víc, než vyfakturoval, nebo se znovu objeví zboží, které jste odepsali. Žádná karta pro přebytky neexistuje. Použijte účetní zápis.

1. `Journal Entries` → `New Journal Entry`.
2. Zaškrtněte `Column` → `Item` a `Column` → `Qty`.
3. Na prvním řádku vyberte skladovou položku. Účet se změní na `Inventory on hand`. Do pole `Qty` zadejte nalezené množství a do pole `Debit`, tedy na stranu Má dáti, hodnotu těchto kusů.
4. Na druhém řádku zaúčtujte stejnou částku na stranu Dal účtu, který používáte pro úpravy zásob. Obvykle se volí účet, na který jdou vaše odpisy, aby se přebytky a manka z inventur započítávaly na jednom místě.

Manager hodnotu za vás nespočítá. Volíte ji vy:

| Situace | Jakou hodnotu použít |
|---|---|
| Kusy navíc nalezené při inventuře | Množství × aktuální `Average cost` položky. Průměr zůstane stejný |
| Dříve odepsané zboží, které se objevilo | Částku původního odpisu, aby se přesně stornoval |
| Položka, která se dlouho nenakupovala | Množství × aktuální cena dodavatele, pokud to vaše účetní předpisy dovolují |

Zaúčtování přebytku 2 lamp při průměrných nákladech 196.06:

| Účet | Má dáti | Dal |
|---|--:|--:|
| Skladové zásoby (Stolní lampa, Množství 2) | 392.12 | |
| Odpis Zásob | | 392.12 |

Jedním účetním zápisem lze zaúčtovat přebytek několika položek: pro každou přidejte řádek na straně Má dáti a jeden řádek na straně Dal na celkovou částku.

## Inventury

Zásoby pravidelně počítejte: přinejmenším na konci roku.

1. Přidejte do seznamu `Inventory Items` sloupec `Qty on hand` a klikněte na `Copy to clipboard`, abyste ho mohli vložit do tabulkového procesoru jako inventurní soupis.
2. Spočítejte zásoby.
3. U každé položky, kde je spočítané množství **nižší** než údaj v Manageru, zadejte odpis na rozdíl.
4. U každé položky, kde je spočítané množství **vyšší**, nejdřív zjistěte proč. Obvykle nebyl zadán nákup nebo příjemka, nebo byl prodej zadán dvakrát. Opravte to. Pokud žádnou příčinu nenajdete, zaúčtujte přebytek. Viz [Zásoby, které najdete: zaúčtování přebytku](#stock-you-find-writing-on).
5. Spusťte `Inventory Cost Correction`.

Chcete-li zadat mnoho řádků odpisu najednou, použijte `Batch Create`. Viz [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/).

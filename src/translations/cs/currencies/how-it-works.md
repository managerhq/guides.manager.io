---
title: "Jak funguje práce s více měnami"
description: "Principy, na kterých v Manageru stojí cizí měny, a faktura v eurech, se kterou můžete experimentovat."
sourceHash: "e65e509fb28f"
---
Pokud pracujete vždy jen s jednou měnou, tuto část přeskočte. Pokud máte bankovní účet v jiné měně nebo zákazníky či dodavatele, kteří v jiné měně fakturují a platí, čtěte dál.

## Tři principy

### 1. Jedna základní měna

Vaše účetnictví se vede v jedné měně, ve vaší **základní měně**. V ní je každá sestava. Každá částka v jiné měně se pro účetnictví přepočítá na základní měnu.

### 2. Zůstatky, které existují v cizí měně

Některé věci mají zůstatek, který je ve skutečnosti v jiné měně: na eurovém bankovním účtu jsou eura a zákazník, kterému fakturujete v eurech, vám dluží eura. Manager vede **částku v cizí měně** a její **hodnotu v základní měně** vedle sebe.

V cizí měně mohou být:

- bankovní a hotovostní účty
- zákazníci
- dodavatelé
- zaměstnanci
- speciální účty

Všechno ostatní je vždy v základní měně: vaše výnosové a nákladové účty, zásoby, dlouhodobý majetek, kapitálové účty a ostatní rozvahové účty.

### 3. Kurzy se mění, a tím se mění hodnoty

Euro, které vám někdo dluží, má každý den hodnotu jiného počtu dolarů. Proto:

- Když transakce proběhne, přepočítá se **kurzem toho dne** a její hodnota v základní měně je tím pevně daná.
- Když se díváte na sestavu, každý dosud otevřený zůstatek v cizí měně se zobrazí v **posledním kurzu platném k datu sestavy nebo dříve**.
- Rozdíl je **kurzový zisk nebo ztráta**.

Toto přecenění provádí Manager sám, pokaždé když se sestava otevře. Vy ho nikdy neúčtujete.

## Vyzkoušejte si to

Vaše účetnictví je v amerických dolarech. Zákazníkovi fakturujete 1,000 eur. Příklad začíná se dvěma kurzy: v den, kdy fakturujete, a v den, kdy dostanete zaplaceno. Pohybujte jimi.

Potom tlačítkem „+ Přidat“ v horní části příkladu přidejte mezi ně sestavu ke konci měsíce a po ní fakturu, která zůstane neuhrazená.

<div data-widget="currency"></div>

Co vyzkoušet:

- Nastavte oba kurzy stejně. Žádný zisk ani ztráta.
- Zvyšte kurz při platbě. Z eur se stane víc dolarů, než kolik jste zaznamenali jako tržby: zisk.
- S přidanou sestavou ke konci měsíce zvyšte kurz ke konci ledna. Dluh má hodnotu více dolarů: zisk se objeví v lednu, přestože ještě nic nebylo zaplaceno. To je **nerealizovaný** zisk.
- Změňte znovu kurz při platbě. Jakmile zákazník zaplatí, je zisk pevně dán tím, co skutečně přišlo. To je **realizovaný** zisk.
- S přidanou neuhrazenou fakturou zrušte zaškrtnutí u `The customer pays in February`. Dluh zůstane otevřený a dál se přeceňuje.

## Stejný příklad v číslech

| Datum | Událost | Kurz (1 EUR =) | V účetnictví |
|---|---|--:|---|
| 10. ledna | Faktura na 1,000 EUR | 1.10 USD | Pohledávka a tržby 1,100 USD |
| 31. ledna | Konec měsíce | 1.12 USD | Pohledávka vykázána v hodnotě 1,120 USD. Lednový zisk: 20 |
| 15. února | Zákazník zaplatí; vaše banka částku převede na 1,150 USD | 1.15 USD | Banka se zvýší o 1,150 USD. Pohledávka je vyrovnána. Únorový zisk: 30 |

Celkový zisk: 50, tedy 1,150 přijatých minus 1,100 zaznamenaných jako tržby.

## Kdo určuje měnu dokladu

Na většině dokladů měnu nevybíráte. Vyplývá z toho, pro koho nebo pro co doklad je.

| Doklad | Jeho měna je měnou |
|---|---|
| Prodejní nabídka, objednávka, faktura; dobropis | Zákazníka |
| Nákupní nabídka, objednávka, faktura; vrubopis | Dodavatele |
| Příjem, platba | Bankovního nebo hotovostního účtu |
| Výplatní páska | Zaměstnance |
| Účetní zápis, nárok na výdaje | Vyberete ji ve formuláři |

Chcete-li tedy někomu fakturovat v eurech, udělejte z něj eurového zákazníka.

## Kam jdou zisky a ztráty

Na jediný účet ve výkazu zisku a ztráty: `Foreign exchange gains (losses)`. Manager ho přidá, když vytvoříte svou první cizí měnu.

## Co musíte udělat

1. Nastavte základní měnu a přidejte cizí měny. Viz [Nastavení měn](/currencies/setup/).
2. Pravidelně zadávejte kurzy: přinejmenším ke každému konci měsíce a konci roku.
3. U bankovních účtů, zákazníků a dodavatelů vyznačte jejich měnu.
4. Transakce zadávejte jako obvykle. Viz [Transakce v cizí měně](/currencies/transactions/).

Jak rozumět číslům kurzových zisků a ztrát, popisuje průvodce [Kurzové zisky a ztráty](/currencies/gains-and-losses/).

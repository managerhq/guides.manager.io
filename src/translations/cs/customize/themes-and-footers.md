---
title: "Témata a patičky"
description: "Změňte vzhled faktur a dalších dokladů a přidejte dolů text, například bankovní spojení a obchodní podmínky."
sourceHash: "6bffc3093548"
---
Vzhled tištěného dokladu určují tři věci:

| Co | Určuje | Náročnost |
|---|---|---|
| Podrobnosti o firmě | Váš název, adresu a logo nahoře | Minuta |
| Patičky | Text dole: platební údaje, podmínky, poznámky | Pár minut |
| Témata | Celé rozvržení | Větší. Vyžaduje HTML, nebo pomoc |

Většině firem stačí první dvě.

## Podrobnosti o firmě

`Settings` → `Business Details`. Zadejte svůj název a adresu a do pole `Image` přidejte své logo. Objeví se na každém dokladu.

## Patičky

Patička je blok textu vytištěný v dolní části dokladu. Typické patičky:

- Údaje o bankovním účtu pro platbu
- Platební podmínky a pravidla pro úroky z prodlení
- Poděkování
- Právní text, který vaše země na fakturách vyžaduje

### Vytvoření patičky

1. Přejděte do `Settings` → `Footers`.
2. Zvolte druh dokladu: prodejní faktury, prodejní nabídky, nákupní objednávky, výplatní pásky a tak dále. Každý druh má svůj vlastní seznam.
3. Klikněte na `New Footer`.
4. Vyplňte `Name` pro vlastní orientaci a `Content`.

`Content` může být prostý text nebo HTML. Formulář uvádí slučovací značky, které můžete vložit: zástupné symboly, které se při tisku nahradí hodnotami z dokladu.

Prostý text si zachová zalomení řádků. HTML vám dává kontrolu nad vzhledem:

| Chcete | Obsah |
|---|---|
| Podmínky malým šedým písmem | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Prázdný rámeček pro podpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Patičku použijte pro text, který je na každém dokladu stejný, například bankovní spojení a podmínky. Pro něco, co se doklad od dokladu mění, použijte [vlastní pole](/customize/custom-fields/). Formátovaný text vkládejte do patičky, ne do popisu ani do textového vlastního pole: ty se tisknou tak, jak jsou napsány, takže se v nich HTML zobrazí jako kód.

### Použití patičky

Na dokladu ji vyberte v poli `Footers`. Můžete jich vybrat víc: vytisknou se jedna za druhou.


Chcete-li mít patičku na každém novém dokladu daného druhu, nastavte ji ve `Form Defaults` na kartě: otevřete `Sales Invoices`, klikněte na `Form Defaults`, vyberte patičku a klikněte na `Update`.

### Obrázky v patičkách

Chcete-li vložit obrázek, například podpis nebo platební QR kód, musí být vložen přímo do HTML patičky jako značka `<img>` v kódování Base64.

## Nadpisy

Každý typ dokladu má zaškrtávací políčko `Custom title`. Zaškrtněte je, chcete-li nahradit výchozí nadpis: „Daňový doklad“ místo „Faktura“, „Pro forma“ u nabídky.

## Témata

Téma nahrazuje standardní rozvržení dokladů vaším vlastním návrhem.

### Získání hotového tématu

Otevřete `Extensions` v horní liště a vyhledejte rozšíření s tématy. Nabízí návrhy, které můžete nainstalovat, aniž byste cokoli psali. Viz [Rozšíření](/customize/extensions/).

### Vytvoření vlastního tématu

1. Přejděte do `Settings` → `Themes` a klikněte na `New Theme`.
2. Vyplňte `Name`.
3. Pole `Template` obsahuje návrh. Nové téma začíná funkční kostrou.

Téma je úplná stránka HTML s vlastními styly a skriptem. Když se doklad zobrazuje, stránka načte jeho data a rozvrhne je. Komentáře v kostře popisují data a doporučují předat kostru asistentovi s umělou inteligencí spolu s popisem návrhu, který chcete, což je praktický způsob, jak získat téma, aniž byste se učili HTML.

Témata ze starších verzí, napsaná v šablonovacím jazyce Liquid (poznáte je podle značek jako `{{ business.name }}`), stále fungují, ale nová témata by měla používat současný formát.

### Použití tématu

- Na jednom dokladu: zaškrtněte `Custom theme` a téma vyberte.
- Na každém novém dokladu určitého druhu: nastavte je ve `Form Defaults` na příslušné kartě.

Téma nemá vlastní náhled. Nechte si doklad, který téma používá, otevřený na druhé kartě prohlížeče a po každé změně jej obnovte.

## Co se na dokladu zobrazuje

Mnoho věcí na tištěném dokladu neřídí téma, ale zaškrtávací políčka přímo na dokladu:

| Zaškrtávací políčko | Účinek |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zobrazí tyto sloupce |
| `Show tax amount column` | Zobrazí daň u každého řádku |
| `Show item images` | Zobrazí na každém řádku obrázek položky |
| `Hide` → `Due date`, `Balance due` | Tyto údaje vynechá |
| `Total amount in base currency` | Přidá na faktury v cizí měně celkovou částku ve vaší vlastní měně |
| `Hide item name on printed documents` (u položky) | Vytiskne jen kód položky |

Ty, které chcete vždy, nastavte ve `Form Defaults`.

Formáty data a čísel se přebírají ze `Settings` → `Date & Number Format`.

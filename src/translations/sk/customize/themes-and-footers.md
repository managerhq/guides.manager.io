---
title: "Témy a päty"
description: "Zmeňte vzhľad faktúr a iných dokladov a pridajte do ich dolnej časti text, napríklad bankové údaje a podmienky."
sourceHash: "6bffc3093548"
---
Vzhľad vytlačeného dokladu určujú tri veci:

| Čo | Čo určuje | Náročnosť |
|---|---|---|
| Podrobnosti o firme | Váš názov, adresa a logo v hornej časti | Minúta |
| Päty | Text v dolnej časti: platobné údaje, podmienky, poznámky | Niekoľko minút |
| Témy | Celé rozloženie | Viac. Vyžaduje HTML alebo pomoc |

Väčšine firiem stačia prvé dve.

## Podrobnosti o firme

`Settings` → `Business Details`. Zadajte svoj názov a adresu a do poľa `Image` pridajte logo. Zobrazia sa na každom doklade.

## Päty

Päta je blok textu vytlačený v dolnej časti dokladu. Typické päty:

- Údaje o bankovom účte na úhradu
- Platobné podmienky a pravidlá pre poplatky z omeškania
- Poďakovanie
- Právny text, ktorý vaša krajina vyžaduje na faktúrach

### Vytvorenie päty

1. Prejdite na `Settings` → `Footers`.
2. Vyberte druh dokladu: predajné faktúry, predajné ponuky, nákupné objednávky, výplatné pásky a podobne. Každý druh má vlastný zoznam.
3. Kliknite na `New Footer`.
4. Do poľa `Name` zadajte názov pre vlastnú orientáciu a vyplňte pole `Content`.

Pole `Content` môže obsahovať obyčajný text alebo HTML. Formulár uvádza zlučovacie značky, ktoré môžete vložiť: zástupné znaky, ktoré sa pri tlači nahradia hodnotami z dokladu.

Obyčajný text si zachová zalomenia riadkov. HTML vám dáva kontrolu nad vzhľadom:

| Chcete | Obsah |
|---|---|
| Podmienky malým sivým písmom | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Prázdny rámček na podpis | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Pätu používajte na text, ktorý je na každom doklade rovnaký, napríklad bankové údaje a podmienky. Na niečo, čo sa mení od dokladu k dokladu, použite [vlastné pole](/customize/custom-fields/). Formátovaný text vkladajte do päty, nie do popisu ani do textového vlastného poľa: tie sa tlačia tak, ako sú napísané, takže HTML sa v nich zobrazí ako kód.

### Použitie päty

Na doklade ju vyberte v poli `Footers`. Môžete ich vybrať aj viac: vytlačia sa jedna za druhou.


Ak chcete mať pätu na každom novom doklade daného druhu, nastavte ju cez `Form Defaults` na karte: otvorte `Sales Invoices`, kliknite na `Form Defaults`, vyberte pätu a kliknite na `Update`.

### Obrázky v pätách

Ak chcete vložiť obrázok, napríklad podpis alebo platobný QR kód, musí byť vložený priamo do HTML päty ako značka `<img>` s obsahom v kódovaní Base64.

## Názvy

Každý druh dokladu má zaškrtávacie políčko `Custom title`. Zaškrtnite ho, ak chcete nahradiť predvolený nadpis: „Daňový doklad“ namiesto „Faktúra“, „Pro forma“ pri ponuke.

## Témy

Téma nahrádza štandardné rozloženie dokladov vaším vlastným návrhom.

### Získanie hotovej témy

Otvorte `Extensions` na hornej lište a vyhľadajte rozšírenie s témami. Ponúka návrhy, ktoré môžete nainštalovať bez toho, aby ste čokoľvek písali. Pozrite [Rozšírenia](/customize/extensions/).

### Vytvorenie vlastnej témy

1. Prejdite na `Settings` → `Themes` a kliknite na `New Theme`.
2. Vyplňte pole `Name`.
3. Pole `Template` obsahuje návrh. Nová téma začína s funkčnou kostrou.

Téma je úplná HTML stránka s vlastnými štýlmi a skriptom. Keď sa doklad zobrazuje, stránka načíta jeho údaje a rozloží ich. Komentáre v kostre opisujú údaje a odporúčajú odovzdať kostru asistentovi s umelou inteligenciou spolu s opisom vzhľadu, ktorý chcete, čo je praktický spôsob, ako získať tému bez učenia sa HTML.

Témy zo starších verzií, napísané v šablónovom jazyku Liquid (spoznáte ich podľa značiek ako `{{ business.name }}`), stále fungujú, ale nové témy by mali používať súčasný formát.

### Použitie témy

- Na jednom doklade: zaškrtnite `Custom theme` a vyberte ju.
- Na každom novom doklade daného druhu: nastavte ju cez `Form Defaults` na príslušnej karte.

Téma nemá vlastný náhľad. Nechajte si doklad, ktorý tému používa, otvorený na druhej karte prehliadača a po každej zmene ho obnovte.

## Čo sa na doklade zobrazí

Mnoho vecí na vytlačenom doklade neurčuje téma, ale zaškrtávacie políčka na samotnom doklade:

| Zaškrtávacie políčko | Účinok |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Zobrazí tieto stĺpce |
| `Show tax amount column` | Zobrazí daň za každý riadok |
| `Show item images` | Zobrazí na každom riadku obrázok položky |
| `Hide` → `Due date`, `Balance due` | Tieto údaje vynechá |
| `Total amount in base currency` | Na faktúrach v cudzej mene pridá celkovú sumu vo vašej vlastnej mene |
| `Hide item name on printed documents` (pri položke) | Vytlačí len kód položky |

Tie, ktoré chcete vždy, nastavte cez `Form Defaults`.

Formáty dátumu a čísel sa preberajú z časti `Settings` → `Date & Number Format`.

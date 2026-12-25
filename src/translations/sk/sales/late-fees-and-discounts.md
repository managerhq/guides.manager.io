---
title: "Poplatky za oneskorenú platbu a zľavy za skorú platbu"
description: "Účtujte poplatky zákazníkom, ktorí platia neskoro, a odmeňte tých, ktorí platia skôr."
sourceHash: "6f0ed76f5a3a"
---
## Poplatky za oneskorenú platbu

Poplatok za oneskorenú platbu je suma účtovaná navyše k faktúre po splatnosti. V Manageri je to samostatný malý doklad, ktorý zvyšuje sumu, ktorú zákazník na danej faktúre dlhuje.

### Nastavenie

1. Kartu `Late Payment Fees` zapnite cez `Customize`.
2. Na každej faktúre, pri ktorej sa majú poplatky účtovať, zaškrtnite `Late payment fees` a zadajte mesačné percento. Ak to chcete mať na každej novej faktúre, nastavte to v časti `Form Defaults` pre predajné faktúry.

### Účtovanie poplatkov

Manager nepridáva poplatky potichu. Vypočíta, ktoré sú splatné, a opýta sa vás.

1. Otvorte kartu `Late Payment Fees`. Ak sú nejaké poplatky splatné, Manager zobrazí oznámenie s počtom čakajúcich.
2. Otvorte zoznam čakajúcich. Každý riadok je faktúra po splatnosti s poplatkom, ktorý Manager vypočítal.
3. Zaškrtnite tie, ktoré chcete účtovať, a kliknite na `New Late Payment Fee`.

Ako sa poplatok počíta:

- Prvý poplatok je splatný deň po dátume splatnosti faktúry.
- Každý ďalší poplatok je splatný mesiac po predchádzajúcom.
- Suma je splatný zostatok faktúry v danom čase vynásobený mesačným percentom.

::: example Poplatky sa nabaľujú
Faktúra na 100.00 má poplatok 1.5 % mesačne. Deň po splatnosti Manager navrhne poplatok 1.50 a splatný zostatok stúpne na 101.50. O mesiac je faktúra stále nezaplatená, takže ďalší poplatok je 1.5 % zo 101.50, čo je 1.52. Každý poplatok sa počíta z dlžnej sumy vrátane predchádzajúcich poplatkov.
:::

Podrobnosti, ktoré sa oplatí poznať:

- **Na jednu faktúru vždy len jeden poplatok naraz.** Ak je faktúra niekoľko mesiacov po splatnosti, zoznam čakajúcich ukazuje len jej najbližší poplatok. Vytvorte ho a zoznam ukáže nasledujúci. Opakujte, kým nič nečaká. Je to potrebné, lebo každý poplatok závisí od predchádzajúceho.
- **Krátke mesiace.** „O mesiac neskôr“ sa drží kalendára. Po poplatku s dátumom 31. októbra nasleduje 30. november a potom 30. december.
- **Lehota sa počíta od posledného poplatku na faktúre**, vrátane toho, ktorý ste zadali ručne. Ručne zadaný poplatok s dnešným dátumom posunie ďalší automatický poplatok na mesiac odo dneška.
- **Zaplatená faktúra už nič ďalšie nevyvolá.** Poplatky sa zastavia, keď splatný zostatok klesne na nulu.
- Faktúra označená ako `Closed invoice` už poplatky nevytvára.

::: tip Dohoda na nižšej sume
Ak sa dohodnete na nižšom poplatku, aby bola stará faktúra zaplatená, vymažte už účtované poplatky na karte `Late Payment Fees`, zadajte dohodnutú sumu ručne ako jeden poplatok a na faktúre zrušte zaškrtnutie `Late payment fees`, aby sa nenavrhovali ďalšie.
:::

Poplatok môžete zadať aj ručne: `New Late Payment Fee` a potom polia `Date`, `Customer`, `Sales Invoice` a `Amount`.

### Čo poplatok urobí

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky (zákazník, na danej faktúre) | 15.00 | |
| Poplatky za neskorú platbu (výnosy) | | 15.00 |

Splatný zostatok faktúry stúpne o poplatok. Výnosový účet `Late payment fees` pridá do vášho rozvrhu účtov Manager. Môžete ho premenovať alebo presunúť do inej skupiny cez `Settings` → `Chart of Accounts`.

## Zľavy za skorú platbu

Zľava za skorú platbu je ponuka: zaplaťte do určitého počtu dní a zaplatíte menej.

### Ponúknutie zľavy

Na faktúre zaškrtnite `Early payment discount`. Zadajte zľavu ako percento alebo sumu a počet dní do poľa `If paid within`.

Ponuka sa vytlačí na faktúre. Vo vašich účtoch sa zatiaľ nič nemení, pretože neviete, či ju zákazník využije.

Dni sa počítajú od dátumu vystavenia faktúry. Percento sa počíta z celkovej sumy faktúry vrátane dane.

Nie je to to isté ako stĺpec `Discount` v riadkoch. Zľava v riadku znižuje cenu pre každého a okamžite. Zľava za skorú platbu je podmienená a vzťahuje sa na celú faktúru.

### Keď ju zákazník využije

Zákazník zaplatí zníženú sumu včas. Zaznamenajte príjem na sumu, ktorú ste skutočne dostali.

Na faktúre teraz zostáva malý zostatok: zľava. Manager si všimne, že faktúra bola zaplatená v lehote na zľavu, a zaradí ju medzi čakajúce zľavy na karte `Credit Notes`. Otvorte zoznam čakajúcich, zaškrtnite faktúru a kliknite na `New Credit Note`. Dobropis vyrovná zvyšný zostatok a zníži vaše výnosy o zľavu.

Aby mal zákazník na zľavu nárok, musí do termínu zaplatiť všetko okrem zľavy. Menšia čiastočná platba nárok nezakladá.

::: example
Faktúra na 300.00 plus 10 % daň má spolu 330.00 a ponúka 5 % pri zaplatení do 10 dní. Zľava je 16.50.

Zákazník zaplatí 313.50 na 8. deň. K faktúre zaznamenáte príjem 313.50, takže zostáva 16.50 na úhradu. Manager zaradí faktúru medzi čakajúce zľavy. `New Credit Note` vytvorí toto:

| Účet | Debet | Kredit |
|---|--:|--:|
| Predaj | 15.00 | |
| Splatná daň | 1.50 | |
| Pohľadávky (zákazník, na danej faktúre) | | 16.50 |

Faktúra je teraz v stave `Paid in full`.
:::

Dobropis má dátum dňa, keď ho vytvoríte. Používa rovnaké účty a daňové kódy ako riadky faktúry a zľavu medzi ne pomerne rozdelí, takže klesnú výnosy aj daň.

::: warning Daň zo zľavy
Vo väčšine krajín zľava za skorú platbu znižuje základ dane, a presne to dobropis robí. V niektorých však zostáva daň splatná z plnej ceny. Ak sa to týka vás, upravte dobropis a odstráňte z jeho riadkov daňový kód, aby celá zľava znížila výnosy. Opýtajte sa svojho účtovníka, ktoré pravidlo platí.
:::

### Keď zákazník zaplatí neskoro

Dlhuje plnú sumu. Ak aj tak zaplatil zníženú sumu, faktúra zostane čiastočne nezaplatená. Rozdiel vymáhajte alebo naň ručne vystavte dobropis.

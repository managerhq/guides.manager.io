---
title: "Oceňovanie zásob"
description: "Ako Manager zisťuje, koľko vás stál tovar, ktorý ste predali. Priemerná obstarávacia cena, jednotkové obstarávacie ceny a oprava obstarávacej ceny zásob, ktorú musíte spúšťať."
sourceHash: "88594c6d35e8"
---
Keď predáte položku, Manager potrebuje vedieť, koľko vás stála, aby mohol ukázať zisk. Ak ste tú istú položku v priebehu času kupovali za rôzne ceny, ktorá cena platí?

## Priemerná obstarávacia cena

Manager používa **kĺzavý vážený priemer**. Všetky kusy jednej položky sa považujú za jeden celok. Každý nákup pridá do tohto celku svoje množstvo a svoju obstarávaciu cenu. Obstarávacia cena jedného kusu je celková obstarávacia cena celku vydelená jeho množstvom. Každý predaj z neho odoberá kusy v tejto priemernej cene.

::: example
Kúpite 10 kusov po 5.00 a potom 10 kusov po 7.00. Máte 20 kusov, ktoré stáli 120.00, takže priemer je 6.00. Predáte 8 kusov: ich obstarávacia cena je 48.00. Stále máte 12 kusov po 6.00 v hodnote 72.00.
:::

Vyskúšajte si to. Nakupujte za rôzne ceny, predávajte a sledujte priemer.

<div data-widget="average-cost"></div>

Čo si treba všimnúť:

- Nákup za novú cenu posunie priemer pre všetko, čo je na sklade.
- Predaj priemer neposunie.
- Predajná cena nemá s obstarávacou cenou nič spoločné.

## Kde Manager uchováva obstarávaciu cenu: jednotkové obstarávacie ceny

Manager uchováva obstarávaciu cenu za jednotku každej položky ako zoznam s dátumami v časti `Settings` → `Inventory Unit Costs`. Každý záznam má `Date`, `Inventory Item` a `Unit cost` vo vašej domácej mene.

Keď položku predáte, odpíšete alebo použijete vo výrobe, Manager vyhľadá jej jednotkovú obstarávaciu cenu **k dátumu transakcie alebo pred ním** a použije tú najnovšiu. Záznam platí dovtedy, kým ho nenahradí záznam s neskorším dátumom.

| Ak | Potom |
|---|---|
| Položka má jednotkovú obstarávaciu cenu k dátumu predaja alebo pred ním | Náklady na predaj = množstvo × táto jednotková obstarávacia cena |
| Položka nemá vôbec žiadnu jednotkovú obstarávaciu cenu | Náklady na predaj = nula. Množstvá sa aj tak menia. Váš zisk je nadhodnotený, kým to neopravíte |

## Oprava obstarávacej ceny zásob

Jednotkové obstarávacie ceny sa **neaktualizujú** automaticky pri každom nákupe. Aktualizujete ich spustením funkcie `Inventory Cost Correction`.

Prejde každý nákup, predaj, odpis a výrobný príkaz každej položky v poradí podľa dátumu, v každom bode vypočíta kĺzavý priemer a výsledok porovná s jednotkovými obstarávacími cenami, ktoré máte. Potom vám ukáže, čo navrhuje zmeniť.

### Ako ju spustiť

1. Prejdite na `Settings` → `Inventory Unit Costs` a kliknite na `Inventory Cost Correction`. Alebo na karte `Inventory Items` kliknite na `Recalculate` nad stĺpcom `Total cost`.
2. Manager vypíše jednotkové obstarávacie ceny, ktoré by vytvoril, aktualizoval alebo odstránil, položku po položke.
3. Tie, s ktorými súhlasíte, nechajte zaškrtnuté a kliknite na `Apply Changes`.

Vaše výkazy sa zmenia okamžite: náklady na predaj, zisk aj hodnota zásob používajú nové jednotkové obstarávacie ceny.

### Kedy ju spúšťať

- Predtým, ako sa pozriete na zisk za obdobie: aspoň raz mesačne.
- Po zadaní alebo oprave nákupov s dátumom v minulosti.
- Po zadaní výrobných príkazov.
- Na konci roka, pred uzamknutím obdobia.

### Prečo to nie je automatické

Zmena jedného nákupu môže zmeniť náklady na každý neskorší predaj tejto položky a obstarávaciu cenu všetkého, čo sa z nej vyrobilo. Keby sa to dialo potichu pri každom uložení dokladu, minulé údaje by sa menili bez varovania. Keď opravu spúšťate sami, máte pod kontrolou, kedy sa čísla zmenia.

Oprava rešpektuje [dátum uzamknutia](/accountants/lock-date/): jednotkové obstarávacie ceny v uzamknutom období zostávajú nedotknuté.

### Jednotkové obstarávacie ceny môžete zadať aj ručne

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Hodí sa to pri oceňovaní štandardnými cenami alebo na to, aby položka dostala prvú obstarávaciu cenu v deň, keď začínate.

## Ten istý príklad s dátumami

| Dátum | Doklad | Množstvo | Hodnota | Množstvo vo vlastníctve | Celkové náklady | Priemer |
|---|---|--:|--:|--:|--:|--:|
| 1. marca | Nákupná faktúra, 10 kusov po 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. marca | Nákupná faktúra, 10 kusov po 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. marca | Predajná faktúra, 8 kusov po 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` vytvorí pre položku jednu jednotkovú obstarávaciu cenu: 15. marca, 6.00. Predaj z 15. marca sa potom zaúčtuje takto:

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky | 96.00 | |
| Inventár - predaj | | 96.00 |
| Inventár - náklady | 48.00 | |
| Skladové zásoby | | 48.00 |

Kým opravu nespustíte, položka nemá jednotkovú obstarávaciu cenu a posledné dva riadky sú nulové.

## Čo vstupuje do obstarávacej ceny

| Doklad | Vplyv na obstarávaciu cenu |
|---|---|
| Nákupná faktúra, platba alebo nárok na výdavok s položkou | Pripočíta sumu riadka, prepočítanú na domácu menu výmenným kurzom dokladu, na účet `Inventory on hand` |
| `Freight-in` na nákupnej faktúre | Pripočíta prepravu, clo a podobné náklady k skladovým položkám na tejto faktúre, rozdelené v pomere k hodnote jednotlivých riadkov |
| Riadok nákupu s položkou a prázdnym poľom `Qty` | Pripočíta sumu k hodnote položky bez zmeny množstva. Pozrite [Prepravu fakturuje niekto iný](#freight-billed-by-someone-else) |
| Ťarchopis | Odpočíta vrátenú sumu |
| Výrobný príkaz | Obstarávacia cena dokončenej položky sú spotrebované materiály plus všetky ďalšie náklady, ktoré pridáte. Pozrite [Sety a výrobné príkazy](/inventory/kits-and-production/) |
| Počiatočný zostatok | Množstvo vo vlastníctve × priemerná obstarávacia cena, ktorú zadáte |

Daň, ktorú si môžete nárokovať späť, nie je súčasťou obstarávacej ceny.

### Príklad prepravných nákladov

Nákupná faktúra má dva riadky: položku A za 600 a položku B za 400. Preprava stojí 100. Zaškrtnite `Freight-in` a pridajte riadok so sumou 100.

- Obstarávacia cena položky A bude 600 + 60 = 660.
- Obstarávacia cena položky B bude 400 + 40 = 440.

### Prepravu fakturuje niekto iný

`Freight-in` funguje iba vtedy, keď je preprava na tej istej nákupnej faktúre ako tovar. Často to tak nie je: prepravná spoločnosť, colný deklarant alebo colný úrad vám fakturuje zvlášť, alebo im platíte na mieste.

Tieto náklady pripočítajte k položkám sami. Na nákupnej faktúre alebo platbe za prepravu:

1. Pridajte riadok a vyberte skladovú položku, ku ktorej náklad patrí.
2. Vymažte pole `Qty`, aby zostalo prázdne.
3. Náklad zadajte ako sumu a do popisu uveďte, o čo ide.

Suma sa pripočíta k hodnote položky na účte `Inventory on hand`. Množstvo sa nezmení, takže priemerná obstarávacia cena položky stúpne. Pre každú položku, ktorá sa na náklade podieľa, pridajte jeden riadok.

::: example
Od dodávateľa kúpite 100 kusov po 4.00. Kuriér vám za ich doručenie fakturuje 20.00. Na faktúre od kuriéra pridajte riadok s položkou, bez množstva a so sumou 20.00. Položka má teraz 100 kusov, ktoré stáli 420.00: priemer je 4.20.
:::

Rovnaký druh riadka funguje aj na faktúre od samotného dodávateľa namiesto `Freight-in`, keď sa náklad nemá deliť v pomere k hodnote. Ťažká a lacná položka si môže zaslúžiť väčší podiel na preprave ako ľahká a drahá. O rozdelení rozhodujete vy.

Oba doklady môžu mať rôzne dátumy. Dodatočný náklad sa počíta od dátumu dokladu za prepravu. Potom spustite `Inventory Cost Correction`.

## Kedy sa náklad vykáže

Náklady na predaj sa zaznamenajú k **dátumu faktúry** (alebo k dátumu príjmu, ak ide o predaj v hotovosti), nie k dátumu dodania. Výnos a náklad, ktorý k nemu patrí, sa dostanú do rovnakého obdobia.

## Aj počiatočný zostatok potrebuje jednotkovú obstarávaciu cenu

Počiatočný zostatok určuje množstvo a hodnotu, s ktorými začínate. Jednotkovú obstarávaciu cenu nevytvára. Po zadaní počiatočných zostatkov buď spustite `Inventory Cost Correction`, keď už máte nejaké transakcie, alebo každej položke pridajte jednotkovú obstarávaciu cenu s dátumom vášho začiatku, ktorá sa rovná jej počiatočnej priemernej obstarávacej cene.

## Pole Metóda oceňovania

Každá položka má pole `Valuation method` s možnosťami `First in, first out`, `Weighted average cost` a `Manual`. Zaznamenáva, ktorú metódu pre položku používate, a dá sa zobraziť ako stĺpec. `Inventory Cost Correction` počíta kĺzavý vážený priemer.

Výkaz `Inventory Costing Calculation Worksheet` dokáže oceniť vaše konečné zásoby k určitému dátumu buď metódou FIFO (prvý do skladu, prvý zo skladu), alebo váženým priemerom. Je to výpočtová pomôcka a vaše účty nemení.

## Pre účtovníkov

::: accountant
- Evidencia zásob je priebežná. Nákupy sa aktivujú na kontrolný účet zásob; náklady na predaj sa uvoľňujú k dátumu predaja v jednotkovej obstarávacej cene platnej k tomuto dátumu.
- Jednotková obstarávacia cena je časový rad v kmeňových údajoch, nie vrstva na úrovni transakcií. Zmena alebo odstránenie záznamu jednotkovej obstarávacej ceny nanovo ocení každý výdaj v období jeho platnosti.
- Oprava prechádza každú položku chronologicky, vedie priebežné množstvo a hodnotu, v každom dni s výdajmi nastaví jednotkovú obstarávaciu cenu na podiel hodnota ÷ množstvo a zlúči po sebe idúce rovnaké ceny. Výpočet opakuje, aby reťazce výrobných príkazov skonvergovali.
- Výdaje, ktoré by znížili množstvo pod nulu, sa ocenia až vtedy, keď neskoršie príjmy na sklad obnovia nezáporné množstvo.
- Pri zostavovaní výkazu sa pri každej položke s nulovým alebo záporným množstvom vo vlastníctve a so zostatkovou hodnotou táto hodnota presunie na účet `Negative inventory clearing`. Pozrite [Problémy so zásobami](/inventory/troubleshooting/).
- Výkaz `Inventory Value Summary` by mal súhlasiť s kontrolnými účtami zásob v súvahe.
:::

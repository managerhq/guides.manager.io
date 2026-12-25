---
title: "Ako funguje práca s viacerými menami"
description: "Princípy, na ktorých stoja cudzie meny v Manageri, a faktúra v eurách, s ktorou môžete experimentovať."
sourceHash: "e65e509fb28f"
---
Ak pracujete vždy len s jednou menou, túto časť preskočte. Ak máte bankový účet v inej mene alebo zákazníkov či dodávateľov, ktorí v inej mene fakturujú a platia, čítajte ďalej.

## Tri princípy

### 1. Jedna domáca mena

Vaše účtovníctvo sa vedie v jednej mene, vo vašej **domácej mene**. V nej je každý výkaz. Každá suma v inej mene sa pre účtovníctvo prepočíta na domácu menu.

### 2. Zostatky, ktoré žijú v cudzej mene

Niektoré veci majú zostatok, ktorý je v skutočnosti v inej mene: na bankovom účte v eurách sú eurá a zákazník, ktorému fakturujete v eurách, vám dlhuje eurá. Manager vedie **sumu v cudzej mene** a jej **hodnotu v domácej mene** vedľa seba.

V cudzej mene môžu byť:

- bankové a hotovostné účty
- zákazníci
- dodávatelia
- zamestnanci
- špeciálne účty

Všetko ostatné je vždy v domácej mene: vaše výnosové a nákladové účty, zásoby, dlhodobý majetok, kapitálové účty a ostatné súvahové účty.

### 3. Výmenné kurzy sa menia, takže sa menia aj hodnoty

Euro, ktoré vám niekto dlhuje, má každý deň hodnotu iného počtu dolárov. Preto:

- Keď transakcia nastane, prepočíta sa **kurzom toho dňa** a jej hodnota v domácej mene je tým daná.
- Keď si pozriete výkaz, každý ešte otvorený zostatok v cudzej mene sa zobrazí **posledným kurzom platným k dátumu výkazu alebo skôr**.
- Rozdiel je **kurzový zisk alebo strata**.

Manager toto precenenie robí sám, zakaždým, keď sa otvorí výkaz. Nikdy ho neúčtujete.

## Vyskúšajte si to

Vaše účtovníctvo je v amerických dolároch. Zákazníkovi fakturujete 1,000 eur. Príklad začína s dvoma výmennými kurzmi: v deň fakturácie a v deň, keď dostanete zaplatené. Pohýbte nimi.

Potom tlačidlom „+ Pridať“ v hornej časti príkladu pridajte medzi ne výkaz ku koncu mesiaca a po ňom faktúru, ktorá zostane neuhradená.

<div data-widget="currency"></div>

Čo vyskúšať:

- Nastavte oba kurzy rovnako. Žiadny zisk ani strata.
- Zvýšte kurz pri platbe. Z eur sa stane viac dolárov, než ste zaznamenali ako tržby: zisk.
- S pridaným výkazom ku koncu mesiaca zvýšte kurz ku koncu januára. Dlh má hodnotu viac dolárov: zisk sa objaví v januári, hoci nič nebolo zaplatené. To je **nerealizovaný** zisk.
- Znova zmeňte kurz pri platbe. Keď zákazník zaplatí, zisk je daný tým, čo skutočne prišlo. To je **realizovaný** zisk.
- S pridanou neuhradenou faktúrou zrušte zaškrtnutie pri `The customer pays in February`. Dlh zostáva otvorený a ďalej sa preceňuje.

## Ten istý príklad v číslach

| Dátum | Udalosť | Kurz (1 EUR =) | V účtovníctve |
|---|---|--:|---|
| 10. jan. | Faktúra na 1,000 EUR | 1.10 USD | Pohľadávka a tržby 1,100 USD |
| 31. jan. | Koniec mesiaca | 1.12 USD | Pohľadávka vykázaná v hodnote 1,120 USD. Januárový zisk: 20 |
| 15. feb. | Zákazník zaplatí; vaša banka sumu prepočíta na 1,150 USD | 1.15 USD | Banka stúpne o 1,150 USD. Pohľadávka je vyrovnaná. Februárový zisk: 30 |

Celkový zisk: 50, čo je 1,150 prijatých mínus 1,100 zaznamenaných ako tržby.

## Čo určuje menu dokladu

Na väčšine dokladov menu nevyberáte. Vyplýva z toho, pre koho alebo pre čo je doklad určený.

| Doklad | Jeho mena je menou |
|---|---|
| Predajná ponuka, objednávka, faktúra; dobropis | Zákazníka |
| Nákupná ponuka, objednávka, faktúra; ťarchopis | Dodávateľa |
| Príjem, platba | Bankového alebo hotovostného účtu |
| Výplatná páska | Zamestnanca |
| Účtovný zápis, nárok na výdavok | Vyberáte ju vo formulári |

Ak teda chcete niekomu fakturovať v eurách, urobte z neho zákazníka v eurách.

## Kam idú zisky a straty

Na jeden účet vo výkaze ziskov a strát: `Foreign exchange gains (losses)`. Manager ho pridá, keď vytvoríte svoju prvú cudziu menu.

## Čo musíte urobiť

1. Nastavte domácu menu a pridajte cudzie meny. Pozrite [Nastavenie mien](/currencies/setup/).
2. Pravidelne zadávajte výmenné kurzy: aspoň ku koncu každého mesiaca a ku koncu roka.
3. Pri bankových účtoch, zákazníkoch a dodávateľoch uveďte ich menu.
4. Transakcie zadávajte ako zvyčajne. Pozrite [Transakcie v cudzej mene](/currencies/transactions/).

Ako rozumieť sumám ziskov a strát, vysvetľuje návod [Kurzové zisky a straty](/currencies/gains-and-losses/).

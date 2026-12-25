---
title: "Množstvá, ktoré Manager sleduje"
navTitle: "Druhy množstiev"
description: "Množstvo na sklade, Množstvo vo vlastníctve, Množstvo na doručenie, Množstvo na prijatie, Rezervované množstvo a ďalšie. Čo každé z nich znamená, čo ho mení, a simulátor, na ktorom si to vyskúšate."
---
Väčšina skladových systémov vedie pre každú položku jedno číslo: koľko kusov je na sklade. Manager ich vedie niekoľko, pretože otázka „koľko toho máme?“ má viac ako jednu poctivú odpoveď.

Predstavte si, že ste včera vyfakturovali zákazníkovi 10 stoličiek a stoličky sú stále vo vašom sklade a čakajú na kuriéra. Koľko stoličiek máte? Desať ich tam stojí. Ani jedna nie je vaša. Manager ukazuje obe skutočnosti.

## Dve otázky

**Kto to vlastní?** Vlastníctvo sa mení **faktúrami**. Nákupnou faktúrou sa tovar stáva vaším. Predajnou faktúrou sa stáva zákazníkovým. Vlastníctvo je to, na čom záleží vášmu účtovníctvu: hodnota zásob vo vašej súvahe je hodnota toho, čo vlastníte.

**Kde to je?** Miesto sa mení **príjemkami a dodacími listami**. Príjemka ukladá tovar do vášho skladu. Dodací list ho z neho odoberá. Tieto doklady neobsahujú žiadne peniaze a vašich účtov sa nikdy nedotknú.

Z rozdielu medzi týmito dvoma otázkami vznikajú ďalšie dve čísla: tovar, ktorý vlastníte, ale ešte neprišiel, a tovar vo vašom sklade, ktorý už nie je váš.

## Stĺpce s množstvami

Na karte `Inventory Items` kliknite na `Edit columns`, aby ste ich zobrazili.

| Stĺpec | Význam | Ako sa počíta |
|---|---|---|
| `Qty on hand` | Fyzicky u vás | Prijatý tovar mínus dodaný tovar |
| `Qty to receive` | Tovar vám bol vyfakturovaný, ale ešte neprišiel | Nákupné faktúry mínus príjemky |
| `Qty to deliver` | Tovar ste vyfakturovali, ale ešte ste ho neodovzdali | Predajné faktúry mínus dodacie listy |
| `Qty owned` | Čo vám patrí | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Prisľúbené na predajných objednávkach, ktoré ešte nie sú vyfakturované ani dodané | Z predajných objednávok |
| `Qty available` | Čo by ste ešte mohli prisľúbiť novému zákazníkovi | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na nákupných objednávkach, ktoré ešte nie sú vyfakturované ani prijaté | Z nákupných objednávok |
| `Qty to be available` | Čo budete môcť predať, keď príde všetko, čo je na ceste | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Stav zásob, ktorý chcete udržiavať | Bod opätovnej objednávky nastavený pri položke |
| `Qty to order` | Koľko kúpiť, aby ste sa vrátili na požadovaný stav | `Qty desired` − `Qty to be available`, ak je výsledok väčší ako nula |

Vzorec, ktorý si treba zapamätať:

**Množstvo vo vlastníctve = Množstvo na sklade + Množstvo na prijatie − Množstvo na doručenie**

## Vyskúšajte si to

Zaznamenávajte doklady pre jednu položku a sledujte čísla.

Príklad sa začína štyrmi dokladmi a štyrmi množstvami, na ktorých záleží najviac. Kliknite na nákupnú faktúru, príjemku, predajnú faktúru a dodací list a potom ich vyskúšajte v inom poradí: dodajte skôr, ako vyfakturujete, alebo vyfakturujte skôr, ako tovar príde.

Keď vám to bude jasné, tlačidlom „+ Pridať“ v hornej časti príkladu pridajte faktúry, ktoré presúvajú zásoby v jednom kroku, potom objednávky a potom opätovné objednávanie.

<div data-widget="inventory-qty"></div>

## Čo ktorý doklad mení

`q` je množstvo v riadku. Pomlčka znamená bez zmeny.

| Doklad | Vo vlastníctve | Na sklade | Na prijatie | Na doručenie | Rezervované | Na objednávkach |
|---|---|---|---|---|---|---|
| Nákupná objednávka | – | – | – | – | – | +q |
| Nákupná faktúra | +q | – | +q | – | – | −q, ak je prepojená s objednávkou |
| Nákupná faktúra so zaškrtnutým `Also acts as goods receipt` | +q | +q | – | – | – | −q, ak je prepojená |
| Príjemka | – | +q | −q | – | – | −q, ak je prepojená a ešte nevyfakturovaná |
| Vydaný dobropis (vrátenie dodávateľovi) | −q | – | −q | – | – | – |
| Vydaný dobropis so zaškrtnutým `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Predajná objednávka | – | – | – | – | +q | – |
| Predajná faktúra | −q | – | – | +q | −q, ak je prepojená s objednávkou | – |
| Predajná faktúra so zaškrtnutým `Also acts as delivery note` | −q | −q | – | – | −q, ak je prepojená | – |
| Dodací list | – | −q | – | −q | −q, ak je prepojený a ešte nevyfakturovaný | – |
| Prijatý dobropis (vrátenie od zákazníka) | +q | – | – | −q | – | – |
| Prijatý dobropis so zaškrtnutým `Also acts as delivery note` | +q | +q | – | – | – | – |
| Príjem s položkou v riadku (predaj v hotovosti) | −q | −q | – | – | – | – |
| Platba alebo nárok na výdavok s položkou (nákup v hotovosti) | +q | +q | – | – | – | – |
| Odpis skladových položiek | −q | −q | – | – | – | – |
| Prenos skladových položiek | – | −q v jednom sklade, +q v druhom | – | – | – | – |
| Výrobný príkaz | Dokončená položka +, materiály − | To isté | – | – | – | – |

Predaje a nákupy v hotovosti presúvajú tovar okamžite: keď zákazník odchádza s tovarom, žiadna fáza „na doručenie“ neexistuje.

### Ako sa objednávky uvoľňujú

Riadok objednávky sa prestane počítať ako rezervovaný alebo objednaný, len čo je **buď** vyfakturovaný, **alebo** dodaný, podľa toho, čo nastane skôr. Odvtedy sa množstvo sleduje v stĺpci `Qty to deliver` alebo `Qty to receive`, alebo jednoducho zmizne.

Aby to fungovalo, faktúra alebo dodací list musia byť prepojené s objednávkou. Prepojené sú vtedy, keď ich vytvoríte z objednávky cez `Copy to` alebo keď objednávku vyberiete vo formulári dokladu.

## Zaškrtávacie políčko, ktoré rozhoduje o všetkom

Na predajnej faktúre: `Also acts as delivery note`.
Na nákupnej faktúre: `Also acts as goods receipt`.

| | Políčko zaškrtnuté | Políčko nezaškrtnuté |
|---|---|---|
| Predajná faktúra | Tovar sa odpočíta z údaja `Qty on hand` hneď | Tovar zostáva na sklade a zobrazuje sa v stĺpci `Qty to deliver`, kým nezadáte dodací list |
| Nákupná faktúra | Tovar sa pripočíta k údaju `Qty on hand` hneď | Tovar sa zobrazuje v stĺpci `Qty to receive`, kým nezadáte príjemku |

Je to voľba na každom doklade, nie nastavenie pre firmu alebo položku. Manager sa nepozerá na to, či sú karty `Delivery Notes` alebo `Goods Receipts` zapnuté.

::: warning Najčastejšia chyba pri zásobách
Ak políčko nikdy nezaškrtnete a nikdy nezadáte dodacie listy ani príjemky, `Qty on hand` zostane tam, kde začalo, kým `Qty to deliver` a `Qty to receive` budú rásť bez obmedzenia. `Qty owned` je stále správne.

Rozhodnite sa, ako pracujete, a potom to nastavte vo `Form Defaults`:

- **Tovar sa presúva spolu s faktúrou:** zaškrtnite obe políčka vo `Form Defaults` pre predajné faktúry a nákupné faktúry.
- **Tovar sa presúva samostatne:** nechajte políčka nezaškrtnuté a používajte karty `Delivery Notes` a `Goods Receipts`.
:::

## Podrobný príklad

Predávate stoličky. Na sklade nie je nič.

| Krok | Doklad | Na sklade | Na prijatie | Na doručenie | Vo vlastníctve | Rezervované | Na objednávkach |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Nákupná objednávka na 20 kusov | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Nákupná faktúra na 20 kusov, prepojená s objednávkou | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Príjemka na 20 kusov | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Predajná objednávka na 8 kusov | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Predajná faktúra na 8 kusov, prepojená s objednávkou | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Dodací list na 8 kusov | 12 | 0 | 0 | 12 | 0 | 0 |

Po kroku 4 je `Qty available` 12: dvadsať na sklade, osem prisľúbených. Po kroku 5 je to stále 12: dvadsať na sklade, z toho osem patrí zákazníkovi.

## Rozkliknutie údajov

Každé množstvo je odkaz.

| Kliknite na | A uvidíte |
|---|---|
| `Qty on hand` | Množstvo v každom sklade a potom transakcie |
| `Qty owned` | Každú transakciu položky s priebežným súčtom |
| `Qty to deliver` | Ktorí zákazníci čakajú |
| `Qty to receive` | Ktorí dodávatelia ešte majú dodať |
| `Qty reserved` | Predajné objednávky |
| `Qty on order` | Nákupné objednávky |

## Opätovné objednávanie

Pri položke zaškrtnite `Reorder point` a zadajte `Qty desired`. Pridajte do zoznamu stĺpec `Qty to order`. Zoraďte zoznam podľa neho a máte nákupný zoznam, ktorý už počíta so zásobami na ceste aj so zásobami, ktoré sú už prisľúbené.

## Záporné množstvo na sklade

Manager dovolí, aby `Qty on hand` kleslo pod nulu, a zobrazí ho červenou farbou. Znamená to, že podľa toho, čo ste zadali, odišlo viac, ako prišlo. Obvyklé príčiny: príjemka, ktorá nebola zadaná, nákup zadaný až po predaji alebo nákupná faktúra bez `Also acts as goods receipt`. Pozrite [Problémy so zásobami](/inventory/troubleshooting/).

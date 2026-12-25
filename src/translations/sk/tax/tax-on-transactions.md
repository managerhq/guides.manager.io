---
title: "Daň na transakciách"
description: "Priradenie daňového kódu riadku, sumy vrátane dane a bez dane a v čom sa zaškrtávacie políčko líši medzi dokladmi."
sourceHash: "faf4d62d41a2"
---
Len čo máte aspoň jeden [daňový kód](/tax/tax-codes/), na riadkoch vašich transakcií sa objaví stĺpec `Tax Code`. Vyberte na riadku kód a Manager vypočíta daň za tento riadok.

## Vrátane dane alebo bez dane

Cena môže byť uvedená **bez** dane („100 plus daň“) alebo **vrátane** dane („110 vrátane dane“). Manageru poviete, ktorý druh čísla zadávate.

<div data-widget="tax"></div>

Výpočet pre sumu 110 pri sadzbe 10 %:

| Zadáte | Význam | Daň | Bez dane | Celkovo |
|---|---|--:|--:|--:|
| 110, bez dane | 110 pred zdanením | 110 × 10 % = 11.00 | 110.00 | 121.00 |
| 110, vrátane dane | 110 vrátane dane | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Daň sa počíta a zaokrúhľuje na každom riadku.

## Zaškrtávacie políčko je na rôznych dokladoch iné

Na tomto sa ľudia často pomýlia.

| Doklad | Sumy sa chápu ako | Ak to chcete zmeniť, zaškrtnite |
|---|---|---|
| Predajné ponuky, objednávky a faktúry; dobropisy | **Bez** dane | `Amounts are tax inclusive` |
| Nákupné ponuky, objednávky a faktúry; ťarchopisy | **Bez** dane | `Amounts are tax inclusive` |
| Nároky na výdavky | **Bez** dane | `Amounts are tax inclusive` |
| Príjmy a platby | **Vrátane** dane | `Amounts are tax exclusive` |
| Účtovné zápisy | **Vrátane** dane, vždy | – |

Dôvod: faktúra sa zvyčajne zostavuje z cien bez dane. Príjem alebo platba vychádza zo sumy, ktorá sa skutočne pohla v banke, a tá daň obsahuje.

Ak pracujete vždy rovnakým spôsobom, nastavte políčko cez `Form Defaults` pre danú kartu.

::: warning Ceny položiek sa neprepočítavajú
Predajná alebo nákupná cena uložená pri skladovej alebo mimoskladovej položke sa doplní tak, ako je. Zaškrtnutím ani zrušením zaškrtnutia políčka sa neprepočíta. Rozhodnite sa, či vaše ceny položiek obsahujú daň, a políčko nastavte podľa toho.
:::

## Čo sa zaúčtuje

Suma bez dane ide na účet uvedený na riadku. Daň ide na účet daňového kódu, obvykle `Tax payable`.

Predaj za 100 plus 10 % daň:

| Účet | Debet | Kredit |
|---|--:|--:|
| Pohľadávky | 110.00 | |
| Predaj | | 100.00 |
| Splatná daň | | 10.00 |

Nákup za 100 plus 10 % daň:

| Účet | Debet | Kredit |
|---|--:|--:|
| Opravy a údržba | 100.00 | |
| Splatná daň | 10.00 | |
| Záväzky | | 110.00 |

Po oboch je účet `Tax payable` nulový: 10 ste vybrali a 10 zaplatili.

## Riadky, na ktorých daňový kód nepoužívajte

- **Úhrada faktúry.** Riadok príjmu alebo platby na účet `Accounts receivable` alebo `Accounts payable` nemá daňový kód. Daň sa vyriešila na faktúre.
- **Peniaze, ktoré nie sú predajom ani nákupom:** prevody, pôžičky, peniaze vlastníka, mzdy.
- **Platba daňovému úradu.** To je platba na účet `Tax payable` bez daňového kódu.
- **Nákupy, pri ktorých si daň nemôžete nárokovať.** Zadajte celú sumu bez daňového kódu, aby sa daň stala súčasťou nákladu.

## Čiastočne súkromné výdavky

Keď je časť nákupu určená na súkromné použitie vlastníka, daň z tejto časti si zvyčajne nemožno nárokovať. Rozdeľte nákup na dva riadky: firemný podiel s daňovým kódom a súkromný podiel vrátane dane z neho, bez daňového kódu a zaúčtovaný na vlastníka.

::: example Palivo za 110 vrátane 10 % dane, z toho polovica súkromne
Zadané na platbe, kde sumy obsahujú daň:

| Riadok | Účet | Suma | Daňový kód |
|---|---|--:|---|
| Firemný podiel | Motorové vozidlá | 55.00 | GST 10% |
| Súkromný podiel | Kapitálový účet vlastníka, ako osobné výbery | 55.00 | Žiadny |

| Účet | Debet | Kredit |
|---|--:|--:|
| Motorové vozidlá | 50.00 | |
| Splatná daň | 5.00 | |
| Kapitálové účty (vlastník) | 55.00 | |
| Hotovosť a ekvivalenty hotovosti | | 110.00 |

Z dane 10 sa nárokuje len 5 a daňové výkazy ukazujú nákup za 50.
:::

Rovnaké rozdelenie funguje na nákupnej faktúre aj na nároku na výdavok. Spýtajte sa svojho účtovníka, aký podiel je prípustný.

## Daň na účtovných zápisoch

Ak sa má riadok účtovného zápisu objaviť v daňových výkazoch, priraďte mu daňový kód. Suma sa chápe ako suma vrátane dane a Manager z nej daň vyčlení. Pomocou poľa `For tax purposes, this is` určíte, či sa počíta ako predaj alebo ako nákup.

## Rôzne sadzby na jednom doklade

Každý riadok má vlastný daňový kód, takže jedna faktúra môže kombinovať riadky so základnou, zníženou aj nulovou sadzbou.

## Stĺpec s daňou na vytlačených dokladoch

Ak chcete na doklade vytlačiť daň za každý riadok, zaškrtnite na ňom `Show tax amount column`. Súčty za každý daňový kód sa vytlačia v dolnej časti.

## Daň na hotovostnej báze

Ak daň vykazujete, keď dostanete zaplatené, a nie keď fakturujete, všetko zadávate rovnako ako inak. V daňových výkazoch vyberte v poli `Accounting method` možnosť `Cash basis`. Pozrite [Daňové výkazy](/tax/tax-reports/).

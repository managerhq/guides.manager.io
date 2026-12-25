---
title: "Dobropisy a vrátenie peňazí"
description: "Znížte sumu, ktorú zákazník dlhuje, pri vrátení tovaru, chybách alebo zľavách a vráťte mu peniaze."
sourceHash: "d6652e82c708"
---
Dobropis je opakom faktúry. Znižuje sumu, ktorú vám zákazník dlhuje, a o rovnakú sumu znižuje vaše výnosy. Použite ho, keď:

- zákazník vráti tovar,
- ste vyfakturovali príliš veľa,
- sa po fakturácii dohodnete na zľave, alebo
- faktúra nemala byť vystavená a zákazník ju už má.

Kartu `Credit Notes` zapnite cez `Customize`. Manager takto na obrazovke nazýva dobropisy vystavené zákazníkom.

## Vytvorenie dobropisu

Najrýchlejšie to ide z faktúry: otvorte ju a zvoľte `Copy to` → `New Credit Note`. Manager skopíruje zákazníka a riadky a prepojí dobropis s faktúrou. Odstráňte riadky, ktoré sa nedobropisujú, a upravte množstvá alebo ceny.

Alebo kliknite na `New Credit Note` na karte `Credit Notes`.

| Pole | Čo zadať |
|---|---|
| `Issue date` | Dátum dobropisu |
| `Reference` | Číslo dobropisu |
| `Customer` | Komu sa dobropis vystavuje |
| `Sales Invoice` | Faktúra, ku ktorej sa vzťahuje. Ak necháte hodnotu `Automatic`, Manager dobropis započíta na najstaršie faktúry zákazníka |
| Riadky | Čo sa dobropisuje: rovnaká položka alebo účet, množstvo a cena ako na faktúre |
| `Amounts are tax inclusive` | Rovnako ako na faktúre |
| `Also acts as delivery note` | Pri vrátených skladových položkách: tovar sa týmto dobropisom vráti na sklad |

Množstvá a sumy zadávajte ako kladné čísla. Dobropis už sám znamená „mínus“.

::: tip Zníženie ceny bez vrátenia tovaru
Ak dávate zľavu na skladovú položku a tovar zostáva zákazníkovi, nechajte v tomto riadku pole `Qty` prázdne a sumu zľavy zadajte do poľa `Unit price`. Bez množstva dobropis zníži výnosy a zásoby nechá bez zmeny.
:::

Ak používate dodacie listy a nezaškrtnete `Also acts as delivery note`, vrátenie tovaru zaznamenajte [dodacím listom](/sales/delivery-notes/) so záporným údajom v poli `Qty`.

## Čo dobropis urobí

Dobropis na 200 plus 10 % daň:

| Účet | Debet | Kredit |
|---|--:|--:|
| Predaj | 200.00 | |
| Splatná daň | 20.00 | |
| Pohľadávky (zákazník) | | 220.00 |

- Ak je faktúra nezaplatená, jej splatný zostatok klesne o 220.
- Ak už bola faktúra zaplatená, zákazník má teraz na svojom účte preplatok 220. Jeho stav sa zmení na `Overpaid`.

Pri skladových položkách sa vrátený tovar vráti na účet `Inventory on hand` a náklady na predaj sa stornujú.

## Vrátenie peňazí

Ak má zákazník preplatok a chce peniaze späť, namiesto toho, aby si ho nechal na budúci nákup, zaznamenajte platbu:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, a vyberte zákazníka.
3. Riadok: v poli `Account` zvoľte `Accounts receivable`, potom zákazníka. Suma: vracaná čiastka.
4. `Create`.

Zostatok zákazníka sa vráti na nulu. Sumu zadajte ako kladné číslo. Ak vrátenie patrí k jednej faktúre, vyberte ju v poli `Invoice`; inak nechajte hodnotu `Automatic`.

::: warning Platba len presúva peniaze
Platba na účet `Accounts receivable`, ktorou vraciate peniaze, neznižuje vaše výnosy ani daň a nevracia tovar na sklad. To robí dobropis. Ak má zákazník nárok na vrátenie peňazí pre vrátený tovar alebo príliš vysokú fakturáciu, najprv vystavte dobropis a potom vyplaťte preplatok, ktorý ním vznikne.
:::

## Vrátenie peňazí pri predaji za hotové

Predaj zaznamenaný príjmom bez faktúry nikdy neprešiel cez účet `Accounts receivable`, takže dobropis nemá čo znížiť. Predaj stornujte tak, ako bol zaznamenaný: príjmom so zápornými číslami.

1. Otvorte pôvodný príjem a kliknite na `Clone`, alebo začnite cez `New Receipt`.
2. Ponechajte jeden riadok za každú vec, za ktorú vraciate peniaze, s rovnakým údajom v poli `Item` alebo `Account` a s rovnakým údajom v poli `Tax Code` ako pri predaji.
3. Pri tovare, ktorý sa vracia, zadajte do poľa `Qty` záporné číslo. Ak stĺpec `Qty` nevidíte, zaškrtnite `Column` → `Qty`. Pri zľave bez vrátenia tovaru nechajte pole `Qty` prázdne a sumu zadajte ako záporné číslo.
4. `Create`. Príjem má záporný súčet: peniaze odchádzajú z bankového účtu a výnosy aj daň klesajú.

::: warning Predaj položiek nevracajte platbou
Skladová položka na platbe znamená, že ju kupujete. Vrátenie peňazí zadané týmto spôsobom sa berie ako nákup: nestornuje predaj ani jeho náklady a zmení priemernú cenu položky. Príjem so záporným množstvom sa berie ako predaj naopak. Tovar sa vráti na účet `Inventory on hand` a náklady na predaj sa vezmú späť.
:::

Ak je kupujúci, ktorý platil v hotovosti, založený aj ako zákazník a namiesto peňazí chce radšej preplatok na svojom účte, môžete vystaviť dobropis.

## Čo kedy použiť

| Situácia | Urobte toto |
|---|---|
| Na faktúre je chyba a ešte nebola odoslaná | Upravte faktúru |
| Faktúra bola odoslaná a jej časť treba stornovať | Dobropis na túto časť |
| Faktúra bola odoslaná a je celá nesprávna | Dobropis na celú sumu a potom nová správna faktúra |
| Vraciate peniaze za predaj za hotové bez faktúry | Záporný príjem. Pozrite [Vrátenie peňazí pri predaji za hotové](#refunding-a-cash-sale) |
| Zákazník omylom zaplatil príliš veľa | Žiadny dobropis. Preplatok je už na jeho účte. Vráťte ho platbou alebo ho nechajte na ďalšiu faktúru |
| Zákazník nikdy nezaplatí | Dobropis, ak vám daňové predpisy umožňujú získať daň späť; inak [účtovný zápis](/accountants/journal-entries/) na odpis nedobytnej pohľadávky |

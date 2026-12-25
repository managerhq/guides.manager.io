---
title: "Finančné výkazy"
description: "Vytvorte výkaz ziskov a strát, súvahu, výkaz peňažných tokov a výkaz o zmenách vo vlastnom kapitále, aj s porovnávacími stĺpcami."
sourceHash: "3a6493047119"
---
Finančné výkazy sú výkazy, ktoré odovzdávate vlastníkom, bankám a daňovým úradom. Nájdete ich na karte `Reports` pod nadpisom `Financial Statements`.

## Ako výkazy v Manageri fungujú

Výkazy sa ukladajú, podobne ako doklady.

1. Kliknite na názov výkazu. Uvidíte výkazy tohto druhu, ktoré ste už vytvorili.
2. Kliknite na `New Report`.
3. Vyplňte formulár a kliknite na `Create`.

Výkaz sa pri každom otvorení vypočíta nanovo, takže vždy zodpovedá vašim aktuálnym údajom. Ak chcete verziu za tento rok, otvorte minuloročnú, kliknite na `Clone` a zmeňte dátumy.

Manager ukladá definíciu výkazu: jeho dátumy, názov, stĺpce a možnosti. Čísla neukladá. Vyplývajú z toho dve veci:

- Odstránením uloženého výkazu sa nič nestratí. Môžete ho vytvoriť znova a dostanete rovnaké čísla, pretože transakcie zostali nedotknuté.
- Výkaz za celý rok si môžete nastaviť už v prvý deň roka. Pri každom otvorení ukáže doterajší priebeh roka.

Na každé číslo vo výkaze sa dá kliknúť a zobraziť transakcie, ktoré za ním stoja. Výkaz môžete vytlačiť tlačidlom `Print`, vytvoriť z neho `PDF`, poslať ho tlačidlom `Email` alebo ho tlačidlom `Copy to clipboard` skopírovať a vložiť do tabuľkového procesora.

## Možnosti spoločné pre väčšinu výkazov

| Možnosť | Čo robí |
|---|---|
| `Title`, `Description` | Nadpis výkazu |
| Stĺpce | Jedno alebo viac období. Pozrite nižšie |
| `Accounting method` | `Accrual basis` alebo `Cash basis`. Pozrite si [Zisk nie sú peniaze](/concepts/profit-vs-cash/) |
| `Rounding` | Zaokrúhľuje čísla, napríklad na celé jednotky alebo na tisíce |
| `Groups to collapse` | Zobrazí skupinu účtov ako jediný riadok |
| `Show account codes` | Zobrazí kódy vedľa názvov účtov |
| `Exclude zero balances` | Vynechá prázdne účty |
| `Footer` | Text v dolnej časti |

## Porovnávacie stĺpce

Výkaz môže mať niekoľko stĺpcov. Každý stĺpec má vlastné dátumy a v niektorých výkazoch aj vlastnú divíziu.

Stĺpec pridáte kliknutím na `Add comparative column`. Na čo sa to hodí:

| Chcete | Stĺpce |
|---|---|
| Tento rok oproti minulému | Dva stĺpce s dátumami jednotlivých rokov |
| Mesiac po mesiaci | Dvanásť stĺpcov, jeden za každý mesiac |
| Pobočku po pobočke | Jeden stĺpec za každú [divíziu](/accountants/divisions-and-projects/), rovnaké dátumy |
| Aktuálne a kumulatívne čísla | Jeden stĺpec za mesiac, jeden za rok od začiatku do dnešného dňa |

## Výkaz ziskov a strát

Výnosy mínus náklady za obdobie. Každý stĺpec má dátumy `From` a `To`, voliteľný názov a voliteľnú divíziu.

Jeho usporiadanie vrátane medzisúčtov, ako je hrubý zisk, vychádza z tej časti vášho [rozvrhu účtov](/accountants/chart-of-accounts/), ktorá patrí k výkazu ziskov a strát.

Ako ho čítať:

| Riadok | Na akú otázku odpovedá |
|---|---|
| Predaj mínus náklady na predaj = hrubý zisk | Predávate drahšie, než vás tovar stojí? |
| Hrubý zisk mínus prevádzkové náklady | Pokryje táto marža náklady na chod firmy? |
| `Net profit (loss)` | Čo zostane |

Výkaz `Profit and Loss Statement by Group` ukazuje podrobnosti jednej skupiny, čo sa hodí, keď je táto skupina v hlavnom výkaze zbalená.

## Súvaha

Aktíva, záväzky a vlastný kapitál k určitému dátumu. Každý stĺpec má jediné pole `Date`.

Pole `Layout` určuje usporiadanie:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

Účet `Retained earnings` zahŕňa všetok zisk až do dátumu výkazu. Samostatný riadok „zisk bežného roka“ neexistuje: ak potrebujete toto rozčlenenie, použite výkaz o zmenách vo vlastnom kapitále.

Výkaz `Balance Sheet by Group` ukazuje podrobnosti jednej skupiny.

## Výkaz peňažných tokov

Vysvetľuje, prečo sa zostatok v banke za obdobie zmenil, v troch častiach:

| Časť | Typický obsah |
|---|---|
| Prevádzkové činnosti | Peniaze od zákazníkov, peniaze dodávateľom a zamestnancom, dane |
| Investičné činnosti | Nákup a predaj vybavenia a investícií |
| Finančné činnosti | Prijaté a splatené pôžičky, vklady a osobné výbery vlastníkov |

Existuje v dvoch podobách: `Direct method`, kde sa uvádzajú prijaté a vyplatené peniaze, a `Indirect method`, kde sa vychádza zo zisku a ten sa upravuje o položky, ktoré nie sú peňažné.

Do ktorej časti pohyby účtu spadajú, sa nastavuje na účte v poli `Cash Flow Statement`. Skupiny pre tento výkaz sa vytvárajú v časti `Settings` → `Cash Flow Statement Groups`.

## Výkaz o zmenách vo vlastnom kapitále

Za každý účet vlastného kapitálu za obdobie: zostatok na začiatku, pohyby, zostatok na konci. Pri účte `Retained earnings` ukazuje zisk alebo stratu za obdobie ako samostatný riadok. Tu vidíte zisk tohto roka oddelene od ziskov predchádzajúcich rokov.

## Skúšobná bilancia a hlavná kniha

Pod nadpisom `General Ledger`:

| Výkaz | Ukazuje |
|---|---|
| `Trial Balance` | Každý účet s jeho debetným alebo kreditným zostatkom. Súčet debetov sa rovná súčtu kreditov |
| `General Ledger Summary` | Za každý účet: počiatočný zostatok, debety, kredity, záverečný zostatok |
| `General Ledger Transactions` | Všetky zápisy, za všetky účty alebo za jeden |

Toto si od vás vyžiada účtovník alebo audítor.

## Výkazy z čísel, ktoré už máte

Niekedy potrebujete výkaz za obdobie, ktoré v Manageri nikdy nebolo zadané: banka chce minuloročný výkaz ziskov a strát, alebo chcete mať predchádzajúce roky ako porovnávacie stĺpce. Ak poznáte súčty, napríklad z tabuľkového procesora, nemusíte zadávať každú transakciu.

1. Vytvorte jeden účtovný zápis s dátumom posledného dňa obdobia.
2. Každý výnosový účet zapíšte na kredit jeho súčtom za obdobie a každý nákladový účet na debet jeho súčtom.
3. Zápis vyrovnajte oproti účtu `Retained earnings`: na debet, ak obdobie skončilo ziskom.
4. Vytvorte za toto obdobie výkaz `Profit and Loss Statement`. Postup zopakujte pre každé predchádzajúce obdobie a pridajte ich ako porovnávacie stĺpce.

Súvahu to neovplyvní, pretože zisk je tak či tak súčasťou účtu `Retained earnings`. Pozrite si [Účtovné zápisy](/accountants/journal-entries/).

## Rozpočty a prognózy

Pod nadpisom `Forecasts` na karte `Reports` sú dva výkazy. Fungujú odlišne.

### Rozpočet

Rozpočet je plán na jedno obdobie, ktorý porovnávate s tým, čo sa naozaj stalo. Zadáva sa priamo do výkazu.

1. Kliknite na `Profit and Loss Statement (Actual vs Budget)` a potom na `New Report`.
2. Vyplňte polia `From` a `To`, vyberte, čo má byť v poli `Accounting method`, a ak je rozpočet určený pre jednu divíziu, aj pole `Division`.
3. Pridajte riadok za každý výnosový a nákladový účet, pre ktorý rozpočet zostavujete, a do poľa `Amount` zadajte jeho sumu za obdobie. Výnosy zadávajte ako kladné číslo a náklady ako záporné čísla.
4. Voliteľne označte `Exclude zero balances` a `Round decimals`. Kliknite na `Create`.

Výkaz ukáže skutočné a rozpočtované čísla za dané obdobie vedľa seba. Jeden výkaz obsahuje jeden rozpočet. Ak chcete rozpočet na každý mesiac, vytvorte prvý, potom ho pre každý ďalší mesiac skopírujte tlačidlom `Clone` a zmeňte dátumy a sumy.

Najprv si zostavte [rozvrh účtov](/accountants/chart-of-accounts/): rozpočet sa dá zostaviť iba pre účty, ktoré existujú.

### Prognóza

Prognóza premieta výnosy a náklady do budúcnosti na základe počiatočnej sumy a miery rastu.

1. Prejdite do časti `Settings` → `Forecasts` a kliknite na `New Forecast`.
2. Do poľa `Date` zadajte dátum prvej sumy prognózy a v poli `Repeat` vyberte, ako často sa opakuje, od `Every day` po `Every year`, alebo `Never` pre jednorazovú sumu.
3. Ak sa opakuje, vyplňte pole `Growth`: percento, o ktoré je každá suma vyššia než tá predchádzajúca. Pri poklese zadajte záporné číslo.
4. Pridajte riadok za každý účet a do poľa `Amount` zadajte jeho počiatočnú sumu. Výnosy sú kladné, náklady záporné.
5. Prejdite na `Reports` → `Forecast Profit & Loss Statement` → `New Report` a pridajte stĺpec za každé obdobie, ktoré chcete vidieť. Tento výkaz sa zobrazí, až keď máte nejakú prognózu.

::: example
Prognóza s dátumom 1. apríla, s opakovaním `Every month`, s hodnotou 5 % v poli `Growth` a s predajom 10,000 dá 10,000 v apríli, 10,500 v máji a 11,025 v júni.
:::

Čo je dobré vedieť:

- **Každá prognóza sa započíta do každého výkazu prognóz.** Nedá sa vybrať, ktoré prognózy výkaz použije. Ak chcete niektorú vynechať, označte pri nej `Inactive`.
- Dá sa to využiť vo váš prospech. Vytvorte jednu prognózu pre výnosy rastúce o 5 % a druhú pre náklady rastúce o 2 % a výkaz ich spojí.
- Pole `Repeat` zosúlaďte so stĺpcami, ktoré chcete vo výkaze mať. Pri mesačných stĺpcoch zadajte mesačné sumy s opakovaním `Every month`.

Keď ste s prognózou spokojní, prepíšte jej čísla do výkazu s rozpočtom a sledujte oproti nej skutočné výsledky.

## Zdieľanie výkazov

Dávajte výkazom jasné názvy a uveďte v nich obdobie. Ak každý mesiac posielate tú istú sadu, majte uložený jeden výkaz z každého druhu a každý mesiac ho klonujte.

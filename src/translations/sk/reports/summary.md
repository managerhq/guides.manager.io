---
title: "Karta Súhrn"
description: "Ako čítať prvú obrazovku každej firmy, nastaviť obdobie, ktoré pokrýva, a použiť ju na hľadanie problémov."
sourceHash: "8e867a6b164a"
---
`Summary` je prvá karta každej firmy. Ukazuje vaše dva hlavné finančné výkazy vedľa seba, vždy aktuálne:

| Vľavo: `Balance Sheet` | Vpravo: `Profit and Loss Statement` |
|---|---|
| Čo firma má a čo dlhuje | Čo zarobila a čo minula |
| `Assets`, `Liabilities`, `Equity` | Výnosy, náklady, `Net profit (loss)` |
| Stav k určitému dátumu | Súčet za obdobie |

Účty a ich poradie vychádzajú z vášho [rozvrhu účtov](/accountants/chart-of-accounts/).

## Ako ju čítať

Začnite piatimi číslami.

| Pozrite sa na | Povie vám |
|---|---|
| `Net profit (loss)` | Či firma v danom období zarobila alebo prerobila |
| `Cash & cash equivalents` | Koľko máte peňazí |
| `Accounts receivable` | Koľko vám dlhujú zákazníci |
| `Accounts payable` | Koľko dlhujete dodávateľom |
| Súčet skupiny `Equity` | Čo by zostalo vlastníkom, keby sa všetko predalo a každý dlh splatil v účtovnej hodnote |

Dve kontroly, či je účtovníctvo v poriadku:

- Aktíva = Záväzky + Vlastný kapitál. V Manageri to platí vždy.
- Nie je tam riadok `Suspense`. Ak tam je, niečo nie je dokončené: pozrite si [Dočasný účet](/accountants/suspense/).

Ak sú tieto pojmy pre vás nové, prečítajte si [Účtovníctvo za desať minút](/concepts/the-big-picture/).

## Každé číslo je odkaz

Kliknite na ktorýkoľvek zostatok a uvidíte, z čoho sa skladá.

- `Accounts receivable` → zoznam zákazníkov so zostatkami → faktúry a platby jedného zákazníka → doklad.
- Nákladový účet → všetky transakcie, ktoré sú naň zaúčtované.
- `Retained earnings` → zápisy výnosov a nákladov, ktoré za nimi stoja.

Tlačidlo `Transactions` vypíše všetky zápisy vo firme.

## Nastavenie obdobia

Nová firma zobrazuje všetko, čo sa kedy zadalo. V prvom roku je to v poriadku. Neskôr by však strana ziskov a strát ukazovala všetky roky sčítané dokopy, preto si nastavíte obdobie.

1. Na karte `Summary` kliknite na `Edit` vedľa nadpisu.
2. Označte `Show balances for specified period`.
3. Vyplňte pole `From`: prvý deň vášho bežného účtovného roka.
4. Pole `To` nechajte na dnešnom dni alebo vyberte dátum. Pri dnešnom dni je obrazovka vždy aktuálna a transakcie s dátumom v budúcnosti sa vynechajú, kým ich deň nenastane.
5. Kliknite na `Update`.

Súvaha sa potom zobrazuje k dátumu v poli `To` a výkaz ziskov a strát pokrýva obdobie od dátumu `From` po dátum `To`.

Na začiatku každého účtovného roka sa sem vráťte a posuňte dátum `From` dopredu. To je všetko, čo treba na začatie nového roka v Manageri urobiť: pozrite si [Koniec roka](/accountants/year-end/).

::: tip Prešli ste z iného systému?
Ak ste zadali staré nezaplatené faktúry s dátumom pred vaším dátumom začiatku, nastavte obdobie hneď. Inak sa výnosy z týchto starých faktúr započítajú do zobrazeného zisku.
:::

## Ďalšie možnosti vo formulári úprav

| Možnosť | Čo robí |
|---|---|
| `Show balances on cash basis` | Vynechá nezaplatené faktúry, takže výnosy a náklady sa počítajú až pri zaplatení. Slúži iba na zobrazenie. Pozrite si [Zisk nie sú peniaze](/concepts/profit-vs-cash/) |
| `Show account codes` | Zobrazí kód každého účtu vedľa jeho názvu |
| `Exclude zero balances` | Skryje účty, na ktorých nič nie je |
| `Groups to collapse` | Zobrazí každú z vybraných skupín ako jeden riadok, aby bola obrazovka kratšia |

## Zadržané zisky a čistý zisk

Účet `Retained earnings` vľavo už zahŕňa `Net profit (loss)` zobrazený vpravo. Zisk patrí vlastníkom, takže je súčasťou vlastného kapitálu od chvíle, keď vznikne. Manager nemá žiadny krok, ktorým by sa zisk na konci roka „prevádzal“.

## Súhrn nie je výkaz na odoslanie

Je to pracovná obrazovka. Ak potrebujete výkaz na tlač, odoslanie e-mailom alebo odovzdanie banke, použite kartu `Reports`: pozrite si [Finančné výkazy](/reports/financial-statements/).

## Skrytie čísel

Dve malé ikony v hornej časti pracovnej plochy pomôžu, keď sa vám niekto pozerá cez plece alebo keď zdieľate obrazovku: jedna zbalí zoznam kariet, druhá skryje finančné čísla.

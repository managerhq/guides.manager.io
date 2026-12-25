---
title: "Divízie a projekty"
description: "Dva spôsoby, ako vidieť zisk za časť firmy. Divízie pre trvalé časti, ako sú pobočky, projekty pre zákazky so začiatkom a koncom."
sourceHash: "bb71ad9292a0"
---
Aj jedno účtovníctvo dokáže odpovedať na otázky „ako sa darí pobočke v Sydney?“ alebo „zarobili sme na rekonštrukcii pre Smithovcov?“. Manager má na to dva nástroje.

| | Divízie | Projekty |
|---|---|---|
| Na čo | Trvalé časti firmy: pobočky, oddelenia, fondy, produktové rady | Zákazky so začiatkom a koncom: stavebná zákazka, podujatie, práca pre klienta |
| Sleduje | Výnosy, náklady a tiež aktíva a záväzky | Len výnosy a náklady |
| Nastavuje sa v | `Settings` → `Divisions` | Karta `Projects` |
| Dáva vám | Výkaz ziskov a strát a súvahu za každú divíziu, vedľa seba | Údaj o zisku za každý projekt |

Môžete používať oboje naraz.

## Divízie

### Vytvorenie

`Settings` → `Divisions` → `New Division`. Vyplňte pole `Name` a voliteľne pole `Code`.

Keď sa divízia zruší, upravte ju a zaškrtnite voľbu `Inactive`. Pri nových transakciách sa už neponúka a vo výkazoch za staršie obdobia zostáva.

### Označovanie transakcií

Hneď ako existuje nejaká divízia, pole `Division` sa objaví na dvoch druhoch miest.

**Na riadkoch transakcií**, keď je účtom na riadku výnosový alebo nákladový účet, súvahový účet, ktorý ste vytvorili, alebo účet `Retained earnings`. Divíziu vyberáte pre daný riadok.

**V záznamoch**, pri veciach, ktoré patria jednej divízii ako celok. Divíziu nastavíte v zázname raz a každá jeho transakcia sa ňou riadi:

- bankové a hotovostné účty
- zákazníci a dodávatelia
- zamestnanci
- dlhodobý a nehmotný majetok
- skladové položky
- kapitálové účty a špeciálne účty
- platitelia nákladov pri nárokoch na výdavky

Záznam bez divízie patrí firme ako celku. Jeho zostatok sa zobrazuje vo výkazoch za celú firmu a nie v stĺpci žiadnej divízie.

Ak chcete jeden náklad rozdeliť medzi divízie, zadajte ho na viacerých riadkoch, jeden na každú divíziu, každý s jej časťou sumy.

::: tip Pridanie divízií do existujúcej firmy
Nemusíte začínať odznova. Vytvorte divízie, potom upravte každý bankový účet, zákazníka, dodávateľa, majetok a ďalší záznam a vyberte jeho divíziu. Ich staršie transakcie sa tým budú riadiť.
:::

### Keď divízie obchodujú medzi sebou

Ak bankový účet jednej divízie zaplatí náklad inej divízie, prvá divízia požičala druhej peniaze. Manager udržiava každú divíziu vyrovnanú tak, že rozdiel zaúčtuje na účet s názvom `Interdivisional loan`. Zobrazuje sa v súvahe divízie a za celú firmu sa vzájomne vynuluje.

### Výkazy podľa divízií

Vo výkazoch `Profit and Loss Statement`, `Balance Sheet` a `Trial Balance` možno každý stĺpec nastaviť na určitú divíziu. Pridajte stĺpec za každú divíziu, aby ste ich porovnali vedľa seba, a v jednom ďalšom stĺpci nechajte pole `Division` prázdne, aby sa zobrazila celá firma. Pozrite si [Finančné výkazy](/reports/financial-statements/).

Stĺpec divízie obsahuje len to, čo je označené touto divíziou. Neoznačené výnosy a náklady sa zobrazujú iba v stĺpci za celú firmu, takže súčet stĺpcov divízií sa mu nemusí rovnať.

Výkaz `Reports` → `Division Exception Report` nájde to, čo ste zabudli označiť. Za zvolené obdobie vypíše výnosové a nákladové účty, ktoré majú sumy bez divízie. Kliknutím na sumu zobrazíte transakcie a každú otvorte tlačidlom `Edit`, aby ste doplnili divíziu. Výkaz vám vie povedať len to, že divízia chýba, nie to, či je vybraná tá správna.

## Projekty

### Vytvorenie

Zapnite kartu `Projects` cez `Customize`. Kliknite na `New Project` a vyplňte pole `Name`.

### Označovanie transakcií

Pole `Project` sa objaví na riadkoch príjmov, platieb, predajných a nákupných faktúr, dobropisov a ťarchopisov, účtovných zápisov, nárokov na výdavky, výplatných pások, odpisov skladových položiek a nákupných objednávok. Ponúka sa vtedy, keď riadok predstavuje výnos alebo náklad. Riadky, ktoré iba presúvajú peniaze medzi súvahovými účtami, napríklad úhrada faktúry, sa neoznačujú. Výnos alebo náklad bol označený už na faktúre a označením aj platby by sa započítal dvakrát.

Nepridávajte kvôli projektu účty do rozvrhu účtov. Projekty sa končia, kým účty zostávajú vo vašich výkazoch natrvalo.

### Ako čítať kartu Projekty

| Stĺpec | Význam |
|---|---|
| `Income` | Výnosy priradené k projektu |
| `Expenses` | Náklady priradené k projektu |
| `Profit` | Výnosy mínus náklady. Kliknutím zobrazíte výkaz zisku za projekt |
| `Purchase Orders` | Nákupné objednávky pre projekt, ktoré ešte neboli vyfakturované: náklady, ku ktorým ste sa zaviazali |
| `Revised profit` | Zisk mínus tieto záväzky |

Keď je projekt dokončený, zaškrtnite pri ňom voľbu `Inactive`. Zmizne zo zoznamov a ponechá si svoju históriu.

## Čo mám použiť?

- Ak by ste za to niekedy chceli **súvahu** alebo to bude existovať tak dlho ako firma: divíziu.
- Ak sa to skončí a chcete len vedieť, či to zarobilo: projekt.
- Ak chcete veci len označovať, napríklad ktorý obchodník uskutočnil predaj, použite radšej [vlastné pole](/customize/custom-fields/).

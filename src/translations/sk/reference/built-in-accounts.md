---
title: "Vstavané účty"
description: "Referenčný prehľad: všetky účty, ktoré Manager vytvára sám, kde sa nachádzajú, kedy sa zobrazia a na čo slúžia."
sourceHash: "1efad2ad0ded"
---
Manager pridáva účty do vášho [rozvrhu účtov](/accountants/chart-of-accounts/) postupne, ako začínate používať jednotlivé funkcie. Môžete ich premenovať, prideliť im kód a presunúť ich do inej skupiny. Kým sa používa funkcia, ktorá ich potrebuje, nedajú sa odstrániť. Keď sa používať prestane, zmiznú samy.

## Súvaha: aktíva

| Účet | Zobrazí sa, keď | Obsahuje |
|---|---|---|
| `Cash & cash equivalents` | pridáte bankový alebo hotovostný účet | Súčet všetkých bankových a hotovostných účtov |
| `Accounts receivable` | pridáte zákazníka | To, čo vám dlhujú zákazníci |
| `Inventory on hand` | pridáte skladovú položku | Obstarávaciu cenu zásob, ktoré vlastníte |
| `Negative inventory clearing` | pridáte skladovú položku | Náklady pripadajúce na položky, ktorých množstvo vo vlastníctve je nulové alebo záporné. Zvyčajne je prázdny |
| `Fixed assets, at cost` | pridáte dlhodobý majetok | To, čo ste za dlhodobý majetok zaplatili |
| `Fixed assets, accumulated depreciation` | pridáte dlhodobý majetok | Doteraz zaúčtované odpisy (záporná suma) |
| `Intangible assets, at cost` | pridáte nehmotný majetok | To, čo ste za nehmotný majetok zaplatili |
| `Intangible assets, accumulated amortization` | pridáte nehmotný majetok | Doteraz zaúčtované odpisy nehmotného majetku |
| `Investments` | pridáte investíciu | Investície v trhovej hodnote |
| `Special Accounts` | pridáte špeciálny účet | Súčet špeciálnych účtov na predvolenom kontrolnom účte |
| `Billable time` | zaznamenáte fakturovateľný čas | Vykonanú prácu, ktorá ešte nebola vyfakturovaná |
| `Billable expenses` | zapnete fakturovateľné výdavky | Náklady, ktoré sa majú preúčtovať zákazníkom |
| `Withholding tax receivable` | ju zapnete v časti `Settings` → `Withholding tax` | Daň, ktorú zrazili zákazníci a ku ktorej čakáte na potvrdenia |
| `Withholding tax` | zaznamenáte prijímací doklad o zrážkovej dani | Potvrdenú zrážkovú daň, ktorú si môžete uplatniť |

## Súvaha: záväzky

| Účet | Zobrazí sa, keď | Obsahuje |
|---|---|---|
| `Accounts payable` | pridáte dodávateľa | To, čo dlhujete dodávateľom |
| `Tax payable` | pridáte daňový kód so sadzbou, ktorý používa predvolený účet | Vybranú daň mínus zaplatenú daň: to, čo dlhujete daňovému úradu |
| `Employee clearing account` | pridáte zamestnanca | To, čo dlhujete zamestnancom alebo čo oni dlhujú vám |
| `Expense claims` | pridáte platiteľa nákladov | To, čo dlhujete ľuďom, ktorí zaplatili firemné náklady |
| `Withholding tax payable` | ju zapnete v časti `Settings` → `Withholding tax` | Daň, ktorú ste zrazili dodávateľom a dlhujete ju daňovému úradu |
| `Interdivisional loan` | pridáte divíziu | To, čo si divízie dlhujú navzájom. Za celú firmu je výsledok nulový |

## Súvaha: vlastný kapitál

| Účet | Zobrazí sa, keď | Obsahuje |
|---|---|---|
| `Retained earnings` | vždy | Všetky doterajšie zisky a straty, protizápisy počiatočných zostatkov a priame zápisy |
| `Capital Accounts` | pridáte kapitálový účet | Podiely vlastníkov |
| `Inter Account Transfers` | pridáte bankový alebo hotovostný účet | Zúčtovací účet pre prevody zaznamenané ako samostatná platba a samostatný príjem. Mal by byť nulový |
| `Suspense` | vždy, ale zobrazuje sa iba vtedy, keď má zostatok | Sumy, ktoré Manager nevedel zaradiť. Mal by byť nulový |

## Výkaz ziskov a strát: výnosy

| Účet | Zobrazí sa, keď | Obsahuje |
|---|---|---|
| `Inventory - sales` | pridáte skladovú položku | Predaj skladových položiek |
| `Billable time - invoiced` | zaznamenáte fakturovateľný čas | Vyfakturovaný čas |
| `Billable time - movement` | zaznamenáte fakturovateľný čas | Zaznamenaný čas mínus čas vyfakturovaný alebo odpísaný |
| `Billable expenses - invoiced` | zapnete fakturovateľné výdavky | Preúčtované výdavky |
| `Late payment fees` | zaznamenáte poplatok za oneskorenú platbu | Poplatky účtované zákazníkom |
| `Investment gains (losses)` | pridáte investíciu | Zmenu trhovej hodnoty investícií |

## Výkaz ziskov a strát: náklady

| Účet | Zobrazí sa, keď | Obsahuje |
|---|---|---|
| `Inventory - cost` | pridáte skladovú položku | Obstarávaciu cenu predaných skladových položiek |
| Odpisy skladových položiek | zaznamenáte odpis skladových položiek | Obstarávaciu cenu odpísaných zásob |
| `Billable expenses - cost` | zapnete fakturovateľné výdavky | Náklady na preúčtované výdavky |
| `Fixed assets - depreciation` | pridáte dlhodobý majetok | Odpisy za obdobie |
| `Fixed assets - loss on disposal` | vyradíte dlhodobý majetok | Účtovnú hodnotu vyradeného majetku mínus tržbu z predaja |
| `Intangible assets - amortization` | pridáte nehmotný majetok | Odpisy nehmotného majetku za obdobie |
| `Intangible assets - loss on disposal` | vyradíte nehmotný majetok | Účtovnú hodnotu vyradeného nehmotného majetku mínus tržbu z predaja |
| `Foreign exchange gains (losses)` | pridáte cudziu menu | Kurzové zisky a straty, realizované aj nerealizované |
| `Rounding expense` | na predajnej faktúre použijete `Rounding` | Rozdiely zo zaokrúhľovania |

## Kontrolné účty a ich vlastné verzie

Mnohé z uvedených súvahových účtov sú kontrolné účty: jeden riadok, ktorý sčítava celú analytickú evidenciu. V časti `Settings` → `Control Accounts` môžete z každého druhu vytvoriť ďalšie a priradiť k nim záznamy. Keď predvolený účet už nič nepoužíva, zmizne. Pozrite si [Kontrolné účty](/accountants/control-accounts/).

## Účty, ktoré vytvárate vy

Všetko ostatné: vaše účty predaja služieb, všetky bežné náklady, pôžičky, základné imanie, časové rozlíšenie a preddavky. Pozrite si [Rozvrh účtov](/accountants/chart-of-accounts/).

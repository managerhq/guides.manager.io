---
title: "Kapitálové účty"
description: "Sledujte, čo každý majiteľ do firmy vložil, čo si z nej vybral a čo zarobil."
sourceHash: "7187821dab87"
---
Kapitálový účet eviduje podiel jedného majiteľa na firme. Používajte ho pri živnostníkoch, spoločníkoch a členoch podobných firiem, ktoré vedú sami majitelia.

::: owner
Firma a jej majiteľ sú v účtovníctve oddelení, aj keď ich zákon považuje za jednu osobu. Keď presuniete vlastné peniaze na firemný bankový účet, firma ich nezarobila: dlhuje ich vám. Keď si peniaze vyberiete pre seba, firma ich neminula: vrátila vám časť vášho podielu. Oboje sa eviduje na kapitálovom účte.
:::

## Nastavenie

1. Zapnite `Capital Accounts` cez `Customize`.
2. Kliknite na `New Capital Account` a zadajte meno majiteľa. Pridajte jeden účet za každého majiteľa.

Všetky kapitálové účty sa sčítajú do riadka `Capital Accounts` vo vlastnom kapitáli v súvahe. Zostatok každého z nich je na karte `Capital Accounts`.

Koľko ich potrebujete, závisí od firmy: jeden pre živnostníka, jeden pre každého spoločníka v osobnej spoločnosti, jeden pre každého beneficienta zvereneckého fondu, jeden pre každého člena fondu.

Riadok súvahy môžete premenovať, napríklad na „Kapitál majiteľa“ pri živnostníkovi. Účet upravte v časti `Settings` → `Chart of Accounts`.

Keď majiteľ odíde, jeho kapitálový účet nemožno vymazať, pretože naň odkazujú transakcie. Upravte ho a zaškrtnite `Inactive`.

## Evidujte transakcie majiteľa

| Čo sa stalo | Zaevidujte | Riadok |
|---|---|---|
| Majiteľ vloží peniaze do firmy | Príjem | `Capital Accounts` → majiteľ |
| Majiteľ si peniaze vyberie | Platba | `Capital Accounts` → majiteľ |
| Firma zaplatí za majiteľa súkromný účet | Platba | `Capital Accounts` → majiteľ |
| Majiteľ zaplatí firemný náklad z vlastného vrecka | [Nárok na výdavok](/purchases/expense-claims/), kde je majiteľ v poli `Paid by` | Nákladový účet |
| Majiteľ si vezme zásoby pre seba | [Odpis skladových položiek](/inventory/locations-and-write-offs/) | Účet: `Capital Accounts` → majiteľ |
| Platba je sčasti súkromná, napríklad účet za telefón | Platba s dvoma riadkami | Nákladový účet za firemnú časť, `Capital Accounts` → majiteľ za zvyšok |

Nič z toho nie je výnos ani náklad, takže nič z toho nemení zisk.

## Podúčty: z čoho sa zostatok skladá

Zostatok kapitálového účtu je jediné číslo. Ak chcete vidieť, z čoho sa skladá, použite podúčty. Prejdite na `Settings` → `Capital subaccounts` a vytvorte napríklad:

- Vklady do kapitálu
- Osobné výbery
- Podiel zisku

Rovnaké podúčty platia pre všetky kapitálové účty. Keď účtujete na `Capital Accounts`, vyberiete potom majiteľa a podúčet.

`Reports` → `Capital Accounts Summary` zobrazuje počiatočný zostatok každého majiteľa, pohyby podľa podúčtov a záverečný zostatok.

## Zisk

Zisk sa ku kapitálovým účtom nepripisuje automaticky. Hromadí sa na účte `Retained earnings`.

- **Živnostník:** môžete ho tam nechať. Vlastný kapitál tvoria `Capital Accounts` plus `Retained earnings` a oboje patrí vám.
- **Osobná spoločnosť:** na konci roka rozdeľte zisk medzi spoločníkov účtovným zápisom. Zisk sa tak nebude rok čo rok hromadiť na účte `Retained earnings` a bude vidieť, aká jeho časť teraz patrí každému spoločníkovi.

| Účet | Debet | Kredit |
|---|--:|--:|
| Zadržané zisky | 60,000.00 | |
| Kapitálové účty → Spoločník A → Podiel zisku | | 36,000.00 |
| Kapitálové účty → Spoločník B → Podiel zisku | | 24,000.00 |

Pozrite si [Koniec roka](/accountants/year-end/).

## Mzda majiteľa

V mnohých krajinách živnostník ani spoločník nemôže byť zamestnancom vlastnej firmy a peniaze, ktoré si berie, sú osobné výbery, nie mzda. Evidujte ich na jeho kapitálový účet. Konateľ spoločnosti, ktorý je na výplatnej listine, je [zamestnanec](/payroll/employees/). Opýtajte sa svojho účtovníka, čo platí pre vás.

## Obchodné spoločnosti

Vlastný kapitál obchodnej spoločnosti tvorí zvyčajne základné imanie a zadržané zisky, nie kapitálové účty. V rozvrhu účtov vytvorte v skupine `Equity` účet „Základné imanie“. Na účet pôžičky konateľa alebo akcionára použite [špeciálny účet](/assets/special-accounts/) alebo účet záväzkov.

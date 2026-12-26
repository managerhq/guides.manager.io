---
title: "Eta finansye"
description: "Kreye yon deklarasyon pèt ak pwofi, yon bilan, yon deklarasyon flo lajan kach ak yon rapò varyasyon kapital pwòp, ak kolòn konparatif."
sourceHash: "3a6493047119"
---
Eta finansye yo se rapò ou bay pwopriyetè, labank ak otorite fiskal. Yo nan tab `Reports`, anba `Financial Statements`.

## Kijan rapò yo mache nan Manager

Rapò yo anrejistre, menm jan ak dokiman.

1. Klike sou non yon rapò. Ou wè rapò kalite sa a ou te deja kreye.
2. Klike sou `New Report`.
3. Ranpli fòmilè a epi klike sou `Create`.

Manager rekalkile rapò a chak fwa ou louvri l, kidonk li toujou reflete done ou genyen kounye a. Pou fè vèsyon ane sa a, louvri pa ane pase a, klike sou `Clone` epi chanje dat yo.

Sa Manager anrejistre se definisyon rapò a: dat li yo, tit li, kolòn li yo ak opsyon li yo. Li pa anrejistre chif yo. Sa gen de konsekans:

- Lè ou efase yon rapò ki anrejistre, ou pa pèdi anyen. Ou ka kreye l ankò epi jwenn menm chif yo, paske tranzaksyon yo pa touche.
- Ou ka prepare yon rapò pou tout ane a depi premye jou ane a. Chak fwa ou louvri l, li montre ane a jiska jou sa a.

Ou ka klike sou nenpòt chif nan yon rapò pou wè tranzaksyon ki dèyè l. Apati yon rapò ou ka sèvi ak `Print`, fè yon `PDF`, voye l ak `Email`, oswa sèvi ak `Copy to clipboard` pou kole l nan yon fèy kalkil.

## Opsyon pifò rapò genyen

| Opsyon | Sa li fè |
|---|---|
| `Title`, `Description` | Antèt rapò a |
| Kolòn | Youn oswa plizyè peryòd. Gade pi ba a |
| `Accounting method` | `Accrual basis` oswa `Cash basis`. Gade [Pwofi se pa lajan kach](/concepts/profit-vs-cash/) |
| `Rounding` | Awondi chif yo, pa egzanp nan inite antye oswa nan milye |
| `Groups to collapse` | Montre yon gwoup kont kòm yon sèl liy |
| `Show account codes` | Montre kòd yo bò kote non kont yo |
| `Exclude zero balances` | Kite kont ki vid yo deyò |
| `Footer` | Tèks ki anba a |

## Kolòn konparatif

Yon rapò ka gen plizyè kolòn. Chak kolòn gen pwòp dat li epi, nan kèk rapò, pwòp divizyon li.

Klike sou `Add comparative column` pou ajoute youn. Men sa yo ka sèvi:

| Ou vle | Kolòn |
|---|---|
| Ane sa a anfas ane pase a | De kolòn ak dat chak ane |
| Mwa pa mwa | Douz kolòn, youn pou chak mwa |
| Branch pa branch | Yon kolòn pou chak [divizyon](/accountants/divisions-and-projects/), menm dat yo |
| Mwa a ak kimile | Yon kolòn pou mwa a, youn pou ane a jiska jodi a |

## Deklarasyon Pèt & Pwofi

Revni mwens depans pou yon peryòd. Chak kolòn gen dat `From` ak `To`, yon non si ou vle ak yon divizyon si ou vle.

Mizanpaj li, ansanm ak sou-total tankou pwofi brit, soti nan pati pèt ak pwofi [plan kontab](/accountants/chart-of-accounts/) ou a.

Kijan pou li l:

| Liy | Kesyon li reponn |
|---|---|
| Vant mwens kou vant = pwofi brit | Èske ou vann pi chè pase sa machandiz yo koute ou? |
| Pwofi brit mwens depans eksplwatasyon | Èske maj sa a kouvri kou pou fè biznis la mache? |
| `Net profit (loss)` | Sa ki rete |

`Profit and Loss Statement by Group` montre detay yon sèl gwoup; li itil lè gwoup sa a fèmen sou yon sèl liy nan rapò prensipal la.

## Bilan

Aktif, pasif ak kapital pwòp nan yon dat. Chak kolòn gen yon sèl `Date`.

`Layout` kontwole jan yo ranje:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` gen tout pwofi jiska dat rapò a ladan l. Pa gen yon liy apa pou «pwofi ane kouran an»: pou detay sa a, sèvi ak Rapò Varyasyon Kapito Pwòp la.

`Balance Sheet by Group` montre detay yon sèl gwoup.

## Deklarasyon Kach Flow

Se deklarasyon flo lajan kach la. Li eksplike poukisa balans labank lan chanje pandan yon peryòd, nan twa seksyon:

| Seksyon | Sa ki konn ladan l |
|---|---|
| Aktivite eksplwatasyon | Lajan ki soti nan kliyan, lajan ki ale jwenn founisè ak anplwaye, taks |
| Aktivite envestisman | Acha ak vant ekipman ak envestisman |
| Aktivite finansman | Prè ou resevwa ak prè ou ranbouse, kontribisyon ak prelèvman pwopriyetè yo |

Li egziste sou de fòm: `Direct method`, ki bay lis lajan kach ki antre ak sa ki soti, ak `Indirect method`, ki pati de pwofi a epi ki ajiste l pou eleman ki pa lajan kach.

Nan ki seksyon mouvman yon kont tonbe, sa fikse sou kont lan, nan chan `Cash Flow Statement`. Gwoup pou deklarasyon an kreye nan `Settings` → `Cash Flow Statement Groups`.

## Rapò Varyasyon Kapito Pwòp

Pou chak kont kapital pwòp pandan yon peryòd: balans nan kòmansman, mouvman, balans nan fen. Pou `Retained earnings`, li montre pwofi oswa pèt peryòd la sou pwòp liy li. Se la ou wè pwofi ane a apa de pwofi ane anvan yo.

## Balans Verifikasyon ak gran liv la

Anba `General Ledger`, ki se non ekran an bay gran liv la:

| Rapò | Sa li montre |
|---|---|
| `Trial Balance` | Chak kont ak balans debi oswa kredi li. Total debi yo egal ak total kredi yo |
| `General Ledger Summary` | Pou chak kont: balans douvèti, debi, kredi, balans fèmti |
| `General Ledger Transactions` | Chak ekriti, pou tout kont yo oswa pou youn sèl |

Se rapò sa yo yon kontab oswa yon oditè ap mande ou.

## Eta apati chif ou genyen deja

Pafwa ou bezwen yon eta pou yon peryòd ki pa t janm antre nan Manager: yon bank mande pèt ak pwofi ane pase a, oswa ou vle mete ane anvan yo kòm kolòn konparatif. Si ou konnen total yo, pa egzanp apati yon fèy kalkil, ou pa oblije antre chak tranzaksyon.

1. Kreye yon sèl antre jounal ak dat dènye jou peryòd la.
2. Kredite chak kont revni ak total li pou peryòd la epi debite chak kont depans ak total li.
3. Ekilibre antre a sou `Retained earnings`: yon debi si peryòd la te bay yon pwofi.
4. Kreye `Profit and Loss Statement` pou peryòd sa a. Refè menm bagay la pou chak peryòd anvan epi ajoute yo kòm kolòn konparatif.

Bilan an pa chanje, paske pwofi a fè pati `Retained earnings` kanmenm. Gade [Antre jounal](/accountants/journal-entries/).

## Bidjè ak previzyon

Anba `Forecasts` nan tab `Reports` gen de rapò. Yo pa mache menm jan.

### Bidjè

Yon bidjè se yon plan pou yon peryòd, ke ou konpare ak sa ki rive toutbon. Ou tape l nan rapò a menm.

1. Klike sou `Profit and Loss Statement (Actual vs Budget)`, apre sa sou `New Report`.
2. Antre `From` ak `To`, chwazi `Accounting method`, ak yon `Division` si bidjè a se pou yon sèl divizyon.
3. Ajoute yon liy pou chak kont revni ak chak kont depans w ap mete nan bidjè a, ak `Amount` li pou peryòd la. Antre revni yo kòm nimewo pozitif ak depans yo kòm nimewo negatif.
4. Si ou vle, koche `Exclude zero balances` ak `Round decimals`. Klike sou `Create`.

Rapò a montre chif reyèl yo ak chif bidjè yo kòtakòt pou peryòd sa a. Yon rapò gen yon sèl bidjè. Pou yon bidjè chak mwa, kreye premye a, apre sa sèvi ak `Clone` pou chak mwa ki vin apre epi chanje dat yo ak montan yo.

Bati [plan kontab](/accountants/chart-of-accounts/) ou a anvan: ou ka fè bidjè sèlman pou kont ki egziste.

### Previzyon

Yon previzyon pwojte revni ak depans nan lavni apati yon montan depa ak yon to kwasans. Sou ekran an, lis previzyon yo rele «Pwedisyon».

1. Ale nan `Settings` → `Forecasts` epi klike sou `New Forecast`.
2. Antre `Date` premye montan previzyon an epi chwazi chak konbyen tan li repete nan `Repeat`, soti nan `Every day` rive nan `Every year`, oswa `Never` pou yon sèl montan.
3. Si li repete, antre `Growth`: pousantaj chak montan pi gwo pase sa ki te anvan l lan. Sèvi ak yon chif negatif pou yon bès.
4. Ajoute yon liy pou chak kont ak `Amount` depa li. Revni yo pozitif, depans yo negatif.
5. Ale nan `Reports` → `Forecast Profit & Loss Statement` → `New Report` epi ajoute yon kolòn pou chak peryòd ou vle wè. Rapò sa a parèt depi ou gen yon previzyon.

::: example
Yon previzyon ki gen dat 1 avril, `Every month`, `Growth` 5%, ak vant 10,000, bay 10,000 an avril, 10,500 an me ak 11,025 an jen.
:::

Sa pou ou konnen:

- **Chak previzyon konte nan chak rapò previzyon.** Ou pa ka chwazi kilès yon rapò sèvi. Koche `Inactive` sou yon previzyon pou kite l deyò.
- Ou ka pwofite sa. Fè yon previzyon pou revni ki ap grandi a 5% ak yon lòt pou depans ki ap grandi a 2%, epi rapò a konbine yo.
- Fè `Repeat` koresponn ak kolòn ou gen entansyon mete nan rapò a. Pou kolòn chak mwa, antre montan pa mwa ki repete `Every month`.

Lè ou satisfè ak yon previzyon, tape chif li yo nan yon rapò bidjè pou swiv rezilta reyèl yo parapò a li.

## Pataje eta yo

Bay rapò yo tit ki klè epi mete peryòd la ladan yo. Si ou voye menm pake rapò a chak mwa, kenbe yon rapò anrejistre nan chak kalite epi klone l chak mwa.

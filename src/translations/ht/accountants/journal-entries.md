---
title: "Antre jounal"
description: "Kilè pou ou sèvi ak yon antre jounal, kilè pou ou pa sèvi avè l, kijan pou ou ranpli fòm nan, ak ajisteman ki kouran ak egzanp detaye."
sourceHash: "f523927e0799"
---
Yon antre jounal se sèl kote nan Manager ou tape debi ak kredi ou menm. Li la pou ajisteman okenn lòt dokiman pa kouvri.

## Kilè pou ou sèvi ak youn, e kilè pou ou pa sèvi

Sèvi ak tab ki fèt espre pou sa chak fwa gen youn. Li ba ou nimewotasyon, eta, etadkont ak rapò yon antre jounal pa bay.

| Pa sèvi ak yon antre jounal pou | Sèvi pito ak |
|---|---|
| Lajan ou resevwa oswa ou peye | `Receipts`, `Payments` |
| Deplase lajan ant kont ou yo | `Inter Account Transfers` |
| Vant ak acha a kredi | `Sales Invoices`, `Purchase Invoices` |
| Salè | `Payslips` |
| Depresyasyon | `Depreciation Entries` |
| Pèt estòk | `Inventory Write-offs` |
| Balans douvèti | `Settings` → `Starting Balances` |

Sèvi ak yon antre jounal pou:

- Chaj pou peye ak chaj peye davans nan fen peryòd
- Korije yon montan ki te mete nan move kont, lè ou pa ka modifye orijinal la
- Repati pwofi nan kont kapital asosye yo
- Deklare yon dividann
- Anrejistre enterè ki ajoute sou yon prè
- Anile yon kreyans ki pa ka rekouvre
- Reklase montan ant kont bilan

## Ranpli fòm nan

Louvri `Journal Entries` epi klike sou `New Journal Entry`.

| Chan | Sa pou ou antre |
|---|---|
| `Date` | Dat ajisteman an aplike a |
| `Reference` | Yon nimewo. Koche `Automatic reference` pou Manager nimewote antre yo pou ou |
| `Narration` | Poukisa antre a fèt. Ekri l pou moun ki pral li l nan dezan |
| `Currency` | Sèlman si antre a nan yon deviz etranje |

Chak liy gen:

| Kolòn | Sa pou ou antre |
|---|---|
| `Account` | Kont lan. Kont kontwòl yo mande kliyan an, founisè a, anplwaye a, aktif la elatriye |
| `Description` | Detay pou liy lan, si ou vle |
| `Debit` oswa `Credit` | Montan an, sou yon sèl bò |
| `Tax Code` | Sèlman si liy lan dwe parèt nan rapò taks yo. Gade [Liy ki gen yon kòd taks](#lines-with-a-tax-code) |
| `Project`, `Division` | Si ou sèvi ak yo epi kont lan aksepte yo |

Klike sou `Add line` pou plis liy. Yon antre bezwen omwen de.

**Debi yo dwe egal ak kredi yo.** Manager montre diferans lan kòm `Out of balance` pandan ou ap travay. Nan lis la, yon kolòn `Status` montre `Balanced` oswa `Unbalanced`. Nenpòt diferans ki nan yon antre ki pa balanse ale nan `Suspense` pou liv yo an antye ka toujou balanse.

Opsyon ki anba liy yo:

- `Column` → `Item`, `Description`, `Qty`: kolòn anplis, pou antre ki deplase itèm envantè, tankou [ajoute estòk ou jwenn](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: si liy ki gen yon kòd taks konte kòm vant oswa kòm acha nan rapò taks yo.
- `Cash transaction for cash flow statement purposes`: koche l si antre a reprezante yon mouvman lajan kach.

### Liy ki gen yon kòd taks

Sou yon antre jounal, yon montan ki gen yon kòd taks se toujou montan an **ak taks ladan l**. Manager separe l: pati nèt la ale nan kont ki sou liy lan epi pati taks la ale nan kont taks la, sou menm bò a. Liy ki pa gen kòd taks pase ak tout montan yo.

Lè nenpòt liy gen yon kòd taks, `For tax purposes, this is` parèt. Chwazi `sale or sale adjustment` oswa `purchase or purchase adjustment` pou taks la tonbe sou bon bò rapò taks ou yo.

::: example Deplase yon depans ki gen taks nan yon imobilizasyon
Yon sipò pou yon nouvo kamyon te koute 100.00 ak 10% taks ladan l, epi li te anrejistre kòm yon depans machin ak taks la reklame. Kontab ou deside tout 100.00 la, taks ladan l, dwe nan pri kamyon an, epi taks la pa ka reklame.

| Kont | Taks Kòd | Debi | Kredi |
|---|---|--:|--:|
| Aktif fiks, nan pri achat → kamyon an | | 100.00 | |
| Depans veyikil a motè | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Pri kamyon an monte 100.00. Depans lan desann 90.91, ki se sa ki te pase ladan l okòmansman, epi 9.09 taks ki te reklame a anile.
:::

## Egzanp detaye

Montan yo se egzanp. Non kont ki pa kont entegre Manager yo se kont ou ta kreye ou menm.

### Anrejistre yon chaj pou peye

Elektrisite ki konsome nan mwa desanm, 400, pral faktire nan mwa janvye.

| Kont | Debi | Kredi |
|---|--:|--:|
| Elektrisite | 400.00 | |
| Chaj pou peye | | 400.00 |

Ak dat 31 desanm. Lè fakti a rive nan mwa janvye, antre fakti acha a sou «Chaj pou peye» olye sou `Electricity`.

### Anrejistre yon peman davans

Jou 1ye oktòb la, ou te peye 1,200 pou yon ane asirans epi ou te anrejistre peman an sou «Chaj peye davans». Nan dat 31 desanm, twa mwa fin konsome.

| Kont | Debi | Kredi |
|---|--:|--:|
| Asirans | 300.00 | |
| Chaj peye davans | | 300.00 |

### Anile yon kreyans ki pa ka rekouvre

Yon kliyan p ap janm peye fakti 1042 ki pou 950.

| Kont | Debi | Kredi |
|---|--:|--:|
| Move kreyans | 950.00 | |
| Kont a resevwa → kliyan an → fakti 1042 | | 950.00 |

Apre sa, fakti a parèt kòm peye. Revni an rete kote li te anrejistre okòmansman, kidonk chif vant ou yo toujou montre vant lan, epi depans ki nan «Move kreyans» lan anile l.

Yon anilasyon se pou lajan ou pa ka kolekte. Machandiz ki retounen, rediksyon pri ak ranbousman sou garanti se [nòt kredi](/sales/credit-notes/), se pa move kreyans.

**Si fakti a te gen taks ladan l**, antre a depann de règ taks ou yo. Mande kontab ou kilès ki aplike. Ann pran yon fakti 350.00 plis 10% taks, 385.00 antou.

*Taks la toujou dwe peye menm si yo pa t janm peye ou.* Anile tout 385.00 la san kòd taks. 35.00 taks la vin fè pati pèt ou.

| Kont | Debi | Kredi |
|---|--:|--:|
| Move kreyans | 385.00 | |
| Kont a resevwa → kliyan an → fakti a | | 385.00 |

*Taks la ka reklame tounen.* Antre menm montan yo, mete kòd taks fakti a sou liy «Move kreyans» lan epi mete `For tax purposes, this is` sou `sale or sale adjustment`. Manager pase 350.00 nan «Move kreyans» epi li retire 35.00 nan `Tax payable`.

| Kont | Taks Kòd | Debi | Kredi |
|---|---|--:|--:|
| Move kreyans | 10% | 385.00 | |
| Kont a resevwa → kliyan an → fakti a | | | 385.00 |

**Si kliyan an peye kanmenm**, pa efase anilasyon an. Fè antre opoze a jou ou aprann sa: debite `Accounts receivable` pou kliyan an ak fakti a, kredite «Move kreyans», ak menm kòd taks la si ou te sèvi ak youn. Fakti a tounen poko peye, epi ou anrejistre resi a sou li jan ou konn fè l la.

### Konpanse sa yon kliyan dwe ou ak sa ou dwe li

Yon biznis se kliyan ou e se founisè ou alafwa. Li dwe ou 1,000 sou yon fakti vant epi ou dwe li 200 sou yon fakti acha. Nou dakò pou youn konpanse lòt.

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a peye → founisè a → fakti acha a | 200.00 | |
| Kont a resevwa → kliyan an → fakti vant lan | | 200.00 |

Montan an se pi piti nan de balans yo. Fakti acha a parèt kòm peye epi fakti vant lan rete 800 pou kolekte.

Si gen plizyè fakti ki konsène, kite `Invoice` sou `Automatic` sou toude liy yo. Manager aplike montan an sou fakti ki gen dat echeyans ki pi bonè yo anvan.

Yon antre jounal se yon anrejistreman entèn ki pa gen anyen pou voye bay lòt pati a, kidonk antann ou avè l alekri sou konpansasyon an. Si ou pito echanje dokiman, bay li yon [nòt kredi](/sales/credit-notes/) kòm kliyan epi antre yon [nòt debi](/purchases/debit-notes/) pou li kòm founisè, chak pou montan k ap konpanse a.

### Ajoute enterè sou yon prè

Labank ajoute 85 enterè sou balans prè ou a.

| Kont | Debi | Kredi |
|---|--:|--:|
| Depans enterè | 85.00 | |
| Prè labank | | 85.00 |

### Pataje pwofi ant asosye

Pwofi 60,000 pou ane a pataje egal ant de asosye.

| Kont | Debi | Kredi |
|---|--:|--:|
| Benefis non repati | 60,000.00 | |
| Kont Kapital → Asosye A → Pataj Benefis | | 30,000.00 |
| Kont Kapital → Asosye B → Pataj Benefis | | 30,000.00 |

Gade [Kont kapital](/assets/capital-accounts/).

### Deklare yon dividann

| Kont | Debi | Kredi |
|---|--:|--:|
| Benefis non repati | 10,000.00 | |
| Dividann a peye | | 10,000.00 |

Lè ou peye l pita, se yon peman sou «Dividann a peye».

## Antre jounal ki repete

Pou yon antre ou fè chak mwa, tankou pase yon pati nan yon chaj peye davans nan depans, kreye yon antre jounal ki repete anba `Settings` → `Recurring Transactions`. Gade [Tranzaksyon ki repete](/customize/recurring-transactions/).

## Ranvèse yon antre

Manager pa gen bouton «ranvèse». Pou ou ranvèse yon chaj pou peye nan pwochen peryòd la, louvri antre a ak `View`, klike sou `Clone`, chanje dat la, epi chanje plas montan debi ak montan kredi yo.

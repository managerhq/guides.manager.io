---
title: "Tan faktirab ak depans faktirab"
navTitle: "Tan ak depans faktirab"
description: "Anrejistre lè travay ak depans ou peye pou kont yon kliyan ofiramezi, epi faktire yo pita nan yon sèl etap."
sourceHash: "ae06c467bf8b"
---
Si ou faktire pa lè, oswa ou peye depans pou yon kliyan epi ou refaktire yo ba li, ou bezwen yon kote pou rasanble montan sa yo jiskaske ou fè fakti a. Manager gen youn pou chak.

## Tan faktirab

### Mete li sou pye

Aktive `Billable Time` ak `Customize`. Si yon kliyan gen yon tarif abityèl pa lè, antre li nan fich kliyan an anba `Autofill` → `Billable Time` → `Hourly rate`.

### Anrejistre tan

Louvri `Billable Time` epi klike sou `New Billable Time`.

| Chan | Sa pou ou antre |
|---|---|
| `Date` | Jou travay la te fèt |
| `Customer` | Pou kiyès li te fèt |
| `Description` | Sa ki te fèt. Se li ki vin tèks liy fakti a |
| `Hourly rate` | Li ranpli apati fich kliyan an |
| `Hours`, `Minutes` | Tan ki pase |
| `Status` | Li kòmanse sou `Uninvoiced`. Pa manyen li: faktirasyon an chanje li pou ou |

Tan faktirab se yon anrejistreman travay pou faktire. Se pa yon revèy pwentaj: li pa gen lè kòmansman ni lè fen, epi li pa alimante souch pewòl yo.

Pou anrejistre kiyès ki te fè travay la oswa ki kalite travay li te ye, ajoute [chan pèsonalize](/customize/custom-fields/) nan tan faktirab la, pa egzanp non yon manm pèsonèl la oswa yon lis kalite sèvis. Yo ka parèt kòm kolòn nan tab la, kote ou ka chèche ak triye selon yo.

### Faktire li

1. Louvri tab `Customers`. Kolòn `Uninvoiced` la montre valè tan ki poko faktire pou chak kliyan.
2. Klike sou montan an. Manager bay lis antre yo.
3. Koche sa pou faktire yo epi klike sou `New Sales Invoice`.

Manager kreye yon fakti ak yon liy pou chak antre epi li chanje antre sa yo an `Invoiced`. Kounye a chak antre montre fakti li ale sou li a.

Fakti a se yon fakti òdinè. Sèvi ak `Edit` pou ajoute lòt liy, chanje yon pri oswa bay yon rabè anvan ou voye li. Kòmanse apati lis `Uninvoiced` la epi ajoute lòt liy yo apre: pa gen bouton sou yon fakti pou rale tan ladan l.

### Faktire mwens pase sa ou te anrejistre

| Ki lè | Sa pou ou fè |
|---|---|
| Anvan faktirasyon, ou p ap janm faktire li | Modifye antre a epi mete `Status` sou `Written-off` |
| Anvan faktirasyon, w ap faktire yon pati ladan l | Modifye antre a epi diminye tan an oswa tarif la |
| Pandan faktirasyon | Modifye nouvo fakti a epi bese pri a oswa antre yon `Discount` sou liy lan |
| Apre faktirasyon | Yon [nòt kredi](/sales/credit-notes/) ak yon liy sou `Billable time - invoiced`, ak fakti a chwazi. Si se kliyan an ki senpleman pa ka peye, pito ou anile dèt la: gade [Antre jounal](/accountants/journal-entries/) |

### Eta yo

| Eta | Sa li vle di |
|---|---|
| `Uninvoiced` | Li anrejistre epi l ap tann pou faktire |
| `Invoiced` | Li sou yon fakti vant |
| `Written-off` | Li p ap faktire. Modifye antre a, fikse eta a ak dat ou te abandone li a |

### Sa li fè nan kont ou yo

::: accountant
Tan faktirab rekonèt kòm revni lè travay la fèt, se pa lè li faktire.

Lè yon antre 300 anrejistre:

| Kont | Debi | Kredi |
|---|--:|--:|
| Tan Faktirab (aktif) | 300.00 | |
| Tan Faktirab - Varyasyon (revni) | | 300.00 |

Lè li faktire, antre sa a anile nan dat fakti a epi liy fakti a kredite `Billable time - invoiced`:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa | 300.00 | |
| Tan Faktirab - Faktire (revni) | | 300.00 |
| Tan Faktirab - Varyasyon (revni) | 300.00 | |
| Tan Faktirab (aktif) | | 300.00 |

Revni nèt sou de etap yo se 300, li rekonèt lè travay la te fèt. `Billable time` nan bilan an se travay ankou ou poko faktire. Yon anilasyon ranvèse premye antre a nan dat anilasyon an.

Si ou chanje pri a sou fakti a, se sèlman liy `Billable time - invoiced` la ki chanje. Ranvèsman an toujou fèt pou 300 ki te anrejistre a. Faktire tan an a 250 epi revni an fini a 250: 300 ki te rekonèt anvan an, mwens 300 ki ranvèse, plis 250 ki faktire.
:::

An mo senp: tan ki poko faktire parèt kòm yon aktif nan tab `Summary` ou a epi li deja konte kòm revni.

`Reports` → `Billable Time Summary` bay total pa kliyan.

## Depans faktirab

Yon depans faktirab se yon kou ou peye pou yon kliyan epi w ap refaktire ba li: yon mesajri, yon frè depo dosye, materyo pou travay li a.

### Mete li sou pye

Ale nan `Settings` → `Billable Expenses` epi koche `Enabled`. Manager ajoute kont `Billable expenses` la.

### Anrejistre youn

Lè ou anrejistre peman an, fakti acha a oswa reklamasyon depans lan pou kou a, chwazi `Billable expenses` kòm kont sou liy lan epi apre sa chwazi `Customer` la.

Nan moman sa a, kou a pa yon depans pa ou. Li chita nan bilan an kòm yon bagay pou rekipere.

Ou ka fè menm bagay la sou yon liy antre jounal. Yon [nòt debi](/purchases/debit-notes/) founisè a bay pou yon kou ou te rann faktirab ale nan `Billable expenses` ak menm kliyan an tou. Li parèt kòm yon montan negatif pou repèkite.

::: note Taks sou kou a
- **Taks ou ka reklame** (TVA oswa GST sou acha ou yo): sèvi ak kòd taks la sou liy acha a jan ou konn fè a. Taks la ale nan kont taks ou a epi se sèlman kou nèt la ki vin faktirab.
- **Taks ou pa ka reklame**: pa sèvi ak okenn kòd taks epi antre tout pri a. Taks la fè pati kou w ap repèkite a.
:::

### Faktire li

Li parèt nan menm kolòn `Uninvoiced` la nan tab `Customers`, ansanm ak tan faktirab la. Klike sou montan an, koche depans yo, epi klike sou `New Sales Invoice`.

::: accountant
Nan faktirasyon an, liy fakti a kredite `Billable expenses - invoiced` (revni) epi kou orijinal la soti nan aktif `Billable expenses` la pou li ale nan `Billable expenses - cost` (depans). Lè sa a, deklarasyon pèt ak pwofi a montre refaktirasyon an ak kou li sou liy separe.
:::

Si lis la gen yon montan negatif ki soti nan yon nòt debi, koche li ansanm ak kou li konsène a. Sinon ou faktire kliyan an tout kou a epi ou kenbe kredi founisè a.

### Faktire pi wo oswa pi ba pase kou a

Liy fakti a kòmanse nan pri koutan an. Chanje pri a sou fakti a si ou ajoute yon maj oswa ou deside pran yon pati nan kou a sou do ou. Se sèlman montan ki ale nan `Billable expenses - invoiced` la ki chanje. Montan ki ale nan `Billable expenses - cost` la se toujou sa ou te peye a, kidonk diferans ant de kont yo se benefis ou oswa pèt ou sou refaktirasyon yo.

::: example
Ou te peye 350 pou materyo pou yon kliyan epi ou faktire yo ba li a 400. `Billable expenses - invoiced` montre 400, `Billable expenses - cost` montre 350, epi benefis la se 50.
:::

### Yon kou ou p ap rekipere

| Ki lè | Sa pou ou fè |
|---|---|
| Anvan faktirasyon | Modifye peman an oswa fakti acha a epi chanje kont ki sou liy lan, soti nan `Billable expenses` pou yon kont depans òdinè. Li vin pwòp depans pa ou |
| Pandan faktirasyon | Bese pri a oswa antre yon `Discount` sou liy fakti a. Yon rabè 100% fè kado kou a |
| Apre faktirasyon | Yon [nòt kredi](/sales/credit-notes/) ak yon liy sou `Billable expenses - invoiced`. Sa diminye sa kliyan an dwe epi li kite kou a jan li te ye a. Ou pa ka chwazi `Billable expenses` li menm sou yon nòt kredi |

### Mete yon kou sou yon fakti alamen

Lis `Uninvoiced` la se wout ki san danje a. Si ou tape refaktirasyon an sou yon fakti ou menm, chwazi `Billable expenses - invoiced` kòm kont sou liy lan. Apre sa, di Manager ak ki kou li mache:

- **Kou a te deja anrejistre.** Modifye peman an oswa fakti acha a. Sou liy `Billable expenses` la, chanje `Invoice` soti nan `Uninvoiced` pou fakti vant sa a.
- **Kou a vin pita.** Lè ou anrejistre li, chwazi `Billable expenses`, kliyan an, ak fakti vant sa a nan `Invoice`.

::: warning
Si ou sote etap sa a, kou a rete nan `Billable expenses` kòmsi li te toujou pou faktire. Ni aktif ou ni benefis ou sirevalye jiskaske ou lye li.
:::

---
title: "Resevwa peman"
description: "Anrejistre peman yon kliyan sou yon fakti. Peman pasyèl, yon sèl peman pou plizyè fakti, avans, epi kijan Manager matche peman yo pou kont li."
sourceHash: "1d26f8855b38"
---
Lè yon kliyan peye yon fakti, ou anrejistre yon resi. Resi a ale nan `Accounts receivable`, li pa ale nan yon kont vant: vant lan te deja konte lè ou te fè fakti a. Si ou anrejistre li kòm vant ankò, ou konte li de fwa.

## Fason rapid la

1. Louvri fakti a ak `View`.
2. Klike sou `Copy to` → `New Receipt`.
3. Manager ranpli kliyan an, kont lan, fakti a ak balans ki rete pou peye a. Mete `Date` la, chwazi kont lan nan `Received in`, epi chanje montan an si se yon peman pasyèl.
4. Klike sou `Create`.

## Fason long la

Sou yon nouvo resi:

1. `Paid by`: `Customer`, epi chwazi kliyan an.
2. Sou liy lan, `Account`: `Accounts receivable`.
3. De lòt chan parèt. `Customer`: chwazi li. `Invoice`: chwazi fakti a, oswa kite li sou `Automatic`.
4. Antre montan an.

## Sa li fè nan kont ou yo

| Kont | Debi | Kredi |
|---|--:|--:|
| Lajan ak ekivalan lajan (kont labank lan) | 1,100.00 | |
| Kont a resevwa (kliyan an) | | 1,100.00 |

Benefis la pa chanje.

## Peman pasyèl

Antre montan ou resevwa toutbon an. Fakti a rete `Coming due` oswa `Overdue` ak yon `Balance due` ki pi piti. Anrejistre pwochen peman an menm jan an.

## Yon sèl peman pou plizyè fakti

Swa:

- ajoute yon liy pou chak fakti, chak ak `Accounts receivable`, kliyan an, fakti a ak montan pou fakti sa a; oswa
- sèvi ak yon sèl liy, kite `Invoice` sou `Automatic`, epi kite Manager repati lajan an.

Apati yon rapò `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` kreye yon resi ak yon liy pou chak fakti ki poko peye.

## Matchaj otomatik

Lè lajan kredite sou kont yon kliyan san yo pa nonmen yon fakti, Manager aplike li pou ou:

1. Li pran fakti kliyan an poko peye yo nan lòd **dat echeyans** yo, sa ki pi bonè a an premye. Fakti ki rive nan menm jou a pase nan lòd referans yo.
2. Li fin peye premye a, apre sa li pote sa ki rete a sou pwochen an.
3. Tout sa ki rete lè tout fakti yo fin peye rete sou kont kliyan an kòm yon kredi, epi pwochen fakti li a sèvi ak li.

Lè ou nonmen yon fakti sou liy lan, sa pase anvan règ sa a pou montan sa a.

Eseye li. Kliyan ki anba a gen twa fakti ki poko peye. Antre yon montan ou resevwa epi gade kote li ale. Apre sa, sèvi ak bouton «+ Ajoute» ki anlè a pou nonmen yon fakti sou liy resi a.

<div data-widget="allocation"></div>

Menm matchaj la aplike pou nòt kredi ki pa gen fakti chwazi, epi, bò kote acha yo, pou peman ou fè bay founisè.

::: tip Ki lè pou nonmen fakti a
Kite li otomatik lè kliyan an senpleman peye sa li dwe, sa ki pi ansyen an anvan. Nonmen fakti a lè kliyan an di ou kilès l ap peye, sitou si li konteste youn ki pi ansyen.
:::

## Avans ak peman davans

Yon kliyan peye anvan ou fè fakti a.

1. Anrejistre resi a nan `Accounts receivable` → kliyan an. Pa gen fakti pou chwazi.
2. `Status` kliyan an vin `Overpaid` epi balans li negatif: ou dwe li machandiz oswa lajan li.
3. Lè ou fè fakti a, avans lan aplike sou li otomatikman.

Jouk lè sa a, lajan an pa revni. Li nan kont labank ou, men ou dwe kliyan an pou li.

Sa pou ou veye:

- **Pa chwazi yon `Item`** sou liy avans lan, menm si avans lan se pou machandiz. Yon itèm ta anrejistre yon vant. Vant lan anrejistre pita, ak fakti a.
- **Taks.** Dabitid yon avans pa pote `Tax Code`, paske anyen poko founi. Gen otorite fiskal ki takse avans yo depi yo resevwa. Verifye règ ki aplike kote ou ye a.
- **Se yon lòt moun ki peye avans lan.** Mete `Paid by` sou `Other` epi tape non moun ki peye a. Lè sa a, sou liy `Accounts receivable` la ou ka chwazi nenpòt kliyan.
- **Se sèlman yon fakti ki sèvi ak avans lan.** Si pita ou anrejistre vant lan kòm yon senp resi nan yon kont revni, avans lan rete sou kont kliyan an san anyen pa touche li. Fè yon fakti pou vant lan, epi anrejistre yon resi sou li pou pati avans lan pa t kouvri a.
- **Kliyan an gen fakti ki pi ansyen ki poko peye.** Yon avans ki anrejistre konsa aplike sou yo anvan, dat echeyans ki pi ansyen an an premye, e sa ka pa sa nou te dakò a. Pou anpeche sa, kenbe avans lan andeyò `Accounts receivable` jan sa dekri pi ba a.

### Kenbe yon avans apa

Si lòt fakti pa dwe vale yon avans, oswa ou vle avans yo parèt kòm yon chif apa nan bilan an, kenbe li nan yon [kont espesyal](/assets/special-accounts/).

1. Kreye yon kont espesyal pou avans kliyan an, nan yon kont kontwòl anba pasif yo, tankou «Avans kliyan nou kenbe».
2. Anrejistre resi a nan kont espesyal sa a olye `Accounts receivable`. Fakti kliyan an rete poko peye epi kont espesyal la montre sa ou kenbe.
3. Lè ou faktire travay la, ajoute yon liy sou fakti a pou menm kont espesyal la, ak avans lan kòm yon montan negatif. Total fakti a se sa kliyan an toujou gen pou peye, epi kont espesyal la tounen zewo.

::: example
Yon kliyan ki gen de fakti ki poko peye peye 5,000 kòm avans sou yon nouvo kòmann. Si li anrejistre nan `Accounts receivable`, 5,000 an ta peye de ansyen fakti yo. Si li anrejistre nan kont espesyal la, ansyen fakti yo rete dwe. Pita kòmann nan faktire a 12,000 ak yon dezyèm liy −5,000 nan kont espesyal la, kidonk fakti a mande 7,000.
:::

Sa opsyonèl. Pou pifò biznis, fason senp ki anlè a ase.

## Peman an twòp

Si yon kliyan peye plis pase sa li dwe, anrejistre sa ou resevwa a. Sa ki anplis la rete kòm yon kredi sou kont li. Swa ou kite li pou pwochen fakti a, swa ou [ranbouse li](/sales/credit-notes/).

## Lè matchaj la fè ou sezi

### Yon nouvo fakti deja peye an pati

Ou kreye yon fakti epi `Balance due` li pi ba pase total li menm kote a. Kliyan an te gen yon kredi sou kont li, epi Manager sèvi ak li. Dabitid sa kòrèk: ou pa dwe mande yon kliyan lajan ou deja kenbe.

Si ou pa t ap tann yon kredi, chèche kote li soti:

1. Klike sou `Balance due` fakti a. Lis la montre ki resi oswa ki nòt kredi ki te aplike.
2. Pou wè tout sitiyasyon an, klike sou chif `Accounts receivable` kliyan an nan tab `Customers`, oswa kreye yon rapò `Customer Statements (Transactions)` pou li.

Kòz ki pi kouran yo:

| Kòz | Solisyon |
|---|---|
| Kliyan an te peye twòp oswa peye davans toutbon | Anyen. Sa kòrèk |
| Yon resi te anrejistre sou move kliyan an | Modifye resi a epi chwazi bon kliyan an |
| Yon resi oswa yon nòt kredi ki te pou yon fakti rete sou `Automatic`, epi fakti sa a pa t pi ansyen an | Modifye li epi chwazi fakti a |

### Yon fakti montre `Overpaid`

Plis lajan aplike sou fakti a pase total li, kidonk `Balance due` li negatif. Klike sou `Balance due` a pou wè tout sa ki aplike sou li, apre sa modifye tranzaksyon ki pa bon an.

| Kòz | Solisyon |
|---|---|
| Kliyan an peye plis pase fakti a | Modifye resi a epi separe li an de liy: montan fakti a ak fakti a chwazi, epi rès la ak `Invoice` ki rete sou `Automatic`. Rès la ale sou lòt fakti li poko peye yo oswa li rete kòm yon kredi |
| Yon resi nonmen move fakti a | Modifye resi a epi chwazi bon an |
| Yon nòt kredi nonmen yon fakti ki te deja peye | Balans kliyan an pa gen pwoblèm. Pou kite kredi a pase sou lòt fakti, modifye nòt kredi a epi vide `Sales Invoice` |
| Ou te nonmen yon fakti sou yon resi epi kliyan an te vle di yon lòt | Gade egzanp lan |

::: example Nonmen move fakti a
Yon kliyan gen de fakti ki poko peye: youn ki pi ansyen pou 5,000 ak youn ki pi resan pou 150.

1. Li peye 150 san li pa di pou kisa. Ou anrejistre li sou fakti ki pi ansyen an, ki kounye a montre 4,850 pou peye.
2. Li peye 5,000 epi li di se pou fakti ki pi ansyen an. Ou anrejistre li konsa.

Kounye a fakti ki pi ansyen an `Overpaid` ak 150 epi sa ki pi resan an toujou montre 150 pou peye, alòske kliyan an pa dwe anyen. Erè a se te premye resi a. Modifye li epi vide chan `Invoice` la. Manager deplase 150 an sou fakti ki toujou bezwen li a, epi toude montre `Paid in full`.
:::

Yon fakti `Overpaid` pa vle di total kliyan an pa bon. `Accounts receivable` kliyan an se menm bagay la nan toude ka yo. Sa vle di lajan an chita sou move dokiman an. Regle ka sa yo anvan ou voye etadkont.

## Peman ak lòt bagay ki pa lajan

| Sitiyasyon | Kijan pou anrejistre li |
|---|---|
| Kliyan an retounen machandiz oswa nou dakò sou yon rediksyon | Yon [nòt kredi](/sales/credit-notes/) |
| Kliyan an kenbe taks sou peman an | [Taks retni](/tax/withholding-tax/) |
| Ou dwe menm pati a lajan kòm founisè epi nou dakò pou konpanse | Yon antre jounal: debite `Accounts payable` → founisè a, kredite `Accounts receivable` → kliyan an |
| Dèt la p ap janm peye | Anile li: gade [Antre jounal](/accountants/journal-entries/) |
| Labank pran yon frè sou peman an | De liy sou resi a: `Accounts receivable` pou tout montan fakti a, ak yon liy negatif nan yon kont depans frè bankè pou frè a |

## Peman ki rive nan yon enpòtasyon labank

Lè ou enpòte yon etadkont labank, peman yon kliyan rive kòm yon resi ki pa klase. Klase li nan `Accounts receivable` → kliyan an. Yon [règ labank](/banking/bank-rules/) ka fè sa pou kliyan ki peye regilyèman.

## Verifye kiyès ki peye

- Tab `Sales Invoices`: triye selon `Status` oswa `Days overdue`.
- Tab `Customers`: kolòn `Accounts receivable`.
- `Reports` → `Aged Receivables`.

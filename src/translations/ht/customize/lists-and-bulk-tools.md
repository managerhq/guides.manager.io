---
title: "Lis ak zouti an gwo"
description: "Chwazi kolòn yo, defini valè pa defo pou nouvo anrejistreman, ekspòte nan yon fèy kalkil, epi kreye, chanje oswa efase anpil anrejistreman an menm tan."
sourceHash: "38eaa623057d"
---
Kat ti bouton anba adwat chak lis fè anpil travay: `Edit columns`, `Form Defaults`, `Batch Operations` ak `Copy to clipboard`.

## Edite kolòn yo

Chak lis ka montre plis kolòn lontan pase sa li montre okòmansman.

1. Klike sou `Edit columns`.
2. Koche kolòn ou vle montre yo. Trennen yo pou chanje lòd yo.
3. Klike sou `Update`.

Chan pèsonalize yo parèt pami kolòn ou ka chwazi yo. Menm jan an tou pou yon kolòn `Timestamp` ki montre ki dènye fwa chak anrejistreman te chanje.

Chwa a anrejistre pou tab sa a.

## Rechèch

Bwat `Search` la kache ranje ki pa gen sa ou tape a. Li chèche nan tèks tout kolòn ki afiche yo: non, referans, deskripsyon, montan. Yon liy anba lis la di ou konbyen ranje ki kache, ak yon lyen pou efase rechèch la.

Kijan li jwenn rezilta yo:

- Tape plizyè mo pou redui rezilta a. Yon ranje dwe gen yo tout, nan nenpòt lòd: «bob ware» ak «ware bob» toude jwenn «Bob's Hardware».
- Moso mo mache tou, epi lèt majiskil ak miniskil pa fè okenn diferans.
- Nimewo ak dat konpare tankou tèks. «55» jwenn fakti 55 la, epi tou yon balans 1,550.00.
- Gimè yo pa gen okenn wòl espesyal. Pa mete yo.
- Rechèch la fèt nan tout lis la, pa sèlman nan paj kote ou ye a.
- Se sèlman kolòn ki afiche yo rechèch la gade. Pou chèche dapre yon lòt bagay, ajoute kolòn li an anvan ak `Edit columns`.
- Total kolòn yo anba a chanje pou vin total ranje ki jwenn yo.

::: example
Yon kliyan mande enfòmasyon sou yon bagay li te achte nan kòmansman 2015. Nan `Sales Invoices`, chèche non li ak «2015» ansanm pou wè fakti sa yo sèlman.
:::

## Triye

Klike sou tit yon kolòn pou triye lis la dapre kolòn sa a. Klike sou li ankò pou ranvèse lòd la.

Triyaj ak rechèch mache ansanm: triye anvan epi chèche apre, oswa fè l nan lòt sans lan, toude rete an vigè. `Copy to clipboard` ak operasyon an gwo yo sèvi ak lis la jan ou redui l la.

## Pase de yon anrejistreman a yon lòt

Lè ou louvri yon anrejistreman ak `View` apati yon lis, gen flèch anwo adwat ekran afichaj la ki mennen ou nan premye, anvan, pwochen ak dènye anrejistreman nan lis sa a, san ou pa retounen ladan l. Ant flèch yo ou wè ki kote ou ye, pa egzanp 5 / 51.

Flèch yo swiv lis la jan li te ye lè ou te kite l la, ansanm ak rechèch ou ak lòd triyaj ou. Chèche yon kliyan nan `Sales Invoices`, louvri premye fakti a, epi pase youn apre lòt sou fakti kliyan sa a sèlman.

Pou filtè ki pi presi, sèvi ak yon [rechèch avanse](/reports/custom-reports/).

## Fòm Defo

`Form Defaults` defini sa yon nouvo anrejistreman nan tab sa a kòmanse ak li. Klike sou li, ranpli fòmilè a jan yon nouvo anrejistreman dwe parèt, epi klike sou `Update`. `Reset` efase valè pa defo yo.

Valè pa defo ki pi itil yo:

| Tab | Valè pa defo |
|---|---|
| `Sales Invoices` | `Automatic reference` koche; kondisyon `Due date` ou abitye bay yo; yon pye paj ak detay pou peman; `Also acts as delivery note` si ou pa sèvi ak nòt livrezon |
| `Purchase Invoices` | `Also acts as goods receipt` si ou pa sèvi ak resi machandiz |
| `Sales Quotes` | `Automatic reference`; kantite jou nan `Valid for` |
| `Receipts`, `Payments` | Kont labank prensipal ou |
| Nenpòt dokiman | Yon `Custom theme`; valè pou chan pèsonalize yo |

Valè pa defo yo afekte nouvo anrejistreman sèlman. Pou chanje sa ki egziste deja, sèvi ak `Batch Update`.

Sa pou ou konnen:

- `Form Defaults` la sou lis anrejistreman yo tou, pa sèlman sou dokiman yo: `Customers`, `Suppliers`, `Inventory Items` elatriye.
- Yon dat pa ka yon valè pa defo. Nouvo anrejistreman yo kòmanse ak dat jodi a.
- `Clone` ak `Copy to` pote kontni dokiman orijinal la, epi kontni sa a pran plas valè pa defo yo.

### Nimewo referans

Chan `Reference` sou yon dokiman aksepte nenpòt tèks: pwòp nimewo ou, yon nimewo chèk, nimewo fakti founisè a. Olye de sa, koche `Automatic reference` epi Manager ap ranpli nimewo a lè ou klike sou `Create`.

Nimewo otomatik la se nimewo ki pi wo ki deja sèvi sou kalite dokiman sa a, plis youn. Pou jwenn sa ki pi wo a, Manager gade sèlman chif ki nan chak referans ki egziste epi li inyore lèt ak siy ponktiyasyon.

::: warning Prefiks ak nimewo otomatik pa mache ansanm
Si dènye fakti ou a te tape kòm «INV2018-45», Manager li l kòm 201845, epi pwochen nimewo otomatik la se 201846. Sèvi ak nimewo senp sou nenpòt kalite dokiman ou nimewote otomatikman.
:::

Chak kalite dokiman gen pwòp seri pa li. Ou ka nimewote fakti vant yo otomatikman epi toujou tape pwòp nimewo founisè yo sou fakti acha yo.

Pou kòmanse yon seri nan yon nimewo presi, tape nimewo sa a sou premye dokiman an epi koche `Automatic reference` apati dezyèm lan.

## Kopye nan clipboard

`Copy to clipboard` kopye lis la jan li afiche a, ak kolòn ou yo, rechèch ou ak triyaj ou, pou ou ka kole l nan yon fèy kalkil. Se konsa ou ekspòte apati Manager. Li mache sou chak lis ak chak rapò.

## Operasyon Batch

Lis dewoulant `Batch Operations` la ofri:

| Operasyon | Sa li fè |
|---|---|
| `Batch Create` | Li kreye anpil anrejistreman apati ranje yon fèy kalkil |
| `Batch Update` | Li chanje anpil anrejistreman ki egziste deja apati ranje yon fèy kalkil |
| `Batch Recode` | Li mete menm valè a nan yon chan sou anpil anrejistreman. Pou deplase liy resi ak peman nan yon lòt kont, gade `Find & recode` nan [Resi ak peman](/banking/receipts-and-payments/) |
| `Batch Delete` | Li efase anrejistreman ou koche yo |
| `Batch View` | Li montre anpil dokiman sou yon sèl paj, pou enprime |

::: warning Fè yon bakòp anvan
Operasyon an gwo yo chanje anpil bagay yon sèl kou epi pa gen yon sèl bouton pou anile yo. Fè yon [bakòp](/admin/backup/) anvan yon gwo operasyon.
:::

### Batch Kreye

Sèvi ak li pou enpòte kliyan, founisè, itèm envantè, fakti douvèti, oswa nenpòt lòt bagay ou genyen nan yon fèy kalkil.

1. Nan tab la, chwazi `Batch Operations` → `Batch Create`.
2. Klike sou `Copy to clipboard`. Sa kopye **tit kolòn** Manager ap tann yo.
3. Kole nan yon fèy kalkil. Ou jwenn yon tit pou chak chan.
4. Ranpli yon ranje pou chak anrejistreman. Kite kolòn ou pa bezwen yo vid.
5. Seleksyone tit yo ak ranje ou yo, kopye yo, epi kole yo nan bwat ki nan Manager la.
6. Klike sou `Next`. Manager montre sa li konprann.
7. Verifye l, epi klike sou `Batch Create`.

Konsèy:

- Kote yon kolòn fè referans ak yon lòt anrejistreman, tankou kliyan ki sou yon fakti, ou ka tape **non oswa kòd** anrejistreman an.
- Ou pa fin sèten sa yon kolòn ap tann? Kreye yon anrejistreman alamen ak tout bagay ranpli, apre sa louvri `Batch Update` epi kopye l soti. Ranje sa a se modèl ou.
- Kenbe ranje tit yo egzakteman jan Manager te ba ou l la.
- Eseye ak twa ranje anvan.
- Dat ak nimewo yo dwe nan fòma ki defini anba `Settings` → `Date & Number Format`.

### Batch Mizajou

Menm ale-retou a, men ou kòmanse ak done ki egziste deja.

1. Chwazi `Batch Update`. Redui lis la anvan ak `Search` oswa yon rechèch avanse si se kèk anrejistreman sèlman ou vle.
2. `Copy to clipboard` kopye anrejistreman yo ak tout chan yo, ansanm ak yon kolòn kle ki idantifye chak anrejistreman.
3. Kole nan yon fèy kalkil epi chanje sa ou bezwen. **Pa chanje ni efase kolòn kle a**, epi kenbe tout lòt kolòn yo, menm sa ou p ap chanje yo. Ou ka efase ranje ou pa vle chanje yo.
4. Kopye tout bagay tounen, `Next`, revize, `Batch Update`.

Itilizasyon kouran: nouvo pri vant pou tout itèm yo; yon kont kontwòl pou anpil kliyan; koche `Also acts as delivery note` sou tout ansyen fakti yo.

`Batch Update` pa ka ajoute anrejistreman, paske yon nouvo ranje pa gen kle. Sèvi ak `Batch Create` pou sa yo.

### Rekodaj Pakèt

Li mete yon sèl valè nan yon chan sou chak anrejistreman ou seleksyone. Itilizasyon kouran: deplase tranzaksyon soti nan yon kont pou ale nan yon lòt lè ou fizyone de kont.

### Batch Efase

Koche anrejistreman yo epi konfime. Anrejistreman [dat bloke](/accountants/lock-date/) a pwoteje, ak anrejistreman lòt anrejistreman depann de yo, pa ka efase.

Itilizasyon kouran: retire yon etadkont labank ki te enpòte de fwa oswa nan move kont, epi netwaye anrejistreman egzanp yo. Sèvi ak `Search` anvan pou se sèlman ranje ou vle efase yo ki nan lis la.

### Gade Pakèt la

Li montre dokiman ou seleksyone yo youn apre lòt sou yon sèl paj. Enprime paj la pou enprime yo tout: fakti yon mwa, souch pewòl yon peryòd pewòl, nòt livrezon jounen an. Pou jwenn yon sèl PDF ak tout, enprime epi chwazi enprimant «Anrejistre kòm PDF» òdinatè ou a.

::: example
Yon kliyan sispann peye. Nan `Sales Invoices`, chèche non li, chwazi `Batch View`, koche fakti ki an reta yo, epi enprime yon seri kopi pou voye ansanm ak rapèl ou a.
:::

## Klone ak Kopye vè

Sou ekran afichaj yon dokiman:

- `Clone` kòmanse yon nouvo dokiman menm kalite a ak menm kontni an.
- `Copy to` kòmanse yon dokiman yon lòt kalite apati li: pwofòma an kòmann, kòmann an fakti, fakti an nòt kredi, fakti an resi, nenpòt dokiman an tranzaksyon ki repete.

Okenn nan yo pa anrejistre anyen toutotan ou pa klike sou `Create`, donk ou ka chanje nouvo dokiman an anvan.

Yon klòn kopye tout bagay eksepte referans lan. Referans lan kòmanse vid, oswa kòm `Automatic reference` si se valè pa defo fòmilè ou a, donk yon klòn pa janm repete nimewo orijinal la. Verifye dat la anvan ou anrejistre.

`Copy to` bay lis sèlman kalite dokiman ki gen tab yo aktive. Lè itèm kopye soti nan yon dokiman vant pou ale nan yon dokiman acha, oswa nan lòt sans lan, verifye pri yo ak kont yo sou nouvo dokiman an.

Rapò yo gen `Clone` tou. Li kopye reglaj rapò a, pa chif li yo: klone rapò dènye peryòd la epi chanje dat yo.

## Kalkil nan chan nimewo yo

Chan nimewo ki sou fòmilè yo, tankou `Qty`, `Unit price` ak `Amount`, aksepte yon kalkil nan plas yon nimewo. Tape `3*12.5`, `1200/12` oswa `(40+25)*2` epi Manager sèvi ak rezilta a. Sèvi ak `+`, `-`, `*`, `/` ak parantèz, san siy egal.

Total ki sou fòmilè a mete ajou pandan w ap tape. Si kalkil la pa konplè oswa li pa valab, chan an make kòm yon erè jiskaske ou korije l. Se rezilta a sèlman ki anrejistre: lè ou modifye anrejistreman an pita, ou wè nimewo a, pa kalkil la.

## Pyès jwenn

Sou ekran afichaj yon dokiman, ak sou ekran afichaj anrejistreman tankou kliyan, founisè ak itèm envantè, ou ka atache fichye: yon fakti eskane, yon kontra siyen, yon foto yon resi.

- Pou ajoute youn, klike sou `New Attachment` anba ekran afichaj la epi chwazi fichye a, oswa trennen fichye a sou zòn sa a.
- Klike sou non yon pyès jwenn pou louvri l. Lè ou retire l nan anrejistreman an, sa pa touche fichye orijinal la ki sou òdinatè ou.
- `Attachments` (pyès jwenn) anwo adwat nan biznis la bay lis chak fichye ki atache ansanm ak anrejistreman li fè pati a. Sèvi ak `Edit` la a pou chanje non youn.
- Lè ou voye yon dokiman pa [imèl](/customize/email/), ou ka voye pyès jwenn li yo ansanm ak li.

Fichye ki atache yo estoke apa de rès done biznis ou a. Koche `Attachments` lè ou fè yon [bakòp](/admin/backup/), sinon yo rete deyò.

## Dosye

Gen fichye ki pa fè pati okenn tranzaksyon an patikilye: deklarasyon taks ane a, yon kontra lwaye, yon polis asirans. Yon dosye se yon kote pou atache yo.

Aktive tab `Folders` la ak `Customize`, klike sou `New Folder` epi ba li yon `Description`, tankou «Dokiman taks 2025». Apre sa, louvri dosye a ak `View` epi atache fichye tankou sou nenpòt lòt anrejistreman.

Yon dosye pa gen okenn efè sou kont ou yo. Pou anrejistre plis enfòmasyon sou chak dosye, ajoute yon [chan pèsonalize](/customize/custom-fields/) ki plase sou dosye yo epi montre l kòm yon kolòn.

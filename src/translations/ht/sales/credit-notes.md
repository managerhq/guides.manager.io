---
title: "Nòt kredi ak ranbousman"
description: "Diminye sa yon kliyan dwe pou retou machandiz, erè oswa rabè, epi renmèt lajan."
sourceHash: "d6652e82c708"
---
Yon nòt kredi se kontrè yon fakti. Li diminye sa kliyan an dwe ou epi li diminye revni ou ak menm montan an. Sèvi ak youn lè:

- kliyan an retounen machandiz,
- ou te faktire twòp,
- ou dakò sou yon rabè apre ou fin faktire, oswa
- yon fakti pa t dwe fèt epi kliyan an deja genyen li.

Aktive `Credit Notes` ak `Customize`.

## Kreye yon nòt kredi

Fason ki pi rapid la se apati fakti a: louvri li, `Copy to` → `New Credit Note`. Manager kopye kliyan an ak liy yo epi li lye nòt kredi a ak fakti a. Retire liy ou p ap kredite yo epi ajiste kantite yo oswa pri yo.

Oswa klike sou `New Credit Note` nan tab `Credit Notes`.

| Chan | Sa pou ou antre |
|---|---|
| `Issue date` | Dat kredi a |
| `Reference` | Nimewo nòt kredi a |
| `Customer` | Moun w ap kredite a |
| `Sales Invoice` | Fakti li konsène a. Kite li sou `Automatic` pou Manager aplike kredi a sou fakti ki pi ansyen kliyan an genyen |
| Liy yo | Sa w ap kredite a: menm itèm oswa menm kont, menm kantite ak menm pri ki sou fakti a |
| `Amounts are tax inclusive` | Menm jan ak sou fakti a |
| `Also acts as delivery note` | Pou itèm envantè ki retounen: machandiz yo tounen nan estòk ak nòt kredi sa a |

Antre kantite yo ak montan yo kòm nonm pozitif. Yon nòt kredi deja vle di «mwens».

::: tip Yon rediksyon pri san anyen pa retounen
Si w ap retire lajan sou pri yon itèm envantè epi kliyan an kenbe machandiz la, kite `Qty` vid sou liy sa a epi antre montan rediksyon an kòm `Unit price`. San kantite, nòt kredi a diminye revni an epi li pa touche estòk la.
:::

Si ou sèvi ak nòt livrezon epi ou pa koche `Also acts as delivery note`, anrejistre machandiz ki tounen yo ak yon [nòt livrezon](/sales/delivery-notes/) ki gen yon `Qty` negatif.

## Sa li fè

Yon nòt kredi pou 200 plis 10% taks:

| Kont | Debi | Kredi |
|---|--:|--:|
| Vant | 200.00 | |
| Taks peyab | 20.00 | |
| Kont a resevwa (kliyan an) | | 220.00 |

- Si fakti a poko peye, balans ki rete pou peye a desann ak 220.
- Si fakti a te deja peye, kliyan an gen kounye a yon kredi 220 sou kont li. Eta li vin `Overpaid`.

Pou itèm envantè, machandiz ki retounen yo tounen nan `Inventory on hand` epi kou vant lan anile.

## Renmèt lajan an

Si kliyan an gen yon kredi epi li vle yon ranbousman olye li kenbe kredi a pou pwochen fwa, anrejistre yon peman:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, epi chwazi kliyan an.
3. Liy: `Account` `Accounts receivable`, apre sa kliyan an. Montan: ranbousman an.
4. `Create`.

Balans kliyan an tounen zewo. Antre montan an kòm yon nonm pozitif. Si ranbousman an konsène yon sèl fakti, chwazi li nan `Invoice`; sinon kite li sou `Automatic`.

::: warning Peman an sèlman deplase lajan
Yon peman ranbousman sou `Accounts receivable` pa diminye revni ou, ni taks ou, epi li pa remete machandiz nan estòk. Se nòt kredi a ki fè sa. Si ou dwe ranbouse kliyan an poutèt yon retou oswa paske ou te faktire twòp, fè nòt kredi a anvan, apre sa peye kredi li kreye a.
:::

## Ranbouse yon vant kach

Yon vant ki anrejistre ak yon resi san fakti pa janm pase nan `Accounts receivable`, kidonk yon nòt kredi pa gen anyen pou li diminye. Anile vant lan menm jan li te anrejistre a: ak yon resi, ak nonm negatif.

1. Louvri resi orijinal la epi klike sou `Clone`, oswa kòmanse yon `New Receipt`.
2. Kenbe yon liy pou chak bagay w ap ranbouse, ak menm `Item` oswa menm `Account` epi menm `Tax Code` ak vant lan.
3. Mete `Qty` an negatif pou machandiz k ap tounen. Si pa gen kolòn `Qty`, koche `Column` → `Qty`. Pou yon rediksyon pri san anyen pa retounen, kite `Qty` vid epi antre montan an kòm yon nonm negatif.
4. `Create`. Resi a gen yon total negatif: lajan soti nan kont labank lan, epi revni ak taks bese.

::: warning Pa ranbouse vant itèm ak yon peman
Sou yon peman, yon itèm envantè vle di w ap achte li. Yon ranbousman ki antre konsa trete kòm yon acha: li pa anile vant lan ni kou li, epi li chanje kou mwayen itèm nan. Yon resi ak yon kantite negatif trete kòm yon vant alanvè. Machandiz yo tounen nan `Inventory on hand` epi kou vant lan anile.
:::

Si achtè kach la anrejistre kòm kliyan tou epi li ta pito gen yon kredi sou kont li olye lajan an tounen, ou ka fè yon nòt kredi pito.

## Kilès pou ou sèvi

| Sitiyasyon | Fè sa |
|---|---|
| Fakti a gen yon erè epi li poko voye | Modifye fakti a |
| Fakti a te voye epi yon pati ladan l dwe anile | Nòt kredi pou pati sa a |
| Fakti a te voye epi li pa bon ditou | Nòt kredi pou tout montan an, apre sa yon nouvo fakti ki kòrèk |
| W ap ranbouse yon vant kach san fakti | Yon resi negatif. Gade [Ranbouse yon vant kach](#refunding-a-cash-sale) |
| Kliyan an peye twòp pa aksidan | Pa gen nòt kredi. Twòp ki peye a deja yon kredi. Ranbouse li ak yon peman, oswa kite li pou pwochen fakti a |
| Yon kliyan p ap janm peye | Nòt kredi si règ taks ou yo pèmèt ou reklame taks la; sinon yon [antre jounal](/accountants/journal-entries/) pou move kreyans |

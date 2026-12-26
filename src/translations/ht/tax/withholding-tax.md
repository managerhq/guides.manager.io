---
title: "Taks retni"
description: "Lè kliyan yo dwe kenbe yon pati nan sa yo dwe ou pou peye l bay gouvènman an, oswa lè ou dwe fè menm bagay la ak founisè yo."
sourceHash: "342a3184fd9f"
---
Nan kèk peyi, moun k ap peye yon fakti dwe kenbe yon pousantaj epi peye l bay otorite fiskal la nan non founisè a. Founisè a resevwa mwens lajan epi li jwenn yon sètifika pou reklame taks la kòm yon kredi.

Sa diferan de taks sou lavant, TVA oswa GST, ki jere ak [kòd taks](/tax/tax-codes/). Si taks retni pa egziste kote ou ye a, sote paj sa a.

Li diferan tou de taks ki dedui sou salè anplwaye yo, ki se yon dediksyon sou [souch pewòl](/payroll/payslips/) la.

Manager jere toude sans yo.

| Sans | Kiyès ki kenbe taks la | Reglaj |
|---|---|---|
| A resevwa | Kliyan ou yo kenbe l sou sa yo peye ou | `Withholding tax receivable` |
| A peye | Ou kenbe l sou sa ou peye founisè yo | `Withholding tax payable` |

## Aktive l

Ale nan `Settings` → `Withholding tax` epi koche youn oswa toude. Chak youn ajoute kont bilan pa li ak yon kaz pou koche `Withholding tax` sou fakti yo.

Taks retni anrejistre sou fakti sèlman. Yon resi oswa yon peman pa gen kaz konsa, donk yon vant ki gen retni ladan dwe antre kòm yon fakti vant, menm si li peye sou plas.

## Lè kliyan yo kenbe taks sou ou

### Sou fakti a

Sou yon fakti vant, koche `Withholding tax` epi antre yon `Rate` an pousan, oswa yon `Amount`.

Yon `Rate` aplike sou total fakti a, ansanm ak nenpòt taks sou lavant, TVA oswa GST ki sou li. Si règ ou a diferan, pa egzanp yon pousantaj sou montan anvan taks la, oswa to diferan pou liy diferan, kalkile chif la ou menm epi antre l kòm yon `Amount`.

Total fakti a pa chanje. Pati ki retni an soti nan sa kliyan an dwe ou epi li pase nan yon balans apa, ki kenbe pa kliyan tou: `Withholding tax receivable`.

::: example
Fakti pou 1,000. Kliyan an dwe kenbe 10%.

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa (kliyan) | 900.00 | |
| Taks retni a resevwa (kliyan) | 100.00 | |
| Vant | | 1,000.00 |

Kliyan an peye ou 900 epi fakti a peye nèt.
:::

Tab `Customers` la gen yon kolòn `Withholding tax receivable` ki montre sa chak kliyan kenbe epi ki poko gen sètifika.

Yon [nòt kredi](/sales/credit-notes/) gen menm kaz pou koche `Withholding tax` la. Sèvi ak li lè ou kredite yon fakti ki te gen taks retni, pou montan ki retni an diminye tou.

### Lè sètifika a rive

Kliyan an ba ou yon sètifika ki pwouve li te peye 100 an bay otorite fiskal la.

Fason ki pi rapid la se apati tab `Customers` la: klike sou chif kliyan an nan kolòn `Withholding tax receivable` la, apre sa sou `New Receipt`. Kliyan an ranpli deja. Antre `Date` la, `Amount` la ak yon `Description`, tankou nimewo sètifika a.

Oswa aktive tab `Withholding Tax Receipts` la ak `Customize` epi klike sou `New Withholding Tax Receipt`. Tab la bay lis tout sètifika ou anrejistre yo.

| Kont | Debi | Kredi |
|---|--:|--:|
| Taks retni | 100.00 | |
| Taks retni a resevwa (kliyan) | | 100.00 |

`Withholding tax` se yon aktif: taks ki deja peye nan non ou, ou ka dedui l sou pwòp taks ou gen pou peye. Kont lan parèt depi ou anrejistre premye resi taks retni ou.

### Lè ou sèvi ak kredi a nan deklarasyon taks ou

Reklamasyon kredi a fèt nan deklarasyon taks la, pa nan Manager. Apre sa, elimine montan ou te reklame a ak yon [antre jounal](/accountants/journal-entries/) ki kredite `Withholding tax`. Sa pou ou debite a depann de taks kiyès li te peye:

| Taks la se | Debite |
|---|---|
| Yon taks biznis la, tankou enpo sou revni sosyete | Kont depans taks oswa kont pasif taks li diminye a |
| Enpo sou revni pèsonèl pwopriyetè a, tankou pou yon biznis endividyèl oswa yon sosyete an non kolektif | Kont kapital pwopriyetè a, kòm prelèvman |

| Kont | Debi | Kredi |
|---|--:|--:|
| Depans enpo sou revni | 100.00 | |
| Taks retni | | 100.00 |

Kontab ou ap di ou kilès ki aplike.

## Lè ou kenbe taks sou founisè yo

### Sou fakti acha a

Antre fakti acha a ak tout pri li, ak kont ak kòd taks li abitye genyen yo. Apre sa, koche `Withholding tax` epi antre to a oswa montan an. Retni an se pa yon depans pou ou: depans lan rete nan tout montan an, se sèlman sa ou dwe founisè a ki desann.

::: example
Fakti yon founisè pou 2,000. Ou dwe kenbe 5%.

| Kont | Debi | Kredi |
|---|--:|--:|
| Frè konsiltasyon | 2,000.00 | |
| Kont a peye (founisè) | | 1,900.00 |
| Retansyon taks pou peye (founisè) | | 100.00 |

Ou peye founisè a 1,900.
:::

Tab `Suppliers` la gen yon kolòn `Withholding tax payable`.

### Peye l bay otorite fiskal la

Nan tab `Suppliers` la, klike sou chif founisè a nan kolòn `Withholding tax payable` la, apre sa sou `New Payment`. Peman an louvri ak yon liy pou `Withholding tax payable`, ak founisè a epi montan ou dwe a ki ranpli deja. Chwazi kont labank lan epi anrejistre.

Ou ka kòmanse nan `Payments` tou: sou liy lan chwazi kont `Withholding tax payable`, apre sa founisè a.

| Kont | Debi | Kredi |
|---|--:|--:|
| Retansyon taks pou peye (founisè) | 100.00 | |
| Lajan ak ekivalan lajan | | 100.00 |

Sa pa chanje sa ou dwe founisè a. Peye l 1,900 ki rete a jan ou abitye fè l.

Si ou dwe bay founisè yo yon sètifika, oswa mete yo nan lis sou yon deklarasyon, ekran ki dèyè chak chif nan kolòn `Withholding tax payable` la bay lis chak montan ki retni epi ki peye pou founisè sa a.

## Sa pou ou verifye lokalman

To yo, ki peman ki konsène, si pousantaj la aplike anvan oswa apre taks sou lavant, ak jan sètifika yo ye, tout sa depann de peyi ou. Mande kontab ou oswa otorite fiskal la, epi antre yon `Amount` olye yon `Rate` lè kalkil la pa yon senp pousantaj sou fakti a.

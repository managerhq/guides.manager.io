---
title: "Souch pewòl"
description: "Konfigire itèm souch pewòl yo, kreye yon souch pewòl, peye anplwaye a, epi remèt sa ou te retire yo. Ak yon egzanp detaye."
sourceHash: "594e5123bd7a"
---
Yon souch pewòl di sa yon anplwaye touche nan yon peryòd pewòl, sa yo retire sou li, ak sa li resevwa. Nan liv ou yo, li anrejistre kou salè a ak sa ou dwe anplwaye a, otorite fiskal la ak lòt moun.

Yon souch pewòl pa deplase lajan. Peye anplwaye a se yon etap apa.

::: note Manager pa kalkile taks
Manager pa konnen barèm enpo sou revni peyi ou ni to sekirite sosyal yo. Se ou ki kalkile dediksyon yo, oswa ou sèvi ak yon kalkilatris otorite fiskal ou, epi ou antre montan yo. Gade `Extensions` nan ba ki anlè a: kèk peyi gen yon modil anplis pou pewòl.
:::

## 1. Konfigire itèm souch pewòl yo

Itèm souch pewòl yo se blòk ou bati avèk yo: kalite remunerasyon, dediksyon ak kontribisyon ki parèt sou souch pewòl ou yo. Konfigire yo yon sèl fwa nan `Settings` → `Payslip Items`.

| Kalite | Sa li ye | Egzanp | Sa ou chwazi |
|---|---|---|---|
| Remunerasyon (sou ekran an: «Benefis») | Sa anplwaye a touche | Salè mansyèl, salè alè, èdtan siplemantè, bonis, komisyon | Yon kont depans, tankou «Salè» |
| Dediksyon | Sa yo retire sou salè anplwaye a | Enpo sou revni ki kenbe alasous, kontribisyon pansyon anplwaye a, ranbousman prè | Dabitid yon kont pasif, tankou «Taks sou pewòl pou peye» |
| Kontribisyon | Sa ou peye anplis sou salè anplwaye a | Kontribisyon pansyon patwon an, sekirite sosyal patwon an | Yon kont depans ak yon kont pasif |

Kreye kont yo anvan nan [plan kontab](/accountants/chart-of-accounts/) ou. Men kèk kont tipik:

- Depans: «Salè», «Kontribisyon pansyon patwon»
- Pasif: «Taks sou pewòl pou peye», «Pansyon pou peye»

Yon itèm ki pa gen kont voye montan li yo nan `Suspense`.

Kèk bagay ki ede lè w ap deside sou itèm ak kont yo:

- **Itèm yo se sa anplwaye a wè. Kont yo se sa ou menm ou wè.** Plizyè itèm ka pataje yon sèl kont. «Salè nòmal», «Peman konje» ak «Èdtan siplemantè» ka tout ale nan «Salè», oswa chak nan pwòp kont pa l si ou vle wè yo apa nan deklarasyon pèt ak pwofi a. Verifye si otorite fiskal ou mande pou kèk kalite salè deklare apa.
- **Chwazi kont yon dediksyon lè ou mande tèt ou kiyès k ap resevwa lajan an.** Taks ale jwenn otorite fiskal la, kotizasyon sendika ale jwenn sendika a, kidonk sa yo se kont pasif. Yon dediksyon biznis la kenbe pou tèt li, tankou ranbousman yon prè bay anplwaye, ale nan kont aktif ki kenbe prè a. Gade [Avans ak prè bay anplwaye](/payroll/employees/#advances-and-loans-to-staff).
- **Yon kontribisyon se yon kou ak yon dèt an menm tan.** Ou peye l anplis sou salè anplwaye a, kidonk se yon depans. Ou poko remèt li, kidonk se yon pasif tou. Se pou sa yon itèm kontribisyon gen de kont. Kontribisyon pansyon patwon an ak pa anplwaye a ka pataje yon sèl kont pasif, piske toude ale nan menm fon an.
- **Ansyen itèm.** Koche `Inactive` sou yon itèm ou pa sèvi ankò. Li rete sou ansyen souch pewòl yo.

## 2. Kreye yon souch pewòl

Aktive `Payslips` ak `Customize`. Klike sou `New Payslip`.

| Chan | Sa pou antre |
|---|---|
| `Date` | Dat peman an, oswa dènye jou peryòd pewòl la |
| `Reference` | Pa obligatwa |
| `Employee` | Pou kiyès li ye |
| `Description` | Pa egzanp «Salè mwa mas» |
| Liy `Earnings` | `Item`, `Description` ki pa obligatwa, `Units` ak to (pa egzanp kantite èdtan × to alè; pou yon salè mansyèl, 1 × montan an) |
| Liy `Deductions` | `Item`, `Amount` |
| Liy `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Li enprime total depi kòmansman ane a sou souch pewòl la. Antre dat total yo kòmanse a |

Klike sou `Create`. Souch pewòl la montre `Gross pay`, `Deduction`, `Net pay` ak `Contribution`.

- **Salè brit** = total remunerasyon yo
- **Pèman nè** (salè nèt) = salè brit − dediksyon. Se sa anplwaye a resevwa.
- **Kontribisyon** yo pa chanje salè nèt la.

## 3. Egzanp detaye

Maria touche 3,000 pa mwa. Ou kenbe 450 pou enpo sou revni ak 150 pou pansyon li. Ou kontribye 240 anplis pou pansyon li.

| | Montan |
|---|--:|
| Remunerasyon: Salè mansyèl | 3,000.00 |
| Dediksyon: Enpo sou revni | 450.00 |
| Dediksyon: Pansyon (anplwaye) | 150.00 |
| **Salè nèt** | **2,400.00** |
| Kontribisyon: Pansyon (patwon) | 240.00 |

Sa souch pewòl la fè nan kont ou yo:

| Kont | Debi | Kredi |
|---|--:|--:|
| Salè | 3,000.00 | |
| Kontribisyon pansyon patwon | 240.00 | |
| Taks sou pewòl pou peye | | 450.00 |
| Pansyon pou peye | | 390.00 |
| Kont konpansasyon anplwaye (Maria) | | 2,400.00 |

Kou salè ou pou mwa a se 3,240. Ou dwe Maria 2,400, otorite fiskal la 450 ak fon pansyon an 390.

## 4. Peye anplwaye a

Gen twa fason pou kòmanse peman an. Yo tout fini ak menm ekriti a.

| Sitiyasyon | Fè sa |
|---|---|
| Yon souch pewòl pou yon anplwaye | Louvri souch pewòl la epi klike sou `Copy to` → `New Payment`. Liy lan ranpli ak `Employee clearing account`, anplwaye a ak salè nèt la. Chwazi kont labank lan nan `Paid from` |
| Tout moun yon sèl kou, jou pewòl la | Nan tab `Employees`, louvri `Amount to pay` epi klike sou `New Payment`. Peman an gen yon liy pou chak anplwaye ou dwe, ak montan ou dwe a. Nan `Payee`, antre yon bagay tankou «Pewòl» |
| Alamen | `Payments` → `New Payment`. `Paid from`: kont labank ou. Liy: `Account` `Employee clearing account`, epi anplwaye a. Montan: sa w ap peye a |

Si ou dwe yon anplwaye pou plis pase yon souch pewòl, oswa pou reklamasyon depans tou, peye tout balans li nan yon sèl liy. Klike sou balans lan nan tab `Employees` pou wè sa ki ladan l.

Anrejistre yon peman pa voye okenn lajan. Fè virman labank yo, ekri chèk yo oswa ranpli anvlòp salè yo tou.

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont konpansasyon anplwaye (Maria) | 2,400.00 | |
| Lajan ak ekivalan lajan | | 2,400.00 |

Balans Maria tounen a zewo.

::: warning Pa anrejistre salè ou peye yo kòm yon depans
Depans lan te deja anrejistre ak souch pewòl la. Si peman an ale nan «Salè» tou, kou salè ou double epi `Employee clearing account` kontinye ap grandi. Peman bay anplwaye ale nan `Employee clearing account`.
:::

## 5. Remèt dediksyon yo

Lè ou peye otorite fiskal la, anrejistre yon peman nan «Taks sou pewòl pou peye». Lè ou peye fon pansyon an, anrejistre yon peman nan «Pansyon pou peye». Kont sa yo dwe tounen a zewo apre chak peman.

## Souch pewòl ki repete

Pou anplwaye ki touche yon salè fiks epi ki gen menm souch pewòl la chak mwa, konfigire yon souch pewòl ki repete nan `Settings` → `Recurring Transactions`. Gade [Tranzaksyon ki repete](/customize/recurring-transactions/).

## Voye souch pewòl yo

Nan ekran ki afiche yon souch pewòl, sèvi ak `Print`, `PDF` oswa `Email`. Pou enprime tout yon pewòl yon sèl kou, sèvi ak `Batch View` nan tab `Payslips`.

## Pwojè ak divizyon

Liy remunerasyon yo ka pote yon `Project` ak yon `Division`, konsa kou salè a ka afekte nan yon travay oswa nan yon depatman.

## Kesyon moun poze souvan

**Yon anplwaye resevwa yon move montan.** Modifye souch pewòl la. Balans li montre diferans lan, epi ou regle l ak pwochen peman an.

**Peman konje, peman maladi, alokasyon.** Kreye yon itèm remunerasyon pou chak kalite ou vle wè apa sou souch pewòl yo ak nan `Payslip Summary`.

**Avantaj ki takse men ki pa peye an kach.** Ajoute yo kòm yon itèm remunerasyon epi retire menm montan an ak yon itèm dediksyon, konsa salè nèt la pa chanje alòske total pou taks yo kòrèk.

**Kontraktè.** Yon kontraktè ki voye fakti ba ou se yon founisè, se pa yon anplwaye.

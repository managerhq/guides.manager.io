---
title: "Kliyan"
description: "Ajoute moun ak biznis ou vann a kredi, li sa chak kliyan dwe ou, epi voye etadkont."
sourceHash: "810b109ce1fd"
---
Nan Manager, yon kliyan se yon moun ou voye fakti ba li epi ki peye pita. Ou pa bezwen yon fich kliyan pou yon moun ki peye sou plas: anrejistre yon [resi](/banking/receipts-and-payments/) epi tape non li.

Aktive tab `Customers` ak `Customize`.

## Ajoute yon kliyan

Louvri `Customers`, klike sou `New Customer`, ranpli fòm nan epi klike sou `Create`.

| Chan | Sa li fè |
|---|---|
| `Name` | Non kliyan an, jan li enprime sou dokiman yo |
| `Code` | Opsyonèl. Ou ka tape kòd la olye non an lè w ap chwazi kliyan an |
| `Credit limit` | Pi gwo kantite lajan ou dakò pou kliyan an dwe ou. Manager montre konbyen kredi ki rete. Li pa anpeche ou fè fakti ki depase limit la |
| `Currency` | Li parèt si ou gen deviz etranje. Lè sa a, tout pwofòma, kòmann, fakti ak nòt kredi pou kliyan sa a fèt nan deviz sa a |
| `Billing address` | Li ranpli otomatikman sou pwofòma, kòmann, fakti ak nòt kredi |
| `Delivery address` | Li ranpli sou nòt livrezon yo. Li parèt si ou sèvi ak tab `Delivery Notes` |
| `Email` | Yo sèvi ak li lè ou voye yon dokiman bay kliyan an pa imèl |
| `Division` | Li parèt si ou sèvi ak divizyon |
| `Control account` | Li parèt si ou te kreye kont kontwòl pèsonalize pou kliyan |
| `Autofill` → `Sales Invoice` → `Due date` | Kondisyon peman ou bay kliyan sa a, pa egzanp `Net` 30 `Days`. Nouvo fakti pou kliyan an kòmanse ak kondisyon sa yo |
| `Autofill` → `Billable Time` → `Hourly rate` | Li parèt si ou sèvi ak tan faktirab |
| `Inactive` | Li kache kliyan an nan lis yo. Istorik la rete |

::: tip Sa kòd yo itil pou li
Yon `Code` pèmèt ou distenge de kliyan ki gen menm non. Li pèmèt ou tou mete chak depatman oswa chak branch yon gwo kliyan kòm yon kliyan apa, chak ak pwòp fakti li ak pwòp balans li.
:::

Pou nenpòt lòt enfòmasyon ou vle kenbe sou yon kliyan, tankou yon wout livrezon oswa yon zòn vant, ajoute yon [chan pèsonalize](/customize/custom-fields/).

Yon nouvo kliyan pa dwe anyen. Si yon kliyan te deja dwe ou lajan lè ou te kòmanse sèvi ak Manager, antre fakti li poko peye yo: gade [Balans douvèti](/accountants/starting-balances/).

## Retire yon kliyan

Ou ka efase yon kliyan sèlman toutotan pa gen anyen ki fè referans ak li: `Edit`, apre sa `Delete`. Depi yon kliyan gen fakti oswa lòt tranzaksyon, Manager refize epi li bay lis sa ki fè referans ak li. Pito ou koche `Inactive`. Dekoche li si kliyan an tounen.

## Li lis la

Sèvi ak `Edit columns` pou chwazi kolòn yo. Men sa ki pi itil yo:

| Kolòn | Sa li vle di |
|---|---|
| `Accounts receivable` | Sa kliyan an dwe ou kounye a, nan lajan pa li. Klike pou wè tranzaksyon ki dèyè chif la |
| `Status` | `Paid` lè balans lan se zewo, `Unpaid` lè li dwe ou, `Overpaid` lè se ou ki dwe li |
| `Available credit` | `Credit limit` mwens `Accounts receivable`. Li vid si pa gen limit ki fikse |
| `Uninvoiced` | Tan faktirab ak depans faktirab pou kliyan an ou poko faktire. Klike pou faktire yo |
| `Qty to deliver` | Machandiz ou faktire bay kliyan an men ou poko livre |
| `Qty to invoice` | Machandiz ou livre bay kliyan an men ou poko faktire |
| `Withholding tax receivable` | Taks kliyan an te kenbe sou peman yo, epi w ap tann yon sètifika pou li |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Konbyen nan chak kliyan an genyen. Klike sou yon chif pou wè yo |

Total kolòn `Accounts receivable` la se liy `Accounts receivable` ki nan bilan ou.

## Yon kliyan ki gen yon balans kreditè

`Overpaid` ak yon `Accounts receivable` negatif vle di se ou ki dwe kliyan an. Sa rive lè:

- li te peye yon avans anvan ou te fè fakti a,
- li te peye de fwa oswa li te peye twòp, oswa
- ou te bay yon nòt kredi apre li te fin peye.

Pwochen fakti li a sèvi ak kredi a otomatikman. Si ou pito renmèt lajan an, gade [Nòt kredi ak ranbousman](/sales/credit-notes/).

## Etadkont

Yon etadkont se yon rezime ou voye bay yon kliyan pou raple li sa li dwe. Gen de kalite, toude anba `Reports`:

| Rapò | Sa li montre | Lè pou sèvi ak li |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Chak fakti ki poko peye, ak dat echeyans li ak balans li | Pou reklame peman |
| `Customer Statements (Transactions)` | Tout fakti, nòt kredi ak peman nan yon peryòd, ak yon balans pwogresif | Lè yon kliyan vle konpare dosye pa li ak pa ou |

Klike sou rapò a, apre sa sou `New Report`, chwazi kliyan an ak dat yo, epi `Create`. Apati etadkont lan ou ka `Print`, fè yon `PDF` oswa voye li ak `Email`.

Yon etadkont pa gen okenn efè sou kont ou yo. Sou yon etadkont tranzaksyon, fakti yo se debi (kliyan an dwe plis) epi peman yo se kredi (kliyan an dwe mwens).

::: note Vant kach yo pa parèt sou etadkont
Yon etadkont montre sa ki pase nan balans `Accounts receivable` kliyan an. Yon vant ki anrejistre sèlman kòm yon resi nan yon kont revni pa janm touche balans sa a, kidonk li pa parèt, menm si ou te chwazi kliyan an nan `Paid by`.
:::

## Kiyès ki dwe ou, epi ak konbyen reta

`Reports` → `Aged Receivables` bay lis fakti ki poko peye yo selon kantite reta yo genyen. Gade li chak semèn. Gade [Tout rapò yo](/reports/all-reports/).

## Pòtay kliyan

Sou edisyon sèvè a ak edisyon cloud la, ou ka kite yon kliyan gade pwòp dokiman li sou entènèt.

### Mete youn sou pye

Ale nan `Settings` → `Customer Portals`, klike sou `New Customer Portal`, chwazi kliyan an epi koche sa li gen dwa wè: pwofòma vant, kòmann vant, fakti vant, nòt kredi, nòt livrezon.

### Bay kliyan an aksè

Pa gen non itilizatè ni modpas. Pòtay la se yon adrès wèb ki gen yon long idantifyan o aza ladan l, epi nenpòt moun ki gen adrès la ka louvri li.

1. Nan `Settings` → `Customer Portals`, klike sou `View` bò kote pòtay la.
2. Chan `Customer Portal` la montre yon lyen, `Go to Customer Portal`. Kopye adrès lyen an.
3. Voye adrès la bay kliyan an.

### Sa kliyan an wè

- Yon paj `Summary` ak non li, adrès faktirasyon li, adrès livrezon li ak imèl li, jan ou genyen yo nan dosye ou.
- Yon lis pou chak kalite dokiman ou te koche. Lis fakti yo montre total chak fakti, balans ki rete pou peye a, epi si li peye.
- Chak dokiman ka louvri epi enprime.

Pòtay la se pou lekti sèlman. Kliyan an pa ka chanje anyen, epi li pa ka wè resi, etadkont ni rapò. Li li done ou yo an dirèk, kidonk yon fakti ki nouvo oswa ki modifye ap parèt pwochen fwa kliyan an gade.

### Sa pou ou konnen

- Navigatè kliyan an dwe kapab rive jwenn Manager ou a. Sou edisyon cloud la, se toujou konsa. Sou edisyon sèvè a, sèvè ou a dwe aksesib apati entènèt la. Sou edisyon desktop la, lyen an louvri sèlman sou pwòp òdinatè ou.
- Pou chanje sa kliyan an wè, modifye pòtay la epi koche oswa dekoche kalite dokiman yo.
- Pou fèmen pòtay la, modifye li epi klike sou `Delete`. Adrès la sispann mache menm kote a.

::: warning Trete lyen an tankou yon kle
Nenpòt moun ki mete men sou adrès la wè menm dokiman yo, ak pri ou yo sou yo. Pèsonn pa ka devine li, men yo ka voye li bay yon lòt moun. Koche sèlman kalite dokiman kliyan an bezwen, epi efase pòtay la si adrès la tonbe nan move men.
:::

## Yon founisè ki kliyan tou

Kreye li yon fwa nan chak tab. Apati ekran `View` yon kliyan, `Copy to` → `New Supplier` kopye enfòmasyon yo lòt bò a. De balans li yo rete separe. Pou konpanse youn ak lòt, gade [Peye founisè](/purchases/paying-suppliers/).

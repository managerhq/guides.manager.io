---
title: "Rapò pèsonalize ak rechèch avanse"
navTitle: "Rapò pèsonalize"
description: "Bati pwòp rapò ou apati gran liv la, oswa pwòp vi ou sou nenpòt lis, lè ou chwazi kolòn, filt, triyaj ak gwoupman."
sourceHash: "1ab2f21e90d6"
---
Lè pa gen okenn rapò entegre ki reponn kesyon ou an, Manager gen de zouti ki kite ou konsevwa pa ou. Yo pataje menm kat eleman debaz yo:

| Eleman | Sa li deside |
|---|---|
| `Select` | Ki kolòn pou montre |
| `Where` | Ki ranje pou mete ladan l |
| `Order by` | Kijan pou triye |
| `Group by` | Dapre kisa pou fè total |

`Select` toujou la. Twa lòt yo se kaz pou koche: koche youn pou ajoute liy li yo.

| | Rapò pèsonalize | Rechèch avanse |
|---|---|---|
| Yo travay sou | Tranzaksyon gran liv la: chak ekriti nan biznis la | Ranje yon sèl tab, tankou fakti vant oswa kliyan |
| Ou jwenn yo nan | `Reports` → `Custom Reports` | Lis dewoulant ki bò kote `Search` sou nenpòt lis |
| Yo bon pou | «Depans pa founisè», «vant pa pwojè ak pa mwa» | «Fakti ki poko peye ki depase 1,000», «kliyan ki nan yon sèl vil» |

## Rechèch avanse

Yon rechèch avanse se yon vi sou yon lis, ki anrejistre.

### Kreye youn

1. Louvri tab la, pa egzanp `Sales Invoices`.
2. Louvri lis dewoulant ki bò kote bwat `Search` la epi klike sou `New Advanced Query`.
3. Ba li yon `Name`.
4. Nan `Select`, chwazi kolòn yo.
5. Si ou vle, ajoute kondisyon, triyaj ak gwoupman.
6. Klike sou `Create`.

Rechèch la anrejistre pou tab sa a. Chwazi l nan menm lis dewoulant lan chak fwa ou bezwen l.

### Kondisyon

Chak kondisyon konpare yon kolòn ak yon valè: egal ak, gen ladan l, pi gran pase, vid, elatriye. Tout kondisyon yo dwe vre pou yon ranje parèt.

### Gwoupman

Gwoupe dapre yon kolòn pou jwenn yon ranje pou chak valè. Kolòn ki gen chif yo adisyone.

### Egzanp

| Tab | Rechèch | Konfigirasyon |
|---|---|---|
| `Sales Invoices` | Fakti an reta pa kliyan | Kote: `Status` se `Overdue`. Gwoup pa: `Customer`. Chwazi: `Customer`, `Balance due` |
| `Sales Invoices` | Fakti mwa sa a | Kote: `Issue date` tonbe nan mwa a. Òd pa: `Issue date` |
| `Payments` | Peman pou yon sèl benefisyè | Kote: `Payee` gen non an ladan l |
| `Inventory Items` | Itèm pou kòmande ankò | Kote: `Qty to order` pi gran pase 0. Chwazi: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kliyan ki depase limit yo | Kote: `Available credit` pi piti pase 0 |

Chan pèsonalize yo ka sèvi kòm kolòn, kòm kondisyon ak kòm gwoup. Se prensipal rezon pou ajoute yo: gade [Chan pèsonalize](/customize/custom-fields/).

Sèvi ak `Copy to clipboard` pou pote rezilta a nan yon fèy kalkil.

## Rapò pèsonalize

Yon rapò pèsonalize entèwoje gran liv la: chak debi ak chak kredi Manager tire nan dokiman ou yo.

### Kreye youn

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Antre yon `Name` ak peryòd la nan `From` ak `To`.
3. Chwazi `Accounting method`.
4. Bati rechèch la ak `Select`, epi, si ou vle, ak kondisyon, lòd ak gwoupman.
5. Klike sou `Create`.

Chak liy `Select` tounen yon kolòn. Si non chan an long, tape yon tit ki pi kout pou li nan `Alias`. Lè `Group by` koche, ou ka koche `Groups to collapse` tou, ki montre chak gwoup kòm yon sèl liy total.

### Sa ou ka mande

Chak ekriti nan gran liv la konnen dat li, kont li, montan li, dokiman li soti ladan l, epi, lè sa aplikab, kliyan an, founisè a, itèm envantè a, pwojè a, divizyon an ak kòd taks la. Kidonk ou ka mande bagay tankou:

| Kesyon | Gwoupe pa | Kondisyon |
|---|---|---|
| Depans pa founisè | Founisè | Kont lan nan gwoup depans ou yo |
| Vant pa pwojè | Pwojè | Kont lan se kont vant ou an |
| Depans pa divizyon ak pa kont | Divizyon, kont | – |

Kòmanse ak yon ti seleksyon ak yon peryòd kout, gade rezilta a, epi amelyore l.

De bagay ki konn pran moun:

- **Ranje yo se ekriti, pa dokiman.** Yon sèl fakti vant pou yon itèm envantè pase ekriti nan kont a resevwa, vant, taks, envantè ak kou vant, kidonk san kondisyon li parèt plizyè fwa. Ajoute yon kondisyon `Where` sou kont lan pou kenbe ekriti ou vle yo.
- **Kondisyon yo mare ak «epi».** Yon ekriti dwe pase nan chak kondisyon. Pa gen «oswa»: pou jwenn «sa a oswa sa a», eskli tout rès la pito.

Pou fè yon varyant yon rapò, louvri l ak `View`, klike sou `Clone` epi chanje kopi a.

## Kilès pou sèvi ki lè

| Ou vle | Sèvi ak |
|---|---|
| Yon lòt seri kolòn sou yon lis | `Edit columns`: gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/) |
| Yon lis dokiman ki filtre oswa ki gen total | Yon rechèch avanse |
| Total mouvman kont dapre yon dimansyon | Yon rapò pèsonalize |
| Eta estanda yo | [Tout rapò yo](/reports/all-reports/) |

---
title: "Resi ak peman"
description: "Anrejistre lajan k ap antre ak lajan k ap soti. Chak chan ki nan fòm yo, ak ka ki pi kouran yo eksplike etap pa etap."
sourceHash: "1afc8d0c0824"
---
Yon **resi** anrejistre lajan ki rive nan yon kont labank oswa yon kont lajan kach. Yon **peman** anrejistre lajan ki soti nan youn. Ansanm, yo kouvri pifò nan sa yon ti biznis anrejistre.

De fòm yo se imaj youn lòt nan glas, kidonk gid sa a dekri resi a epi li siyale kote peman an diferan.

## Anrejistre yon resi

Louvri `Receipts` epi klike sou `New Receipt`.

| Chan | Sa pou ou antre |
|---|---|
| `Date` | Jou ou te resevwa lajan an |
| `Reference` | Si ou vle: yon nimewo resi, oswa referans ki sou etadkont labank la |
| `Paid by` | Kilès ki peye: `Customer`, `Supplier` oswa `Other`. Ak `Other` ou ka tape nenpòt non |
| `Received in` | Kont labank oswa kont lajan kach lajan an antre ladan l |
| `Cleared` | Sèlman pou kont ki ka gen tranzaksyon an atant. Gade [Kont labank ak kont lajan kach](/banking/bank-accounts/) |
| `Description` | Si ou vle, yon rezime pou tout resi a |

Apre sa, liy yo. Chak liy di pou kisa yon pati nan lajan an te ye.

| Kolòn | Sa pou ou antre |
|---|---|
| `Item` | Si ou vle. Yon itèm envantè oswa yon itèm ki pa nan envantè. Li ranpli rès liy lan |
| `Account` | Pou kisa lajan an te ye |
| `Description` | Si ou vle, plis detay |
| `Qty`, `Unit price` | Yo parèt si ou aktive kolòn sa yo. Sinon gen yon sèl `Amount` |
| `Tax Code` | Li parèt depi ou gen kòd taks |
| `Project`, `Division` | Yo parèt si ou sèvi ak yo epi kont lan pèmèt yo |

Klike sou `Add line` pou separe yon sèl resi sou plizyè kont. Klike sou `Create` lè ou fini.

Sou yon **peman**, `Paid by` tounen `Payee` epi `Received in` tounen `Paid from`. Tout rès la menm.

## Chwazi kont lan

Kont lan reponn kesyon «pou kisa lajan sa a te ye?».

| Sitiyasyon | Kont pou chwazi |
|---|---|
| Yon lavant kach | Kont revni lavant ou, oswa chwazi itèm envantè a |
| Yon kliyan ki peye yon fakti | `Accounts receivable`, apre sa kliyan an, apre sa fakti a |
| Peye fakti yon founisè | `Accounts payable`, apre sa founisè a, apre sa fakti a |
| Peye yon bòdwo ou pa t janm antre kòm fakti | Kont depans lan: lwaye, elektrisite, gaz |
| Pwopriyetè a ki mete lajan oswa ki retire lajan | `Capital Accounts`, apre sa pwopriyetè a |
| Peye salè yon anplwaye | `Employee clearing account`, apre sa anplwaye a |
| Achte ekipman | `Fixed assets, at cost`, apre sa aktif la |
| Peye taks bay Leta | `Tax payable` |
| Yon prè ou resevwa oswa ou ranbouse | Kont prè a |
| Enterè labank ou resevwa, frè labank ou peye | Yon kont revni, yon kont depans |

Si ou pa fin sèten si yon bagay se revni oswa depans toutbon, li [Bagay ki pa ni revni ni depans](/concepts/not-income-not-expense/).

Si ou kite `Account` vid, montan an ale nan `Suspense` jiskaske ou tounen chwazi youn.

## Taks sou resi ak peman

Montan ki sou resi ak peman yo konsidere kòm montan ki **gen taks ladan**, sof si ou di lekontrè. Si ou te resevwa 110 epi kòd taks la se 10%, antre 110 epi Manager kalkile 100 se revni epi 10 se taks.

Koche `Amounts are tax exclusive` si montan w ap tape yo se montan anvan taks.

Se lekontrè fakti yo, kote montan yo pa gen taks ladan sof si ou koche `Amounts are tax inclusive`. Gade [Taks sou tranzaksyon](/tax/tax-on-transactions/).

## Opsyon ki anba liy yo

| Opsyon | Sa li fè |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Li ajoute kolòn sa yo nan liy yo |
| `Amounts are tax exclusive` | Taks la ajoute anplis sou montan yo |
| `Fixed total` | Ou antre total ki te vrèman bouje labank la. Si liy yo bay yon lòt total, diferans lan ale nan `Suspense`. Li itil lè ou konnen total la men ou poko konnen kijan pou separe l |
| `Custom title` | Li chanje tit ki sou dokiman enprime a |
| `Footers` | Li ajoute tèks anba nèt nan dokiman enprime a |

## Egzanp etap pa etap

### Yon lavant kach

Yon kliyan achte machandiz pou 55.00, ak 10% taks ladan, epi li peye kach.

- `Received in`: Kès boutik la. `Paid by`: `Other`.
- Liy: `Account` Vant, `Tax Code` 10%, montan 55.00.

Manager anrejistre 50.00 lavant ak 5.00 taks ou dwe.

Yon lavant kach pa oblije peye ak biye ak pyès monnen. Se nenpòt lavant kote kliyan an peye menm kote a, kidonk pa bezwen fakti. Yon boutik ki fè anpil ti lavant ka antre yon sèl resi pou tout lajan jounen an, olye youn pou chak lavant.

::: note Sa yon lavant kach kite deyò
Yon resi ki ale dirèkteman nan yon kont revni oswa sou yon itèm pa janm touche `Accounts receivable`. Kidonk li pa sèvi ak yon kredi kliyan an genyen lakay ou, epi li pa parèt sou etadkont kliyan an, menm si ou chwazi kliyan an nan `Paid by`. Si ou bezwen youn oswa lòt, fè yon fakti vant epi anrejistre resi a sou fakti sa a. Se menm bagay la lè ou achte nan men yon founisè ak yon senp peman.
:::

### Yon kliyan peye yon fakti

Fason rapid la: louvri fakti a, klike sou `Copy to` → `New Receipt`, chwazi kont labank la, klike sou `Create`. Gade [Resevwa peman](/sales/getting-paid/).

### Yon sèl peman ki kouvri plizyè bagay

Ou peye 1,340 nan yon kenkayri: 900 materyo pou yon travay, 240 zouti ak 200 pwodui netwayaj.

- Twa liy, chak ak pwòp kont li ak pwòp montan li.

Etadkont labank la montre yon sèl retrè 1,340 epi Manager montre menm bagay la, pandan depans ou yo separe kòrèkteman.

### Yon ranbousman nan men yon founisè

- `Paid by`: `Supplier`, chwazi founisè a.
- Liy: menm kont depans acha orijinal la te ale ladan l lan. Ranbousman an diminye depans sa a.

Si acha orijinal la te yon fakti acha ki gen yon nòt debi, pito ou sèvi ak `Accounts payable` ak founisè a. Gade [Nòt debi](/purchases/debit-notes/).

### Yon peman ki rejte

Chèk yon kliyan tounen san l pa peye, oswa labank reprann yon depo. Gade [Peman ki rejte ak peman ki anile](/banking/bounced-payments/).

## Lis yo

Lis `Receipts` ak `Payments` yo montre dat la, ki lè tranzaksyon an pase labank, referans lan, kilès ki peye oswa kilès yo peye, kont labank la, deskripsyon an, kont ki itilize yo ak montan an. Sèvi ak `Search` pou jwenn yon tranzaksyon dapre montan, non oswa referans.

Transfè ant kont yo pa nan lis sa yo. Yo gen pwòp tab pa yo. Toulètwa kalite yo parèt ansanm lè ou klike sou balans yon kont nan tab `Bank and Cash Accounts` la.

## Deplase anpil liy nan yon lòt kont

`Find & recode`, ki anba nèt nan tab `Receipts` ak `Payments` yo, chanje kont lan oswa kòd taks la sou anpil liy yon sèl kou.

1. Klike sou `Find & recode`. Manager bay lis liy resi yo (oswa liy peman yo), yon ranje pou chak liy, kidonk ou ka chanje yon sèl liy nan yon tranzaksyon ki separe san ou pa touche lòt yo.
2. Tape nan bwat rechèch la pou redui lis la. Li chèche nan dat la, kont labank la, deskripsyon an, kont lan ak kòd taks la.
3. Koche liy pou chanje yo.
4. Anba nèt, chwazi nouvo `Account` la, nouvo kòd taks la, oswa toude. Sa ou kite vid rete jan li ye a.
5. Klike sou `Bulk Update`.

Liy ki gen yon itèm pa parèt nan lis la, paske se itèm nan ki deside kont yo.

::: example Separe yon sèl kont revni an twa
Yon trètè te anrejistre chak lavant nan yon sèl kont «Vant». Kounye a li vle wè maryaj ak evènman prive apa. Li chanje non «Vant» pou l fè l «Resepsyon pou biznis», li ajoute de kont revni, li jwenn resi maryaj yo nan `Find & recode`, li koche yo epi li deplase yo nan «Maryaj». Apre sa li fè menm bagay la pou evènman prive yo.
:::

Se solisyon rapid la tou lè yon [règ labank](/banking/bank-rules/) te voye liy ou enpòte nan move kont, oswa lè kontab ou deside nan fen ane a tout yon gwoup peman dwe nan yon lòt kont depans.

## Resi ak peman ou pa tape

- **Etadkont labank ou enpòte** kreye resi ak peman pou ou. Gade [Enpòte etadkont labank](/banking/import-bank-statements/).
- Resi ak peman **ki repete**, tankou lwaye, ou ka konfigire yo yon sèl fwa. Gade [Tranzaksyon ki repete](/customize/recurring-transactions/).
- **Kopye vè**, apati yon fakti, ranpli yon resi oswa yon peman pou fakti sa a.

---
title: "Pwofòma vant ak kòmann vant"
navTitle: "Pwofòma ak kòmann"
description: "Voye yon pwofòma, fè li tounen yon kòmann epi apre sa yon fakti. Sa chak dokiman sèvi epi sa eta li vle di."
sourceHash: "543675053929"
---
Pwofòma ak kòmann vini anvan fakti a. Okenn nan yo pa touche kont ou yo: yo anrejistre entansyon, yo pa anrejistre vant.

| Dokiman | Sa li di | Li touche kont yo | Li touche kantite nan estòk |
|---|---|---|---|
| Pwofòma vant | «Men konbyen sa ta koute» | Non | Non |
| Kòmann vant | «Kliyan an dakò pou li achte» | Non | Li rezève estòk |
| Fakti vant | «Kliyan an dwe nou» | Wi | Wi |
| Nòt livrezon | «Machandiz yo renmèt» | Non | Wi |

Sèvi sèlman ak sa ou bezwen yo. Anpil biznis ale tou dwat nan fakti a.

## Chèn nan

Chak dokiman ka tounen pwochen an ak `Copy to` sou ekran kote ou gade li a. Manager kopye kliyan an ak liy yo, epi li lye nouvo dokiman an ak ansyen an.

1. Kreye yon pwofòma. Voye li.
2. Kliyan an aksepte: louvri pwofòma a, `Copy to` → `New Sales Order`.
3. Ou pare pou faktire: louvri kòmann nan, `Copy to` → `New Sales Invoice`.
4. Ou ekspedye: louvri fakti a oswa kòmann nan, `Copy to` → `New Delivery Note`.

Dat yo ak nimewo referans yo pa kopye, kidonk chak dokiman resevwa pa li. Ou ka sote etap tou: yon pwofòma ka kopye dirèkteman nan yon fakti.

## Pwofòma vant

Aktive `Sales Quotes`. Klike sou `New Sales Quote`.

Fòm nan sanble ak yon fakti, ak diferans sa yo:

| Chan | Sa li vle di |
|---|---|
| `Valid for` … `Days` | Konbyen tan òf la kenbe. Apre sa, pwofòma a parèt kòm ekspire |
| `Cancelled` | Koche li pou make yon pwofòma kliyan an refize oswa ou menm ou retire |
| `Hide total amount` | Pou pwofòma ki bay pri pa inite san yon total jeneral |

Lòt itilizasyon, anplis yon senp òf pri:

- **Yon pwofòma pou yon moun ki poko kliyan.** Kite `Customer` vid epi tape non an ak adrès la nan `Billing address`. Yo enprime nan plas abityèl la. Si pwofòma a debouche sou yon afè, kreye kliyan an lè sa a. Toutotan ou poko fè sa, non an pa swiv lè ou kopye pwofòma a nan yon kòmann oswa yon fakti.
- **Yon chwa ant plizyè opsyon.** Mete chak opsyon sou pwòp liy li epi koche `Hide total amount`, konsa pwofòma a pa adisyone altènativ kliyan an ap chwazi yon sèl ladan yo.
- **Yon fakti pwofòma, yon pwopozisyon oswa yon lis pri.** Koche `Custom title` epi tape non dokiman an dwe pote.
- **Pri ajou pou yon kòmann ki repete.** Louvri fakti anvan an epi `Copy to` → `New Sales Quote`.

### Eta pwofòma a

Se Manager ki detèmine eta a. Se pa ou ki fikse li.

| Eta | Ki lè |
|---|---|
| `Active` | Pwofòma a louvri epi li toujou valab |
| `Accepted` | Yon kòmann vant oswa yon fakti vant kreye apati li |
| `Expired` | Peryòd validite a pase san kòmann ni fakti |
| `Cancelled` | Ou te koche `Cancelled` |

Yon pwofòma vin `Accepted` sèlman grasa lyen li ak yon kòmann oswa yon fakti. `Copy to` kreye lyen an. Si ou tape kòmann nan oswa fakti a ou menm, chwazi pwofòma a nan chan `Sales Quote` li a.

Pwofòma `Active` ak `Expired` yo se sa k ap tann yon desizyon. Kenbe lis la onèt: lè yon kliyan di non, koche `Cancelled` olye ou efase pwofòma a, konsa ou kenbe tras sa ou te ofri a.

## Kòmann vant

Aktive `Sales Orders`. Klike sou `New Sales Order`, oswa kopye apati yon pwofòma.

Yon kòmann vant anrejistre kliyan an angaje li. Li pi itil lè gen yon espas tan ant kòmann nan ak fakti a: machandiz pou fabrike oswa pou achte, oswa livrezon pa etap.

### Kolòn kòmann yo

| Kolòn | Sa li vle di |
|---|---|
| `Order Amount` | Valè kòmann nan |
| `Invoice Amount` | Total fakti ki lye ak li yo |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oswa `Invoiced` |
| `Qty reserved` | Pou itèm envantè: sa ki poko ni faktire ni livre |
| `Status` | `Pending`, `Completed` oswa `Cancelled` |

`Status` di ou si kòmann nan toujou bezwen atansyon:

- `Pending` toutotan gen yon itèm envantè sou li ki poko ni faktire ni livre.
- `Completed` depi chak itèm envantè sou li swa faktire swa livre, sa ki rive anvan an.
- `Cancelled` si ou te koche `Cancelled`.

Youn nan de yo ase, paske apati moman sa a Manager swiv machandiz yo pou kliyan an, se pa pou kòmann nan. Machandiz ki faktire men ki poko livre parèt nan `Qty to deliver`. Machandiz ki livre men ki poko faktire parèt nan `Qty to invoice`. Toude se kolòn nan tab `Customers` ak `Inventory Items`. Kidonk yon kòmann ki `Completed` ka toujou gen yon livrezon oswa yon fakti ki rete pou vini, epi se la pou ou chèche l. Pou rezon ki dèyè sa, gade [Poukisa li mache konsa](/inventory/quantities/#why-it-works-this-way).

Yon kòmann ki pa gen itèm envantè `Completed` depi fakti ki lye ak li yo rive nan `Order Amount`. Si yon kòmann gen ni itèm envantè ni lòt liy, `Status` swiv itèm envantè yo sèlman, kidonk gade `Invoice Status` tou.

Eta kòmann yo pa di anyen sou peman: sa swiv sou fakti a.

Koche `Cancelled` sou yon kòmann ki p ap fèt.

### Kòmann ak estòk

Yon kòmann vant pou itèm envantè rezève yo. `Qty reserved` pou itèm nan monte epi `Qty available` desann, konsa ou ka wè estòk ki sou etajè a deja pwomèt. Lè ou faktire oswa ou livre sou kòmann nan, rezèvasyon an libere, epi machandiz yo pase nan `Qty to deliver` oswa `Qty to invoice`. Gade [Kantite Manager swiv yo](/inventory/quantities/).

### Faktire yon pati nan yon kòmann

Kopye kòmann nan nan yon fakti epi retire oswa diminye liy ou poko ap faktire yo. Kòmann nan montre `Partially Invoiced`. Refè sa pita pou rès la. Chak fakti dwe kenbe lyen li ak kòmann nan: chan `Sales Order` ki sou fakti a.

`Invoice Status` konpare montan, li pa konpare liy. Kòmann nan `Invoiced` depi fakti ki lye ak li yo rive omwen nan `Order Amount`. Si ou fin faktire mwens pase sa kòmann nan te di, pa egzanp apre yon chanjman pri, kòmann nan rete `Partially Invoiced` jiskaske ou modifye kòmann nan pou li koresponn. Yon fakti ou tape depi nan zewo epi ki pa lye ak kòmann nan pa konte ditou.

### Livre pa etap

Kopye kòmann nan nan yon nòt livrezon pou sa w ap ekspedye kounye a. Pita, kopye chak nòt livrezon nan yon fakti, oswa faktire tout kòmann nan alafen. Jiskaske sa fèt, sa ou livre parèt nan `Qty to invoice` kliyan an.

## Konsèy

- Bay pwofòma, kòmann ak fakti pwòp seri nimewo pa yo. Aktive `Automatic reference` nan `Form Defaults` sou chak tab.
- Yon pwofòma ou vle revize: `Clone` li, chanje kopi a, epi koche `Cancelled` sou orijinal la.
- Pwofòma ak kòmann ka repete. Gade [Tranzaksyon ki repete](/customize/recurring-transactions/).

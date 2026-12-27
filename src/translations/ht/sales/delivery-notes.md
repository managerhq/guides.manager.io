---
title: "Nòt livrezon"
description: "Anrejistre machandiz ki kite lokal ou apa de fakti yo."
sourceHash: "e7ca13e9f2eb"
---
Yon nòt livrezon bay lis machandiz ou renmèt yon kliyan. Li gen kantite, li pa gen pri. Li vwayaje ak machandiz yo, epi kliyan an siyen li.

Nan Manager, yon nòt livrezon chanje kantite ki nan estòk sèlman. Li pa janm touche kont ou yo.

## Èske mwen bezwen nòt livrezon?

| Sitiyasyon ou | Sèvi ak nòt livrezon? |
|---|---|
| Ou vann sèvis | Non |
| Machandiz yo soti lè ou fè fakti a, oswa prèske menm lè a | Non. Pito ou koche `Also acts as delivery note` sou fakti ou yo |
| Ou ekspedye anvan oswa apre ou fè fakti a, epi ou bezwen konnen sa ki rete pou livre | Wi |
| Ou gen plizyè depo epi ou bezwen anrejistre nan kilès machandiz yo soti | Wi |

::: warning Si ou vann itèm envantè, chwazi youn nan de yo
Nan Manager, yon fakti pou itèm envantè pa retire machandiz sou etajè ou pou kont li. Li anrejistre ou dwe kliyan an machandiz (`Qty to deliver`). Machandiz yo soti nan `Qty on hand` lè ou antre yon nòt livrezon, oswa lè `Also acts as delivery note` koche sou fakti a.

Si ou pa fè ni youn ni lòt, `Qty on hand` pa janm desann. Si ou pa vle nòt livrezon, koche `Also acts as delivery note` nan `Form Defaults` pou fakti vant yo, konsa li aktive sou chak nouvo fakti.
:::

## Kreye yon nòt livrezon

Aktive `Delivery Notes`. Fason abityèl la se apati fakti a oswa kòmann vant lan: louvri li epi `Copy to` → `New Delivery Note`.

| Chan | Sa pou ou antre |
|---|---|
| `Delivery date` | Ki lè machandiz yo te soti |
| `Reference` | Nimewo nòt livrezon an |
| `From` | Kote envantè machandiz yo te soti a |
| `To` | Kliyan an |
| `Order number`, `Invoice number` | Lyen ak kòmann vant lan ak fakti vant lan |
| `Delivery address` | Li soti nan fich kliyan an |
| Liy yo | `Item`, `Description`, `Qty` |

Sa pou ou konnen sou fòm nan:

- `Delivery address` ranpli sèlman si kliyan an gen yon `Delivery address` nan fich li. Manager pa pran adrès faktirasyon an nan plas li, kidonk tape adrès la si chan an vid.
- Yon nòt livrezon pran machandiz nan yon sèl kote envantè. Machandiz ki soti nan de kote bezwen de nòt livrezon.
- Se lyen ak kòmann vant lan ki pèmèt Manager libere `Qty reserved` kòmann nan epi detèmine `Status` li. `Copy to` ranpli lyen yo pou ou. Si ou tape yon nòt livrezon depi nan zewo, chwazi kòmann nan ak fakti a ou menm.
- `Custom title` chanje non dokiman an, pa egzanp pou «Lis anbalaj».
- Machandiz kliyan an retounen: antre yon nòt livrezon ak yon `Qty` negatif pou mache ak [nòt kredi](/sales/credit-notes/) a, sof si `Also acts as delivery note` koche sou nòt kredi a.

## Sa li fè

Pou chak itèm envantè ki sou nòt la:

- `Qty on hand` desann.
- `Qty to deliver` desann, si kliyan an deja faktire pou machandiz yo.
- `Qty to invoice` monte, si li poko faktire. Li desann ankò lè ou faktire l.

`Qty owned` pa chanje: pwopriyete a pase bay kliyan an ak fakti a, se pa ak livrezon an. Sa eksplike ak yon egzanp ou ka jwe avè l nan [Kantite Manager swiv yo](/inventory/quantities/).

## Wè sa ki rete pou livre

- Tab `Customers`, kolòn `Qty to deliver`: klike sou yon chif pou wè itèm yo.
- Tab `Inventory Items`, kolòn `Qty to deliver`: klike sou yon chif pou wè kliyan yo.
- Tab `Sales Orders`, kolòn `Qty reserved`: machandiz sou kòmann ki poko ni faktire ni livre.

## Wè sa ki rete pou faktire

Machandiz ou livre anvan ou faktire fasil pou bliye. Manager kenbe yo devan je ou:

- Tab `Customers`, kolòn `Qty to invoice`: klike sou yon chif pou wè itèm yo.
- Tab `Inventory Items`, kolòn `Qty to invoice`: klike sou yon chif pou wè kliyan yo.

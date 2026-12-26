---
title: "Nòt debi"
description: "Anrejistre yon rediksyon nan sa ou dwe yon founisè, pou machandiz ou remèt, pou pri ki te twò wo ak pou ristoun."
sourceHash: "c7f8e7cf32bd"
---
Yon nòt debi se menm bagay ak yon nòt kredi, men sou bò acha yo. Li diminye sa ou dwe yon founisè, epi li diminye depans oswa estòk ou te anrejistre a.

Founisè yo konn rele dokiman yo voye ba ou a «nòt kredi», paske sou bò pa yo se sa li ye. Nan Manager, ou antre li kòm yon nòt debi.

Sèvi ak youn lè:

- ou remèt founisè a machandiz,
- founisè a te faktire ou twòp epi li korije sa, oswa
- founisè a ba ou yon ristoun apre li fin faktire ou.

Aktive `Debit Notes` ak `Customize`.

## Kreye yon nòt debi

Apati fakti acha a: `Copy to` → `New Debit Note`. Retire liy ki pa konsène yo epi ajiste rès yo.

Oswa klike sou `New Debit Note`.

| Chan | Sa pou ou antre |
|---|---|
| `Issue date` | Dat ki sou nòt kredi founisè a |
| `Reference` | Nimewo dokiman founisè a |
| `Supplier` | Founisè ki voye li a |
| `Purchase Invoice` | Fakti li konsène a, oswa kite li sou `Automatic` |
| Liy yo | Menm itèm oswa menm kont ak fakti a, ak kantite ak pri w ap anile yo |
| `Also acts as goods receipt` | Pou itèm envantè ou remèt: machandiz yo soti nan estòk ou ak nòt debi sa a |

Antre chif pozitif.

Si ou sèvi ak resi machandiz epi machandiz ou remèt yo te resevwa ak youn, ou ka pito kite `Also acts as goods receipt` san koche epi anrejistre sòti machandiz yo ak yon resi machandiz ki gen yon kantite negatif.

Yon nòt debi se pou pwòp dosye pa ou. Nòmalman ou pa voye li bay founisè a.

## Sa li fè

Yon nòt debi pou 100 plis 10% taks:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a peye (founisè a) | 110.00 | |
| Kont depans lan, oswa Envantè fizik | | 100.00 |
| Taks peyab | | 10.00 |

- Si fakti a poko peye, balans li desann.
- Si ou te deja peye, se founisè a ki dwe ou. Eta li vin `Overpaid`. Pwochen fakti li a ap sèvi ak kredi a.

Si ou te chwazi yon fakti ki deja peye nan `Purchase Invoice`, kredi a rete sou fakti sa a epi se fakti a menm ki montre `Overpaid`. Kite chan an sou `Automatic` si ou vle kredi a ale sou pwochen fakti a. Gade [Fakti acha](/purchases/purchase-invoices/).

::: note Si acha a pa t fèt ak yon fakti
Yon nòt debi diminye `Accounts payable`. Si ou te achte ak yon senp peman, anyen pa t pase nan `Accounts payable`, kidonk pa sèvi ak youn. Lè lajan an tounen, anrejistre yon resi sou menm kont depans oswa menm itèm ak acha a.
:::

## Jwenn lajan ou tounen

Si founisè a ranbouse ou olye li kite yon kredi:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, epi chwazi li.
3. Liy: `Accounts payable` → founisè a. Montan: ranbousman an.

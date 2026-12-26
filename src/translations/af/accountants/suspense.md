---
title: "Die Opskort-rekening"
description: "Wat Opskort is, die dinge wat bedrae daarin plaas, en hoe om dit skoon te maak."
sourceHash: "a7119c5a9774"
---
`Suspense` is waar Manager 'n bedrag plaas wanneer dit nie weet waar die bedrag hoort nie. Dit laat jou toe om onvoltooide werk te stoor sonder dat die boeke uit balans raak.

Dit verskyn op die oortjie `Summary`, onder `Equity`, net wanneer dit 'n saldo het. **'n Afgehandelde stel boeke het geen Opskort-lyn nie.**

Jy kan `Suspense` nie skep, herbenoem, skuif of skrap nie, en dit word nie in die tabel van rekeninge gelys nie. Waar 'n vorm ook al `Suspense` in grys in 'n leë rekeningveld toon, is dit waarheen die bedrag sal gaan totdat jy iets kies.

## Wat bedrae in Opskort plaas

| Oorsaak | Hoe om dit reg te stel |
|---|---|
| 'n Lyn op 'n kwitansie, betaling of faktuur het geen `Account` en geen `Item` nie | Maak die dokument oop en kies die rekening |
| Ingevoerde banktransaksies wat nog nie gekategoriseer is nie | Kategoriseer hulle: sien [Voer bankstate in](/banking/import-bank-statements/) |
| 'n Lyn gebruik 'n kontrolerekening, maar die subrekening ontbreek, byvoorbeeld `Accounts receivable` sonder 'n kliënt of `Fixed assets, at cost` sonder 'n bate | Kies die kliënt, verskaffer, bate, werknemer of ander subrekening |
| 'n Joernaalinskrywing waarvan die debiete en krediete verskil | Stel die inskrywing reg |
| 'n Kwitansie of betaling met `Fixed total` gemerk, waar die lyne nie tot die totaal optel nie | Maak die lyne of die totaal reg |
| 'n Kwitansie of betaling waarvoor geen bankrekening gekies is nie | Kies die rekening |
| 'n Nie-voorraaditem waarvoor geen rekening gestel is nie | Stel die rekening op die item onder `Settings` → `Non-inventory Items` |
| 'n Betaalstrokie-item waarvoor geen rekening gestel is nie | Stel die rekening onder `Settings` → `Payslip Items` |
| 'n Uitgawe-eis met niks gekies in `Paid by` nie | Maak die eis oop en kies wie betaal het |

## Maak dit skoon

1. Klik op die oortjie `Summary` op die saldo van `Suspense`.
2. Manager lys elke transaksie wat daartoe bydra.
3. Maak elkeen met `Edit` oop en voltooi dit.

Wanneer die laaste een reggestel is, verdwyn die lyn.

::: warning Moenie Opskort met 'n joernaalinskrywing skoonmaak nie
'n Joernaalinskrywing wat die saldo na 'n ander plek skuif, laat die lyn verdwyn en laat elke foutiewe transaksie soos dit was. Die balansstaat en die inkomstestaat is dan albei verkeerd, en die probleme is baie moeiliker om te vind. Stel die transaksies self reg.
:::

::: tip Baie op een slag
As dosyne transaksies om dieselfde rede in Opskort is, byvoorbeeld honderde ingevoerde banklyne, moenie hulle een vir een regstel nie. Gebruik [bankreëls](/banking/bank-rules/) vir ingevoerde lyne, of `Batch Update` vir enigiets anders. Sien [Lyste en grootmaatgereedskap](/customize/lists-and-bulk-tools/).
:::

## Moet ek ooit doelbewus na Opskort boek?

Soms, vir 'n kort rukkie. As geld inkom en jy nog nie weet waarvoor dit is nie, is dit beter om dit sonder 'n rekening aan te teken as om te raai: dit sal in `Suspense` sit, waar jy dit nie kan vergeet nie. Gaan terug en stel dit reg sodra jy weet.

Moenie dit as 'n permanente tuiste vir enigiets gebruik nie, en maak dit skoon voordat jy verslae vir 'n belastingopgawe of vir jou rekenmeester opstel.

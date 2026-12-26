---
title: "Debetreikningar"
description: "Skráðu lækkun á skuld þinni við birgi vegna vöruskila, of hárra reikninga og afslátta sem veittir eru eftir á."
sourceHash: "c7f8e7cf32bd"
---
Debetreikningur er hliðstæða kreditreiknings á innkaupahliðinni. Hann lækkar skuld þína við birgi og lækkar kostnaðinn eða birgðirnar sem þú skráðir.

Birgjar kalla skjalið sem þeir senda þér yfirleitt „kreditreikning“, því frá þeirra sjónarhóli er það kreditreikningur. Í Manager skráir þú það sem debetreikning.

Notaðu debetreikning þegar:

- þú skilar vörum til birgisins,
- birgirinn rukkaði of mikið og leiðréttir það, eða
- birgirinn veitir þér afslátt eftir að reikningurinn var gefinn út.

Kveiktu á flipanum `Debit Notes` með `Customize`.

## Stofna debetreikning

Út frá innkaupareikningnum: `Copy to` → `New Debit Note`. Fjarlægðu línurnar sem breytast ekki og lagaðu hinar.

Eða smelltu á `New Debit Note`.

| Reitur | Hvað á að skrá |
|---|---|
| `Issue date` | Dagsetningin á kreditreikningi birgisins |
| `Reference` | Skjalnúmer birgisins |
| `Supplier` | Frá hverjum hann er |
| `Purchase Invoice` | Reikningurinn sem hann tengist, eða láttu reitinn standa á `Automatic` |
| Línur | Sömu vörur eða lyklar og á reikningnum, með því magni og þeim verðum sem verið er að bakfæra |
| `Also acts as goods receipt` | Fyrir birgðavörur sem er skilað: vörurnar fara úr birgðum þínum með þessum debetreikningi |

Sláðu inn jákvæðar tölur.

Ef þú notar móttökuseðla og vörurnar sem þú skilar voru mótteknar með móttökuseðli getur þú í staðinn sleppt því að haka við `Also acts as goods receipt` og skráð brottför vörunnar með móttökuseðli með neikvæðu magni.

Debetreikningur er fyrir þitt eigið bókhald. Yfirleitt sendir þú hann ekki til birgisins.

## Hvað hann gerir

Debetreikningur upp á 100 auk 10% skatts:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptaskuldir (birgirinn) | 110.00 | |
| Gjaldalykillinn, eða Birgðir til staðar | | 100.00 |
| VSK til greiðslu | | 10.00 |

- Ef reikningurinn er ógreiddur lækkar staða hans.
- Ef þú varst þegar búinn að greiða skuldar birgirinn þér. Staða hans verður `Overpaid`. Inneignin gengur upp í næsta reikning frá honum.

Ef þú valdir greiddan reikning í reitnum `Purchase Invoice` helst inneignin á þeim reikningi og reikningurinn sjálfur sýnir `Overpaid`. Láttu reitinn standa á `Automatic` ef þú vilt að inneignin gangi upp í næsta reikning. Sjá [Innkaupareikningar](/purchases/purchase-invoices/).

::: note Ef kaupin voru ekki skráð með reikningi
Debetreikningur lækkar lykilinn `Accounts payable`. Ef þú keyptir með venjulegri greiðslu fór ekkert í gegnum `Accounts payable`, svo þú skalt ekki nota debetreikning. Þegar peningarnir koma til baka skráir þú innborgun á sama gjaldalykil eða sömu vöru og kaupin.
:::

## Að fá peningana til baka

Ef birgirinn endurgreiðir þér í stað þess að láta inneign standa:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, og veldu birginn.
3. Lína: `Accounts payable` → birgirinn. Fjárhæð: endurgreiðslan.

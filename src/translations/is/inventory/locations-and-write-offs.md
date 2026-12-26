---
title: "Staðsetningar, tilfærslur og rýrnun"
description: "Haltu utan um birgðir á fleiri en einum stað, færðu þær á milli staða og skráðu birgðir sem týnast, skemmast eða eru notaðar."
sourceHash: "83c1ffe0bb75"
---
## Birgðastaðsetningar

Ef þú geymir birgðir á fleiri en einum stað, til dæmis í vöruhúsi og verslun, í tveimur vöruhúsum eða í sendibíl, getur Manager haldið utan um magn til staðar á hverjum þeirra.

### Setja upp staðsetningar

Farðu í `Settings` → `Inventory Locations`. Þar er alltaf ein innbyggð staðsetning, sú sjálfgefna, og þú getur endurnefnt hana. Smelltu á `New Inventory Location` til að bæta fleirum við. Hver þeirra hefur `Name` og valfrjálsan reit, `Code`.

Þegar þú bætir við fyrstu staðsetningunum er allt sem þú átt þegar á sjálfgefnu staðsetningunni. Teldu hvað er hvar og færðu það síðan með [birgðatilfærslum](#inventory-transfers).

Þegar þú hættir að nota staðsetningu skaltu breyta henni og haka við `Inactive`. Hún hverfur úr listunum en saga hennar helst.

### Nota þær

Um leið og þú ert með fleiri en eina staðsetningu spyrja skjöl sem færa vörur í raun um staðinn:

| Skjal | Reitur |
|---|---|
| Móttökuseðill | `To` |
| Afhendingarseðill | `From` |
| Sölureikningur með `Also acts as delivery note` | `Inventory Location` |
| Innkaupareikningur með `Also acts as goods receipt` | `Inventory Location` |
| Innborgun, greiðsla eða útgjaldakrafa með birgðavöru | `Inventory Location` |
| Rýrnunarfærsla birgða, framleiðslupöntun | `Inventory Location` |

Ef þú skilur reitinn eftir tóman er sjálfgefna staðsetningin notuð.

### Skoða magn eftir staðsetningu

- Smelltu á `Qty on hand` vöru á flipanum `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Staðsetningar eiga aðeins við um `Qty on hand`. Haldið er utan um eignarhald og kostnað fyrir vöruna í heild: meðalkostnaðurinn er sá sami hvar sem varan er.

## Birgðatilfærslur

Tilfærsla flytur birgðir af einni staðsetningu á aðra. Hún breytir hvorki því hversu mikið þú átt né hvers virði það er, og hún snertir ekki fjárhagsbókhaldið.

Kveiktu á flipanum `Inventory Transfers` með `Customize`. Smelltu á `New Inventory Transfer`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Date` | Hvenær vörurnar voru fluttar |
| `Reference` | Valfrjálst |
| `From` | Staðsetningin sem þær fóru af |
| `To` | Staðsetningin sem þær fóru á |
| Línur | `Item`, `Qty` |

`Qty on hand` lækkar á annarri staðsetningunni og hækkar á hinni. Heildarmagnið er óbreytt.

Tilfærsla flytur það sem er á staðnum í raun, hvort sem þú átt það enn eða hefur þegar gert viðskiptamanni reikning fyrir því.

## Birgðarýrnun

Rýrnunarfærsla tekur út birgðir sem eru horfnar af annarri ástæðu en sölu:

- skemmdar, útrunnar eða stolnar vörur,
- vöntun sem kemur í ljós við birgðatalningu,
- vörur sem reksturinn notar sjálfur eða gefur sem sýnishorn.

Kveiktu á flipanum `Inventory Write-offs`. Smelltu á `New Write-off`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Date` | Hvenær tjónið varð eða kom í ljós |
| `Reference` | Valfrjálst |
| `Inventory Location` | Hvar birgðirnar voru |
| `Description` | Ástæðan |
| Línur | `Inventory Item`, `Qty` |
| `Account` | Gjaldalykillinn sem tekur við kostnaðinum. Láttu sjálfgefna lykilinn standa fyrir venjulega rýrnun |
| `Tax Code` | Ef skattareglur þínar krefjast skatts af vörum sem teknar eru til eigin nota |
| `Project`, `Division` | Ef þú notar þau |

### Hvað hún gerir

`Qty on hand` og `Qty owned` lækka. Kostnaðarverð varanna, á einingakostnaði þeirra þann dag, færist út af `Inventory on hand`.

Afskrift á 3 einingum með einingakostnaðinn 6.00:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Birgðarýrnun | 18.00 | |
| Birgðir til staðar | | 18.00 |

### Velja annan lykil

| Aðstæður | Lykill |
|---|---|
| Sýnishorn sem eru gefin | Gjaldalykill fyrir markaðskostnað |
| Vörur notaðar á skrifstofunni | Viðeigandi gjaldalykill |
| Birgðir sem verða að búnaði fyrir reksturinn | `Fixed assets, at cost`, síðan eignin |
| Vörur sem eigandinn tekur | `Capital Accounts` → eigandinn, sem úttekt eiganda |

## Birgðir sem finnast: innfærsla umframbirgða

Stundum áttu meira en skrárnar þínar segja: talning leiðir í ljós aukaeiningar, birgir afhenti meira en hann reikningsfærði, eða vörur sem þú afskrifaðir koma aftur í leitirnar. Það er enginn flipi fyrir innfærslu umframbirgða. Notaðu dagbókarfærslu.

1. `Journal Entries` → `New Journal Entry`.
2. Hakaðu við `Column` → `Item` og `Column` → `Qty`.
3. Veldu birgðavöruna á fyrstu línunni. Lykillinn verður `Inventory on hand`. Sláðu magnið sem fannst inn í `Qty` og verðmæti þeirra eininga í `Debit`.
4. Á annarri línunni færirðu sömu fjárhæð í kredit á lykilinn sem þú notar fyrir birgðaleiðréttingar. Yfirleitt er valinn lykillinn sem rýrnunin þín fer á, svo að hagnaður og tap af talningum jafnist út á einum stað.

Manager reiknar verðmætið ekki fyrir þig. Þú velur það:

| Aðstæður | Verðmæti sem á að nota |
|---|---|
| Aukaeiningar sem finnast við talningu | Magn × núverandi `Average cost` vörunnar. Meðaltalið helst óbreytt |
| Vörur sem voru afskrifaðar áður og hafa komið í leitirnar | Fjárhæð upphaflegu afskriftarinnar, svo að hún bakfærist nákvæmlega |
| Vara sem hefur ekki verið keypt lengi | Magn × núverandi verð birgis, ef reikningsskilareglur þínar leyfa það |

Innfærsla á 2 lömpum á meðalkostnaðinum 196.06:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Birgðir til staðar (Borðlampi, Magn 2) | 392.12 | |
| Birgðarýrnun | | 392.12 |

Ein dagbókarfærsla getur fært inn nokkrar vörur: bættu við debetlínu fyrir hverja þeirra og einni kreditlínu fyrir samtöluna.

## Birgðatalningar

Teldu birgðirnar þínar reglulega: að minnsta kosti í árslok.

1. Bættu dálkinum `Qty on hand` við listann á flipanum `Inventory Items` og smelltu á `Copy to clipboard` til að líma hann inn í töflureikni sem talningarblað.
2. Teldu.
3. Fyrir hverja vöru þar sem talningin er **lægri** en tala Manager skaltu skrá rýrnunarfærslu fyrir mismuninum.
4. Fyrir hverja vöru þar sem talningin er **hærri** skaltu fyrst finna út hvers vegna. Yfirleitt hafa innkaup eða móttökuseðill ekki verið skráð, eða sala verið skráð tvisvar. Lagaðu það. Ef þú finnur enga ástæðu skaltu færa umframmagnið inn. Sjá [Birgðir sem finnast: innfærsla umframbirgða](#stock-you-find-writing-on).
5. Keyrðu `Inventory Cost Correction`.

Til að skrá margar rýrnunarlínur í einu skaltu nota `Batch Create`. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

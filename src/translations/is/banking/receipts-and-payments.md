---
title: "Innborganir og greiðslur"
description: "Skráðu peninga sem koma inn og fara út. Allir reitir spjaldanna, ásamt útfærðum dæmum um algengustu tilvikin."
sourceHash: "1afc8d0c0824"
---
**Innborgun** skráir peninga sem berast inn á banka- eða reiðufjárreikning. **Greiðsla** skráir peninga sem fara út af slíkum reikningi. Saman ná þær yfir mest af því sem lítið fyrirtæki skráir.

Spjöldin tvö eru spegilmyndir hvort af öðru, svo þessar leiðbeiningar lýsa innborguninni og benda á hvar greiðslan er frábrugðin.

## Skrá innborgun

Opnaðu `Receipts` og smelltu á `New Receipt`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Dagurinn þegar peningarnir bárust |
| `Reference` | Valfrjálst: númer innborgunar eða tilvísunin af bankayfirlitinu |
| `Paid by` | Hver greiddi: `Customer`, `Supplier` eða `Other`. Með `Other` geturðu slegið inn hvaða nafn sem er |
| `Received in` | Banka- eða reiðufjárreikningurinn sem peningarnir fóru inn á |
| `Cleared` | Aðeins fyrir reikninga sem geta átt færslur í bið. Sjá [Banka- og reiðufjárreikningar](/banking/bank-accounts/) |
| `Description` | Valfrjáls samantekt á allri innborguninni |

Síðan koma línurnar. Hver lína segir fyrir hvað hluti peninganna var.

| Dálkur | Hvað á að skrá |
|---|---|
| `Item` | Valfrjálst. Birgðavara eða utanbirgðavara. Fyllir út það sem eftir er af línunni |
| `Account` | Fyrir hvað peningarnir voru |
| `Description` | Valfrjáls nánari lýsing |
| `Qty`, `Unit price` | Sjást ef þú kveikir á þeim dálkum. Annars er aðeins einn reitur, `Amount` |
| `Tax Code` | Sést þegar þú hefur stofnað skattkóða (á skjánum heita þeir „VSK%“) |
| `Project`, `Division` | Sjást ef þú notar verkefni og víddir og lykillinn leyfir það |

Smelltu á `Add line` til að skipta einni innborgun á nokkra lykla. Smelltu á `Create` þegar því er lokið.

Á **greiðslu** verður `Paid by` að `Payee` og `Received in` að `Paid from`. Allt annað er eins. (Manager notar sama heitið, „Greitt af“, bæði um greiðandann á innborgun og um bankareikninginn á greiðslu.)

## Að velja lykilinn

Lykillinn svarar spurningunni „fyrir hvað voru þessir peningar?“.

| Staða | Lykill sem á að velja |
|---|---|
| Staðgreiðslusala | Sölutekjulykillinn þinn, eða veldu birgðavöruna |
| Viðskiptamaður greiðir reikning | `Accounts receivable`, síðan viðskiptamaðurinn, síðan reikningurinn |
| Greiðsla á reikningi frá birgi | `Accounts payable`, síðan birgirinn, síðan reikningurinn |
| Greiðsla á kostnaði sem þú skráðir aldrei sem reikning | Gjaldalykillinn: leiga, rafmagn, eldsneyti |
| Eigandinn leggur inn peninga eða tekur út peninga | `Capital Accounts`, síðan eigandinn |
| Greiðsla launa starfsmanns | `Employee clearing account`, síðan starfsmaðurinn |
| Kaup á búnaði | `Fixed assets, at cost`, síðan eignin |
| Greiðsla skatts til ríkisins | `Tax payable` |
| Lán sem er tekið eða endurgreitt | Lánalykillinn |
| Mótteknir bankavextir, greidd bankagjöld | Tekjulykill, gjaldalykill |

Ef þú ert alls ekki viss um hvort eitthvað er tekjur eða gjöld skaltu lesa [Það sem er hvorki tekjur né gjöld](/concepts/not-income-not-expense/).

Ef þú skilur `Account` eftir auðan fer fjárhæðin á `Suspense` þar til þú kemur aftur og velur lykil.

## Skattur á innborgunum og greiðslum

Fjárhæðir á innborgunum og greiðslum eru taldar vera **með** skatti nema þú takir annað fram. Ef þú fékkst 110 og skattkóðinn er 10% skráirðu 110 og Manager reiknar út að 100 séu tekjur og 10 skattur.

Hakaðu við `Amounts are tax exclusive` ef fjárhæðirnar sem þú slærð inn eru án skatts.

Þetta er öfugt við reikninga, þar sem fjárhæðir eru án skatts nema þú hakir við `Amounts are tax inclusive`. Sjá [Skattur á færslum](/tax/tax-on-transactions/).

## Valkostir fyrir neðan línurnar

| Valkostur | Hvað hann gerir |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Bætir þeim dálkum við línurnar |
| `Amounts are tax exclusive` | Skatti er bætt ofan á fjárhæðirnar |
| `Fixed total` | Þú skráir heildarfjárhæðina sem raunverulega hreyfðist í bankanum. Ef samtala línanna er önnur fer mismunurinn á `Suspense`. Gagnlegt þegar þú veist heildarfjárhæðina en hefur ekki enn fundið út skiptinguna |
| `Custom title` | Breytir fyrirsögninni á útprentaða skjalinu |
| `Footers` | Bætir texta við neðst á útprentaða skjalinu |

## Útfærð dæmi

### Staðgreiðslusala

Viðskiptamaður kaupir vörur fyrir 55.00 með 10% skatti og greiðir með reiðufé.

- `Received in`: Búðarkassi. `Paid by`: `Other`.
- Lína: `Account` Sala, `Tax Code` 10%, fjárhæð 55.00.

Manager skráir 50.00 í sölu og 5.00 í skatt til greiðslu.

Staðgreiðslusala þarf ekki að vera greidd með seðlum og mynt. Hún er hver sú sala þar sem viðskiptamaðurinn greiðir á staðnum, svo ekki þarf að gefa út reikning. Verslun með margar smáar sölur getur skráð eina innborgun fyrir alla sölu dagsins í stað einnar fyrir hverja sölu.

::: note Það sem staðgreiðslusala nær ekki til
Innborgun sem fer beint á tekjulykil eða vöru kemur aldrei við `Accounts receivable`. Hún gengur því ekki á inneign sem viðskiptamaðurinn á hjá þér og hún birtist ekki á yfirliti viðskiptamannsins, jafnvel þótt þú veljir viðskiptamanninn í `Paid by`. Ef þú þarft annað hvort skaltu gefa út sölureikning og skrá innborgunina á móti honum. Sama gildir um kaup af birgi með einfaldri greiðslu.
:::

### Viðskiptamaður greiðir reikning

Fljótlega leiðin: opnaðu reikninginn, smelltu á `Copy to` → `New Receipt`, veldu bankareikninginn og smelltu á `Create`. Sjá [Að fá greitt](/sales/getting-paid/).

### Ein greiðsla sem nær yfir margt

Þú greiðir byggingavöruverslun 1,340: 900 fyrir efni í verk, 240 fyrir verkfæri og 200 fyrir hreinlætisvörur.

- Þrjár línur, hver með sinn lykil og sína fjárhæð.

Bankayfirlitið sýnir eina úttekt upp á 1,340 og það gerir Manager líka, en gjöldin þín skiptast samt rétt.

### Endurgreiðsla frá birgi

- `Paid by`: `Supplier`, veldu birginn.
- Lína: sami gjaldalykill og upphaflegu kaupin fóru á. Endurgreiðslan lækkar þau gjöld.

Ef upphaflegu kaupin voru innkaupareikningur með debetreikningi skaltu nota `Accounts payable` og birginn í staðinn. Sjá [Debetreikningar](/purchases/debit-notes/).

### Greiðsla sem er endursend

Ávísun viðskiptamanns er endursend ógreidd, eða bankinn tekur innlögn til baka. Sjá [Endursendar og bakfærðar greiðslur](/banking/bounced-payments/).

## Listarnir

Listarnir `Receipts` og `Payments` sýna dagsetninguna, hvenær færslan var staðfest, tilvísunina, hver greiddi eða hverjum var greitt, bankareikninginn, lýsinguna, lyklana sem voru notaðir og fjárhæðina. Notaðu `Search` til að finna færslu eftir fjárhæð, nafni eða tilvísun.

Færslur milli bankareikninga eru ekki í þessum listum. Þær eru á sínum eigin flipa. Allar þrjár tegundirnar birtast saman þegar þú smellir á stöðu reiknings á flipanum `Bank and Cash Accounts`.

## Færa margar línur á annan lykil

`Find & recode`, neðst á flipunum `Receipts` og `Payments`, breytir lyklinum eða skattkóðanum á mörgum línum í einu.

1. Smelltu á `Find & recode`. Manager sýnir lista yfir innborgunarlínur (eða greiðslulínur), eina röð fyrir hverja línu, svo hægt er að breyta einni línu skiptrar færslu án þess að hreyfa við hinum.
2. Sláðu inn í leitarreitinn til að þrengja listann. Leitað er í dagsetningu, bankareikningi, lýsingu, lykli og skattkóða.
3. Hakaðu við línurnar sem á að breyta.
4. Neðst velurðu nýja lykilinn í `Account`, nýja skattkóðann eða hvort tveggja. Það sem þú skilur eftir autt helst óbreytt.
5. Smelltu á `Bulk Update`.

Línur með vöru eru ekki á listanum, því varan ræður lykli þeirra.

::: example Einum tekjulykli skipt í þrjá
Kona sem rekur veisluþjónustu hefur skráð alla sölu á einn lykil, „Sala“. Nú vill hún sjá brúðkaup og einkaveislur hvort í sínu lagi. Hún endurnefnir „Sala“ í „Fyrirtækjaveitingar“, bætir við tveimur tekjulyklum, finnur brúðkaupsinnborganirnar í `Find & recode`, hakar við þær og færir þær á „Brúðkaup“. Síðan gerir hún það sama fyrir einkaveislur.
:::

Þetta er líka fljótlega lausnin þegar [bókunarregla banka](/banking/bank-rules/) sendi innlesnar línur á rangan lykil, eða þegar bókarinn þinn ákveður í árslok að heill hópur greiðslna eigi heima á öðrum gjaldalykli.

## Innborganir og greiðslur sem þú slærð ekki inn

- **Innlesin bankayfirlit** stofna innborganir og greiðslur fyrir þig. Sjá [Lesa inn bankayfirlit](/banking/import-bank-statements/).
- **Endurteknar** innborganir og greiðslur, til dæmis leigu, er hægt að setja upp einu sinni. Sjá [Endurteknar færslur](/customize/recurring-transactions/).
- **Afrita til** á reikningi fyllir út innborgun eða greiðslu fyrir hann.

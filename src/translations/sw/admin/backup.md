---
title: "Kuhifadhi nakala rudufu na kurejesha"
description: "Tengeneza nakala ya biashara unayoweza kuirejesha baada ya kosa, kompyuta kuharibika au wizi. Mara ngapi, uihifadhi wapi, na jinsi ya kuirejesha."
sourceHash: "2274e2bbb696"
---
Nakala rudufu ni nakala ya biashara moja katika faili moja. Ukiwa nayo unaweza kurejesha vitabu vyako vya hesabu baada ya diski kuharibika, kompyuta ndogo kuibwa, au kosa usiloweza kulitengua. Bila hiyo unaweza kupoteza kila kitu.

Kwenye toleo la mezani na toleo la seva, **nakala rudufu ni jukumu lako**. Hakuna kinachokutengenezea.

## Tengeneza nakala rudufu

1. Fungua biashara.
2. Bofya `Backup` juu kulia.
3. Chagua chaguo:

| Chaguo | Kazi yake |
|---|---|
| `Timestamp` | Huongeza tarehe ya leo kwenye jina la faili, kwa mfano `Northwind (2026-03-31).manager`. Weka tiki hapa, ili nakala rudufu zisiandikane juu ya nyingine |
| `Attachments` | Hujumuisha faili ulizoambatisha kwenye rekodi. Nakala rudufu inakuwa faili ya `.tar` yenye biashara na viambatanisho vyake |

4. Hifadhi faili.

Nakala rudufu moja hubeba biashara moja. Ukiwa na biashara kadhaa, tengeneza nakala rudufu ya kila moja.

::: warning Viambatanisho huhifadhiwa kando
Faili ya `.manager` hubeba data yako yote ya kihasibu: miamala, mipangilio, historia na kumbukumbu ya barua pepe zilizotumwa. **Haibebi** faili zilizoambatishwa, kama vile bili zilizoskaniwa. Ukitumia viambatanisho, weka tiki kwenye `Attachments`, la sivyo havitakuwemo kwenye nakala rudufu yako.
:::

## Mahali pa kuhifadhi nakala rudufu

Nakala rudufu iliyo kwenye diski ileile yenye faili asili inakulinda dhidi ya makosa, lakini si dhidi ya kupoteza kompyuta. Weka nakala mahali pengine:

- diski ya nje unayoichomoa baadaye,
- huduma ya hifadhi ya wingu,
- kompyuta nyingine.

Weka zaidi ya moja. Ikiwa jambo liliharibika wiki tatu zilizopita na umeligundua leo tu, nakala rudufu ya jana ina tatizo lilelile.

## Mara ngapi

Kipimo ni rahisi: tengeneza nakala rudufu mara nyingi kiasi kwamba ungekuwa tayari, na ungeweza, kuingiza upya kila kitu kilichorekodiwa tangu nakala rudufu ya mwisho.

| Shughuli | Tengeneza nakala rudufu |
|---|---|
| Matumizi ya kila siku | Kila siku unayoingiza data, au angalau kila wiki |
| Kabla ya operesheni ya mkupuo au kuingiza taarifa ya benki | Kila mara |
| Kabla ya kusasisha Manager | Kila mara |
| Baada ya kumaliza mwezi au mwaka | Itunze nakala rudufu hiyo daima |

Utaratibu rahisi: weka tiki kwenye `Timestamp`, kisha mwishoni mwa kila siku ya kazi hifadhi nakala rudufu kwenye folda inayosawazishwa na huduma yako ya hifadhi ya wingu.

## Rejesha nakala rudufu

Kurejesha maana yake ni kuingiza nakala rudufu kama biashara.

1. Nenda kwenye skrini ya `Businesses`.
2. Bofya `Add Business` → `Import Business`.
3. Chagua faili ya nakala rudufu: faili ya `.manager`, au faili ya `.tar` ikiwa ina viambatanisho.
4. Bofya `Import Business`.

Uingizaji **hauandiki kamwe juu ya** biashara iliyopo. Ikiwa kuna biashara yenye jina lilelile, iliyoingizwa huongezwa ikiwa na namba baada ya jina lake, kama “Northwind(1)”. Hakikisha ndiyo unayoitaka, kisha ondoa ya zamani na ubadilishe jina la mpya.

Biashara iliyoingizwa hupewa jina la faili. Kwa hiyo nakala rudufu iliyotengenezwa kwa `Timestamp` hufika ikiwa na tarehe kwenye jina lake, kama “Northwind (2026-03-31)”, jambo linalokuonyesha unatazama nakala ipi. Ili kuondoa tarehe, badilisha jina la faili kabla ya kuiingiza, au tumia `Rename` baadaye. Jina linalochapishwa kwenye hati zako haliathiriki: hilo ni `Business Name` chini ya `Settings` → `Business Details`.

Fungua biashara iliyoingizwa na uangalie `Summary` kabla ya kuitegemea. Kisha hakikisha nakala moja tu ndiyo inayotumika. Biashara mbili zenye majina yanayokaribiana hukaribisha maingizo kwenye biashara isiyo sahihi.

Jizoeze kurejesha mara moja, kabla hujahitaji kufanya hivyo.

Nakala rudufu iliyotengenezwa na toleo jipya zaidi la Manager haiwezi kufunguliwa na toleo la zamani. Sasisha Manager kwanza.

## Kutengua bila nakala rudufu

Kwa kosa moja huenda usihitaji nakala rudufu kabisa:

- **Hariri au futa** muamala wenye kosa. Ripoti hujirekebisha zenyewe.
- **Historia**, juu kulia mwa biashara, huorodhesha kila badiliko pamoja na aliyelifanya na lini, na huonyesha rekodi ilivyokuwa hapo awali. Tazama [Historia, masasisho na matengenezo](/admin/history-and-updates/).
- **Biashara iliyoondolewa** haifutwi. Huenda kwenye pipa la taka, ambako unaweza kuirejesha.

## Kuondoa biashara

Kwenye skrini ya `Businesses` bofya `Remove Business`, chagua biashara na uthibitishe. Inahamia kwenye pipa la taka.

Bofya aikoni ya pipa la taka ili kuona biashara zilizoondolewa. Kutoka hapo unaweza kutumia `Restore Business`. Kufuta kabisa kunawezekana tu baada ya biashara kukaa kwenye pipa la taka kwa zaidi ya siku 30.

## Toleo la wingu

Kwenye toleo la wingu huduma yenyewe inakuhifadhia nakala rudufu. Bado unaweza kupakua yako mwenyewe kwa `Backup`, na ni busara kufanya hivyo kila mwisho wa mwaka.

## Toleo la mezani: nakala ya kiotomatiki nje ya kompyuta

Toleo la mezani huweka biashara zote kwenye folda moja ya data. Ukihamishia folda hiyo ndani ya folda inayosawazishwa na huduma ya hifadhi ya wingu, kila badiliko hunakiliwa nje ya kompyuta yako kiotomatiki: tazama [Hamisha biashara](/admin/moving-data/). Hii ni nyongeza yenye manufaa, si mbadala wa nakala rudufu zenye tarehe, kwa sababu kosa nalo husawazishwa.

---
title: "API na tokeni za kufikia"
navTitle: "API"
description: "Ruhusu programu nyingine zisome na kuandika data yako ya Manager. API inaweza kufanya nini, jinsi programu inavyoingia, na mahali rejea ilipo."
sourceHash: "71ce3c43e84a"
---
Manager ina kiolesura cha programu, yaani API, kinachoruhusu programu nyingine kufanya kazi na data yako: duka la mtandaoni linalotengeneza ankara, skripti inayoingiza miamala, au zana ya ripoti inayosoma salio.

Unahitaji API pale tu wewe, au msanidi programu anayekufanyia kazi, mnapounganisha Manager na kitu kingine. Inafaa zaidi kwenye toleo la seva na toleo la wingu, ambayo programu nyingine zinaweza kuyafikia kupitia mtandao.

## Inaweza kufanya nini

Karibu kila kitu ambacho fomu zinaweza kufanya:

- **Kusoma** orodha na rekodi moja moja: wateja, ankara, stakabadhi, bidhaa ghalani, mipangilio.
- **Kuzitengeneza, kuzisasisha na kuzifuta.**
- **Kusoma ripoti** na mionekano.
- **Kupakia viambatanisho.**

Programu iliyoingia kama mtumiaji inaweza kufanya kile ambacho mtumiaji huyo ameruhusiwa kufanya: mtumiaji asiyeweza kufuta stakabadhi kwenye skrini hawezi kuzifuta kupitia API pia.

Tarehe ya kufunga vitabu (Manager huiita “Funga Tarehe”) ni tofauti. Hukaguliwa na fomu za kwenye skrini, si na API, kwa hiyo programu bado inaweza kuandika katika kipindi kilichofungwa. Weka ukaguzi huo kwenye programu yako ikiwa jambo hili ni muhimu kwako.

## Maombi yanavyoonekana

Maombi ni maombi ya kawaida ya HTTPS yanayotuma na kupokea JSON. Rekodi hutambuliwa kwa ufunguo, na sehemu zinazorejelea rekodi nyingine, kama vile mteja kwenye ankara, hubeba ufunguo wa rekodi hiyo.

Kwa muhtasari:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Kuingia.** Kwenye toleo la seva na toleo la wingu, tuma jina la mtumiaji na nywila ya mtumiaji wa Manager pamoja na kila ombi, kwa uthibitishaji wa HTTP Basic. Tengeneza mtumiaji kwa ajili ya programu hiyo na umpe ufikiaji anaouhitaji tu. Toleo la mezani halina watumiaji na halihitaji kuingia.
- **Kuchagua biashara.** Taja jina la biashara kwenye kigezo cha hoja cha ``business`` au kwenye kichwa cha ``Manager-Business``. ``GET /api4/businesses`` huorodhesha biashara, na haihitaji jina la biashara.

Ukituma maombi kwa kasi kuliko seva inavyoweza kupokea, inajibu kwa hali ya 429 na kukuomba ujaribu tena baada ya sekunde moja.

## Rejea

Kila operesheni ina maelezo yake ya kiufundi, yanayoorodhesha sehemu za kila rekodi, katika muundo wa OpenAPI ambao zana nyingi za wasanidi programu zinaweza kuusoma. Maelezo hayo ya kiufundi yamechapishwa kwenye [www.manager.io](https://www.manager.io/extend/).

Usakinishaji wako mwenyewe hutoa maelezo yaleyale ya kiufundi kwa toleo unalotumia, kwenye ``/openapi/<operation>.json``. Yatumie kupata njia kamili na majina ya sehemu: hutengenezwa kutoka kwenye programu yenyewe na huwa ya kisasa kila wakati.

## Tokeni za kufikia

Tokeni ya kufikia ni njia ya zamani zaidi ya programu kuingia: siri inayomilikiwa na biashara moja na inayotumika badala ya jina la mtumiaji na nywila. API ya sasa, iliyo kwenye ``/api4``, haikubali tokeni za kufikia. Tumia jina la mtumiaji na nywila kwa kazi mpya.

Ikiwa una programu ambayo tayari inatumia tokeni:

1. Fungua biashara kisha nenda `Settings` → `Access Tokens`.
2. Bofya `New Access Token` na uipe jina linaloeleza kazi yake, kwa mfano “Duka la mtandaoni”.
3. Fungua tokeni. Skrini inaonyesha anuani ya kutuma maombi na siri. Siri huonyeshwa mara moja tu: inakili sasa na uihifadhi mahali salama.

Ipe kila programu tokeni yake, ili uweze kuondoa moja bila kuathiri nyingine. Ili kuondoa ruhusa ya kufikia, futa tokeni.

::: warning Itunze tokeni kama nywila
Yeyote aliye na siri hiyo anaweza kusoma na kubadilisha vitabu vyako vya hesabu. Usiitume kwa barua pepe, usiiweke kwenye ukurasa wa wavuti, wala usiiweke kwenye hazina ya msimbo. Ndivyo ilivyo pia kwa nywila ya mtumiaji uliyemtengeneza kwa ajili ya programu.
:::

## Vidokezo kwa wasanidi programu

- **Jenga ukitumia nakala.** Ingiza nakala rudufu kama biashara ya pili, na uelekeze programu yako huko unapoendelea kuitengeneza.
- **Angalia rekodi halisi kwanza.** Tengeneza moja kwenye skrini, isome kupitia API, kisha tumia matokeo kama kiolezo cha unachotuma.
- **Majina na kasma.** Wape wateja, bidhaa na akaunti `Code` ikiwa unahitaji kitambulisho chako mwenyewe kisichobadilika cha kuwatafutia.
- **Usiingize maingizo ya leja.** Tengeneza hati: ankara ya mauzo, stakabadhi. Manager hupata maingizo ya kihasibu kutoka kwenye hati hizo, sawasawa na inavyofanya kwa hati zilizoingizwa kwa mkono. Tazama [Kila muamala huingiza nini](/reference/postings/).
- **Kuingiza kwa mkupuo bila msimbo.** Ikiwa kazi ni ya kuingiza data mara moja tu, `Batch Create` kutoka kwenye lahajedwali huenda ikatosha: tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).

## Viendelezi hutumia API hiyohiyo

[Kiendelezi](/customize/extensions/) (Manager hukiita “Upanuzi”) ni ukurasa wa wavuti unaoonyeshwa ndani ya Manager, unaoita API ya ``/api4`` kama mtumiaji aliyeingia. Ikiwa unachotaka ni zana kwa ajili ya watu wanaotumia Manager, na si muunganisho na mfumo mwingine, andika kiendelezi.

## Miongozo hii inapatikana kwa mawakala wa AI

Kila mwongozo kwenye tovuti hii umechapishwa pia kama Markdown tupu, pamoja na faharasa kwenye [/llms.txt](/llms.txt) na kila kitu katika faili moja kwenye [/llms-full.txt](/llms-full.txt). Msaidizi wa AI anayekusaidia na Manager, au anayeandika muunganisho, anaweza kuyasoma hayo.

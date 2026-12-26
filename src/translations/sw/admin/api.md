---
title: "API na tokeni za kufikia"
navTitle: "API"
description: "Ruhusu programu nyingine zisome na kuandika data yako ya Manager. API inaweza kufanya nini, jinsi ya kupata tokeni ya kufikia, na mahali rejea ilipo."
sourceHash: "c3dd9efe36f1"
---
Manager ina kiolesura cha programu, yaani API, kinachoruhusu programu nyingine kufanya kazi na data yako: duka la mtandaoni linalotengeneza ankara, skripti inayoingiza miamala, au zana ya ripoti inayosoma salio.

Unahitaji API pale tu wewe, au msanidi programu anayekufanyia kazi, mnapounganisha Manager na kitu kingine. Inafaa zaidi kwenye toleo la seva na toleo la wingu, ambayo programu nyingine zinaweza kuyafikia kupitia mtandao.

## Inaweza kufanya nini

Karibu kila kitu ambacho fomu zinaweza kufanya:

- **Kusoma** orodha na rekodi moja moja: wateja, ankara, stakabadhi, bidhaa ghalani, mipangilio.
- **Kuzitengeneza, kuzisasisha na kuzifuta.**
- **Kusoma ripoti** na mionekano.
- **Kupakia viambatanisho.**

Inafuata kanuni zilezile za skrini. Inaheshimu tarehe ya kufunga vitabu (Manager huiita “Funga Tarehe”) na ruhusa za watumiaji, na rekodi ambayo ingekataliwa kwenye skrini hukataliwa pia kupitia API.

## Tokeni za kufikia

Programu hujitambulisha kwa tokeni ya kufikia: siri inayotumika badala ya jina la mtumiaji na nywila.

1. Fungua biashara kisha nenda `Settings` → `Access Tokens`.
2. Bofya `New Access Token` na uipe jina linaloeleza kazi yake, kwa mfano “Duka la mtandaoni”.
3. Fungua tokeni. Skrini inaonyesha anuani ya kutuma maombi na siri. Siri huonyeshwa mara moja tu: inakili sasa na uihifadhi mahali salama.

Ipe kila programu tokeni yake, ili uweze kuondoa moja bila kuathiri nyingine. Ili kuondoa ruhusa ya kufikia, futa tokeni.

::: warning Itunze tokeni kama nywila
Yeyote aliye na siri hiyo anaweza kusoma na kubadilisha vitabu vyako vya hesabu. Usiitume kwa barua pepe, usiiweke kwenye ukurasa wa wavuti, wala usiiweke kwenye hazina ya msimbo.
:::

## Rejea

Kwenye skrini ya `Access Tokens`, kitufe cha `API` hufungua rejea ya usakinishaji wako mwenyewe. Inaorodhesha kila operesheni, pamoja na sehemu za kila rekodi, katika muundo wa OpenAPI ambao zana nyingi za wasanidi programu zinaweza kuusoma.

Maelezo hayo ya kiufundi yamechapishwa pia kwenye [www.manager.io](https://www.manager.io/extend/).

## Maombi yanavyoonekana

Maombi ni maombi ya kawaida ya HTTPS yanayotuma na kupokea JSON. Siri ya tokeni ya kufikia hutumwa pamoja na kila ombi kwenye kichwa cha `X-API-KEY`. Rekodi hutambuliwa kwa ufunguo, na sehemu zinazorejelea rekodi nyingine, kama vile mteja kwenye ankara, hubeba ufunguo wa rekodi hiyo.

Kwa muhtasari:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Tumia rejea kupata njia kamili na majina ya sehemu ya toleo lako: hutengenezwa kutoka kwenye programu yenyewe na huwa ya kisasa kila wakati.

Ukituma maombi kwa kasi kuliko seva inavyoweza kupokea, inajibu kwa hali ya 429 na kukuomba ujaribu tena baada ya sekunde moja.

## Vidokezo kwa wasanidi programu

- **Jenga ukitumia nakala.** Ingiza nakala rudufu kama biashara ya pili, na uelekeze programu yako huko unapoendelea kuitengeneza.
- **Angalia rekodi halisi kwanza.** Tengeneza moja kwenye skrini, isome kupitia API, kisha tumia matokeo kama kiolezo cha unachotuma.
- **Majina na kasma.** Wape wateja, bidhaa na akaunti `Code` ikiwa unahitaji kitambulisho chako mwenyewe kisichobadilika cha kuwatafutia.
- **Usiingize maingizo ya leja.** Tengeneza hati: ankara ya mauzo, stakabadhi. Manager hupata maingizo ya kihasibu kutoka kwenye hati hizo, sawasawa na inavyofanya kwa hati zilizoingizwa kwa mkono. Tazama [Kila muamala huingiza nini](/reference/postings/).
- **Kuingiza kwa mkupuo bila msimbo.** Ikiwa kazi ni ya kuingiza data mara moja tu, `Batch Create` kutoka kwenye lahajedwali huenda ikatosha: tazama [Orodha na zana za mkupuo](/customize/lists-and-bulk-tools/).

## Viendelezi hutumia API hiyohiyo

[Kiendelezi](/customize/extensions/) (Manager hukiita “Upanuzi”) ni ukurasa wa wavuti unaoonyeshwa ndani ya Manager, unaoita API hii kama mtumiaji aliyeingia. Ikiwa unachotaka ni zana kwa ajili ya watu wanaotumia Manager, na si muunganisho na mfumo mwingine, andika kiendelezi.

## Miongozo hii inapatikana kwa mawakala wa AI

Kila mwongozo kwenye tovuti hii umechapishwa pia kama Markdown tupu, pamoja na faharasa kwenye [/llms.txt](/llms.txt) na kila kitu katika faili moja kwenye [/llms-full.txt](/llms-full.txt). Msaidizi wa AI anayekusaidia na Manager, au anayeandika muunganisho, anaweza kuyasoma hayo.

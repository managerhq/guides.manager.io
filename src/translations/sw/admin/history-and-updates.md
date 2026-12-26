---
title: "Historia, masasisho na matengenezo"
navTitle: "Historia na masasisho"
description: "Ona nani alibadilisha nini na lini, weka Manager ikiwa ya kisasa, na uelewe namba za matoleo."
sourceHash: "0a3f02673854"
---
## Historia

Manager hurekodi kila badiliko linalofanywa katika biashara: kila rekodi inayotengenezwa, kubadilishwa au kufutwa.

Fungua biashara na ubofye `History` juu kulia. Unahitaji ufikiaji kamili wa biashara hiyo.

| Safu | Inaonyesha |
|---|---|
| `Timestamp` | Lini |
| `User` | Nani. Kwenye toleo la mezani kuna mtumiaji mmoja |
| `Description` | Rekodi ipi |
| `Action` | Imetengenezwa, imesasishwa au imefutwa |

Chuja kwa mtumiaji, kwa aina ya rekodi au kwa hatua. Bofya `View` kwenye mstari ili kuona thamani za rekodi kabla na baada, thamani za zamani zikiwa zimekatwa kwa mstari.

Ili kuona historia ya rekodi moja tu, fungua rekodi kwa `View` na ubofye kitufe kidogo cha `History` chini ya skrini. Kinajibu swali “ankara hii ilitengenezwa lini, na nani ameibadilisha tangu hapo?” bila kutafuta.

Kutuma barua pepe si badiliko katika vitabu vyako vya hesabu, kwa hiyo hakumo kwenye `History`. Barua pepe zilizotumwa zina orodha yake: angalia hapa chini.

Matumizi:

- **Kitu kimebadilika na hujui kwa nini.** Tafuta rekodi kwenye `History` uone nani aliibadilisha na ilikuwaje hapo awali.
- **Kitu kimefutwa.** `History` inaonyesha kilichokuwemo, ili uweze kukiingiza tena.
- **Badiliko linahitaji kutenguliwa.** Kitufe cha `Undo` chini ya ukurasa wa historia hurudisha mabadiliko yanayoonyeshwa hapo kwenye thamani zake za awali. Ikiwa hatua moja ilibadilisha rekodi kadhaa, hurudishwa pamoja. Utenguaji wenyewe hauwezi kutenguliwa, kwa hiyo soma kwanza kile ukurasa unachoorodhesha.
- **Mapitio.** Mmiliki au mhasibu anaweza kupitia kwa haraka kilichoingizwa tangu alipotazama mara ya mwisho.

::: warning Kabla ya kutengua
- `Undo` haiishii kwenye badiliko la mwisho tu. Unaweza kutengua ingizo lolote kwenye orodha, kwa mpangilio wowote.
- Inafanya kazi tu ikiwa rekodi bado iko kama badiliko hilo lilivyoiacha. Ikiwa rekodi imebadilishwa tena tangu hapo, hakuna kinachotokea: tengua kwanza badiliko la baadaye, au hariri rekodi kwa mkono.
- Ingizo unalolitengua hutoweka kwenye `History`.
- Rekodi hurejeleana. Kwa mfano, kutengua utengenezaji wa rasilimali ya kudumu huathiri ankara ya manunuzi iliyoinunua. Rekodi nyingine zinapotegemea ile unayoirudisha, tengeneza [nakala rudufu](/admin/backup/) kwanza.
:::

Historia ni sehemu ya faili ya biashara, kwa hiyo husafiri pamoja na nakala rudufu.

## Barua pepe na viambatanisho

Kando ya `History`:

- `Emails` huorodhesha kila barua pepe iliyotumwa kutoka kwenye biashara, pamoja na hali yake.
- `Attachments` huorodhesha kila faili iliyoambatishwa kwenye rekodi yoyote, pindi kunapokuwa na angalau moja.

## Kusasisha Manager

Manager huboreshwa mfululizo, na matoleo mapya hutoka mara kwa mara. Huhitaji kila moja. Sasisha pale toleo linapokuwa na kitu unachokitaka, au kila mwezi mmoja au miwili ili kubaki wa kisasa.

### Namba za matoleo

Namba ya toleo ni tarehe na namba ya ujenzi: `26.5.15.3605` ni toleo lililotolewa tarehe 15 Mei 2026. Orodha ya matoleo, pamoja na kilichobadilika katika kila moja, iko kwenye [www.manager.io/releases](https://www.manager.io/releases/).

Toleo unalotumia huonyeshwa kwa rangi ya kijivu chini ya kila skrini. Kwenye toleo la mezani liko pia chini ya `Help` → `About`. Litaje unapoomba msaada.

### Toleo la mezani

1. Tengeneza [nakala rudufu](/admin/backup/) ya kila biashara.
2. Pakua toleo la sasa kutoka [www.manager.io/download](https://www.manager.io/download/).
3. Lisakinishe juu ya la zamani. Usiondoe chochote kwanza. Kwenye macOS, buruta Manager mpya hadi Applications na uiache ichukue nafasi ya nakala ya zamani.

Usakinishaji haugusi data yako. Kila biashara husasishwa kiotomatiki mara ya kwanza unapoifungua.

### Toleo la seva

Tazama [Toleo la seva](/admin/server-edition/).

### Toleo la wingu

Daima hutumia toleo jipya zaidi. Hakuna cha kufanya.

::: warning Huwezi kurudi nyuma
Toleo jipya likishafungua biashara, toleo la zamani halitaifungua. Hili ni muhimu pale kompyuta mbili zinapohusika: mhasibu wako akisasisha kisha akakurudishia biashara yako, lazima nawe usasishe kabla ya kuweza kuiingiza. Toleo la wingu daima liko kwenye toleo jipya zaidi, kwa hiyo sasisha toleo lako la mezani kabla ya kuingiza nakala rudufu iliyochukuliwa kutoka kwenye wingu.

Ikikulazimu kurudi kwenye toleo la zamani, njia pekee ni kurejesha nakala rudufu iliyotengenezwa kabla ya kusasisha.
:::

## Lugha na mwonekano

- Kitufe cha kubadili lugha kwenye upau wa juu hukubadilishia lugha ya skrini za Manager. Hakibadilishi data yako wala kile kinachochapishwa kwa maneno yako mwenyewe. Manager inapatikana katika lugha zipatazo sabini.
- Kitufe cha hali ya giza kiko kando yake.

### Kubadili lugha hutafsiri nini na hakutafsiri nini

Manager hutafsiri maneno yake yenyewe: majina ya vichupo, lebo za sehemu, vitufe, vichwa vya ripoti na majina ya akaunti zilizojengwa ndani. Haitafsiri chochote ulichoandika wewe: akaunti na makundi uliyotengeneza, majina ya bidhaa, maelezo, majina ya sehemu maalum, vijachini.

Lebo zilizojengwa ndani kwenye hati zilizochapishwa hufuata lugha unayofanyia kazi wakati huo. Ili kutoa ankara ya Kifaransa kwa mteja mmoja, badili kwenda Kifaransa, fungua ankara na uichapishe au uitume kwa barua pepe, kisha urudi kwenye lugha yako.

Ikiwa unafanya kazi kwa lugha mbili:

- Zipe akaunti zako mwenyewe majina katika lugha zote mbili, kwa mfano “Donaciones | Donations”. Akaunti zilizojengwa ndani hutafsiriwa kwa ajili yako.
- Andika maelezo, masharti ya malipo na vijachini kwa lugha ya mtu atakayesoma hati.
- Badili lugha huku na huku na utazame hati zako katika kila lugha kabla ya kutuma yoyote.

Kwa Kiarabu, Kidhivehi, Kiebrania, Kikurdi, Kipashto, Kiajemi au Kiurdu, skrini nzima, na hati zako, husomeka kutoka kulia kwenda kushoto.

## Kurejesha nafasi ya diski

Kwenye skrini ya `Businesses`, kila biashara huonyesha ukubwa wa faili yake. Bofya ukubwa huo ili kufikia `Vacuum`, ambayo hujenga faili upya na kuachilia nafasi iliyoachwa na rekodi zilizofutwa. Huhitajika mara chache.

## Tarehe ya kufunga

Ili kuzuia vipindi vilivyokamilika visibadilishwe, tazama [Tarehe ya kufunga](/accountants/lock-date/).

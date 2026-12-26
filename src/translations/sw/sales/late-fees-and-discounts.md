---
title: "Ada za kuchelewa kulipa na punguzo la malipo ya awali"
description: "Watoze wateja wanaochelewa kulipa, na uwazawadie wanaolipa mapema."
sourceHash: "6f0ed76f5a3a"
---
## Ada za kuchelewa kulipa

Ada ya kuchelewa kulipa ni tozo ya ziada kwenye ankara iliyopitiliza muda. Katika Manager ni hati ndogo inayojitegemea ambayo huongeza kiasi ambacho mteja anadaiwa kwenye ankara hiyo.

### Iandae

1. Washa kichupo cha `Late Payment Fees` kupitia `Customize`.
2. Kwenye kila ankara inayopaswa kutozwa ada, weka tiki kwenye `Late payment fees` na uingize asilimia ya kila mwezi. Ili iwe kwenye kila ankara mpya, iweke ndani ya `Form Defaults` za ankara za mauzo.

### Toza ada

Manager haiongezi ada kimyakimya. Hukokotoa ada zilizofikia wakati wake na kukuuliza.

1. Fungua kichupo cha `Late Payment Fees`. Ikiwa kuna ada zinazostahili kutozwa, Manager huonyesha tangazo lenye idadi ya zinazosubiri.
2. Fungua orodha ya zinazosubiri. Kila safu mlalo ni ankara iliyopitiliza muda pamoja na ada ambayo Manager imeikokotoa.
3. Weka tiki kwenye zile unazotaka kuzitoza na ubofye `New Late Payment Fee`.

Jinsi ada inavyokokotolewa:

- Ada ya kwanza hustahili siku moja baada ya tarehe ya mwisho ya kulipa ankara.
- Kila ada inayofuata hustahili mwezi mmoja baada ya ile iliyotangulia.
- Kiasi chake ni kiasi kilichosalia kulipwa kwenye ankara wakati huo, kikizidishwa kwa asilimia ya kila mwezi.

::: example Ada hujilimbikiza
Ankara ya 100.00 hutoza 1.5% kwa mwezi. Siku moja baada ya tarehe yake ya mwisho ya kulipa, Manager hupendekeza ada ya 1.50 na kiasi kilichosalia kulipwa huwa 101.50. Mwezi mmoja baadaye bado haijalipwa, kwa hiyo ada inayofuata ni 1.5% ya 101.50, yaani 1.52. Kila ada hukokotolewa juu ya kiasi kinachodaiwa, zikiwemo ada zilizotangulia.
:::

Mambo yanayofaa kufahamika:

- **Ada moja kwa kila ankara kwa wakati mmoja.** Ikiwa ankara imechelewa kwa miezi kadhaa, orodha ya zinazosubiri huonyesha ada yake inayofuata tu. Itengeneze, na orodha itaonyesha inayofuata. Rudia hadi kusiwe na chochote kinachosubiri. Hili ni la lazima kwa sababu kila ada hutegemea iliyotangulia.
- **Miezi mifupi.** “Mwezi mmoja baadaye” hufuata kalenda. Ada ya tarehe 31 Oktoba hufuatiwa na ya 30 Novemba, kisha 30 Desemba.
- **Muda huhesabiwa kuanzia ada ya mwisho kabisa kwenye ankara**, ikiwemo ile uliyoiingiza kwa mkono. Ada ya mkono yenye tarehe ya leo husogeza ada inayofuata ya otomatiki hadi mwezi mmoja kuanzia leo.
- **Ankara iliyolipwa haitozwi chochote zaidi.** Ada hukoma kiasi kilichosalia kulipwa kinapofika sifuri.
- Ankara iliyowekewa alama ya `Closed invoice` haizalishi ada tena.

::: tip Kukubali kiasi kidogo zaidi
Mkikubaliana ada ndogo zaidi ili ankara ya zamani ilipwe, futa ada zilizokwisha tozwa kwenye kichupo cha `Late Payment Fees`, ingiza kiasi mlichokubaliana kama ada moja kwa mkono, na uondoe tiki kwenye `Late payment fees` kwenye ankara ili ada nyingine zisipendekezwe.
:::

Unaweza pia kuingiza ada kwa mkono: `New Late Payment Fee`, kisha `Date`, `Customer`, `Sales Invoice` na `Amount`.

### Inafanya nini

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Wadaiwa (mteja, kwenye ankara hiyo) | 15.00 | |
| Ada ya malipo iliyocheleweshwa (mapato) | | 15.00 |

Kiasi kilichosalia kulipwa kwenye ankara huongezeka kwa kiasi cha ada. Akaunti ya mapato ya `Late payment fees` huongezwa na Manager kwenye jedwali lako la akaunti. Unaweza kuibadilisha jina au kuihamishia kwenye kundi jingine chini ya `Settings` → `Chart of Accounts`.

## Punguzo la malipo ya awali

Punguzo la malipo ya awali, yaani la kulipa mapema, ni ofa: lipa ndani ya siku kadhaa na ulipe kidogo zaidi.

### Litoe

Kwenye ankara, weka tiki kwenye `Early payment discount`. Ingiza punguzo kama asilimia au kama kiasi, na idadi ya siku kwenye `If paid within`.

Ofa huchapishwa kwenye ankara. Hakuna kinachobadilika kwenye akaunti zako kwa sasa, kwa sababu hujui kama mteja ataitumia.

Siku huhesabiwa kuanzia tarehe ya kutolewa kwa ankara. Asilimia hukokotolewa kwenye jumla ya ankara, kodi ikiwemo.

Hili si sawa na safu ya `Discount` kwenye mistari. Punguzo la mstari hushusha bei kwa kila mtu, mara moja. Punguzo la malipo ya awali lina masharti na linahusu ankara nzima.

### Mteja anapolitumia

Mteja hulipa kiasi kilichopunguzwa kwa wakati. Rekodi stakabadhi ya kiasi ulichopokea kihalisia.

Ankara sasa imebaki na salio dogo: punguzo lenyewe. Manager hutambua kwamba ankara ililipwa ndani ya kipindi cha punguzo na huiorodhesha kama punguzo linalosubiri kwenye kichupo cha `Credit Notes`. Fungua orodha ya zinazosubiri, weka tiki kwenye ankara na ubofye `New Credit Note`. Hati ya krediti hufuta salio lililobaki na hupunguza mapato yako kwa kiasi cha punguzo.

Ili astahili, mteja lazima awe amelipa kila kitu isipokuwa punguzo kufikia siku ya mwisho. Malipo ya sehemu ndogo kuliko hiyo hayampi punguzo.

::: example
Ankara ya 300.00 pamoja na kodi ya 10% ina jumla ya 330.00 na inatoa 5% ikilipwa ndani ya siku 10. Punguzo ni 16.50.

Mteja analipa 313.50 siku ya 8. Unarekodi stakabadhi ya 313.50 dhidi ya ankara, na hivyo kubaki 16.50 zinazodaiwa. Manager huiorodhesha ankara kama punguzo linalosubiri. `New Credit Note` hutengeneza hiki:

| Akaunti | Debiti | Krediti |
|---|--:|--:|
| Mauzo | 15.00 | |
| Kodi inayopaswa kulipwa | 1.50 | |
| Wadaiwa (mteja, kwenye ankara hiyo) | | 16.50 |

Ankara sasa ni `Paid in full`.
:::

Hati ya krediti huwekewa tarehe ya siku unayoitengeneza. Hutumia akaunti na kasma za kodi zilezile za mistari ya ankara na hugawa punguzo kati ya mistari hiyo kwa uwiano, kwa hiyo mapato na kodi vyote hupungua.

::: warning Kodi kwenye punguzo
Katika maeneo mengi punguzo la malipo ya awali hupunguza bei inayotozwa kodi, na hivyo ndivyo hati ya krediti inavyofanya. Katika maeneo mengine, kodi hubaki ikidaiwa kwa bei kamili. Ikiwa hilo linakuhusu, hariri hati ya krediti na uondoe kasma ya kodi kwenye mistari yake, ili punguzo lote litoke kwenye mapato. Muulize mhasibu wako ni kanuni ipi inayotumika.
:::

### Mteja anapochelewa kulipa

Anadaiwa kiasi kamili. Ikiwa hata hivyo alilipa kiasi kilichopunguzwa, ankara hubaki ikiwa haijalipwa kikamilifu. Fuatilia tofauti hiyo au itolee hati ya krediti kwa mkono.

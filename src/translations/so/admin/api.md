---
title: "API-ga iyo token-nada helitaanka"
navTitle: "API-ga"
description: "U oggolow barnaamijyo kale inay akhriyaan oo wax ka qoraan xogtaada Manager. Waxa API-gu qaban karo, sida barnaamij u soo galo, iyo halka tixraacu ku yaal."
sourceHash: "71ce3c43e84a"
---
Manager wuxuu leeyahay is-dhexgal barnaamijeed, oo loo yaqaan API, kaas oo u oggolaanaya barnaamijyo kale inay xogtaada la shaqeeyaan: dukaan online ah oo qaansheegyo sameeya, script soo geliya dhaqdhaqaaqyo, ama qalab warbixineed oo akhriya haraaga xisaabaha.

API-ga waxaad u baahan tahay oo keliya haddii adiga, ama horumariye kuu shaqeeya, aad Manager ku xirayso wax kale. Wuxuu ugu faa'iido badan yahay daabacaadda server-ka iyo daabacaadda cloud-ka, kuwaas oo barnaamijyo kale ay shabakadda ka gaari karaan.

## Waxa uu qaban karo

Ku dhowaad wax kasta oo foomamku qaban karaan:

- **Akhrinta** liisaska iyo diiwaannada keli keli ah: macaamiisha, qaansheegyada, rasiidyada, alaabta kaydka, dejinta.
- **Abuurista, cusboonaysiinta iyo tirtirista** diiwaannadaas.
- **Akhrinta warbixinnada** iyo muuqaallada.
- **Soo gelinta lifaaqyada**.

Barnaamij u soo galay sidii isticmaale wuxuu samayn karaa waxa isticmaalahaas loo oggol yahay: isticmaale aan shaashadda ka tirtiri karin rasiidyada kama tirtiri karo API-ga xitaa.

Taariikhda xiritaanku way ka duwan tahay. Waxaa hubiya foomamka shaashadda, ee ma hubiyo API-gu, markaa barnaamij wuxuu weli wax ku qori karaa muddo xiran. Hubintaas ku dar barnaamijkaaga haddii ay muhiim kuu tahay.

## Sida codsiyadu u eg yihiin

Codsiyadu waa codsiyo HTTPS caadi ah oo dira oo hela JSON. Diiwaannada waxaa lagu aqoonsadaa fure, goobaha tilmaamaya diiwaanno kalena, sida macmiilka qaansheegta ku qoran, waxay hayaan furaha diiwaankaas.

Si guud:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Soo-gelidda.** Daabacaadda server-ka iyo daabacaadda cloud-ka, codsi kasta la dir magaca isticmaalaha iyo erayga sirta ah ee isticmaale Manager, adigoo isticmaalaya xaqiijinta HTTP Basic. Barnaamijka u samee isticmaale, sii oo keliya helitaanka uu u baahan yahay. Daabacaadda desktop-ku ma laha isticmaalayaal, umana baahna soo-gelid.
- **Doorashada ganacsiga.** Magaca ganacsiga ku bixi halbeegga weydiinta ``business`` ama madaxa ``Manager-Business``. ``GET /api4/businesses`` wuxuu taxayaa ganacsiyada, umana baahna magac ganacsi.

Haddii aad codsiyo u dirto si ka dhaqso badan inta server-ku aqbalayo, wuxuu kugu jawaabayaa xaaladda 429, wuxuuna kaa codsanayaa inaad hal ilbiriqsi kaddib mar kale isku daydo.

## Tixraaca

Hawlgal kastaa wuxuu leeyahay qeexitaan u gaar ah, kaas oo taxaya goobaha diiwaan kastaa leeyahay, isagoo ku qoran qaabka OpenAPI ee qalabka horumariyeyaasha intooda badani akhriyi karaan. Qeexitaannada waxaa lagu daabacay [www.manager.io](https://www.manager.io/extend/).

Rakibaaddaada gaarka ah ayaa isla qeexitaannadaas ka bixisa ``/openapi/<operation>.json``, kuna saabsan nooca aad isticmaalayso. U isticmaal si aad u hesho waddooyinka (paths) iyo magacyada goobaha ee saxda ah: waxaa laga soo saaraa barnaamijka laftiisa, markaa had iyo jeer waa kuwo casri ah.

## Token-nada helitaanka

Token helitaan waa hab ka duug ah oo barnaamij ku soo galo: waa sir ay leeyahay hal ganacsi oo beddesha magaca isticmaalaha iyo erayga sirta ah. API-ga hadda jira, ee ku yaal ``/api4``, ma aqbalo token-nada helitaanka. Shaqada cusub u isticmaal magac isticmaale iyo eray sir ah.

Haddii aad leedahay barnaamij hore u isticmaala token:

1. Fur ganacsiga, kadibna tag `Settings` → `Access Tokens`.
2. Guji `New Access Token` oo u bixi magac sheegaya waxa loo isticmaalayo, tusaale “Dukaanka webka”.
3. Fur token-ka. Shaashaddu waxay muujinaysaa cinwaanka codsiyada loo dirayo iyo sirta. Sirta hal mar oo keliya ayaa la muujiyaa: hadda koobiyee oo meel ammaan ah ku kaydi.

Barnaamij kasta sii token u gaar ah, si aad mid uga noqon karto adigoon kuwa kale saamayn. Si aad helitaanka ula noqoto, tirtir token-ka.

::: warning Token-ka ula dhaqan sida eray sir ah
Qof kasta oo sirta haya wuu akhriyi karaa oo wax ka beddeli karaa buugaagtaada xisaabaadka. Ha ku dirin iimayl, ha gelin bog web ah, hana ku darin kayd kood (code repository). Sidaas oo kale ayay u tahay erayga sirta ah ee isticmaale aad barnaamij u samaysay.
:::

## Talooyin loogu talagalay horumariyeyaasha

- **Ku dhis nuqul.** Kayd u soo geli sidii ganacsi labaad, barnaamijkaagana ku jihee kaas inta aad horumarinayso.
- **Marka hore eeg diiwaan dhab ah.** Mid ku samee shaashadda, ka akhri API-ga, natiijadana u isticmaal sidii qaab-tusaale waxa aad dirayso.
- **Magacyada iyo koodadka.** Macaamiisha, alaabta iyo xisaabaha sii `Code` haddii aad u baahan tahay aqoonsi deggan oo adigu leedahay oo aad ku raadiso.
- **Ha dirin qoraallo buugga guud (ledger) ah.** Samee dukumentiyo: qaansheeg iib, rasiid. Manager ayaa xisaabinta ka soo saaraya iyaga, si la mid ah sida uu u sameeyo dukumentiyada gacanta lagu geliyo. Eeg [Waxa uu dhaqdhaqaaq kastaa xisaabaha ku qoro](/reference/postings/).
- **Soo gelin wadareed oo aan kood lahayn.** Haddii hawshu tahay soo gelin hal mar ah, `Batch Create` oo laga sameeyo xaashi xisaabeed (spreadsheet) ayaa laga yaabaa inay kugu filnaato: eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/).

## Kordhinnadu isla API-gan ayay isticmaalaan

[Kordhin](/customize/extensions/) waa bog web ah oo Manager gudihiisa lagu muujiyo, kaas oo u wacaya API-ga ``/api4`` sidii isticmaalaha markaas soo galay. Haddii waxa aad doonayso uu yahay qalab loogu talagalay dadka Manager isticmaalaya, ee aanu ahayn isku-xir nidaam kale, qor kordhin.

## Tilmaamahan waxaa heli kara wakiillada AI

Tilmaan kasta oo boggan ku jirta waxaa sidoo kale loo daabacay Markdown fudud, iyadoo tusmo ku taal [/llms.txt](/llms.txt), wax walbana hal fayl ku jiraan [/llms-full.txt](/llms-full.txt). Kaaliye AI ah oo kaa caawinaya Manager, ama qoraya isku-xir, wuu akhriyi karaa kuwaas.

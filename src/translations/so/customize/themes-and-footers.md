---
title: "Mowduucyada iyo qoraallada hoose"
description: "Beddel sida qaansheegyada iyo dukumentiyada kale u muuqdaan, oo guntooda ku dar qoraal sida faahfaahinta bangiga iyo shuruudaha."
sourceHash: "6bffc3093548"
---
Saddex shay ayaa xukuma sida dukumenti la daabacay u muuqdo:

| Waxa | Waxa uu xukumo | Dadaalka |
|---|---|---|
| Faahfaahinta Meherada | Magacaaga, cinwaankaaga iyo astaantaada oo xagga sare ku yaal | Hal daqiiqo |
| Qoraallada hoose | Qoraalka guntiisa: faahfaahinta bixinta, shuruudaha, qoraallo | Dhowr daqiiqo |
| Mowduucyada | Qaab-dhismeedka oo dhan | Ka badan. Wuxuu u baahan yahay HTML, ama caawimaad |

Ganacsiyada badankoodu waxay u baahan yihiin labada hore oo keliya.

## Faahfaahinta Meherada

`Settings` → `Business Details`. Geli magacaaga iyo cinwaankaaga, astaantaadana ku dar `Image`. Waxay ka muuqdaan dukumenti kasta.

## Qoraallada hoose

Qoraalka hoose (footer; shaashadda Manager waxay ugu yeertaa “Lugaha Bogga”) waa qayb qoraal ah oo lagu daabaco dukumentiga guntiisa. Qoraallada hoose ee caadiga ah:

- Faahfaahinta xisaabta bangiga ee lacagta lagu bixiyo
- Shuruudaha bixinta iyo siyaasadda ganaaxa dib-u-dhaca
- Qoraal mahadnaq ah
- Qoraal sharci ah oo dalkaagu ka rabo qaansheegyada

### Samee qoraal hoose

1. Tag `Settings` → `Footers`.
2. Dooro nooca dukumentiga: qaansheegyada iibka, qiimaynta iibka, amarrada iibsashada, warqadaha mushaharka iyo wixii la mid ah. Nooc kastaa wuxuu leeyahay liis u gaar ah.
3. Guji `New Footer`.
4. Geli `Name` adiga kuu ah tixraac, iyo `Content`.

`Content` wuxuu noqon karaa qoraal caadi ah ama HTML. Foomku wuxuu taxayaa calaamadaha isku-darka (merge tags) ee aad gelin karto: meel-haynno lagu beddelo qiimayaal ka yimid dukumentiga marka la daabaco.

Qoraalka caadiga ahi wuxuu ilaashadaa kala-goynta sadarradiisa. HTML wuxuu ku siinayaa awood aad ku xukunto muuqaalka:

| Waxaad rabtaa | Nuxurka |
|---|---|
| Shuruudo ku qoran far yar oo cawlan | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Sanduuq madhan oo saxiix loogu talagalay | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Qoraalka hoose u isticmaal qoraalka isku midka ah dukumenti kasta, sida faahfaahinta bangiga iyo shuruudaha. [Goob gaar ah](/customize/custom-fields/) u isticmaal wax ka duwanaada dukumenti ilaa dukumenti. Qoraalka qaabaysan geli qoraalka hoose, ha gelin faahfaahin ama goob gaar ah oo qoraal ah: kuwaas waxaa loo daabacaa sidii loo qoray, markaa HTML halkaas lagu qoro wuxuu u soo baxaa sidii kood.

### Isticmaal qoraal hoose

Dukumentiga dhexdiisa, ka dooro goobta `Footers`. Waxaad dooran kartaa in ka badan hal: waxaa loo daabacaa midba midka kale ka dib.


Si qoraal hoose ugu jiro dukumenti kasta oo cusub oo noocaas ah, ku deji `Form Defaults` ee tabka: fur `Sales Invoices`, guji `Form Defaults`, dooro qoraalka hoose, guji `Update`.

### Sawirrada ku jira qoraallada hoose

Si aad ugu darto sawir, sida saxiix ama koodka QR ee bixinta, waa in lagu dhex geliyaa HTML-ka qoraalka hoose isaga oo ah tag `<img>` oo Base64 ah.

## Cinwaannada

Nooc kasta oo dukumenti ahi wuxuu leeyahay sanduuq calaamadin oo `Custom title` ah. Calaamadee si aad u beddesho cinwaanka caadiga ah: “Qaansheegad Canshuureed” halkii ay ka ahaan lahayd “Qaansheegad”, “Pro forma” oo loogu talagalay qiimayn.

## Mowduucyada

Mowduuc (theme) wuxuu qaab-dhismeedka caadiga ah ee dukumentiyada ku beddelaa naqshad adiga kuu gaar ah.

### Hel mowduuc diyaarsan

Fur `Extensions` oo ku yaal baarka sare oo raadi kordhinta mowduucyada. Waxay bixisaa naqshado aad rakiban karto adiga oo aan waxba qorin. Eeg [Kordhinnada](/customize/extensions/).

### Samee mid adiga kuu gaar ah

1. Tag `Settings` → `Themes` oo guji `New Theme`.
2. Sii `Name`.
3. `Template` ayaa haya naqshadda. Mowduuc cusubi wuxuu ku bilaabmaa qalfoof shaqaynaysa.

Mowduuc waa bog HTML ah oo dhammaystiran oo leh qaababkiisa (styles) iyo script-kiisa. Marka dukumenti la muujiyo, boggu wuxuu soo raraa xogta dukumentiga oo wuu habeeyaa. Faallooyinka qalfoofku waxay sharraxayaan xogta, waxayna soo jeedinayaan in qalfoofka la siiyo kaaliye AI ah oo lagu lifaaqo sharraxaadda naqshadda aad rabto, taas oo ah hab wax-ku-ool ah oo mowduuc lagu helo iyada oo aan HTML la baran.

Mowduucyada ka yimid noocyadii hore, ee lagu qoray luqadda qaab-diyaarsanaha ee Liquid (waxaa lagu garan karaa tag-yada sida `{{ business.name }}`), weli way shaqeeyaan, laakiin mowduucyada cusubi waa inay isticmaalaan qaabka hadda jira.

### Ku dabaq mowduuc

- Hal dukumenti: calaamadee `Custom theme` oo dooro.
- Dukumenti kasta oo cusub oo nooc ah: ku deji `Form Defaults` ee tabkaas.

Mowduucu ma laha horudhac u gaar ah. Dukumenti mowduuca isticmaalaya ku hay isaga oo ku furan tab labaad oo biraawsarka ah, oo cusboonaysii isbeddel kasta ka dib.

## Waxa ka muuqda dukumentiga

Waxyaabo badan oo ku yaal dukumenti la daabacay waxaa xukuma sanduuqyo calaamadin oo ku yaal dukumentiga laftiisa, ma aha mowduuca:

| Sanduuqa calaamadinta | Saamaynta |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Wuxuu muujiyaa tiirarkaas |
| `Show tax amount column` | Wuxuu muujiyaa canshuurta sadar kasta |
| `Show item images` | Wuxuu sadar kasta ku muujiyaa sawirka shayga |
| `Hide` → `Due date`, `Balance due` | Kuwaas wuu ka tagaa |
| `Total amount in base currency` | Wuxuu qaansheegyada lacagta shisheeye ku daraa wadar ku qoran lacagtaada |
| `Hide item name on printed documents` (shayga dhexdiisa) | Wuxuu daabacaa furaha shayga oo keliya |

Kuwa aad had iyo jeer rabto ku deji `Form Defaults`.

Qaababka taariikhda iyo tirada waxay ka yimaadaan `Settings` → `Date & Number Format`.

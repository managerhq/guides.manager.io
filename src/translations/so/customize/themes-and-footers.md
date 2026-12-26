---
title: "Mowduucyada iyo lugaha bogga"
description: "Beddel sida qaansheegyada iyo dukumiintiyada kale u muuqdaan, oo guntooda ku dar qoraal sida faahfaahinta bangiga iyo shuruudaha."
---
Saddex shay ayaa xukuma sida dukumiinti la daabacay u muuqdo:

| Waxa | Waxa uu xukumo | Dadaalka |
|---|---|---|
| Faahfaahinta Meherada | Magacaaga, cinwaankaaga iyo astaantaada oo xagga sare ku yaal | Hal daqiiqo |
| Lugaha Bogga | Qoraalka guntiisa: faahfaahinta lacag-bixinta, shuruudaha, qoraallo | Dhowr daqiiqo |
| Mowduucyada | Qaab-dhismeedka oo dhan | Ka badan. Wuxuu u baahan yahay HTML, ama caawimaad |

Ganacsiyada badankoodu waxay u baahan yihiin labada hore oo keliya.

## Faahfaahinta Meherada

`Settings` → `Business Details`. Geli magacaaga iyo cinwaankaaga, astaantaadana ku dar `Image`. Waxay ka muuqdaan dukumiinti kasta.

## Lugaha Bogga

Lugta bogga (footer) waa qayb qoraal ah oo lagu daabaco dukumiintiga guntiisa. Lugaha bogga ee caadiga ah:

- Faahfaahinta xisaabta bangiga ee lacagta lagu bixiyo
- Shuruudaha lacag-bixinta iyo siyaasadda ganaaxa dib-u-dhaca
- Qoraal mahadnaq ah
- Qoraal sharci ah oo dalkaagu ka rabo qaansheegyada

### Samee lug bog

1. Tag `Settings` → `Footers`.
2. Dooro nooca dukumiintiga: qaansheegyada iibka, qiimeynta iibka, amarrada iibsiga, warqadaha mushaharka iyo wixii la mid ah. Nooc kastaa wuxuu leeyahay liis u gaar ah.
3. Guji `New Footer`.
4. Geli `Name` adiga kuu ah tixraac, iyo `Content`.

`Content` wuxuu noqon karaa qoraal caadi ah ama HTML. Foomku wuxuu taxayaa calaamadaha isku-darka (merge tags) ee aad gelin karto: meel-haynno lagu beddelo qiimayaal ka yimid dukumiintiga marka la daabaco.

Qoraalka caadiga ahi wuxuu ilaashadaa kala-goynta sadarradiisa. HTML wuxuu ku siinayaa awood aad ku xukunto muuqaalka:

| Waxaad rabtaa | Nuxurka |
|---|---|
| Shuruudo ku qoran far yar oo cawlan | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Sanduuq madhan oo saxiix loogu talagalay | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Lugta bogga u isticmaal qoraalka isku midka ah dukumiinti kasta, sida faahfaahinta bangiga iyo shuruudaha. [Goob gaar ah](/customize/custom-fields/) u isticmaal wax ka duwanaada dukumiinti ilaa dukumiinti. Qoraalka qaabaysan geli lugta bogga, ha gelin faahfaahin ama goob gaar ah oo qoraal ah: kuwaas waxaa loo daabacaa sidii loo qoray, markaa HTML halkaas lagu qoro wuxuu u soo baxaa sidii kood.

### Isticmaal lug bog

Dukumiintiga dhexdiisa, ka dooro goobta `Footers`. Waxaad dooran kartaa in ka badan hal: waxaa loo daabacaa midba midka kale ka dib.


Si lug bog ugu jirto dukumiinti kasta oo cusub oo noocaas ah, ku deji `Form Defaults` ee tabka: fur `Sales Invoices`, guji `Form Defaults`, dooro lugta bogga, guji `Update`.

### Sawirrada ku jira lugaha bogga

Si aad ugu darto sawir, sida saxiix ama koodka QR ee lacag-bixinta, waa in lagu dhex geliyaa HTML-ka lugta bogga isaga oo ah tag `<img>` oo Base64 ah.

## Cinwaannada

Nooc kasta oo dukumiinti ahi wuxuu leeyahay sanduuq calaamadin oo `Custom title` ah. Calaamadee si aad u beddesho cinwaanka caadiga ah: “Qaansheegad Canshuureed” halkii ay ka ahaan lahayd “Qaansheegad”, “Pro forma” oo loogu talagalay qiimeyn.

## Mowduucyada

Mowduuc (theme) wuxuu qaab-dhismeedka caadiga ah ee dukumiintiyada ku beddelaa naqshad adiga kuu gaar ah.

### Hel mowduuc diyaarsan

Fur `Extensions` oo ku yaal baarka sare oo raadi kordhinta mowduucyada. Waxay bixisaa naqshado aad rakiban karto adiga oo aan waxba qorin. Eeg [Kordhinnada](/customize/extensions/).

### Samee mid adiga kuu gaar ah

1. Tag `Settings` → `Themes` oo guji `New Theme`.
2. Sii `Name`.
3. `Template` ayaa haya naqshadda. Mowduuc cusubi wuxuu ku bilaabmaa qalfoof shaqaynaysa.

Mowduuc waa bog HTML ah oo dhammaystiran oo leh qaababkiisa (styles) iyo script-kiisa. Marka dukumiinti la muujiyo, boggu wuxuu soo raraa xogta dukumiintiga oo wuu habeeyaa. Faallooyinka qalfoofku waxay sharraxayaan xogta, waxayna soo jeedinayaan in qalfoofka la siiyo kaaliye AI ah oo lagu lifaaqo sharraxaadda naqshadda aad rabto, taas oo ah hab wax-ku-ool ah oo mowduuc lagu helo iyada oo aan HTML la baran.

Mowduucyada ka yimid noocyadii hore, ee lagu qoray luqadda qaab-diyaarsanaha ee Liquid (waxaa lagu garan karaa tag-yada sida `{{ business.name }}`), weli way shaqeeyaan, laakiin mowduucyada cusubi waa inay isticmaalaan qaabka hadda jira.

### Ku dabaq mowduuc

- Hal dukumiinti: calaamadee `Custom theme` oo dooro.
- Dukumiinti kasta oo cusub oo nooc ah: ku deji `Form Defaults` ee tabkaas.

Mowduucu ma laha horudhac u gaar ah. Dukumiinti mowduuca isticmaalaya ku hay isaga oo ku furan tab labaad oo biraawsarka ah, oo cusboonaysii isbeddel kasta ka dib.

## Waxa ka muuqda dukumiintiga

Waxyaabo badan oo ku yaal dukumiinti la daabacay waxaa xukuma sanduuqyo calaamadin oo ku yaal dukumiintiga laftiisa, ma aha mowduuca:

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

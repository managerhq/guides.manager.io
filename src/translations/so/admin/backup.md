---
title: "Kaydinta iyo soo celinta"
description: "Samee nuqul ganacsi oo aad soo celin karto kaddib qalad, kombiyuutar xumaaday ama xatooyo. Inta jeer ee la sameeyo, halka lagu hayo, iyo sida loo soo celiyo."
sourceHash: "2274e2bbb696"
---
Kayd (backup) waa nuqul hal ganacsi ah oo ku jira hal fayl. Waxaad ku soo celin kartaa buugaagtaada xisaabaadka kaddib marka diskigu xumaado, laptop-ka lagaa xado, ama aad gasho qalad aanad ka noqon karin. La'aantiis wax walba waad waayi kartaa.

Daabacaadda desktop-ka iyo daabacaadda server-ka, **kaydinta adiga ayaa mas'uul ka ah**. Ma jiro wax adiga kuu sameeya.

## Samee kayd

1. Fur ganacsiga.
2. Guji `Backup` ee ku yaal geeska kore ee midig.
3. Dooro xulashooyinka:

| Xulasho | Waxa ay qabato |
|---|---|
| `Timestamp` | Waxay magaca faylka ku dartaa taariikhda maanta, tusaale `Northwind (2026-03-31).manager`. Calaamadee, si kaydadku aanay isu dul qorin |
| `Attachments` | Waxay ku dartaa faylasha aad diiwaannada ku lifaaqday. Markaas kaydku waa fayl `.tar` ah oo ay ku jiraan ganacsiga iyo lifaaqyadiisu |

4. Kaydi faylka.

Kaydku wuxuu hayaa hal ganacsi. Haddii aad haysato dhowr ganacsi, mid kasta gaarkiisa u kaydi.

::: warning Lifaaqyadu waa gooni
Faylka `.manager` wuxuu hayaa dhammaan xogtaada xisaabeed: dhaqdhaqaaqyada, dejinta, taariikhda isbeddellada iyo diiwaanka iimaylada la diray. **Ma** hayo faylasha lifaaqan sida biilasha la sawiray (scan). Haddii aad lifaaqyo isticmaasho, calaamadee `Attachments`, haddii kale kuma jiraan kaydkaaga.
:::

## Halka kaydadka lagu hayo

Kayd ku yaal isla diskiga asalku ku yaal wuxuu kaa ilaaliyaa qaladaadka, laakiin kaama ilaaliyo luminta kombiyuutarka. Nuqullo ku hay meel kale:

- disk dibadeed oo aad kaddib ka furto kombiyuutarka,
- adeeg kaydin cloud ah,
- kombiyuutar kale.

Hay in ka badan hal. Haddii wax khaldameen saddex toddobaad ka hor oo aad maanta uun ogaatay, kaydkii shalay isla dhibaatadii ayuu leeyahay.

## Inta jeer

Tijaabadu waa fudud dahay: u kaydi inta jeer ee kugu filan inaad diyaar u ahaato, awoodna u leedahay, inaad mar kale geliso wax kasta oo la diiwaangeliyey tan iyo kaydkii ugu dambeeyey.

| Hawsha | Kaydi |
|---|---|
| Isticmaal maalinle ah | Maalin kasta oo aad xog geliso, ama ugu yaraan toddobaadkiiba mar |
| Ka hor hawlgal wadareed ama soo gelin bangi | Mar kasta |
| Ka hor cusboonaysiinta Manager | Mar kasta |
| Kaddib dhammaynta bil ama sannad | Kaydkaas si joogto ah u hay |

Caado fudud: calaamadee `Timestamp`, dhammaadka maalin kasta oo shaqo ku kaydi gal uu adeeggaaga kaydinta cloud-ku isku waafajiyo (synchronise).

## Soo celi kayd

Soo celintu waxay ka dhigan tahay in kaydka loo soo geliyo sidii ganacsi.

1. Tag shaashadda `Businesses`.
2. Guji `Add Business` → `Import Business` (soo geli ganacsi).
3. Dooro faylka kaydka: fayl `.manager` ah, ama fayl `.tar` ah haddii uu lifaaqyo ku jiraan.
4. Guji `Import Business`.

Soo gelintu **weligeed kuma dul qorto** ganacsi jira. Haddii uu jiro ganacsi isla magacaas leh, kan la soo geliyey waxaa lagu daraa isagoo lambar ku leh magaciisa dabadiis, sida “Northwind(1)”. Hubi inuu yahay kan aad doonayso, kadibna ka saar kii hore oo magaca u beddel kan cusub.

Ganacsiga la soo geliyey waxaa loogu magac daraa faylka. Sidaas darteed kayd lagu sameeyey `Timestamp` wuxuu la yimaaddaa taariikhda oo magaciisa ku jirta, sida “Northwind (2026-03-31)”, taas oo kuu sheegaysa nuqulka aad eegayso. Si aad taariikhda uga saarto, magaca faylka beddel ka hor intaadan soo gelin, ama kaddib isticmaal `Rename` (magac beddel). Magaca ku daabacan dukumentiyadaada ma saamoobo: kaasi waa `Business Name` ee ku hoos jira `Settings` → `Business Details`.

Fur ganacsiga la soo geliyey oo eeg `Summary` ka hor intaadan ku tiirsan. Kaddib hubi in hal nuqul oo keliya la isticmaalayo. Laba ganacsi oo magacyadoodu isku dhow yihiin waxay keenaan in xog lagu geliyo kan khaldan.

Hal mar ku tababbaro soo celin, ka hor intaadan u baahan.

Kayd uu sameeyey nooc ka cusub oo Manager ah ma furi karo nooc ka da' weyn. Marka hore cusboonaysii Manager.

## Ka noqosho aan kayd lahayn

Hal qalad oo keliya waxaa laga yaabaa inaadan kayd u baahan haba yaraatee:

- **Sax ama tirtir** dhaqdhaqaaqa khaldan. Warbixinnadu iyagaa is saxaya.
- **Taariikh**, oo ku taal geeska kore ee midig ee ganacsiga, waxay taxdaa isbeddel kasta, cidda samaysay iyo goorta, waxayna muujisaa sida diiwaanku u ekaa ka hor. Eeg [Taariikhda, cusboonaysiinta iyo dayactirka](/admin/history-and-updates/).
- **Ganacsi la saaray** lama tirtiro. Wuxuu aadaa qashin-qubka, halkaas oo aad ka soo celin karto.

## Saarista ganacsi

Shaashadda `Businesses` guji `Remove Business`, dooro ganacsiga oo xaqiiji. Wuxuu u wareegayaa qashin-qubka.

Guji astaanta qashin-qubka si aad u aragto ganacsiyada la saaray. Halkaas waxaad ka isticmaali kartaa `Restore Business`. Tirtirid joogto ah waxay suurtagal tahay oo keliya marka ganacsigu qashin-qubka ku jiray in ka badan 30 maalmood.

## Daabacaadda cloud-ka

Daabacaadda cloud-ka adeegga ayaa kayd kuu haya. Weli waxaad kaydkaaga ku soo dejisan kartaa `Backup`, waana caqli-gal inaad sidaas samayso dhammaadka sannad kasta.

## Desktop: nuqul otomaatig ah oo meel kale ku yaal

Daabacaadda desktop-ku waxay dhammaan ganacsiyada ku haysaa hal gal oo xog ah. Haddii aad galkaas u wareejiso gudaha gal uu adeeg kaydin cloud ah isku waafajiyo, isbeddel kasta si otomaatig ah ayaa looga koobiyeeyaa kombiyuutarkaaga: eeg [U wareeji ganacsi](/admin/moving-data/). Tani waa dheeraad faa'iido leh, ma aha beddelka kaydad taariikhaysan, sababtoo ah qaladkana waa la isku waafajiyaa.

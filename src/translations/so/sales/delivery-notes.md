---
title: "Qoraallada dhiibista"
description: "Alaabta ka baxaysa goobtaada u diiwaangeli si ka gooni ah qaansheeg-u-samaynteeda."
sourceHash: "e7ca13e9f2eb"
---
Qoraal-dhiibis wuxuu taxaa alaabta macmiil loo dhiibay. Wuxuu leeyahay tirooyin, qiimayaalna ma leh. Alaabta ayuu la socdaa, macmiilkuna wuu saxiixaa.

Manager dhexdiisa qoraal-dhiibis wuxuu beddelaa tirada kaydka oo keliya. Weligiis ma taabto xisaabaadkaaga.

## Ma u baahanahay qoraallo dhiibis?

| Xaaladdaada | Ma isticmaashaa qoraallo dhiibis? |
|---|---|
| Adeegyo ayaad iibisaa | Maya |
| Alaabtu waxay baxdaa marka aad qaansheegta samayso, ama waqti u dhow | Maya. Taas beddelkeeda qaansheegyadaada ka calaamadee `Also acts as delivery note` |
| Alaabta waxaad dirtaa ka hor ama ka dib qaansheegta, waxaadna u baahan tahay inaad ogaato waxa weli dhiman in la dhiibo | Haa |
| Waxaad leedahay dhowr bakhaar, waxaadna u baahan tahay inaad diiwaangeliso midka ay alaabtu ka baxday | Haa |

::: warning Haddii aad iibiso alaab kayd ah, labada mid dooro
Manager dhexdiisa, qaansheeg alaab kayd ah lagu qoray keligeed alaabta kama qaaddo khaanadahaaga. Waxay diiwaangelisaa inaad macmiilka alaab ku leedahay inaad u dhiibto (`Qty to deliver`). Alaabtu waxay ka baxdaa `Qty on hand` marka aad qoraal-dhiibis geliso, ama marka qaansheegta laga calaamadeeyay `Also acts as delivery note`.

Haddii aadan labadaba samayn, `Qty on hand` weligeed hoos uma dhacdo. Haddii aadan rabin qoraallo dhiibis, ka calaamadee `Also acts as delivery note` gudaha `Form Defaults` ee qaansheegyada iibka, si ay ugu shidnaato qaansheeg kasta oo cusub.
:::

## Samee qoraal-dhiibis

Shid `Delivery Notes`. Habka caadiga ah waa inaad ka bilowdo qaansheegta ama amarka iibka: fur, kaddibna `Copy to` → `New Delivery Note`.

| Goob | Waxa la geliyo |
|---|---|
| `Delivery date` | Goorta ay alaabtu baxday |
| `Reference` | Lambarka qoraalka dhiibista |
| `From` | Goobta kaydka ee ay alaabtu ka baxday |
| `To` | Macmiilka |
| `Order number`, `Invoice number` | Xiriirrada amarka iibka iyo qaansheegta iibka |
| `Delivery address` | Waxaa laga soo qaataa diiwaanka macmiilka |
| Sadarrada | `Item`, `Description`, `Qty` |

Waxyaabaha ay tahay inaad ka ogaato foomka:

- `Delivery address` waxaa la buuxiyaa oo keliya haddii macmiilku diiwaankiisa ku leeyahay `Delivery address`. Manager beddelkeeda ma isticmaalo cinwaanka biilka, sidaas darteed cinwaanka qor haddii goobtu madhan tahay.
- Qoraal-dhiibis wuxuu alaab ka qaadaa hal goob kayd. Alaab laba goobood ka baxaysa waxay u baahan tahay laba qoraal-dhiibis.
- Xiriirka amarka iibka ayaa Manager u suurtageliya inuu sii daayo `Qty reserved` ee amarka oo uu xisaabiyo `Status` ee amarka. `Copy to` ayaa xiriirrada kuu buuxiya. Haddii aad qoraal-dhiibis eber ka qorto, adigu dooro amarka iyo qaansheegta.
- `Custom title` wuxuu beddelaa magaca dukumentiga, tusaale ahaan “Liiska Xirmooyinka”.
- Alaabta ka soo noqonaysa macmiilka: geli qoraal-dhiibis leh `Qty` taban oo la socda [ogeysiiska kredit-ka](/sales/credit-notes/), haddii aan ogeysiiska kredit-ka laga calaamadeyn `Also acts as delivery note`.

## Waxa uu sameeyo

Shay kasta oo kayd ah oo ku jira qoraalka:

- `Qty on hand` hoos ayay u dhacdaa.
- `Qty to deliver` hoos ayay u dhacdaa, haddii macmiilka horeba qaansheeg looga sameeyay alaabta.
- `Qty to invoice` kor ayay u kacdaa, haddii aan weli looga samayn. Mar kale ayay hoos u dhacdaa marka aad qaansheeg uga samayso.

`Qty owned` isma beddesho: lahaanshuhu wuxuu macmiilka ugu wareegaa qaansheegta, ee ma aha dhiibista. Tan waxaa lagu sharxay tusaale aad ku ciyaari karto oo ku jira [Tirooyinka uu Manager la socdo](/inventory/quantities/).

## Eeg waxa weli dhiman in la dhiibo

- Tabka `Customers`, tiirka `Qty to deliver`: guji tiro si aad u aragto alaabta.
- Tabka `Inventory Items`, tiirka `Qty to deliver`: guji tiro si aad u aragto macaamiisha.
- Tabka `Sales Orders`, tiirka `Qty reserved`: alaabta ku jirta amarrada ee aan qaansheeg laga samayn lana dhiibin.

## Eeg waxa weli dhiman in qaansheeg laga sameeyo

Alaabta aad dhiibtay ka hor inta aadan qaansheeg ka samayn way fududahay in la illoobo. Manager wuu kuu sii muujiyaa:

- Tabka `Customers`, tiirka `Qty to invoice`: guji tiro si aad u aragto alaabta.
- Tabka `Inventory Items`, tiirka `Qty to invoice`: guji tiro si aad u aragto macaamiisha.

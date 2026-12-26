---
title: "Tirooyinka uu Manager la socdo"
navTitle: "Noocyada tirada"
description: "Tirada gacanta ku jirta, Tirada lee yahay, Tirada in la gaarsiiyo, Tirada la rabo in la qaatay, Tirada la keydiyey iyo inta kale. Waxa mid kastaa ka dhigan tahay, waxa beddela, iyo jilid aad ku tijaabiso."
---
Nidaamyada kaydka badankoodu shay kasta hal tiro ayay u hayaan: imisa ayaa jira. Manager dhowr ayuu hayaa, sababtoo ah su'aasha "imisa ayaan haynaa?" waxay leedahay in ka badan hal jawaab oo daacad ah.

Ka soo qaad inaad shalay macmiil qaansheeg ugu dirtay 10 kursi, kuraastuna ay weli ku jiraan bakhaarkaaga iyagoo sugaya shirkadda gaarsiinta. Imisa kursi ayaad haysaa? Toban ayaa halkaas taagan. Midkoodna adigu ma lihid. Manager labada xaqiiqoba wuu muujiyaa.

## Laba su'aalood

**Yaa leh?** Lahaanshuhu wuxuu ku beddelmaa **qaansheegyada**. Qaansheegta soo iibsashadu alaabta adiga ayay kaa dhigtaa. Qaansheegta iibku macmiilka ayay ka dhigtaa. Lahaanshaha ayaa ah waxa ay xisaabaadkaagu danaynayaan: qiimaha kaydka ee bayaankaaga booska maaliyadeed waa qiimaha waxa aad leedahay.

**Xaggee ayay joogtaa?** Goobtu waxay ku beddelantaa **qoraallada qaadashada alaabta iyo qoraallada dhiibista**. Qoraalka qaadashada alaabtu alaabta armaajadaada ayuu saaraa. Qoraalka dhiibistu wuu ka qaadaa. Dukumentiyadani lacag ma wataan, weligoodna xisaabaadkaaga ma taabtaan.

Farqiga u dhexeeya labada su'aalood wuxuu bixiyaa laba tiro oo kale: alaab aad leedahay oo aan weli iman, iyo alaab armaajadaada saaran oo aan mar dambe taada ahayn.

## Tiirarka tirada

Tabka `Inventory Items` dhexdiisa, guji `Edit columns` si aad u muujiso.

| Tiirka | Macnaha | Sida loo xisaabiyo |
|---|---|---|
| `Qty on hand` | Waxa si dhab ah gacantaada ugu jira | Alaabta la qaatay oo laga jaray alaabta la dhiibay |
| `Qty to receive` | Qaansheeg ayaa laguu soo diray, laakiin alaabtu ma iman | Qaansheegyada soo iibsashada oo laga jaray qoraallada qaadashada alaabta |
| `Qty to deliver` | Qaansheeg ayaad dirtay, laakiin alaabta ma aadan dhiibin | Qaansheegyada iibka oo laga jaray qoraallada dhiibista |
| `Qty owned` | Waxa adiga kuu gaar ah | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Waxa lagu ballanqaaday amarro iib oo aan weli qaansheeg loo dirin lana dhiibin | Amarrada iibka |
| `Qty available` | Waxa aad weli u ballanqaadi karto macmiil cusub | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Waxa ku jira amarro soo iibsasho oo aan weli qaansheeg loo helin lana qaadan | Amarrada soo iibsashada |
| `Qty to be available` | Waxa aad iibin kari doonto marka wax kasta oo jidka ku jiraa yimaaddaan | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Heerka kaydka ee aad rabto inaad hayso | Heerka dib-u-dalbashada ee shayga lagu dejiyay |
| `Qty to order` | Imisa ayaad soo iibsanaysaa si aad ugu noqoto heerka la rabo | `Qty desired` − `Qty to be available`, marka ay taasi eber ka badan tahay |

Midda ay tahay inaad xusuusato:

**Tirada lee yahay = Tirada gacanta ku jirta + Tirada la rabo in la qaatay − Tirada in la gaarsiiyo**

## Tijaabi

Hal shay u diiwaangeli dukumentiyo oo fiiri tirooyinka.

Tusaaluhu wuxuu ku bilaabmaa afarta dukumenti iyo afarta tiro ee ugu muhiimsan. Guji qaansheeg soo iibsasho, qoraal qaadasho alaab, qaansheeg iib iyo qoraal dhiibis, kadibna isku day iyagoo aan isku xigin: dhiib ka hor intaadan qaansheeg dirin, ama qaansheeg dir ka hor inta aysan alaabtu iman.

Marka taasi kuu caddaato, isticmaal badhanka "+ Ku dar" ee tusaalaha sare ku yaal si aad u soo geliso qaansheegyo kaydka hal tallaabo ku dhaqaajiya, kadibna amarro, kadibna dib-u-dalbasho.

<div data-widget="inventory-qty"></div>

## Waxa dukumenti kastaa beddelo

`q` waa tirada sadarka ku qoran. Jiitintu waxay ka dhigan tahay isbeddel ma jiro.

| Dukumentiga | La leeyahay | Gacanta ku jirta | La qaadanayo | La gaarsiinayo | La keydiyey | Dalabka ku jirta |
|---|---|---|---|---|---|---|
| Amar soo iibsasho | – | – | – | – | – | +q |
| Qaansheeg soo iibsasho | +q | – | +q | – | – | −q haddii ay amarka ku xiran tahay |
| Qaansheeg soo iibsasho oo leh `Also acts as goods receipt` | +q | +q | – | – | – | −q haddii ay ku xiran tahay |
| Qoraalka qaadashada alaabta | – | +q | −q | – | – | −q haddii uu ku xiran yahay oo aan weli qaansheeg loo helin |
| Wargelin debit (celin loo celiyay iibiyaha) | −q | – | −q | – | – | – |
| Wargelin debit oo leh `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Amar iib | – | – | – | – | +q | – |
| Qaansheeg iib | −q | – | – | +q | −q haddii ay amarka ku xiran tahay | – |
| Qaansheeg iib oo leh `Also acts as delivery note` | −q | −q | – | – | −q haddii ay ku xiran tahay | – |
| Qoraalka dhiibista | – | −q | – | −q | −q haddii uu ku xiran yahay oo aan weli qaansheeg loo dirin | – |
| Wargelin deyn (celin ka timid macmiilka) | +q | – | – | −q | – | – |
| Wargelin deyn oo leh `Also acts as delivery note` | +q | +q | – | – | – | – |
| Rasiid shaygu ku jiro sadar (iib lacag caddaan ah) | −q | −q | – | – | – | – |
| Bixin ama dalab kharashaad oo shaygu ku jiro (soo iibsasho lacag caddaan ah) | +q | +q | – | – | – | – |
| Ka-tirtirid kayd | −q | −q | – | – | – | – |
| Wareejin kayd | – | −q hal goob, +q goob kale | – | – | – | – |
| Amar wax-soo-saar | Shayga la dhammeeyay +, agabka − | Isla sidaas | – | – | – | – |

Iibka lacagta caddaanka ah iyo soo iibsashada lacagta caddaanka ah alaabta isla markiiba way dhaqaajiyaan: ma jirto marxalad "la gaarsiinayo" ah marka macmiilku alaabta la baxo.

### Sida amarrada loo sii daayo

Sadar amar ah wuxuu joojiyaa in lagu tiriyo wax la keydiyey, ama wax dalabka ku jira, isla marka qaansheeg loo sameeyo **ama** la dhiibo, kii hor dhaca. Laga bilaabo markaas tirada waxaa loola socdaa `Qty to deliver` ama `Qty to receive`, ama si fudud way baxday.

Si tani u shaqayso, qaansheegta ama qoraalka dhiibistu waa inuu amarka ku xiran yahay. Wuu ku xiran yahay marka aad amarka ka abuurto adigoo adeegsanaya `Copy to`, ama aad amarka ka doorato foomkiisa.

## Sanduuqa wax walba go'aamiya

Qaansheegta iibka: `Also acts as delivery note`.
Qaansheegta soo iibsashada: `Also acts as goods receipt`.

| | Sanduuqa waa la calaamadeeyay | Sanduuqa lama calaamadayn |
|---|---|---|
| Qaansheeg iib | Alaabtu hadda ayay ka baxdaa `Qty on hand` | Alaabtu gacanta ayay ku sii jirtaa, waxayna ka muuqataa `Qty to deliver` ilaa aad geliso qoraal dhiibis |
| Qaansheeg soo iibsasho | Alaabta hadda ayaa lagu daraa `Qty on hand` | Alaabtu waxay ka muuqataa `Qty to receive` ilaa aad geliso qoraal qaadasho alaab |

Tani waa doorasho dukumenti kasta lagu sameeyo, ee ma aha habayn ganacsiga ama shayga loo dejiyo. Manager ma eego in tabyada `Delivery Notes` ama `Goods Receipts` ay shidan yihiin iyo in kale.

::: warning Khaladka kaydka ee ugu badan
Haddii aadan weligaa sanduuqa calaamadayn, weligaana aadan gelin qoraallo dhiibis ama qoraallo qaadasho alaab, `Qty on hand` waxay ku sii jiraysaa halkii ay ka bilaabatay, halka `Qty to deliver` iyo `Qty to receive` ay xad la'aan u kordhayaan. `Qty owned` weli way saxan tahay.

Go'aanso habka aad u shaqayso, kadibna ku deji `Form Defaults`:

- **Alaabtu qaansheegta ayay la dhaqaaqdaa:** labada sanduuqba ku calaamadee `Form Defaults` ee qaansheegyada iibka iyo qaansheegyada soo iibsashada.
- **Alaabtu si gaar ah ayay u dhaqaaqdaa:** sanduuqyada calaamad la'aan ku daa oo isticmaal tabyada `Delivery Notes` iyo `Goods Receipts`.
:::

## Tusaale la raacay

Waxaad iibisaa kuraas. Waxba kaydka kuma jiraan.

| Tallaabada | Dukumentiga | Gacanta ku jirta | La qaadanayo | La gaarsiinayo | La leeyahay | La keydiyey | Dalabka ku jirta |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Amar soo iibsasho oo ah 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Qaansheeg soo iibsasho oo ah 20, kuna xiran amarka | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Qoraal qaadasho alaab oo ah 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Amar iib oo ah 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Qaansheeg iib oo ah 8, kuna xiran amarka | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Qoraal dhiibis oo ah 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Tallaabada 4 kadib, `Qty available` waa 12: labaatan ayaa armaajada saaran, siddeed waa la ballanqaaday. Tallaabada 5 kadib weli waa 12: labaatan ayaa armaajada saaran, siddeed waxaa leh macmiil.

## Faahfaahinta hoos ugu dhaadhac

Tiro kastaa waa xiriiriye.

| Guji | Si aad u aragto |
|---|---|
| `Qty on hand` | Tirada ku jirta goob kasta oo kayd, kadibna dhaqdhaqaaqyada |
| `Qty owned` | Dhaqdhaqaaq kasta oo shayga ah, oo leh wadar socota |
| `Qty to deliver` | Macaamiisha sugaya |
| `Qty to receive` | Iibiyeyaasha aan weli alaabta keenin |
| `Qty reserved` | Amarrada iibka |
| `Qty on order` | Amarrada soo iibsashada |

## Dib-u-dalbashada

Shayga ku calaamadee `Reorder point` oo geli `Qty desired`. Tiirka `Qty to order` ku dar liiska. Ku kala sooc, waxaadna helaysaa liis wax-soo-iibsi oo horeba u xisaabtamay kaydka jidka ku jira iyo kaydka horeba loo ballanqaaday.

## Tirada gacanta ku jirta oo taban

Manager wuxuu oggol yahay in `Qty on hand` ay eber ka hoos marto, wuxuuna ku muujiyaa casaan. Waxay ka dhigan tahay in wax ka badan inta timid ay baxeen, marka loo eego waxa aad gelisay. Sababaha caadiga ah: qoraal qaadasho alaab oo aan la gelin, soo iibsasho la geliyay iibka kadib, ama qaansheeg soo iibsasho aan lahayn `Also acts as goods receipt`. Eeg [Dhibaatooyinka kaydka](/inventory/troubleshooting/).

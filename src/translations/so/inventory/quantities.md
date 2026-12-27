---
title: "Tirooyinka uu Manager la socdo"
navTitle: "Noocyada tirada"
description: "Tirada gacanta ku jirta, Tirada lee yahay, Tirada in la gaarsiiyo, Tirada ee la xisaabtamayo, Tirada la rabo in la qaatay, Tirada la keydiyey iyo inta kale. Waxa mid kastaa ka dhigan tahay, waxa beddela, iyo jilid aad ku tijaabiso."
sourceHash: "41f0388ef16c"
---
Nidaamyada kaydka badankoodu shay kasta hal tiro ayay u hayaan: imisa ayaa jira. Manager dhowr ayuu hayaa, sababtoo ah su'aasha “imisa ayaan haynaa?” waxay leedahay in ka badan hal jawaab oo daacad ah.

Ka soo qaad inaad shalay macmiil qaansheeg ugu dirtay 10 kursi, kuraastuna ay weli ku jiraan bakhaarkaaga iyagoo sugaya shirkadda gaarsiinta. Imisa kursi ayaad haysaa? Toban ayaa halkaas taagan. Midkoodna adigu ma lihid. Manager labada xaqiiqoba wuu muujiyaa.

## Laba su'aalood

**Yaa leh?** Lahaanshuhu wuxuu ku beddelmaa **qaansheegyada**. Qaansheegta iibsashadu alaabta adiga ayay kaa dhigtaa. Qaansheegta iibku macmiilka ayay ka dhigtaa. Lahaanshaha ayaa ah waxa ay xisaabaadkaagu danaynayaan: qiimaha kaydka ee bayaankaaga booska maaliyadeed waa qiimaha waxa aad leedahay.

**Xaggee ayay joogtaa?** Goobtu waxay ku beddelantaa **warqadaha alaab-helidda iyo qoraallada dhiibista**. Qoraalka qaadashada alaabtu alaabta armaajadaada ayuu saaraa. Qoraalka dhiibistu wuu ka qaadaa. Dukumentiyadani lacag ma wataan, weligoodna xisaabaadkaaga ma taabtaan.

Farqiga u dhexeeya labada su'aalood wuxuu bixiyaa laba tiro oo kale: alaab aad leedahay oo aan weli iman, iyo alaab armaajadaada saaran oo aan mar dambe taada ahayn.

Farqigu dhinaca kale ayuu sidoo kale u socon karaa, marka alaabtu qaansheegta ka hor dhaqaaqdo: alaab armaajadaada saaran oo aan weli taada ahayn, iyo alaab baxday laakiin weli taada ah. Taasi waxay bixisaa laba kale.

## Tiirarka tirada

Tabka `Inventory Items` dhexdiisa, guji `Edit columns` si aad u muujiso.

| Tiirka | Macnaha | Sida loo xisaabiyo |
|---|---|---|
| `Qty on hand` | Waxa si dhab ah gacantaada ugu jira | Alaabta la qaatay oo laga jaray alaabta la dhiibay |
| `Qty to receive` | Qaansheeg ayaa laguu soo diray, laakiin alaabtu ma iman | Qaansheegyada iibsashada oo laga jaray warqadaha alaab-helidda |
| `Qty awaiting invoice` | Alaabtu way timid, laakiin iibiyuhu qaansheeg kuuma soo dirin | Warqadaha alaab-helidda oo laga jaray qaansheegyada iibsashada |
| `Qty to deliver` | Qaansheeg ayaad dirtay, laakiin alaabta ma aadan dhiibin | Qaansheegyada iibka oo laga jaray qoraallada dhiibista |
| `Qty to invoice` | Alaabta waad dhiibtay, laakiin qaansheeg ma aadan dirin | Qoraallada dhiibista oo laga jaray qaansheegyada iibka |
| `Qty owned` | Waxa adiga kuu gaar ah | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Waxa lagu ballanqaaday amarro iib oo aan weli qaansheeg loo dirin lana dhiibin | Amarrada iibka |
| `Qty available` | Waxa aad weli u ballanqaadi karto macmiil cusub | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Waxa ku jira amarro iibsasho oo aan weli qaansheeg loo helin lana qaadan | Amarrada iibsashada |
| `Qty to be available` | Waxa aad iibin kari doonto marka wax kasta oo jidka ku jiraa yimaaddaan | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Heerka kaydka ee aad rabto inaad hayso | Heerka dib-u-dalbashada ee shayga lagu dejiyay |
| `Qty to order` | Imisa ayaad soo iibsanaysaa si aad ugu noqoto heerka la rabo | `Qty desired` − `Qty to be available`, marka ay taasi eber ka badan tahay |

`Qty to deliver` iyo `Qty to invoice` waa laba dhinac oo hal hadhaa ah, oo macmiil kasta loo hayo: qaansheegyada iibka oo laga jaray qoraallada dhiibista. Marka macmiil qaansheeg loogu diray wax ka badan inta aad dhiibtay, farqigu waa `Qty to deliver`. Marka aad dhiibtay wax ka badan inta aad qaansheeg u dirtay, waa `Qty to invoice`. Macmiilku weligiis labadaba isla shayga uma yeesho.

`Qty to receive` iyo `Qty awaiting invoice` isla sidaas ayay ugu shaqeeyaan iibiye kasta.

Maadaama hadhaaga loo hayo macmiil kasta iyo iibiye kasta, midna mid kale ma tirtiro. Haddii uu hal macmiil kugu leeyahay 10 kursi, mid kalena aad u dhiibtay 4 kursi adigoon qaansheeg u dirin, shaygu wuxuu muujinayaa `Qty to deliver` 10 iyo `Qty to invoice` 4.

Midda ay tahay inaad xusuusato, marka qaansheegtu had iyo jeer hor timaaddo:

**Tirada lee yahay = Tirada gacanta ku jirta + Tirada la rabo in la qaatay − Tirada in la gaarsiiyo**

Nooca buuxa, marka alaabtu sidoo kale dhaqaaqdo qaansheegta ka hor:

**Tirada lee yahay = Tirada gacanta ku jirta + Tirada la rabo in la qaatay − Tirada qaansheeg sugaysa − Tirada in la gaarsiiyo + Tirada ee la xisaabtamayo**

## Tijaabi

Hal shay u diiwaangeli dukumentiyo oo fiiri tirooyinka.

Tusaaluhu wuxuu ku bilaabmaa afarta dukumenti iyo afarta tiro ee ugu muhiimsan. Guji qaansheeg iibsasho, warqad alaab-helid, qaansheeg iib iyo qoraal-dhiibis, kadibna isku day iyagoo aan isku xigin: dhiib ka hor intaadan qaansheeg dirin, ama alaab qaado ka hor inta uusan iibiyuhu qaansheeg kuu soo dirin. `Qty to invoice` iyo `Qty awaiting invoice` waxay tusaalaha ka soo muuqdaan marka ugu horreysa ee aad u baahato.

Marka taasi kuu caddaato, isticmaal badhanka “+ Ku dar” ee tusaalaha sare ku yaal si aad u soo geliso qaansheegyo kaydka hal tallaabo ku dhaqaajiya, kadibna amarro, kadibna dib-u-dalbasho.

<div data-widget="inventory-qty"></div>

## Waxa dukumenti kastaa beddelo

`q` waa tirada sadarka ku qoran. Jiitintu waxay ka dhigan tahay isbeddel ma jiro.

| Dukumentiga | La leeyahay | Gacanta ku jirta | La qaadanayo | La gaarsiinayo | La keydiyey | Dalabka ku jirta |
|---|---|---|---|---|---|---|
| Amar iibsasho | – | – | – | – | – | +q |
| Qaansheeg iibsasho | +q | – | +q | – | – | −q haddii ay amarka ku xiran tahay |
| Qaansheeg iibsasho oo leh `Also acts as goods receipt` | +q | +q | – | – | – | −q haddii ay ku xiran tahay |
| Warqadda alaab-helidda | – | +q | −q | – | – | −q haddii uu ku xiran yahay oo aan weli qaansheeg loo helin |
| Ogeysiis debit (celin loo celiyay iibiyaha) | −q | – | −q | – | – | – |
| Ogeysiis debit oo leh `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Amar iib | – | – | – | – | +q | – |
| Qaansheeg iib | −q | – | – | +q | −q haddii ay amarka ku xiran tahay | – |
| Qaansheeg iib oo leh `Also acts as delivery note` | −q | −q | – | – | −q haddii ay ku xiran tahay | – |
| Qoraalka dhiibista | – | −q | – | −q | −q haddii uu ku xiran yahay oo aan weli qaansheeg loo dirin | – |
| Ogeysiis kredit (celin ka timid macmiilka) | +q | – | – | −q | – | – |
| Ogeysiis kredit oo leh `Also acts as delivery note` | +q | +q | – | – | – | – |
| Rasiid shaygu ku jiro sadar (iib lacag caddaan ah) | −q | −q | – | – | – | – |
| Bixin ama dalab kharash oo shaygu ku jiro (soo iibsasho lacag caddaan ah) | +q | +q | – | – | – | – |
| Ka-tirtirid kayd | −q | −q | – | – | – | – |
| Wareejin kayd | – | −q hal goob, +q goob kale | – | – | – | – |
| Amar wax-soo-saar | Shayga la dhammeeyay +, agabka − | Isla sidaas | – | – | – | – |

Iibka lacagta caddaanka ah iyo soo iibsashada lacagta caddaanka ah alaabta isla markiiba way dhaqaajiyaan: ma jirto marxalad “la gaarsiinayo” ah marka macmiilku alaabta la baxo.

### Marka alaabtu qaansheegta ka hor dhaqaaqdo

Jadwalka sare wuxuu u qaadanayaa in qaansheegtu hor timaaddo. Marka alaabtu hor dhaqaaqdo, tirada kale ee lammaanaha ayaa isbeddesha:

| Dukumentiga | Waxa isbeddela |
|---|---|
| Qoraal-dhiibis alaab aan weli qaansheeg loo dirin | `Qty to invoice` +q, halka `Qty to deliver` aysan isbeddelin |
| Qaansheeg iib oo alaab horeba loo dhiibay | `Qty to invoice` −q, halka `Qty to deliver` aysan isbeddelin |
| Warqad alaab-helid oo alaab aan weli qaansheeg loo helin | `Qty awaiting invoice` +q, halka `Qty to receive` aysan isbeddelin |
| Qaansheeg iibsasho oo alaab horeba loo qaatay | `Qty awaiting invoice` −q, halka `Qty to receive` aysan isbeddelin |

La leeyahay iyo gacanta ku jirta waxay isu beddelaan sida jadwalka sare.

Manager wuxuu qaansheegyada iyo dhaqdhaqaaqyada isugu beegaa macmiil iyo shay, ama iibiye iyo shay, ee ma aha dukumenti dukumenti. Qaansheegta iibku khasab ma aha inay magacowdo qoraalka dhiibista, midkoodna khasab ma aha inuu ku xirnaado amar iib.

Hal dukumenti labadaba wax ka mid ah ayuu samayn karaa. Haddii macmiil qaansheeg loogu diray 6 kursi oo weli kula jooga, adiguna aad dhiibto 10, `Qty to deliver` waxay hoos u dhacdaa 6, halka `Qty to invoice` ay kor u kacdo 4.

### Sida amarrada loo sii daayo

Sadar amar ah wuxuu joojiyaa in lagu tiriyo wax la keydiyey, ama wax dalabka ku jira, isla marka qaansheeg loo sameeyo **ama** la dhiibo, kii hor dhaca. Laga bilaabo markaas tirada waxaa loola socdaa macmiilka ama iibiyaha, ee ma aha amarka, ama si fudud way baxday:

| Waxa hor dhacay | Halka ay tiradu aado |
|---|---|
| Qaansheeg iib | `Qty to deliver`, ilaa aad dhiibto |
| Qoraal-dhiibis | `Qty to invoice`, ilaa aad qaansheeg dirto |
| Qaansheeg iibsasho | `Qty to receive`, ilaa ay alaabtu timaaddo |
| Warqad alaab-helid | `Qty awaiting invoice`, ilaa uu iibiyuhu qaansheeg kuu soo diro |

Taasi waa sababta mid uun ugu filan yahay in amarka lagu dhammeeyo. Qaybta weli dhiman tii ay doonto ha ahaatee, waxaa jirta tiro kuu sii xusuusinaysa.

Si tani u shaqayso, qaansheegta ama qoraalka dhiibistu waa inuu amarka ku xiran yahay. Wuu ku xiran yahay marka aad amarka ka abuurto adigoo adeegsanaya `Copy to`, ama aad amarka ka doorato foomkiisa.

## Sanduuqa wax walba go'aamiya

Qaansheegta iibka: `Also acts as delivery note`.
Qaansheegta iibsashada: `Also acts as goods receipt`.

| | Sanduuqa waa la calaamadeeyay | Sanduuqa lama calaamadayn |
|---|---|---|
| Qaansheeg iib | Alaabtu hadda ayay ka baxdaa `Qty on hand` | Alaabtu gacanta ayay ku sii jirtaa, waxayna ka muuqataa `Qty to deliver` ilaa aad geliso qoraal-dhiibis |
| Qaansheeg iibsasho | Alaabta hadda ayaa lagu daraa `Qty on hand` | Alaabtu waxay ka muuqataa `Qty to receive` ilaa aad geliso warqad alaab-helid |

Tani waa doorasho dukumenti kasta lagu sameeyo, ee ma aha habayn ganacsiga ama shayga loo dejiyo. Manager ma eego in tabyada `Delivery Notes` ama `Goods Receipts` ay shidan yihiin iyo in kale.

::: warning Khaladka kaydka ee ugu badan
Haddii aadan weligaa sanduuqa calaamadinta, weligaana aadan gelin qoraallo dhiibis ama warqado alaab-helid, `Qty on hand` waxay ku sii jiraysaa halkii ay ka bilaabatay, halka `Qty to deliver` iyo `Qty to receive` ay xad la'aan u kordhayaan. `Qty owned` weli way saxan tahay.

Go'aanso habka aad u shaqayso, kadibna ku deji `Form Defaults`:

- **Alaabtu qaansheegta ayay la dhaqaaqdaa:** labada sanduuqba ku calaamadee `Form Defaults` ee qaansheegyada iibka iyo qaansheegyada iibsashada.
- **Alaabtu si gaar ah ayay u dhaqaaqdaa:** sanduuqyada calaamad la'aan ku daa oo isticmaal tabyada `Delivery Notes` iyo `Goods Receipts`.
:::

## Tusaale la raacay

Waxaad iibisaa kuraas. Waxba kaydka kuma jiraan.

| Tallaabada | Dukumentiga | Gacanta ku jirta | La qaadanayo | La gaarsiinayo | La leeyahay | La keydiyey | Dalabka ku jirta |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Amar iibsasho oo ah 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Qaansheeg iibsasho oo ah 20, kuna xiran amarka | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Warqad alaab-helid oo ah 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Amar iib oo ah 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Qaansheeg iib oo ah 8, kuna xiran amarka | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Qoraal-dhiibis oo ah 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Tallaabada 4 kaddib, `Qty available` waa 12: labaatan ayaa armaajada saaran, siddeed waa la ballanqaaday. Tallaabada 5 kaddib weli waa 12: labaatan ayaa armaajada saaran, siddeed waxaa leh macmiil.

Isla iibkaas oo alaabtu hor baxayso. Tallaabooyinka 1 ilaa 4 waa sida kor ku xusan.

| Tallaabada | Dukumentiga | Gacanta ku jirta | La gaarsiinayo | La xisaabtamayo | La leeyahay | La keydiyey |
|---|---|--:|--:|--:|--:|--:|
| 4 | Amar iib oo ah 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Qoraal-dhiibis oo ah 8, kuna xiran amarka | 12 | 0 | 8 | 20 | 0 |
| 6 | Qaansheeg iib oo ah 8 | 12 | 0 | 0 | 12 | 0 |

Tallaabada 5 kaddib kuraastii way baxeen, amarku mar dambe waxba ma keydiyo, adiguna weli waxaad leedahay 20: siddeedda ku jira `Qty to invoice` adiga ayaa leh ilaa aad qaansheeg u dirto.

## Faahfaahinta hoos ugu dhaadhac

Tiro kastaa waa xiriiriye.

| Guji | Si aad u aragto |
|---|---|
| `Qty on hand` | Tirada ku jirta goob kasta oo kayd, kadibna dhaqdhaqaaqyada |
| `Qty owned` | Dhaqdhaqaaq kasta oo shayga ah, oo leh wadar socota |
| `Qty to deliver` | Macaamiisha sugaya |
| `Qty to invoice` | Macaamiisha haysta alaab aadan qaansheeg u dirin |
| `Qty to receive` | Iibiyeyaasha aan weli alaabta keenin |
| `Qty awaiting invoice` | Iibiyeyaasha aan weli qaansheeg kuu soo dirin |
| `Qty reserved` | Amarrada iibka |
| `Qty on order` | Amarrada iibsashada |

## Dib-u-dalbashada

Shayga ku calaamadee `Reorder point` oo geli `Qty desired`. Tiirka `Qty to order` ku dar liiska. Ku kala sooc, waxaadna helaysaa liis wax-soo-iibsi oo horeba u xisaabtamay kaydka jidka ku jira iyo kaydka horeba loo ballanqaaday.

## Sababta ay sidan ugu shaqeyso

Saddex doorasho oo ku saabsan sida Manager wax u tiriyo ayaa mudan in sababahooda la ogaado.

### Amarku wuxuu u baahan yahay labada midkood oo keliya

Waxay u muuqan kartaa in amarku furnaado ilaa qaansheeg loo sameeyo lana dhiibo labadaba. Manager wuu sii daayaa labada kii hor dhaca kaddib, sababahan awgood:

- **Qof kastaa labada dukumenti ma isticmaalo.** Haddii aad calaamadiso `Also acts as delivery note`, ama aadan dhiibista gebi ahaanba la socon, xeer labadaba sugaya wuxuu amar kasta uga tegi lahaa furnaan weligiis.
- **Hal dukumenti oo keliya ayaa khasab ah inuu amarka ku xirnaado.** Qaybta labaad waxaa lagu helaa macmiilka iyo shayga, sidaas darteed waa la tiriyaa xitaa haddii aan cidina amarka ka dooran.
- **Waxba ma lumaan.** Qaybta weli dhiman lama illoobo, waa la wareejiyaa: `Qty to deliver` ama `Qty to invoice` marka uu iib yahay, `Qty to receive` ama `Qty awaiting invoice` marka ay soo iibsasho tahay. Tirooyinkaasi way sii jiraan ilaa dukumentiga labaad la geliyo.

Sidaas darteed amarku hal su'aal ayuu ka jawaabaa: ma jiraa wax ku qoran oo aan weli cidina wax ka qaban? Waxa uu macmiil weli kugu leeyahay, ama aad adigu weli macmiil ku leedahay, waa su'aal macmiilka ku saabsan, halkaas ayuuna Manager kaga jawaabaa.

### Qaansheegyada iyo dhiibisyada waxaa la isugu beegaa shay ahaan, ee ma aha mid mid

Toban kursi oo isku nooc ah waa la isku beddeli karaa. Haddii aad macmiil 10 ugu dhiibtay saddex safar, hal marna aad qaansheeg ugu dirto dhammaadka bisha, muhiim ma aha sadarka qaansheegta ee daboolaya safar kasta: 10 la dhiibay iyo 10 qaansheeg loo diray waxba kama hadhaan.

Taasi waa sababta qaansheegta iibku aysan khasab ugu ahayn inay magacowdo qoraalladeeda dhiibista, iyo sababta hal qaansheeg oo loo diro dhiibisyo yaryar oo badan ay u shaqeyso tallaabooyin dheeraad ah la'aantood.

### Macmiil kasta iyo iibiye kasta si gaar ah ayaa loo tiriyaa

Alaabta uu hal macmiil kugu leeyahay kuma daboolna alaab aad qof kale u dhiibtay. Haddii labada la isku dari lahaa, 10 kursi oo uu hal macmiil weli kugu leeyahay iyo 10 qaansheeg la'aan loo dhiibay mid kale waxay u muuqan lahaayeen inaan wax la qabto jirin, iyadoo ay jiraan laba shay oo la qabto. Iibiyeyaashana waa isla sidaas.

## Tirada gacanta ku jirta oo taban

Manager wuxuu oggol yahay in `Qty on hand` ay eber ka hoos marto, wuxuuna ku muujiyaa casaan. Waxay ka dhigan tahay in wax ka badan inta timid ay baxeen, marka loo eego waxa aad gelisay. Sababaha caadiga ah: warqad alaab-helid oo aan la gelin, soo iibsasho la geliyay iibka kaddib, ama qaansheeg iibsasho aan lahayn `Also acts as goods receipt`. Eeg [Dhibaatooyinka kaydka](/inventory/troubleshooting/).

---
title: "Aasaaska kaydka"
description: "Waxa uu yahay shay kayd ah, sida loo abuuro, iyo waxa dhaca marka aad soo iibsato ama aad iibiso."
sourceHash: "8b1343ea0c40"
---
Shay kayd ah waa wax la taaban karo oo aad soo iibsato ama aad samayso, aad kaydiso, kadibna aad iibiso. Manager laba arrimood ayuu kala socdaa shaygaas: **imisa** ayaad haysaa, iyo **imisa ayay kaaga kacday**.

Isticmaal shayada kaydka marka aad u baahan tahay inaad ogaato tirada ama faa'iidada badeeco kasta. Haddii aad adeegyo keliya iibiso, ama aad alaab soo iibsato oo aad isla markiiba isticmaasho, uma baahnid. Adeegyada iyo khidmadaha aad si joogto ah qaansheeg ugu dirto, isticmaal shayo aan kayd ahayn: eeg [Qaansheegyada iibka](/sales/sales-invoices/).

## Fikradda oo hal cutub ah

Kayd soo iibsashadu kharash ma aha. Lacag ayaad alaab ku beddelaysaa, alaabtuna waxay ku jirtaa bayaankaaga booska maaliyadeed, xisaabta `Inventory on hand`. Marka aad shay iibiso, laba wax ayaa dhaca: qiimaha iibku waa dakhli (`Inventory - sales`), kharashka shaygaasna wuxuu ka guuraa `Inventory on hand` oo wuxuu noqdaa kharash (`Inventory - cost`). Farqiga u dhexeeyaa waa faa'iidadaada guud ee iibkaas.

## Abuur shay

Ku shid `Inventory Items` adigoo adeegsanaya `Customize`. Fur oo guji `New Inventory Item`.

| Goob | Waxa ay qabato |
|---|---|
| `Item code` | Ikhtiyaari. Koodka kaydka ama SKU. Waxaa loo muujiyaa “koodh - magac”. Ha isticmaalin lambarrada taxanaha ah: xabbo kasta waxay noqon lahayd shay gaar ah |
| `Item name` | Magaca shayga looga yeero dukumentiyada |
| `Unit Name` | Ikhtiyaari: xabbo, kartoon, kg, mitir. Waxaa la daabacaa tirada kaddib. Shaygu hal cutub ayuu leeyahay, sidaas darteed ku soo iibso, ku iibi oo ku tiri cutubkaas |
| `Valuation method` | Calaamad diiwaangelisa habka aad isticmaasho. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/) si aad u ogaato sida Manager u xisaabiyo kharashka |
| `Division` | Haddii aad isticmaasho qaybo |
| `Control account` | Haddii aad kaydka u samaysay xisaabo kontorool oo gaar ah |
| `Reorder point` | Calaamadee si aad u dejiso `Qty desired`: heerka aad rabto inaad hayso. Manager markaas wuxuu kuu sheegayaa imisa ayaad dalbanaysaa |
| `Custom income account` | Calaamadee si iibka shaygan loogu diro xisaab aan ahayn `Inventory - sales` |
| `Custom expense account` | Calaamadee si kharashka iibkiisa loogu diro xisaab aan ahayn `Inventory - cost` |
| `Autofill` → `Line description` | Qoraalka sadarka la geliyo marka shayga la doorto |
| `Autofill` → `Purchases` → `Unit price` | Qiimaha aad caadi ahaan ku soo iibsato |
| `Autofill` → `Sales` → `Unit price` | Qiimaha aad caadi ahaan ku iibiso |
| `Autofill` → `Tax Code` | Xeerka canshuurta ee sadarka la geliyo |
| `Hide item name on printed documents` | Koodka keliya ayaa la daabacayaa |
| `Inactive` | Wuxuu qariyaa shay aadan mar dambe iibin |

Haddii aad hadhow beddesho qiimayaasha ama qoraalka si otomaatig ah loogu buuxiyo shayga, dukumentiyada cusub keliya ayay saamaynaysaa. Dukumentiyada aad hore u gelisay tirooyinkoodii ayay haysanayaan.

Shay cusub tiro ma laha. Kaydka aad horeba u haysatay, u geli haraa bilow ah: eeg [Haraayada bilowga](/accountants/starting-balances/).

Marka aad shaygaaga ugu horreeya ku darto, afar xisaab ayaa ka soo muuqda liiska xisaabahaaga:

| Xisaabta | Nooca | Waxa ay haysato |
|---|---|---|
| `Inventory on hand` | Hanti | Kharashka kaydka aad leedahay |
| `Inventory - sales` | Dakhli | Iibka shayada kaydka |
| `Inventory - cost` | Kharash | Kharashka shayada aad iibisay |
| `Negative inventory clearing` | Hanti | Badanaa way madhan tahay. Eeg [Dhibaatooyinka kaydka](/inventory/troubleshooting/) |

## Soo iibso kayd

Shayga ka dooro sadarka qaansheegta iibsashada (ama bixinta, haddii aad isla goobta lacagta ku bixiso). Geli tirada iyo qiimaha aad bixisay.

Soo iibsashada 10 xabbo oo midkiiba yahay 5.00:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| alaabada La Hayo | 50.00 | |
| Deyn Lagugu Leeyahay | | 50.00 |

Weli kharash ma jiro.

## Iibi kayd

Shayga ka dooro sadarka qaansheegta iibka (ama rasiidka, haddii uu yahay iib lacag caddaan ah). Geli tirada iyo qiimaha iibka.

Iibka 4 xabbo oo midkiiba yahay 12.00, oo mid kastaa kaaga kacday 5.00:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deyn Kaa Maqan | 48.00 | |
| Xogta - iibka | | 48.00 |
| Qalabka - Qiimaha | 20.00 | |
| alaabada La Hayo | | 20.00 |

Faa'iidada guud: 28.00. Labada sadar ee dambe weligaa ma qortid. Manager ayaa ku dara, isagoo isticmaalaya kharashka cutubka ee shayga ee taariikhda iibka.

::: warning Laba wax oo ay tahay inaad samayso si tani u shaqayso
**1. U sheeg Manager marka alaabtu si dhab ah u timaaddo iyo marka ay baxdo.** Qaansheegtu waxay beddeshaa cidda alaabta leh. Alaabta armaajadaada kuma soo darto kagamana saarto, haddii aadan calaamadayn `Also acts as goods receipt` (qaansheegyada iibsashada) ama `Also acts as delivery note` (qaansheegyada iibka), ama aadan gelin qoraallo gaar ah oo qaadashada alaabta iyo dhiibista ah. Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/).

**2. Kharashaadka cutubka ka dhig kuwo la cusboonaysiiyay.** Kharashka iibku wuxuu ka yimaaddaa kharashka cutubka ee shayga, kharashaadka cutubkana waxaa la cusboonaysiiyaa marka aad socodsiiso `Inventory Cost Correction`. Haddii shay uusan lahayn kharash cutub, iibkiisa waxaa lagu diiwaangeliyaa kharash eber ah. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/).
:::

## Soo celinta iyo is-beddelka

Alaabta ka soo noqota macmiil aad qaansheeg u dirtay waxaa lagu diiwaangeliyaa [ogeysiis kredit](/sales/credit-notes/). Alaabta aad dib ugu celiso iibiye qaansheeg kuu soo diray waxaa lagu diiwaangeliyaa [ogeysiis debit](/purchases/debit-notes/).

Marka aan qaansheeg ku lug lahayn, sababtoo ah alaabta lacagteeda isla goobta ayaa lagu bixiyay, is-beddelka hal dukumenti ayaad ku diiwaangelin kartaa. Shay kasta sii sadar u gaar ah, shayga la soo celinayana u geli tiro **taban**.

| Yaa | Dukumentiga | Tiro togan | Tiro taban |
|---|---|---|---|
| Macmiil ayaa shay beddelaya | Rasiid | Shayga uu macmiilku qaadanayo | Shayga uu macmiilku soo celinayo |
| Adiga ayaa shay la beddelaya iibiye | Bixin | Shayga aad helayso | Shayga aad dib u celinayso |

Shayga la soo celiyay u isticmaal isla qiimihii iyo xeerkii canshuurta ee iibkii ama soo iibsashadii asalka ahaa. Wadartu waa farqiga qiimaha. Wadar taban waxay ka dhigan tahay in lacagtu dhanka kale u socoto: rasiidka dhexdiisa, adiga ayaa macmiilka lacag u celinaya.

::: example
Macmiil 195 oo lacag caddaan ah ku iibsaday laambad ayaa soo celiyay, wuxuuna beddelkeeda qaatay xirmo laambad oo qiimaheedu yahay 87. Geli rasiid laba sadar leh: xirmada laambadda, tirada 1, qiimaha 87, iyo laambadda, tirada −1, qiimaha 195. Wadartu waa −108, oo ah lacagta aad dib u siinayso. Laambaduhu hal ayay kordhayaan, xirmooyinka laambadduna hal ayay yaraanayaan.
:::

Macmiilka u isticmaal rasiid, iibiyahana bixin, ee ha isku beddelin. Rasiidku sadarradiisa wuxuu ula dhaqmaa sidii iib, sidaas darteed shayga la soo celiyay wuxuu rogaa dakhliga iyo kharashka iibka. Bixintu sadarradeeda waxay ula dhaqantaa sidii soo iibsasho, sidaas darteed shayga la celiyay wuxuu `Inventory on hand` kaga baxaa qiimaha aad geliso.

## Akhri tabka Liiska Alaabada

Liisku wuxuu ku bilaabmaa tiirarkan:

| Tiirka | Macnaha |
|---|---|
| `Item name` | |
| `Qty owned` | Imisa ayaad leedahay |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Inta uu kaaga kacay kaydka aad leedahay. Wadarta tiirkani waa `Inventory on hand` |

Waxaa jira tiirar kale oo badan oo tiro ah. Ku dar adigoo adeegsanaya `Edit columns`. Dhammaantood waxaa lagu sharraxay [Tirooyinka uu Manager la socdo](/inventory/quantities/).

Guji tiro kasta si aad u aragto dhaqdhaqaaqyada ka dambeeya.

## Habayn fudud oo shaqaysa

Dukaan yar ama ganacsade aan u baahnayn qoraallada dhiibista iyo kuwa qaadashada alaabta:

1. Shid `Inventory Items`, `Suppliers`, `Purchase Invoices`, iyo sidoo kale `Customers` iyo `Sales Invoices` haddii aad deyn wax ku iibiso.
2. Gudaha `Form Defaults` ee qaansheegyada iibsashada, calaamadee `Also acts as goods receipt`. Gudaha `Form Defaults` ee qaansheegyada iibka, calaamadee `Also acts as delivery note`.
3. Abuur shayadaada oo u geli qiimaha iibka.
4. Geli soo iibsashada iyo iibka markay dhacaanba.
5. Bishiiba mar, ama ka hor intaadan faa'iidada eegin, socodsii `Inventory Cost Correction`.
6. Kaydkaaga tiri marmar, farqigana ka tirtir. Eeg [Goobaha, wareejinta iyo ka-tirtiridda](/inventory/locations-and-write-offs/).

## Warbixinno

| Warbixinta | Waxa ay muujiso |
|---|---|
| `Inventory Value Summary` | Shay kasta muddo gudaheed: qiimaha furitaanka, soo iibsashada, wax-soo-saarka, hagaajinta, kharashka iibka, qiimaha xiritaanka |
| `Inventory Quantity Summary` | Isla sidaas oo xabbo ahaan ah |
| `Inventory Profit Margin` | Iibka, kharashka iibka, faa'iidada iyo saamiga faa'iidada ee shay kasta |
| `Inventory Price List` | Qiimayaashaada iibka |
| `Inventory Quantity by Location` | Tirada gacanta ku jirta ee goob kasta |

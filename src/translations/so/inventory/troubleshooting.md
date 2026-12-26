---
title: "Dhibaatooyinka kaydka iyo sida loo xalliyo"
navTitle: "Dhibaatooyinka kaydka"
description: "Tirooyin taban, kharash iib oo eber ah, haraa ku jira Nadiifinta kaydka taban, iyo tirooyin aan weligood hoos u dhicin."
sourceHash: "2d39c5898243"
---
Dhibaatooyinka kaydka badankoodu waxay ka yimaaddaan mid ka mid ah saddex sababood: dukumentiyo lagu geliyay siday u kala horreeyaan si khaldan, sanduuqa “waxay sidoo kale u shaqeysaa”, ama kharashaad cutub oo duugoobay. Boggani wuxuu taxayaa astaamaha iyo xalka mid kasta.

## Tirada gacanta ku jirta weligeed hoos uma dhacdo (ama weligeed kor uma kacdo)

**Astaanta.** Bilo ayaad wax iibinaysay, `Qty on hand` na isma beddelin. `Qty to deliver` way weyn tahay.

**Sababta.** Qaansheegyadaada iibka laguma calaamadayn `Also acts as delivery note`, mana gelinaysid qoraallo dhiibis. Dhinaca soo iibsashada waa sidan: `Qty to receive` way weyn tahay sababtoo ah qaansheegyada iibsashada laguma calaamadayn `Also acts as goods receipt`.

**Xalka.**

1. Mustaqbalka, sanduuqa ku calaamadee `Form Defaults` ee tabyada `Sales Invoices` iyo `Purchase Invoices`.
2. Qaansheegyada hadda jira, isticmaal `Batch Update` ee tabyadaas si aad sanduuqa hal mar ugu calaamadayso dhammaantood. Eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/).

Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/).

## Kharashka iibku waa eber, ama faa'iidadu aad ayay u badan tahay

**Astaanta.** `Inventory - cost` waa eber ama aad ayay u hoosaysaa. `Inventory Profit Margin` waxay muujinaysaa saami faa'iido oo ku dhow 100%.

**Sababta.** Shayadu ma laha kharash cutub, ama kharashaadka cutubku way duugoobeen.

**Xalka.** Socodsii `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, kadibna `Apply Changes`. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/).

## Tirada lee yahay ama Tirada gacanta ku jirta waa taban

**Astaanta.** Tiro ayaa eber ka hoosaysa, waxaana lagu muujiyay casaan.

**Sababta.** Marka loo eego diiwaannadaada, waxaad iibisay ama dhiibtay in ka badan inta aad weligaa soo iibsatay ama qaadatay. Manager wuu oggol yahay in tani dhacdo, sababtoo ah nolosha dhabta ah iibka inta badan waxaa la geliyaa ka hor soo iibsashada. Sababaha caadiga ah:

| Sababta | Xalka |
|---|---|
| Soo iibsashada weli lama gelin | Geli |
| Soo iibsashada taariikhdeedu waxay ka dambaysaa iibka | Sax taariikhda |
| Soo iibsashada waxaa lagu geliyay shay kale | Tafatir soo iibsashada oo dooro shayga saxda ah |
| Iib ayaa laba jeer la geliyay | Tirtir kan soo noqnoqday |
| Kayd ayaa jiray ka hor intaadan bilaabin isticmaalka Manager | Shayga u geli haraa bilow ah |
| Cutubyadu isma waafaqaan: kartoonno ayaa lagu soo iibsaday, xabbo xabbo ayaa loo iibiyay | Si joogto ah u isticmaal hal cutub, ama ku beddel amar wax-soo-saar |

Guji tirada si aad u aragto dhaqdhaqaaqyada oo taariikh ahaan u kala horreeya, oo aad u hesho halka ay markii ugu horraysay taban ka noqotay.

::: note Iib lacag caddaan ah oo alaab aadan weli haysan
Rasiidku had iyo jeer alaabta armaajada isla markiiba ayuu ka qaadaa. Haddii aad lacag ka qaadato wax kaydka ka dhammaaday, shaygu taban ayuu noqonayaa, waxbana kama soo muuqdaan `Qty to deliver` si ay kuu xusuusiyaan in macmiilku weli sugayo. Adigu qoraal gaar ah ka hay waxa lagugu leeyahay. Ama iibka u diiwaangeli qaansheeg iib oo aan lahayn `Also acts as delivery note`, iyo rasiid ku xiran qaansheegtaas: alaabtu markaas waxay ka muuqanaysaa `Qty to deliver` ilaa aad dhiibto.
:::

## Haraa ku jira Nadiifinta kaydka taban

**Astaanta.** Xisaab la yiraahdo `Negative inventory clearing` ayaa haraa ka muujinaysa tabka `Summary`.

**Waxa ay tahay.** Marka tirada la leeyahay ee shay ay eber ama taban tahay, armaajada waxba kuma jiraan oo `Inventory on hand` ay qiimayso. Cadad kasta oo kharash ah oo weli shayga ku dheggan waxaa lagu muujiyaa `Negative inventory clearing` beddelkeeda, si `Inventory on hand` ay had iyo jeer u muujiso keliya qiimaha kaydka aad dhab ahaan leedahay.

Haraa halkaas ku jiraa wuxuu ka dhigan yahay: shayadani waxay leeyihiin tiro eber ah ama ka yar, kharashaadkoodana lama isu dheellitirin.

**Xalka.**

1. Guji haraaga. Manager wuxuu taxayaa shayada ay khusayso.
2. Wax ka qabo sababta: badanaa waa soo iibsasho maqan ama daahday, sida jadwalka sare ku qoran.
3. Guji `Recalculate` si aad u socodsiiso `Inventory Cost Correction`.

Marka shaygu mar kale kayd yeesho, kharashaadkiisana dib loo xisaabiyo, haraagu isagaa is nadiifinaya.

Haddii cadad yar uu u hadho shay aadan mar dambe kaydin, isla shaashaddaas waxay leedahay badhan `New Journal Entry` ah. Wuxuu diyaariyaa diiwaan-gelin u wareejinaysa haraayada la doortay `Inventory - cost`.

## Dhimasho guud ee tabka Liiska Alaabada ma waafaqsana bayaanka booska maaliyadeed

**Hubi.**

- `Negative inventory clearing`: cadadyada halkaas ku jira kuma jiraan `Inventory on hand`.
- Xisaabaha kontoroolka ee gaarka ah: shayada loo qoondeeyay xisaab kontorool oo kale waxay ku jiraan sadar kale oo bayaanka booska maaliyadeed ah.
- Taariikhaha: tabku wuxuu muujiyaa xaaladda maanta; bayaankaaga booska maaliyadeed waxaa laga yaabaa inuu yahay taariikh kale.

`Reports` → `Inventory Value Summary` waxay shay kasta u is-waafajisaa qiimaha furitaanka, dhaqdhaqaaqyada iyo qiimaha xiritaanka.

## Celceliska kharashka ee shay ayaa u muuqda mid khaldan

Guji `Total cost` ama `Qty owned` ee shayga si aad u taxdo dhaqdhaqaaq kasta iyo cadadkiisa.

| Waxa aad aragto | Macnaha |
|---|---|
| Soo iibsasho leh tiro oo aan cadad lahayn, ama cadad leh oo aan tiro lahayn | Sadar si khaldan loo geliyay. Tafatir dukumentiga |
| Soo iibsasho lacag shisheeye ah oo leh qiime yaab leh | Sarrifka qaansheegtaas ku qoran waa khalad |
| Qaansheeg iibsasho oo leh qiimayaal canshuurtu ku jirto, xeer canshuureedna aan lahayn | Canshuurta ayaa lagu daray kharashka |
| Iibab lagu kharash-xisaabiyay kharashaad cutub oo aad u kala duwan, taariikho isku dhow | Kharashaadka cutubka gacanta ayaa lagu geliyay, ama saxid ayaa la daahiyay. Socodsii `Inventory Cost Correction` |

## Waxaan beddelay soo iibsasho hore, waxbana kuma dhicin kharashka iibka

Kharashaadka cutubka waxaa la cusboonaysiiyaa keliya marka aad socodsiiso `Inventory Cost Correction`. Socodsii.

Haddii muddadu xiran tahay, kharashaadka cutubka ee ku jira lama beddeli doono. Eeg [Taariikhda xiritaanka](/accountants/lock-date/).

## Ma tirtiri karo shay kayd ah

Waxaa lagu isticmaalay ugu yaraan hal dukumenti. Manager wuu taxayaa. Beddelkeeda shayga ku calaamadee `Inactive`: liisaska wuu ka baxayaa, taariikhdiisuna way sii jiraysaa.

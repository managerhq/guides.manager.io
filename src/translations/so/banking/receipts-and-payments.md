---
title: "Rasiidyada iyo lacag-bixinnada"
description: "Diiwaangeli lacagta soo gasha iyo tan baxda. Goob kasta oo foomamka ku taal, iyo xaaladaha caadiga ah oo tusaalayaal lagu sharxay."
---
**Rasiidku** wuxuu diiwaangeliyaa lacag soo gaartay xisaab bangi ama xisaab lacag caddaan ah. **Lacag-bixintu** waxay diiwaangelisaa lacag mid ka baxday. Labadooda ayaa daboola inta badan waxa ganacsi yar diiwaangeliyo.

Labada foom waa isu muraayad, sidaas darteed hagahani wuxuu sharxayaa rasiidka wuxuuna tilmaamayaa meesha lacag-bixintu kaga duwan tahay.

## Diiwaangeli rasiid

Fur `Receipts` oo guji `New Receipt`.

| Goobta | Waxa la gelinayo |
|---|---|
| `Date` | Maalinta lacagta la helay |
| `Reference` | Ikhtiyaari: lambarka rasiidka, ama tixraaca bayaanka bangiga ku qoran |
| `Paid by` | Cidda bixisay: `Customer`, `Supplier` ama `Other`. Haddii aad `Other` doorato magac kasta ayaad qori kartaa |
| `Received in` | Xisaabta bangiga ama lacagta caddaanka ah ee lacagtu gashay |
| `Cleared` | Waxay u taal oo keliya xisaabaha yeelan kara dhaqdhaqaaqyo la sugayo. Eeg [Xisaabaha bangiga iyo lacagta caddaanka ah](/banking/bank-accounts/) |
| `Description` | Soo koobid ikhtiyaari ah oo rasiidka oo dhan ku saabsan |

Kaddib waxaa xiga sadarrada. Sadar kastaa wuxuu sheegaa waxa qayb lacagta ka mid ahi ahayd.

| Tiirka | Waxa la gelinayo |
|---|---|
| `Item` | Ikhtiyaari. Shay kayd ah ama shay aan kayd ahayn. Wuxuu buuxiyaa sadarka intiisa kale |
| `Account` | Waxa lacagtu ahayd |
| `Description` | Faahfaahin ikhtiyaari ah |
| `Qty`, `Unit price` | Waxay soo baxaan haddii aad tiirarkaas shido. Haddii kale waxaa jira hal `Amount` oo keliya |
| `Tax Code` | Wuxuu soo baxaa marka aad yeelato xeerar canshuureed |
| `Project`, `Division` | Waxay soo baxaan haddii aad isticmaasho oo xisaabtuna oggoshahay |

Guji `Add line` si aad hal rasiid ugu qaybiso dhowr xisaabood. Guji `Create` marka aad dhammayso.

**Lacag-bixinta**, `Paid by` wuxuu noqdaa `Payee`, `Received in` wuxuu noqdaa `Paid from`. Wax kasta oo kale waa isku mid.

## Doorashada xisaabta

Xisaabtu waxay ka jawaabtaa su'aasha "lacagtani maxay ahayd?".

| Xaaladda | Xisaabta la doorto |
|---|---|
| Iib caddaan ah | Xisaabtaada dakhliga iibka, ama dooro shayga kaydka ah |
| Macmiil qaansheeg bixinaya | `Accounts receivable`, kaddib macmiilka, kaddib qaansheegta |
| Bixinta qaansheegta iibiye | `Accounts payable`, kaddib iibiyaha, kaddib qaansheegta |
| Bixinta biil aadan weligaa qaansheeg ahaan u gelin | Xisaabta kharashka: kiro, koronto, shidaal |
| Milkiilaha oo lacag ku shubaya ama lacag la baxaya | `Capital Accounts`, kaddib milkiilaha |
| Bixinta mushaharka shaqaale | `Employee clearing account`, kaddib shaqaalaha |
| Iibsashada qalab | `Fixed assets, at cost`, kaddib hantida |
| Canshuur dawladda la siinayo | `Tax payable` |
| Amaah la helay ama la celiyey | Xisaabta amaahda |
| Dulsaar bangi oo la helay, khidmado bangi oo la bixiyey | Xisaab dakhli, xisaab kharash |

Haddii aadan hubin in shay yahay dakhli ama kharash gabi ahaanba, akhri [Waxyaabaha aan ahayn dakhli ama kharash](/concepts/not-income-not-expense/).

Haddii aad `Account` faaruq uga tagto, tiradu waxay aadaysaa `Suspense` ilaa aad dib ugu soo noqoto oo mid doorato.

## Canshuurta rasiidyada iyo lacag-bixinnada

Tirooyinka rasiidyada iyo lacag-bixinnada waxaa loola dhaqmaa sidii kuwo canshuurtu **ku jirto**, haddii aadan si kale sheegin. Haddii aad heshay 110 oo xeerka canshuurtu yahay 10%, geli 110, Manager ayaana soo saaraya in 100 tahay dakhli, 10-na tahay canshuur.

Calaamadee `Amounts are tax exclusive` haddii tirooyinka aad qoraysaa yihiin kuwa canshuurta ka hor.

Tani waa lidka qaansheegyada, halkaas oo tirooyinku aysan canshuurta ku jirin haddii aadan calaamadayn `Amounts are tax inclusive`. Eeg [Canshuurta dhaqdhaqaaqyada](/tax/tax-on-transactions/).

## Doorashooyinka sadarrada ka hooseeya

| Doorashada | Waxa ay qabato |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Tiirarkaas ayay sadarrada ku dartaa |
| `Amounts are tax exclusive` | Canshuurta waxaa lagu daraa tirooyinka dushooda |
| `Fixed total` | Waxaad gelinaysaa wadarta dhab ahaan bangiga ka dhaqaaqday. Haddii sadarradu isu geeyaan wax kale, farqigu wuxuu aadayaa `Suspense`. Way faa'iido leedahay marka aad wadarta taqaan balse aadan weli soo saarin qaybinta |
| `Custom title` | Waxay beddeshaa cinwaanka dukumeentiga la daabaco |
| `Footers` | Waxay qoraal ku dartaa gunta dukumeentiga la daabaco |

## Tusaalooyin la raacay

### Iib caddaan ah

Macmiil ayaa alaab ku iibsaday 55.00 oo ay ku jirto canshuur 10% ah, wuxuuna ku bixiyey lacag caddaan ah.

- `Received in`: Khasnadda dukaanka. `Paid by`: `Other`.
- Sadar: `Account` Iibinta, `Tax Code` 10%, tirada 55.00.

Manager wuxuu diiwaangeliyaa 50.00 oo iib ah iyo 5.00 oo canshuur lagugu leeyahay ah.

Iib caddaan ah khasab ma aha in lagu bixiyo waraaqo lacag ah iyo qadaadiic. Waa iib kasta oo macmiilku isla goobta ku bixiyo, sidaas darteed qaansheeg looma baahna. Dukaan leh iibab yaryar oo badan wuxuu gelin karaa hal rasiid oo ah wixii maalinta oo dhan la helay, halkii uu iib kasta mid u gelin lahaa.

::: note Waxa iibka caddaanka ahi ka tago
Rasiid si toos ah u aada xisaab dakhli ama shay marna ma taabto `Accounts receivable`. Sidaas darteed ma isticmaalo kredit uu macmiilku kugu leeyahay, kamana muuqdo bayaanka macmiilka, xitaa haddii aad macmiilka ka doorato `Paid by`. Haddii aad midkood u baahato, soo saar qaansheeg iib oo rasiidka ku diiwaangeli iyada. Waxaa la mid ah marka iibiye wax looga iibsado lacag-bixin caadi ah.
:::

### Macmiil ayaa qaansheeg bixinaya

Habka degdegga ah: fur qaansheegta, guji `Copy to` → `New Receipt`, dooro xisaabta bangiga, guji `Create`. Eeg [Lacag-qaadashada](/sales/getting-paid/).

### Hal lacag-bixin oo dhowr shay daboolaysa

Waxaad dukaan qalab dhisme siisay 1,340: 900 oo ah agab shaqo loo isticmaalayo, 240 oo ah qalab iyo 200 oo ah alaab nadaafadeed.

- Saddex sadar, mid kastaana wuxuu leeyahay xisaabtiisa iyo tiradiisa.

Bayaanka bangigu wuxuu muujinayaa hal lacag-bixid oo 1,340 ah, Manager-na sidaas oo kale, halka kharashaadkaagu si sax ah u qaybsan yihiin.

### Lacag-celin ka timid iibiye

- `Paid by`: `Supplier`, dooro iibiyaha.
- Sadar: isla xisaabtii kharashka ee iibsigii asalka ahaa galay. Lacag-celintu kharashkaas ayay yaraysaa.

Haddii iibsigii asalka ahaa uu ahaa qaansheeg iibsi oo leh ogeysiis debit, taa beddelkeeda isticmaal `Accounts payable` iyo iibiyaha. Eeg [Ogeysiisyada debit](/purchases/debit-notes/).

### Lacag-bixin la soo celiyey

Jeegga macmiil ayaa la soo celiyey isagoo aan la bixin, ama bangigu dhigaal ayuu dib u qaatay. Eeg [Lacag-bixinnada la soo celiyey iyo kuwa la laalay](/banking/bounced-payments/).

## Liisaska

Liisaska `Receipts` iyo `Payments` waxay muujinayaan taariikhda, goorta dhaqdhaqaaqa la caddeeyey, tixraaca, cidda bixisay ama cidda la siiyey, xisaabta bangiga, faahfaahinta, xisaabaha la isticmaalay iyo tirada. Isticmaal `Search` si aad dhaqdhaqaaq ugu hesho tiro, magac ama tixraac.

Wareejinnada xisaabaha dhexdooda ah kuma jiraan liisaskan. Tab u gaar ah ayay leeyihiin. Saddexda noocba way wada muuqdaan marka aad gujiso haraaga xisaab ee tabka `Bank and Cash Accounts`.

## Sadarro badan u wareeji xisaab kale

`Find & recode`, oo ku yaal gunta tabyada `Receipts` iyo `Payments`, wuxuu hal mar ka beddelaa xisaabta ama xeerka canshuurta sadarro badan.

1. Guji `Find & recode`. Manager wuxuu taxayaa sadarrada rasiidyada (ama sadarrada lacag-bixinnada), sadar kastaana saf gooni ah ayuu leeyahay, si hal sadar oo dhaqdhaqaaq la qaybiyey ka mid ah loo beddeli karo iyadoo kuwa kale aan la taaban.
2. Wax ku qor sanduuqa raadinta si aad liiska u yarayso. Wuxuu ka raadiyaa taariikhda, xisaabta bangiga, faahfaahinta, xisaabta iyo xeerka canshuurta.
3. Calaamadee sadarrada la beddelayo.
4. Xagga hoose ka dooro `Account` cusub, xeerka canshuurta ee cusub, ama labadaba. Waxa aad faaruq uga tagto sidiisa ayuu ahaanayaa.
5. Guji `Bulk Update`.

Sadarrada shay leh lama taxo, sababtoo ah shayga ayaa go'aamiya xisaabtooda.

::: example Hal xisaab dakhli oo saddex loo qaybinayo
Haweeney cunto-diyaarin ka shaqaysa ayaa iib kasta ku diiwaangelisay hal xisaab oo ah "Iibinta". Hadda waxay rabtaa inay aroosyada iyo xafladaha gaarka ah si gooni ah u aragto. "Iibinta" waxay u bixisay "Cunto-diyaarinta ganacsiga", waxay ku dartay laba xisaabood oo dakhli, rasiidyada aroosyada waxay ka heshay `Find & recode`, way calaamadaysay oo waxay u wareejisay "Aroosyada". Kaddib xafladaha gaarka ahna sidaas oo kale ayay u samaysay.
:::

Sidoo kale waa xalka degdegga ah marka [xeer bangi](/banking/bank-rules/) sadarro la soo geliyey u diro xisaab khaldan, ama marka xisaabiyahaagu dhammaadka sannadka go'aansado in koox dhan oo lacag-bixinno ahi ay ku habboon yihiin xisaab kharash oo kale.

## Rasiidyada iyo lacag-bixinnada aadan qorin

- **Bayaannada bangiga ee la soo geliyey** ayaa rasiidyo iyo lacag-bixinno kuu sameeya. Eeg [Soo gelinta bayaannada bangiga](/banking/import-bank-statements/).
- Rasiidyada iyo lacag-bixinnada **soo noqnoqda**, sida kirada, hal mar ayaa la dejin karaa. Eeg [Dhaqdhaqaaqyada soo noqnoqda](/customize/recurring-transactions/).
- **Ku nuqul** oo qaansheeg laga isticmaalo ayaa rasiid ama lacag-bixin u buuxiya.

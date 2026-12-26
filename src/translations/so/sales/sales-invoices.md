---
title: "Qaansheegyada iibka"
description: "Samee qaansheeg, faham ikhtiyaar kasta oo foomka ku yaal, oo akhri xaaladaha qaansheegyada."
sourceHash: "dc61139d94e2"
---
Qaansheeg iib waxay macmiil u sheegtaa inta aad ku leedahay iyo goorta ay tahay inuu bixiyo. Buugaagtaada laba shay ayay ka samaysaa taariikhdeeda soo-saarista: waxay diiwaangelisaa dakhliga, waxayna diiwaangelisaa in aad macmiilka wax ku leedahay.

::: note Isla markiiba ma la bixiyay? Uma baahnid qaansheeg
Qaansheegtu waxay u tahay macmiil hadhow bixiya. Haddii macmiilku bixiyo waqtiga iibka, beddelkeeda diiwaangeli rasiid oo sadarkiisa ka dooro xisaabtaada iibka ama shayga: eeg [Iib caddaan ah](/banking/receipts-and-payments/#a-cash-sale). Waxa ka reeban iib leh canshuurta la sii hayo, kaas oo waa inuu qaansheeg ahaadaa xataa haddii isla markiiba la bixiyo.
:::

`Customers` iyo `Sales Invoices` ka shid `Customize`.

## Samee qaansheeg

Fur `Sales Invoices` oo guji `New Sales Invoice`.

### Qaybta sare ee foomka

| Goob | Waxa la geliyo |
|---|---|
| `Issue date` | Taariikhda qaansheegta. Dakhliga waxaa laga tiriyaa taariikhdan |
| `Due date` | `Immediate`, `Net` oo ay ku xigto tiro maalmo ah oo ka dambeeya taariikhda soo-saarista, ama `By` oo ay ku xigto taariikh go'an |
| `Reference` | Lambarka qaansheegta. Calaamadee `Automatic reference`, Manager-na wuxuu isticmaalayaa lambarka ku xiga kan ugu sarreeya ee hore loo isticmaalay. Waxaa la akhriyaa oo keliya tirooyinka ku jira tixraacyada jira, sidaas darteed ka fogow horgaleyaal sida INV- marka lambarrayntu otomaatig tahay: eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Cidda aad qaansheegta u samaynayso. Shuruudahooda bixinta iyo cinwaankooda biilka ayaa la buuxiyaa |
| `Sales Quote`, `Sales Order` | Xiriirro ikhtiyaari ah oo lagu xiro qiimaynta ama amarka ay qaansheegtani ka timid. Waxay muuqdaan ka dib marka aad macmiil doorato |
| `Billing address` | Waxaa laga soo qaataa macmiilka. Waad u beddeli kartaa qaansheegtan |
| `Exchange rate` | Macaamiisha lacag shisheeye isticmaala oo keliya |
| `Description` | Cinwaan ikhtiyaari ah oo qaansheegta oo dhan loo sameeyo |

### Sadarrada

| Tiir | Waxa la geliyo |
|---|---|
| `Item` | Shay kayd ah, shay aan kayd ahayn ama xirmo (kit). Marka aad mid doorato waxaa la buuxiyaa faahfaahinta, qiimaha, xisaabta iyo xeerka canshuurta |
| `Account` | Xisaabta dakhliga ee sadarka. Waa la buuxiyaa haddii aad shay dooratay |
| `Description` | Waxa aad lacagta ka qaadayso |
| `Qty` | Tirada |
| `Unit price` | Qiimaha halkii shay |
| `Discount` | Waxay muuqataa haddii aad shido tiirka qiimo-dhimista. Boqolley ama lacag |
| `Tax Code` | Waxay muuqataa marka aad yeelato xeerar canshuur |
| `Project`, `Division` | Waxay muuqdaan haddii aad isticmaasho |

Wadarta sadarka = `Qty` × `Unit price` − `Discount`. Guji `Add line` si aad kuwo kale ugu darto.

Qiimo-dhimis lagu geliyay tiirka `Discount` laguma diiwaangeliyo xisaab u gaar ah. Sadarka ayay yaraysaa, sidaas darteed dakhli ka yar ayaa la diiwaangeliyaa, si la mid ah sidii adigoo qiime ka hooseeya qoray. Haddii aad rabto inaad qiimo-dhimisyada aad bixisay xisaabaadkaaga uga aragto sidii tiro gooni ah, taas beddelkeeda ku dar sadar gooni ah: dooro xisaab sida “Qiimo-dhimisyada la bixiyay”, sharax qiimo-dhimista, oo u geli `Unit price` taban.

Uma baahnid alaab la sii diiwaangeliyay. Ganacsi fudud, qor faahfaahin, dooro xisaabtaada iibka, oo geli qiime. Alaabta la sii diiwaangeliyay waxay kaa badbaadisaa qoraal badan marka aad isla waxyaabahaas soo noqnoqod u iibiso: eeg [Alaabta aan kaydka ahayn](#non-inventory-items) ee hoose.

### Ikhtiyaarrada

Sadarrada hoostooda waxaa ku yaal liis sanduuqyo calaamadin ah. Mid kastaa wuxuu qaansheegtan u shidaa hal astaan.

| Ikhtiyaar | Waxa uu qabto |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Wuxuu muujiyaa tiirarkaas |
| `Amounts are tax inclusive` | Qiimayaasha aad qortay canshuurtu mar horeba way ku jirtaa. Haddii aan la calaamadeyn, canshuurta dusha ayaa laga saaraa |
| `Rounding` | Wuxuu isku soo dhoweeyaa wadarta qaansheegta. Farqigu wuxuu aadaa `Rounding expense` |
| `Withholding tax` | Macaamiisha ay waajib ku tahay inay canshuur ka reebaan marka ay ku bixinayaan. Eeg [Canshuurta la sii hayo](/tax/withholding-tax/) |
| `Early payment discount` | Wuxuu bixiyaa qiimo-dhimis haddii lagu bixiyo tiro maalmo ah gudahood |
| `Late payment fees` | Wuxuu qaadaa boqolley bishii ah haddii goor dambe la bixiyo. Eeg [Khidmadaha dib-u-dhaca iyo qiimo-dhimista bixinta hore](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Qaansheegyada lacagta shisheeye ku qoran, wuxuu sidoo kale wadarta ku daabacaa lacagtaada |
| `Custom title` | Wuxuu beddelaa ereyga “Qaansheegad” ee sare ku yaal, tusaale ahaan “Qaansheegad Canshuureed” |
| `Custom theme` | Wuxuu isticmaalaa mowduuc kale. Eeg [Mowduucyada iyo qoraallada hoose](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Kuwaas kama muuqdaan qaansheegta la daabacay |
| `Show item images`, `Show tax amount column` | Wuxuu kuwaas ku daraa qaansheegta la daabacay |
| `Also acts as delivery note` | Qaansheegyada leh alaab kayd ah: alaabtu waxay kaydkaaga kaga baxdaa qaansheegtan. Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/) |
| `Footers` | Qoraal xagga hoose ku yaal, sida faahfaahinta bangiga |
| `Closed invoice` | Qaansheegyada hore u jiray. Wuxuu qaansheegta ka qariyaa liisaska aad qaansheeg ka doorato |

Guji `Create`. Waxaad arkaysaa qaansheegta oo dhammaystiran.

::: tip Hal mar deji
Haddii aad isla ikhtiyaarradaas ka calaamadeyso qaansheeg kasta, ka dhig kuwo hore loo dejiyay. Liiska `Sales Invoices` ka guji `Form Defaults`, foomka u buuxi sida ay tahay inay qaansheeg cusubi ku bilaabato, oo guji `Update`. Lambarraynta otomaatiga ah, shuruudaha bixinta iyo qoraallada hoose ayaa ah kuwa caadiga ah. Eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/).
:::

## Ka bilow dukumenti hore u jiray

Dhif ayaad ugu baahan tahay inaad qaansheeg eber ka qorto.

| Barta laga bilaabo | Sida |
|---|---|
| Qaansheeg hore oo isla shaygaas ah | Fur oo guji `Clone` |
| Qiimayn, amar ama qoraal-dhiibis | Fur, `Copy to` → `New Sales Invoice`. Eeg [Qiimaynta iyo amarrada](/sales/quotes-and-orders/) |
| Qaansheeg iibsasho oo alaab aad sii iibinayso ah | Fur, `Copy to` → `New Sales Invoice`. Sadarradu waxay la yimaadaan qiimayaashaada iibka. Dooro macmiilka |
| Waqtiga iyo kharashaadka la xisaabin karo | Ka bilow tiirka `Uninvoiced` ee tabka `Customers`. Eeg [Waqtiga iyo kharashaadka la xisaabin karo](/sales/billable-time/) |

::: tip Qiime hore casriyee
Qaansheeg la koobiyeeyay ama la nuqulay waxay wadataa qiimayaasha dukumentigii ay ka timid. Haddii aad tan iyo markaas qiimaha shay beddeshay, madhi goobta `Item` ee sadarka oo isla shaygii mar kale dooro. Manager wuxuu buuxiyaa qiimaha hadda ee shayga, isagoo raacinaya faahfaahintiisa caadiga ah, tiradiisa iyo xeerkiisa canshuurta, sidaas darteed kuwaas ka dib hubi. Tani waxay ka shaqaysaa foom kasta oo alaab leh.
:::

## Dir

Laga bilaabo shaashadda muuqaalka ee qaansheegta:

- `Print` wuu daabacaa.
- `PDF` wuu soo dejiyaa.
- `Email` wuxuu u diraa sidii lifaaq PDF ah, marka [iimaylka](/customize/email/) la dejiyo.

## Waxa ay qaansheegtu ku samayso xisaabaadkaaga

Qaansheeg dhan 1,000 lagu daray 10% canshuur:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deyn Kaa Maqan (macmiilka) | 1,100.00 | |
| Iibinta | | 1,000.00 |
| Canshuur la bixi karo | | 100.00 |

Haddii sadarradu ay ku jiraan alaab kayd ah, kharashka alaabtaasi isla taariikhdaas ayuu ka wareegayaa `Inventory on hand` una wareegayaa `Inventory - cost`. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/).

## Xaaladaha

Tiirka `Status` wuxuu kuu sheegaa halka ay qaansheeg kastaa marayso.

| Xaaladda | Macnaha |
|---|---|
| `Coming due` | Lama bixin, taariikhda bixintuna weli ma dhaafin |
| `Overdue` | Lama bixin, taariikhda bixintuna way dhaaftay |
| `Paid in full` | Wax la bixiyo kuma hadhin |
| `Overpaid` | Qaansheegta waxaa lagu helay lacag ka badan wadarteeda |

`Balance due` wuxuu muujiyaa waxa weli aan la bixin. Guji si aad u aragto bixinnada iyo kredit-yada lagu dabaqay qaansheegta. `Days to Due Date` iyo `Days overdue` waxay kaa caawiyaan inaad u kala horraysiiso sida ay u degdegsan yihiin.

Diiwaangelinta bixinta waxaa lagu sharxay [Lacag-qaadashada](/sales/getting-paid/).

## Beddelidda ama joojinta qaansheeg

- **Khalad, ka hor inta aanu macmiilku wax ku samayn**: guji `Edit` oo sax qaansheegta.
- **Macmiilku hore ayuu u helay**: qaansheegta iska daa oo soo saar [ogeysiis kredit](/sales/credit-notes/), si diiwaannadaada iyo kuwiisu ay isla dukumentiyada u muujiyaan.
- **Si khalad ah ayaa loo sameeyay**: `Edit`, kaddibna `Delete`. Qaansheeg bixin lagu dabaqay lama tirtiri karo ilaa bixinta la beddelo.

Haddii taariikhda qaansheegtu ku jirto muddo la xiray, eeg [Taariikhda xiritaanka](/accountants/lock-date/).

## Alaabta aan kaydka ahayn

Haddii aad isla adeegyada soo noqnoqod biil uga dirto, hal mar ka samee `Settings` → `Non-inventory Items`. Mid kastaa wuxuu leeyahay magac, faahfaahin caadi ah, qiime iib, xisaab dakhli iyo xeer canshuur. Marka shayga sadar laga doorto, dhammaantood waa la buuxiyaa.

Shay aan kayd ahayn ma laha tiro kayd iyo kharash midna. Alaabta aad kaydka ku hayso, isticmaal [alaabta kaydka](/inventory/basics/).

## Qaansheegyada soo noqnoqda

Macmiil aad bil kasta isla lacagtaas biil uga dirto, u deji qaansheeg iib oo soo noqnoqota gudaha `Settings` → `Recurring Transactions`, ama fur qaansheeg jirta oo isticmaal `Copy to` → `New Recurring Sales Invoice`. Eeg [Dhaqdhaqaaqyada soo noqnoqda](/customize/recurring-transactions/).

## Warbixinno faa'iido leh

| Warbixin | Waxa ay tusto |
|---|---|
| `Aged Receivables` | Qaansheegyada aan la bixin oo loo kala saaray da'dooda |
| `Sales Invoice Totals by Customer` | Cidda aad muddo gaar ah ugu badnayd wax ka iibisay |
| `Sales Invoice Totals by Item` | Waxa aad ugu badnayd iibisay |
| `Sales Invoice Totals by Custom Field` | Iibka oo lagu kooxeeyay goob adiga kuu gaar ah, sida iibiyaha shaqaalaha ah |

Saddexda warbixin ee wadarradu waxay tiriyaan qaansheegyada iibka oo keliya. Iib loo diiwaangeliyay rasiid aan qaansheeg lahayn kuma jiro, sidaas darteed wadarradoodu way ka hoosayn karaan xisaabahaaga iibka.

`Sales Invoice Totals by Custom Field` wuxuu ku kooxayn karaa goob gaar ah oo ku taal qaansheegta, sadarka qaansheegta, macmiilka, shayga kaydka ama shayga aan kaydka ahayn. Taasi waxay daboolaysaa su'aalaha badankooda: iibka shaqaale kasta oo iibiya (goob ku taal qaansheegta), waddan kasta (goob ku taal macmiilka), summad kasta (goob ku taal shayga). Iibka ay goobtu ka madhan tahay warbixinta waa laga reebaa. Eeg [Goobaha gaarka ah](/customize/custom-fields/).

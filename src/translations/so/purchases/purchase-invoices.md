---
title: "Qaansheegyada iibsashada"
description: "Geli biilasha ay iibiyeyaashu kuu soo diraan, si kharashka loogu tiriyo taariikhda saxda ah oo aad u ogaato waxa lagugu leeyahay."
sourceHash: "508da6b0f6c5"
---
Qaansheegta iibsashadu waa biil iibiye ka yimid oo aad hadhow bixin doonto. Adigu ma samaysid: iibiyaha ayaa sameeya. Waxaad gelinaysaa Manager si buugaagtaadu u muujiyaan kharashka iyo deynta.

::: note Isla markiiba ma bixisay? Uma baahnid qaansheeg iibsasho
Haddii aad bixiso waqtiga aad wax iibsanayso, ma jirto deyn la diiwaangeliyo. Beddelkeeda geli bixin oo sadarkeeda ka dooro xisaabta kharashka ama shayga: eeg [Doorashada xisaabta](/banking/receipts-and-payments/#choosing-the-account). Waxa ka reeban iibsasho leh canshuurta la sii hayo, taas oo waa inay qaansheeg ahaataa xataa haddii isla markiiba la bixiyo.
:::

Ku shid `Suppliers` iyo `Purchase Invoices` adigoo adeegsanaya `Customize`.

## Geli qaansheegta iibsashada

Fur `Purchase Invoices` oo guji `New Purchase Invoice`.

| Goob | Waxa la geliyo |
|---|---|
| `Issue date` | Taariikhda ku daabacan qaansheegta iibiyaha |
| `Due date` | `Immediate`, `Net` oo ay la socdaan tiro maalmo ah, ama `By` oo ay la socoto taariikh |
| `Reference` | Lambarka qaansheegta iibiyaha |
| `Supplier` | Cidda ay ka timid |
| `Purchase Quote`, `Purchase Order` | Xiriiryo ikhtiyaari ah |
| `Description` | Ikhtiyaari |

Sadarrada:

| Tiir | Waxa la geliyo |
|---|---|
| `Item` | Shay kayd ah ama shay aan kayd ahayn, haddii aad isticmaasho. Shayada aan kaydka ahayni iibsashadana way u shaqeeyaan: mid ka mid ah u yeel xisaab iibsasho iyo qiime, adigoo maraya `Settings` → `Non-inventory Items`, wax aad si joogto ah u iibsato awgood, markaad doorato ayuuna sadarka buuxinayaa |
| `Account` | Waxa iibsashadu ahayd: xisaab kharash, ama hanti sida `Fixed assets, at cost` |
| `Description` | Faahfaahin ikhtiyaari ah |
| `Qty`, `Unit price` | Tirada iyo qiimaha halkii shay |
| `Discount` | Haddii tiirka qiimo-dhimistu shidan yahay |
| `Tax Code` | Canshuurta sadarka, haddii aad dib u dalban karto |
| `Project`, `Division` | Haddii aad isticmaasho |

Ikhtiyaarrada sadarrada ka hooseeya:

| Ikhtiyaar | Waxa uu sameeyo |
|---|---|
| `Amounts are tax inclusive` | Qiimayaasha aad qortay canshuurtu way ku jirtaa |
| `Freight-in` | Kharashka rarka iyo kuwa la midka ah wuxuu ku daraa qiimaha shayada kaydka ee qaansheegta ku jira. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/). Haddii rarka uu biilkiisa soo saaro qof aan ahayn iibiyaha alaabta, eeg [Rar uu qof kale biilkiisa soo saaray](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Haddii ay waajib kugu tahay inaad canshuur ka hayso marka aad iibiyahan wax siinayso |
| `Also acts as goods receipt` | Shayada kaydka: alaabtu waxay la timid qaansheegtan. Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/) |
| `Closed invoice` | Waxay qaansheegta ka qarisaa liisaska aad qaansheeg ka doorato |

Guji `Create`.

::: warning Lambarrada iibiyaha ama kuwaaga, labadaba maaha
`Reference` waxay qaadi kartaa lambarka qaansheegta iibiyaha, ama waxaad calaamadayn kartaa `Automatic reference` oo aad Manager u daynaysaa inuu qaansheegyada lambareeyo. Lambaraynta tooska ahi waxay qaadataa lambarka ugu sarreeya ee hore loo isticmaalay oo hal ku dartaa, sidaas darteed hal lambar oo qaansheeg iibiye ah, sida 884213, wuxuu lambarka tooska ah ee xiga ka dhigayaa 884214. Hal hab dooro oo ku adkayso.
:::

Biil la mid ah mid aad hore u gelisay, fur qaansheegtii hore oo guji `Clone`. Haddii aad soo saartay amar iibsasho, fur oo isticmaal `Copy to` → `New Purchase Invoice`. Eeg [Qiimaynta iibsashada, amarrada iyo warqadaha alaab-helidda](/purchases/purchase-orders/).

::: tip Ku lifaaq asalka
Ka dib marka aad kaydiso, shaashadda daawashada ka lifaaq iskaan ama sawir qaansheegta iibiyaha ah. Mar walba waad heli kartaa, xisaabiyahaaguna wuu arki karaa isagoon ku weydiin.
:::

## Waxa ay ku samayso xisaabahaaga

Biil ah 500 oo dayactir ah lagu daray 10% canshuur:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Dayactirka & Hagaajinta | 500.00 | |
| Canshuur la bixi karo | 50.00 | |
| Deyn Lagugu Leeyahay (iibiyaha) | | 550.00 |

Canshuurta aad bixisay waxay yaraysaa waxa ay hay'adda canshuuruhu kugu leedahay, waana sababta ay debit ugu tahay `Tax payable`.

Haddii sadar leeyahay shay kayd ah, cadadku wuxuu tagaa `Inventory on hand` halkii uu kharash ka noqon lahaa. Wuxuu kharash noqdaa marka alaabta la iibiyo.

## Waxa xisaab ahaan loo doorto

| Biilku wuxuu ku saabsan yahay | Xisaab |
|---|---|
| Kharash socda: kiro, koronto, telefoon, dayactir | Xisaabta kharashka |
| Alaab dib loo iibinayo oo aad kayd ahaan ula socoto | Sadarka ka dooro shayga kaydka |
| Qalab, gaadiid, alaab guri | `Fixed assets, at cost`, kaddibna hantida. Marka hore hantida ka samee tabka `Fixed Assets` |
| Wax aad macmiil u sii gudbin doonto | `Billable expenses`, kaddibna macmiilka. Eeg [Waqtiga iyo kharashaadka la xisaabin karo](/sales/billable-time/) |
| Kharash daboolaya bilo soo socda, sida caymis sannadle ah | Xisaab hanti oo ah “Kharashaad horay loo bixiyey”, oo bil bil loogu sii daayo [diiwaangelin joornaal](/accountants/journal-entries/) |

## Xaaladaha

Waa isla kuwa qaansheegyada iibka, laakiin dhinacaaga laga eegayo:

| Xaalad | Macnaha |
|---|---|
| `Coming due` | Lama bixin, waqtigeediina weli ma gaarin |
| `Overdue` | Lama bixin, taariikhdii bixintana way dhaaftay |
| `Paid in full` | Wax la bixiyo kama hadhin |
| `Overpaid` | Waxaad bixisay in ka badan wadarta qaansheegta |

Bixinta waxaa lagu sharaxay [Bixinta iibiyeyaasha](/purchases/paying-suppliers/).

### Qaansheeg muujinaysa “Dheeraad Bixin”

`Overpaid` oo qaansheeg ku qoran waxay ka dhigan tahay in wax ka badan wadarteeda lagu dabaqay. Guji `Balance due` ee qaansheegta si aad u aragto dhaqdhaqaaq kasta oo lagu dabaqay. Sababtu badanaa waa mid ka mid ah kuwan:

| Sabab | Xal |
|---|---|
| Bixinta waxaa lagu qoray cadad khaldan | Sax bixinta |
| Bixinta waxaa lagu dabaqay qaansheeg khaldan | Sax bixinta oo dooro qaansheegta saxda ah |
| Run ahaantii wax badan ayaad bixisay | Sax bixinta oo u kala qaybi laba sadar: mid ah wadarta qaansheegta oo qaansheegta la doortay, iyo mid ah dheeraadka oo `Invoice` lagu daayey `Automatic`. Dheeraadku wuxuu u tagaa qaansheegyada kale ee iibiyaha ee aan la bixin, tan taariikhdeeda bixintu ugu horraysa ayaa la hormarinayaa, ama wuxuu kredit ahaan u sugayaa tan xigta |
| Ogeysiis debit ayaa yimid ka dib markii qaansheegta la bixiyey | Ama lacagta dib u soo qaado oo rasiidka ku diiwaangeli qaansheegta, ama sax ogeysiiska debit-ka oo madhi goobtiisa `Purchase Invoice` si kredit-ka loogu hayo qaansheegta xigta |

U sheeg iibiyaha midka aad rabto: in lacagta laguu soo celiyo, ama in kredit-ka lagu hayo xisaabtaada.

## Marka wadartaadu hal senti kaga duwan tahay tan iibiyaha

Manager wuxuu qiimo-dhimista iyo canshuurta u xisaabiyaa sadar sadar, sadar kastana wuu soo koobaa. Iibiyeyaasha qaarkood marka hore sadarrada ayay isku daraan, kaddibna hal mar ayay qiimo-dhimista ama canshuurta ku dabaqaan. Labada hab waxay ku kala duwanaan karaan hal ama laba senti.

::: example
Laba sadar oo ah 11.55 iyo 24.59 oo leh 3% qiimo-dhimis ah.

- Sadar sadar: 11.20 + 23.85 = **35.05**
- Wadarta dusheeda: 36.14 × 0.97 = 35.0558, oo loo soo koobay **35.06**
:::

Qaansheegtaadu waa inay la mid noqotaa tan iibiyaha, haddii kale bayaankooda iyo `Accounts payable` kaagu weligood isma waafaqayaan. Xaaladdan ha isticmaalin qiimo-dhimis boqolley ah. Mid ka mid ah labadan samee:

- qiimayaasha la dhimay ku qor `Unit price` oo sentiga maqan mid ka mid ah ku dar, ama
- tiirka `Discount` u beddel `Exact amount` oo geli qiimo-dhimisyo wadartoodu la mid tahay tirada iibiyaha.

Sadarka sentiga qaadanayaa muhiim maaha.

Haddii farqigu canshuurta ka yimaaddo, calaamadee `Amounts are tax inclusive` oo geli qiimayaasha canshuurtu ku jirto ee ku qoran qaansheegta iibiyaha.

## Biilasha soo noqnoqda

Kirada, rukunnada iyo heshiisyada kiraynta waxaa loo dejin karaa qaansheegyo iibsasho oo soo noqnoqda, iyadoo la marayo `Settings` → `Recurring Transactions`. Eeg [Dhaqdhaqaaqyada soo noqnoqda](/customize/recurring-transactions/).

## Gelinta biilal badan si degdeg ah

`Batch Create` ee ku yaal tabka `Purchase Invoices` wuxuu kuu oggolaanayaa inaad ku dhejiso safaf laga soo koobiyey xaashi xisaabeed. Eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/).

---
title: "Waxa uu dhaqdhaqaaq kastaa xisaabaha ku qoro"
description: "Tixraac: debit-yada iyo kredit-yada uu Manager ka soo saaro nooc kasta oo dukumenti ah, oo ay ku jiraan saamaynta canshuurta, kaydka iyo lacagta shisheeye."
sourceHash: "68c539744401"
---
Manager wuxuu kaydiyaa dukumentiyo, buugga guudna iyaga ayuu ka soo saaraa. Boggani wuxuu taxayaa waxa uu dukumenti kastaa xisaabaha ku qoro. U isticmaal si aad u saadaaliso saamaynta dukumenti, si aad tiro u sharaxdo, ama marka aad qorayso software dukumentiyo ku abuuraya [API](/admin/api/)-ga.

Heshiisyada qoraalka:

- **Dr** waa debit, **Cr** waa kredit. Shaashadda Manager tiirarkan waxay u taqaan “Midig Ka Dheelli Tirma” (debit) iyo “Bidix Ka Dheelli Tirma” (kredit).
- Qoraallada xisaabeed waxay qaataan taariikhda dukumentiga, haddii aan si kale loo sheegin.
- “Xisaabta sadarka” waxaa loola jeedaa xisaabta sadarka laga doortay, ama xisaabta uu tilmaamayo shayga sadarka ku jira.
- Xisaabaha kontoroolka had iyo jeer waxaa wax loogu qoraa iyadoo ay la socoto xisaab-hoosaadkoodu: macmiilka, iibiyaha, shaqaalaha, hantida iyo wixii la mid ah.
- Lacagaha waxaa loogu beddelaa lacagta aasaasiga ah sarifka dukumentiga.

## Dukumentiyada aan waxba qorin

Kuwani waxay diiwaangeliyaan ujeeddooyin ama dhaqdhaqaaq jireed. Weligood ma saameeyaan haraaga xisaab.

| Dukumenti | Saamayn |
|---|---|
| Qiimayn iib, qiimayn iibsasho | Midna |
| Amar iib | `Qty reserved` |
| Amar iibsasho | `Qty on order` |
| Qoraal-dhiibis | `Qty on hand` way yaraataa. `Qty to deliver` way yaraataa, ama `Qty to invoice` way kordhaa haddii alaabta aan weli qaansheeg laga samayn |
| Alaab-qabasho | `Qty on hand` way kordhaa. `Qty to receive` way yaraataa, ama `Qty awaiting invoice` way kordhaa haddii alaabta aan weli qaansheeg laga samayn |
| Wareejin kayd | `Qty on hand` waxay u kala wareegtaa goobaha |

Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/).

## Bangiga iyo lacagta caddaanka ah

### Rasiid

| | Xisaab |
|---|---|
| Dr | Xisaabta bangiga ama tan lacagta caddaanka ah (oo ka tirsan `Cash & cash equivalents`), wadarta oo dhan |
| Cr | Xisaabta sadarka, lacagta saafiga ah ee sadar kasta |
| Cr | Xisaabta xeerka canshuurta (sida caadiga ah `Tax payable`), canshuurta sadar kasta |

Saamayn dheeraad ah:

- Sadar leh shay kayd ah waa iib lacag caddaan ah: wuxuu sidoo kale qoraa labada qoraal ee kharashka iibka ee lagu muujiyey qaansheegta iibka hoosteeda, wuxuuna yareeyaa `Qty on hand` iyo `Qty owned`.
- Sadar aan xisaab lahayn wuxuu ku qormaa `Suspense`.
- Marka `Fixed total` la isticmaalo, farqi kasta oo u dhexeeya wadarta iyo sadarrada wuxuu ku qormaa `Suspense`.

### Bixin

| | Xisaab |
|---|---|
| Dr | Xisaabta sadarka, lacagta saafiga ah ee sadar kasta |
| Dr | Xisaabta xeerka canshuurta, canshuurta sadar kasta |
| Cr | Xisaabta bangiga ama tan lacagta caddaanka ah, wadarta oo dhan |

Sadar leh shay kayd ah wuxuu debit ku qoraa `Inventory on hand`, wuxuuna kordhiyaa `Qty on hand` iyo `Qty owned`.

### Wareejin xisaabaha dhexdooda ah

| | Xisaab |
|---|---|
| Dr | Xisaabta bangiga ee lacagta lagu helay |
| Cr | Xisaabta bangiga ee lacagta laga bixiyey |

Labada xisaab ee bangiga si toos ah ayaa wax loogu qoraa. Xisaabta `Inter Account Transfers` waxaa la isticmaalaa oo keliya marka wareejin loo diiwaangeliyo bixin iyo rasiid kala gaar ah, oo mid walba iyada lagu qoro: eeg [Wareejinta xisaabaha dhexdooda](/banking/transfers/).

### Is-waafajinta bangiga

Waxba ma qorto. Waxay haraaga bayaanka bangiga barbardhigtaa dhaqdhaqaaqyada la dhammaystiray.

## Iibka

### Qaansheeg iib

| | Xisaab |
|---|---|
| Dr | `Accounts receivable` (macmiilka, qaansheegtan), wadarta oo dhan |
| Cr | Xisaabta sadarka, lacagta saafiga ah ee sadar kasta. Shay kayd ah: `Inventory - sales`, ama xisaabta dakhliga ee gaarka ah ee shayga |
| Cr | Xisaabta xeerka canshuurta, canshuurta |

Sadar kasta oo leh shay kayd ah, waxaa intaas u dheer:

| | Xisaab | Lacag |
|---|---|---|
| Dr | `Inventory - cost`, ama xisaabta kharashka ee gaarka ah ee shayga | Tirada × kharashka cutubka ee shayga ee taariikhda qaansheegta |
| Cr | `Inventory on hand` | Isla intaas |

Ikhtiyaarro:

| Ikhtiyaar | Qoraal xisaabeed |
|---|---|
| `Rounding` | Farqiga isu-dhoweynta tirooyinka wuxuu ku qormaa `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (macmiilka), Cr `Accounts receivable`, lacagta la sii hayey |

Tirooyinka: `Qty owned` way yaraataa. `Qty to deliver` way kordhaa, ama `Qty on hand` way yaraataa haddii `Also acts as delivery note` la calaamadeeyey. Haddii alaabta la dhiibay qaansheegta ka hor, `Qty to invoice` way yaraataa, `Qty to deliver` isma beddesho.

### Ogeysiis kredit

Waa lidka qaansheeg iib.

| | Xisaab |
|---|---|
| Dr | Xisaabta sadarka, lacagta saafiga ah |
| Dr | Xisaabta xeerka canshuurta, canshuurta |
| Cr | `Accounts receivable` (macmiilka; qaansheegta la doortay, ama mid si otomaatig ah loogu beegay) |

Shayada kaydka: Dr `Inventory on hand`, Cr `Inventory - cost`, iyadoo la isticmaalayo kharashka cutubka ee taariikhda ogeysiiska kredit-ka.

### Khidmadda dib-u-dhaca bixinta

| | Xisaab |
|---|---|
| Dr | `Accounts receivable` (macmiilka, qaansheegta) |
| Cr | `Late payment fees` |

### Waqtiga la xisaabin karo

| Goorta | Dr | Cr |
|---|---|---|
| Marka la geliyo | `Billable time` (macmiilka) | `Billable time - movement` |
| Marka qaansheeg laga diro, taariikhda qaansheegta | `Billable time - movement` | `Billable time` (macmiilka) |
| | (sadarka qaansheegtuna wuxuu kredit ku qoraa `Billable time - invoiced`) | |
| Marka la tirtiro, taariikhda tirtiridda | `Billable time - movement` | `Billable time` (macmiilka) |

### Rasiidka canshuurta la sii hayo

| | Xisaab |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (macmiilka) |

## Soo iibsashada

### Qaansheeg iibsasho

| | Xisaab |
|---|---|
| Dr | Xisaabta sadarka, lacagta saafiga ah. Shay kayd ah: `Inventory on hand` |
| Dr | Xisaabta xeerka canshuurta, canshuurta |
| Cr | `Accounts payable` (iibiyaha, qaansheegtan), wadarta oo dhan |

Ikhtiyaarro:

| Ikhtiyaar | Qoraal xisaabeed |
|---|---|
| `Freight-in` | Lacagta rarka waxaa lagu daraa sadarrada kaydka iyadoo loo qaybinayo si waafaqsan qiimahooda |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (iibiyaha) |

Tirooyinka: `Qty owned` way kordhaa. `Qty to receive` way kordhaa, ama `Qty on hand` way kordhaa haddii `Also acts as goods receipt` la calaamadeeyey. Haddii alaabta la helay qaansheegta ka hor, `Qty awaiting invoice` way yaraataa, `Qty to receive` isma beddesho.

### Ogeysiis debit

Waa lidka qaansheeg iibsasho: Dr `Accounts payable`; Cr xisaabta sadarka ama `Inventory on hand`; Cr canshuurta.

### Dalab kharash

| | Xisaab |
|---|---|
| Dr | Xisaabta sadarka, lacagta saafiga ah |
| Dr | Xisaabta xeerka canshuurta, canshuurta |
| Cr | Waxay ku xiran tahay `Paid by`: shaqaale → `Employee clearing account`; xisaab raasumaal → `Capital Accounts`; bixiye dalab kharash → `Expense claims` |

## Mushaharka

### Warqadda mushaharka

| | Xisaab | Lacag |
|---|---|---|
| Dr | Xisaabta kharashka ee shay kasta oo kasbasho ah | Kasbashada |
| Cr | Xisaabta shay kasta oo jaritaan ah | Jaritaannada |
| Cr | `Employee clearing account` (shaqaalaha) | Mushaharka saafiga ah = kasbashada − jaritaannada |
| Dr | Xisaabta kharashka ee shay kasta oo tabaruc ah | Tabarucaadka |
| Cr | Xisaabta deynta ee shay kasta oo tabaruc ah | Tabarucaadka |

## Hantida

### Qoraalka qiimo-dhaca

| | Xisaab |
|---|---|
| Dr | `Fixed assets - depreciation`, ama xisaabta kharashka ee gaarka ah ee hantida |
| Cr | `Fixed assets, accumulated depreciation` (hantida) |

### Qoraalka amortization-ka

| | Xisaab |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (hantida) |

### Iska saaridda hanti joogto ah ama hanti aan la taaban karin

Ma aha dukumenti: waxay ka dhalataa calaamadaynta sanduuqa iska saaridda ee hantida ku yaal. Taariikhda iska saaridda:

| | Xisaab | Lacag |
|---|---|---|
| Dr | Qiimo-dhaca la isku daray (hantida) | Qiimo-dhaca la isku daray |
| Dr | `Fixed assets - loss on disposal`, ama xisaabta la doortay | Qiimaha buugga |
| Cr | `Fixed assets, at cost` (hantida) | Kharashka |

Lacagta iibka laga helay ee lagu diiwaangeliyey xisaabta kharashka asalka ah ee hantida, oo taariikhdeedu tahay taariikhda iska saaridda ama ka hor, waxay yaraysaa lacagta gelaysa khasaaraha iska saaridda. Eeg [Hantida joogtada ah iyo qiimo-dhaca](/assets/fixed-assets/).

## Kaydka

### Ka-tirtirid kayd

| | Xisaab | Lacag |
|---|---|---|
| Dr | Xisaabta ka-tirtiridda ee la doortay (tan asalka ah: xisaabta kharashka ee “Qalabka Lagu Khasbay”) | Tirada × kharashka cutubka ee taariikhdaas |
| Cr | `Inventory on hand` | Isla intaas |

### Amar wax-soo-saar

| | Xisaab | Lacag |
|---|---|---|
| Cr | `Inventory on hand`, agab kasta | Tirada × kharashka cutubka |
| Cr | Xisaab kasta oo kharash aan kayd ahayn oo lagu daray | Lacagta la geliyey |
| Dr | `Inventory on hand`, shayga la dhammeeyey | Wadarta kuwa kore |

### Kharashka cutubka

“Kharashka cutubka” kasta oo kor ku xusan waa gelinta shayga ee ku jirta `Settings` → `Inventory Unit Costs` ee leh taariikhda ugu dambeysa oo ku beegan ama ka horreysa taariikhda dhaqdhaqaaqa. Haddii aan gelin jirin, kharashku waa eber. Eeg [Kharash-xisaabinta kaydka](/inventory/costing/).

## Diiwaangelin joornaal

Si sax ah debit-yada iyo kredit-yada la geliyey, oo ay u dheer yihiin sadarrada canshuurta meesha xeer canshuureed lagu isticmaalo. Farqi aan dheelitirnayn wuxuu ku qormaa `Suspense`.

## Haraayada bilowga

Haraa kasta oo bilow ah wuxuu ku qormaa xisaabtiisa, dhinaciisa kalena wuxuu ka qaataa `Retained earnings`. Haraayada bilowgu waxay ka horreeyaan dhammaan dhaqdhaqaaqyada taariikhda leh. Eeg [Haraayada bilowga](/accountants/starting-balances/).

## Canshuurta

| Sadarka dushiisa | Qoraal xisaabeed |
|---|---|
| Lacag aan canshuurtu ku jirin | Lacagta saafiga ah waxay gashaa xisaabta sadarka; canshuurta waa lagu daraa waxaana lagu qoraa xisaabta xeerka canshuurta |
| Lacag ay canshuurtu ku jirto | Canshuur = lacagta ÷ (100 + heerka) × heerka, oo lacagta laga soo saaray; inta kale waxay gashaa xisaabta sadarka |
| Xeer leh `Reverse charged` | Canshuurta laba jeer ayaa la qoraa, debit ahaan iyo kredit ahaan, wadartooduna waa eber |
| Xeer leh `Pass-through (100%)` | Lacagta sadarka oo dhan waxay gashaa xisaabta xeerka canshuurta |
| Xeer leh heerar badan | Qayb kasta waxay gashaa xisaabteeda |

## Qoraallada uu Manager ku daro marka warbixin la samaynayo

Kuwani lama kaydiyo, dukumentina kuma xirna. Waxaa la xisaabiyaa mar kasta oo warbixin la socodsiiyo.

| Qoraal | Waxa uu qabto | Eeg |
|---|---|---|
| Faa'iidada oo raasumaalka loo gudbiyo | Qoraal kasta oo lagu sameeyo xisaab dakhli ama kharash waxaa sidoo kale lagu tiriyaa `Retained earnings` ee bayaanka booska maaliyadeed | [Dhammaadka sannadka](/accountants/year-end/) |
| Dib-u-qiimaynta lacagta shisheeye | Haraa kasta oo lacag shisheeye ah wuxuu dib ugu xisaabiyaa sarifka ugu dambeeya ee ku beegan ama ka horreeya taariikhda warbixinta; farqigu wuxuu galaa `Foreign exchange gains (losses)` | [Faa'iidada iyo khasaaraha sarifka](/currencies/gains-and-losses/) |
| Dib-u-qiimaynta maalgashiga | Maalgashi kasta wuxuu dib ugu xisaabiyaa tirada × qiimaha suuqa ee ugu dambeeya; farqigu wuxuu galaa `Investment gains (losses)` | [Maalgashiyada](/assets/investments/) |
| Kaydka taban | Qiimaha shayada tirada laga leeyahay ay eber tahay ama taban tahay wuxuu ka wareejiyaa `Inventory on hand` wuxuuna u wareejiyaa `Negative inventory clearing` | [Dhibaatooyinka kaydka](/inventory/troubleshooting/) |
| Isku-beegidda otomaatigga ah ee qaansheegyada | Rasiidyada, bixinnada iyo kredit-yada aan qaansheeg magacaabin wuxuu ku dabaqaa qaansheegyada iyadoo loo kala horreysiinayo taariikhda bixinta loo qabtay | [Lacag-qaadashada](/sales/getting-paid/) |
| Habka naqdiga | Marka warbixin isticmaasho `Cash basis`: wuxuu ka saaraa saamiga aan la bixin ee dakhliga, kharashka iyo canshuurta qaansheeg kasta | [Faa'iidadu lacag caddaan ah ma aha](/concepts/profit-vs-cash/) |
| Amaahda qaybaha dhexdooda | Wuxuu dheelitiraa qayb kasta marka dhaqdhaqaaq uu qaybo ka gudbo | [Qaybaha iyo mashaariicda](/accountants/divisions-and-projects/) |

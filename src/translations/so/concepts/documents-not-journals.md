---
title: "Sida uu Manager buugaagta kuugu hayo"
navTitle: "Sida uu Manager buugaagta u hayo"
description: "Waxa dhacay waxaad u diiwaangelisaa rasiid, bixin ama qaansheeg ahaan. Manager ayaa u beddela xisaab-qoris laba-dhinac ah. Halkan waa sida ay labadu isugu xirmaan."
sourceHash: "1e9c951303ec"
---
Nidaamyadii xisaabeed ee hore, iyo buugaagta waxbarashada badankoodu, waxay ka bilaabaan joornaalka: waxaad qortaa qoraal xisaabeed, kaddibna waxaad u gudbisaa buugga guud (ledger). Manager si ka rogan ayuu u shaqeeyaa. Waxaad diiwaangelisaa **waxa dhacay**, adigoo isticmaalaya nooca dukumenti ee uu ganacsigu horeba u haysto, Manager-na qoraalka xisaabeed ayuu ka soo saaraa.

## Adigu dukumentiyo ayaad diiwaangelisaa

| Waxa dhacay | Waxa aad Manager gelisid | Tab |
|---|---|---|
| Lacag ayaa soo gashay xisaab bangi ama lacag caddaan ah | Rasiid | `Receipts` |
| Lacag ayaa ka baxday xisaab bangi ama lacag caddaan ah | Bixin | `Payments` |
| Lacag ayaad u kala wareejisay xisaabahaaga | Wareejin xisaabaha dhexdooda ah | `Inter Account Transfers` |
| Qaansheeg ayaad u dirtay macmiil mar dambe bixin doona | Qaansheeg iib | `Sales Invoices` |
| Iibiye ayaa qaansheeg kuu soo diray, mar dambena waad bixin doontaa | Qaansheeg iibsasho | `Purchase Invoices` |
| Macmiil ayaad lacag u celisay ama waxaad dhintay waxa aad ku leedahay | Ogeysiis kredit | `Credit Notes` |
| Iibiye ayaa dhimay waxa uu kugu leeyahay | Ogeysiis debit | `Debit Notes` |
| Qof ayaa kharash ganacsi jeebkiisa ka bixiyay | Dalab kharash | `Expense Claims` |
| Waxaad xisaabisay mushaharka shaqaale | Warqad mushahar | `Payslips` |
| Wax kasta oo aan meel kale ku habboonayn | Diiwaangelin joornaal | `Journal Entries` |

Tab kasta waxaa la shidaa oo keliya marka aad u baahato. Ganacsi lacag caddaan ah wax ku iibiya oo aan kayd lahayn waxaa laga yaabaa inuu isticmaalo `Bank and Cash Accounts`, `Receipts` iyo `Payments` oo keliya. Eeg [Dooro tabyadaada](/start/tabs/).

## Manager ayaa sameeya qoraallada xisaabeed

Dukumenti kastaa wuxuu leeyahay qaab go'an. Dhowr tusaale, mid kastaaba waa qaddar 100 ah oo aan canshuur lahayn:

**Bixin kiro ah oo ka baxday xisaabta bangiga**

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Kiro | 100.00 | |
| Lacag & kuwo la mid ah lacagta | | 100.00 |

**Qaansheeg iib oo la-talin ah**

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deyn Kaa Maqan | 100.00 | |
| Dakhliga la-talinta | | 100.00 |

**Rasiid ka yimid macmiilkaas, oo qaansheegta bixinaya**

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Lacag & kuwo la mid ah lacagta | 100.00 | |
| Deyn Kaa Maqan | | 100.00 |

Dukumentiyada waxaad ka dooratay oo keliya “xisaabtee bangi”, “macmiilkee” iyo “xisaabtee dakhli ama kharash”. Dhinaca kale waxaa go'aamiyay nooca dukumentiga.

Liiska oo dhammaystiran wuxuu ku jiraa [Waxa uu dhaqdhaqaaq kastaa xisaabaha ku qoro](/reference/postings/).

## Buugga guud had iyo jeer waa mid cusub

Manager ma kaydiyo qoraallada buugga guud. Wuxuu ka soo xisaabiyaa dukumentiyadaada mar kasta oo uu tiro muujinayo. Saddex shay oo faa'iido leh ayaa tan ka dhasha:

- **Ma jirto tallaabo “gudbin” ah.** Dukumentigu wuxuu saameeyaa warbixinnada isla marka aad kaydiso.
- **Wax-ka-beddelku wax kasta ayuu saxaa.** Haddii aad qaansheeg hore ka beddesho qaddarka, taariikhda ama xisaabta, warbixin kastaa waxay muujinaysaa isbeddelka. Ma jiraan wax la rogo oo dib loo geliyo.
- **Tirtiriddu run ahaantii way saartaa.** Dukumenti la tirtiray wax raad ah kuma reebo xisaabaha.

Xorriyaddaas ayaa ah sababta uu Manager sidoo kale u leeyahay [taariikhda xiritaanka](/accountants/lock-date/): marka muddo la dhammaystiro, waad xiraysaa si aanu qofna si kama' ah wax uga beddelin.

## Arag qoraallada ka dambeeya tiro kasta

Tabka `Summary`, haraa kastaa waa xiriiriye. Guji tirada ku ag taal `Accounts receivable`, Manager-na wuxuu muujinayaa cidda lacagta lagu leeyahay. Guji haraaga macmiil, wuxuuna taxayaa qaansheegyada iyo rasiidyada uu ka kooban yahay. Guji tirada ku ag taal xisaab kharash, waxaadna arkaysaa dhaqdhaqaaq kasta oo ku jira, oo leh tiirarka `Debit` (debit) iyo `Credit` (kredit).

Marka tiro khalad kuula muuqato, sidan ayaa lagu ogaadaa sababta: guji, oo sii guji ilaa aad dukumentiga gaaro.

## Xisaabo aanad weligaa u baahnayn inaad samayso

Xisaabaha qaarkood iskood ayay u soo baxaan marka aad astaan bilowdo isticmaalkeeda:

| Marka aad ku darto | Manager wuxuu ku daraa xisaabta |
|---|---|
| Xisaab bangi ama lacag caddaan ah | `Cash & cash equivalents` |
| Macmiil | `Accounts receivable` |
| Iibiye | `Accounts payable` |
| Shay kayd ah | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Shaqaale | `Employee clearing account` |
| Hanti joogto ah | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Xeer canshuureed | `Tax payable` |

Mid kastaa waa hal sadar oo ku yaal bayaanka booska maaliyadeed, oo isku daraya haraayo badan oo ka yaryar. `Accounts receivable` waa wadarta aad macaamiisha oo dhan ku leedahay; qaddarka macmiil kasta wuxuu ku yaal tabka `Customers`. Xisaabiyeyaashu kuwan waxay u yaqaannaan **xisaabaha kontoroolka** (control accounts). Magaca waad ka beddeli kartaa, waadna kala qaybin kartaa, laakiin ma tirtiri kartid inta astaanta la isticmaalayo. Faahfaahin dheeraad ah ka eeg [Xisaabaha kontoroolka](/accountants/control-accounts/).

Xisaabaha dakhliga iyo kharashka adiga ayaa naqshadaynaya. Eeg [Liiska xisaabaha](/accountants/chart-of-accounts/).

## Marka uusan Manager garanayn meesha uu wax dhigo

Haddii aad kaydiso sadar adigoon xisaab dooran, qaddarku wuxuu tagayaa xisaab la yiraahdo `Suspense`. Waxay ku soo baxdaa tabka `Summary` oo keliya marka ay wax ku jiraan. U qaado liis hawlo qabyo ah: guji haraaga, fur dhaqdhaqaaq kasta oo dooro xisaabta saxda ah. Buugaag dhammaystiran ma laha haraa `Suspense` ah. Eeg [Xisaabta ku meel gaarka ah](/accountants/suspense/).

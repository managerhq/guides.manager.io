---
title: "Soo gelinta bayaannada bangiga"
description: "Ka soo degso bangigaaga fayl bayaan ah, soo geli Manager, oo sadarrada u beddel rasiidyo iyo lacag-bixinno la kala saaray."
---
Halkii aad rasiid kasta iyo lacag-bixin kasta gacanta ku qori lahayd, waxaad bangigaaga ka soo degsan kartaa fayl oo aad Manager u oggolaan kartaa inuu iyaga sameeyo. Kaddib waxaad Manager u sheegaysaa waxa mid kastaa ahaa.

## 1. Fayl ka soo degso bangigaaga

Adeegga bangiga ee internetka ka raadi "export" ama "download transactions". Haddii lagu siiyo, dooro mid ka mid ah qaababkan:

| Qaabka | Dabagalka faylka | Faallo |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Waa la isku hallayn karaa |
| QIF | `.qif` | Waa la isku hallayn karaa |
| MT940 | `.sta`, `.swi`, `.940` | Waa la isku hallayn karaa |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Waa la isku hallayn karaa |
| IIF | `.iif` | Waa la isku hallayn karaa |
| CSV | `.csv` | Wuu shaqeeyaa haddii faylku leeyahay saf cinwaanno ah. Hoos eeg |

Bayaannada PDF ah lama soo gelin karo.

### Haddii aad CSV isticmaasho

Faylka CSV waa shax fudud, bangiyaduna si kala duwan ayay kuwooda u habeeyaan. Manager wuxuu u baahan yahay:

- Saf koowaad oo ah cinwaannada tiirarka.
- Tiir taariikh ah, oo cinwaankiisu yahay tusaale ahaan ``Date`` ama ``Transaction Date``.
- Tiir tiro lacageed ah, oo cinwaankiisu yahay tusaale ahaan ``Amount``. Ama laba tiir, ``Debit`` iyo ``Credit``.
- Haddii la doono ``Description``, ``Payee`` iyo ``Reference``.

Haddii faylka bangigaagu cinwaanno kale leeyahay, ku fur barnaamij xaashi-xisaabeed (spreadsheet), cinwaannada magacyadooda beddel, oo mar kale u kaydi CSV ahaan.

Faylka CSV ma sheego in 03/04 tahay 3 Abriil ama 4 Maarso. Manager wuxuu ka soo saaraa dhammaan taariikhaha faylka ku jira. Fayl daboolaya oo keliya laba iyo tobanka maalmood ee ugu horreeya bisha waxba ma siiyo uu ku tiirsado, sidaas darteed taariikhaha hubi kaddib marka aad mid noocaas ah soo geliso. CSV isticmaal oo keliya haddii uusan bangigaagu ku siin qaababka kale midkoodna.

## 2. Soo geli

1. Fur `Bank and Cash Accounts`.
2. Guji `Import bank statement`.
3. Dooro xisaabta bangiga iyo faylka. Guji `Next`.
4. Manager wuxuu muujinayaa soo koobid: haraaga ka hor iyo ka dib, inta dhaqdhaqaaq ee la soo gelin doono, iyo inta uu u aqoonsaday kuwo hore loo soo geliyey.
5. Guji `Import`.

Waxaad sidoo kale ka bilaabi kartaa xisaabta gudaheeda: guji `Cleared balance` ee xisaabta, kaddibna `Import bank statement`. Xisaabtu markaas hore ayay u dooran tahay.

Lacagta soo gashay waxay noqotaa rasiid. Lacagta baxday waxay noqotaa lacag-bixin. Mid kasta waxaa la sameeyaa isagoo aan xisaab lahayn, sidaas darteed waa mid **aan la kala saarin**.

Mid kastaa wuxuu wataa taariikhda, faahfaahinta iyo tixraaca bayaanka ku qoran, waxaana la caddeeyaa taariikhdiisa. Cidda bixisay, ama cidda la siiyey, faaruq ayaa looga tagaa, sababtoo ah bayaanku ma sheego in magac yahay macmiil, iibiye ama midkoodna. `Paid by` ama `Payee` ku buuxi xeer bangi, ama adigoo dhaqdhaqaaqa wax ka beddelaya.

### Bayaannada is dulsaaran waa ammaan

Haddii sadar faylka ku jira uu la taariikh iyo la tiro yahay dhaqdhaqaaq la caddeeyey oo hore ugu jiray xisaabtaas bangiga, Manager wuxuu u arkaa mid hore loo soo geliyey wuuna ka boodaa. Sidaas darteed toddobaad kasta waad soo degsan kartaa "30-kii maalmood ee ugu dambeeyey" adigoon samayn kuwo labanlaabma.

Isla tijaabadaas ayaa, si dhif ah, ka boodi karta sadar aan ahayn mid labanlaabmay. Haddii laba dhaqdhaqaaq oo kala duwan oo isku tiro ah isku maalin la caddeeyey oo aad mid ka mid ah hore gacanta ugu gelisay, Manager ma kala garan karo labadooda midka ay sadarrada faylku yihiin. Hubi tirada dhaqdhaqaaqyada loo aqoonsaday kuwo hore loo soo geliyey ka hor inta aadan gujin `Import`, kaddibna `Cleared balance` barbardhig bayaanka.

### Taariikhda la xiray

Sadarrada taariikhdoodu tahay [taariikhda la xiray](/accountants/lock-date/) ama ka horreeya waa laga boodaa.

## 3. Kala saar

Soo gelin kaddib, tabka `Bank and Cash Accounts` wuxuu tirooyin ku muujinayaa `Uncategorized Receipts` iyo `Uncategorized Payments` hoostooda. Ilaa aad wax ka qabato, lacagahoodu waxay ku jiraan xisaabta `Suspense`.

Guji tiro. Manager wuxuu taxayaa dhaqdhaqaaqyada aan la kala saarin ee xisaabtaas.

Sadar kasta saddex suurtagal ayaa u jira:

| Xaaladda | Waxa la sameeyo |
|---|---|
| Xeer bangi ayaa ku habboon | Manager wuxuu muujinayaa xisaabta uu xeerku soo jeedinayo. Safka calaamadee |
| Xeerna kuma habboona, dhaqdhaqaaqa noocan ahina mar kale ayuu iman doonaa | Safka xeer ka samee. Waxaa laguugu buuxiyaa faahfaahinta sadarka. Eeg [Xeerarka bangiga](/banking/bank-rules/) |
| Mid hal mar dhaca | Dhaqdhaqaaqa ku fur `Edit` oo dooro xisaabta |

Marka aad calaamadayso safafka soo jeedimahoodu saxan yihiin, guji `Batch Update`. Manager wuxuu xisaabaha la soo jeediyey ku dhaqangeliyaa dhammaantood hal mar.

Lacag-bixinnadana sidaas oo kale u samee.

## 4. Wax ka qabo sadarrada gaarka ah

Sadarrada qaarkood ma aha dakhli ama kharash fudud.

| Sadarka bayaanka ku jira | Sida loo kala saaro |
|---|---|
| Macmiil qaansheeg bixinaya | `Accounts receivable` → macmiilka. Qaansheegta u daa si toos ah, ama adigu dooro |
| Adiga oo bixinaya qaansheegta iibiye | `Accounts payable` → iibiyaha |
| Wareejin u socota ama ka timid xisaab kale oo aad leedahay | `Inter Account Transfers`. Eeg [Wareejinta xisaabaha dhexdooda](/banking/transfers/) |
| Mushahar la bixiyey | `Employee clearing account` → shaqaalaha |
| Lacagta uu milkiiluhu la baxo ama uu ku shubo | `Capital Accounts` → milkiilaha |
| Hal dhigaal oo dhowr qaansheeg daboolaya | Rasiidka wax ka beddel oo qaansheeg kasta sadar ugu dar |

::: warning Laba jeer ha diiwaangelin
Haddii aad hore gacanta ugu gelisay rasiid lacag-bixin macmiil ah, kaddibna isla lacag-bixintaasi ku timaaddo soo gelin oo taariikh kale wadata, laba jeer ayaad haysanaysaa. Xisaab kasta, ama lacag-bixinnada gacanta ku geli ama soo gelinta ku tiirsanow. Haddii aad labadaba samayso, hubi in taariikhda la caddeeyey iyo tirada kan gacanta lagu geliyey ay la mid yihiin bayaanka, si Manager sadarka ugu aqoonsado mid hore loo soo geliyey.
:::

::: tip Soo gelintu waxay kaa badbaadisaa qorista, kama badbaadiso hubinta
Akhri waxa la soo geliyey iyo sida loo kala saaray. Xeer ayaa ku habboonaan kara dhaqdhaqaaq aadan maskaxda ku hayn markii aad qoraysay.
:::

## 5. Hubi haraaga

Kala saarista kaddib, `Cleared balance` ee xisaabta barbardhig haraaga xiritaanka ee bayaanka bangigaaga. Waa inay is le'ekaadaan. Kaddibna si rasmi ah ugu diiwaangeli [is-waafajinta bangiga](/banking/reconciliation/).

## Soo gelin ka noqo

Haddii aad soo gelisay fayl khaldan ama aad xisaab khaldan ku soo gelisay, fur `History` ee ku yaal geeska sare ee midig ee ganacsiga oo soo gelinta halkaas kaga noqo. Ama isticmaal `Batch Delete` ee tabyada `Receipts` iyo `Payments` si aad u tirtirto dhaqdhaqaaqyadii ay samaysay.

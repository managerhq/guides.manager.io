---
title: "Warbixinnada gaarka ah iyo weydiimaha horumarsan"
navTitle: "Warbixinnada gaarka ah"
description: "Ka dhis warbixintaada diiwaanka guud, ama samee muuqaalkaaga liis kasta, adigoo dooranaya tiirarka, shaandhooyinka, kala horreysiinta iyo kooxaynta."
sourceHash: "1ab2f21e90d6"
---
Marka aanay jirin warbixin diyaarsan oo su'aashaada ka jawaabaysa, Manager wuxuu leeyahay laba qalab oo kuu oggolaanaya inaad taada naqshadayso. Waxay wadaagaan isla afarta qaybood ee dhismaha:

| Qayb | Waxa ay go'aamiso |
|---|---|
| `Select` | Tiirarka la muujinayo |
| `Where` | Safafka la soo darayo |
| `Order by` | Sida loo kala horreysiinayo |
| `Group by` | Waxa wadaraha loo samaynayo |

`Select` had iyo jeer way joogtaa. Saddexda kale waa sanduuqyo calaamadin: mid calaamadee si sadarradiisa loogu daro.

| | Warbixinnada gaarka ah | Weydiimaha horumarsan |
|---|---|---|
| Waxa ay ku shaqeeyaan | Dhaqdhaqaaqyada diiwaanka guud: qoraal xisaabeed kasta oo ganacsiga ku jira | Safafka hal tab, sida qaansheegyada iibka ama macaamiisha |
| Halka laga helo | `Reports` → `Custom Reports` | Liiska hoos u furma ee ku yaal `Search` dhinaceeda, liis kasta |
| Waxa ay ku fiican yihiin | “Kharashaadka iibiye ahaan”, “iibka mashruuc iyo bil ahaan” | “Qaansheegyada aan la bixin ee ka badan 1,000”, “macaamiisha hal magaalo jooga” |

## Weydiimaha horumarsan

Weydiin horumarsan waa muuqaal liis oo la kaydiyey.

### Mid abuur

1. Fur tabka, tusaale ahaan `Sales Invoices`.
2. Fur liiska hoos u furma ee ku yaal sanduuqa `Search` dhinaciisa, kadibna guji `New Advanced Query`.
3. Sii `Name`.
4. Qaybta `Select` ka dooro tiirarka.
5. Haddii aad rabto, ku dar shuruudo, kala horreysiin iyo kooxayn.
6. Guji `Create`.

Weydiinta waxaa loo kaydiyaa tabkaas. Ka dooro isla liiskaas hoos u furma mar kasta oo aad u baahato.

### Shuruudaha

Shuruud kastaa waxay tiir barbardhigtaa qiime: waa la mid, waxaa ku jira, waa ka weyn yahay, waa madhan yahay iyo wixii la mid ah. Dhammaan shuruuduhu waa inay run noqdaan si saf loo muujiyo.

### Kooxaynta

Tiir ku kooxee si aad qiime kasta hal saf uga hesho. Tiirarka tirooyinka ah waa la isu geeyaa.

### Tusaalooyin

| Tab | Weydiin | Dejin |
|---|---|---|
| `Sales Invoices` | Kuwa waqtigoodu dhaafay, macmiil ahaan | Shuruud: `Status` waa `Overdue`. Ku kooxee `Customer`. Dooro `Customer`, `Balance due` |
| `Sales Invoices` | Qaansheegyada bishan | Shuruud: `Issue date` waxay ku jirtaa bisha. Ku kala horreysii `Issue date` |
| `Payments` | Bixinnada hal qof la siiyey | Shuruud: `Payee` waxaa ku jira magaca |
| `Inventory Items` | Shayada dib loo dalbanayo | Shuruud: `Qty to order` waa ka weyn tahay 0. Dooro `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Macaamiisha xadkooda dhaafay | Shuruud: `Available credit` waa ka yar tahay 0 |

Goobaha gaarka ah waxaa loo isticmaali karaa tiirar, shuruudo iyo kooxo ahaan. Taasi waa sababta ugu weyn ee loogu daro: eeg [Goobaha gaarka ah](/customize/custom-fields/).

Isticmaal `Copy to clipboard` si aad natiijada ugu qaaddo xaashi xisaabeed.

## Warbixinnada gaarka ah

Warbixin gaar ahi waxay weydiisaa diiwaanka guud: debit iyo kredit kasta oo uu Manager ka soo saaro dukumentiyadaada.

### Mid abuur

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Geli `Name`, muddadana ku qor `From` iyo `To`.
3. Dooro `Accounting method`.
4. Weydiinta ku dhis `Select`, haddii aad rabtana shuruudo, kala horreysiin iyo kooxayn.
5. Guji `Create`.

Sadar kasta oo `Select` ah wuxuu noqdaa tiir. Haddii magaca goobtu dheer yahay, cinwaan ka gaaban ugu qor `Alias`. Marka `Group by` calaamadsan tahay waxaad sidoo kale calaamadayn kartaa `Groups to collapse`, taas oo koox kasta u muujisa hal sadar oo wadar ah.

### Waxa aad weydiin karto

Qoraal kasta oo diiwaanka guud ku jira wuxuu yaqaan taariikhdiisa, xisaabtiisa, lacagtiisa, dukumentiga uu ka yimid, iyo meesha ay khusayso macmiilka, iibiyaha, shayga kaydka, mashruuca, qaybta iyo xeerka canshuurta. Sidaas darteed waxaad weydiin kartaa waxyaabo ay ka mid yihiin:

| Su'aal | Ku kooxee | Shuruud |
|---|---|---|
| Kharashaadka iibiye ahaan | Iibiye | Xisaabtu waxay ku jirtaa kooxahaaga kharashaadka |
| Iibka mashruuc ahaan | Mashruuc | Xisaabtu waa xisaabtaada iibka |
| Kharashka qayb iyo xisaab ahaan | Qayb, xisaab | – |

Ku bilow xulasho yar iyo muddo gaaban, eeg natiijada, kadibna sii hagaaji.

Laba arrimood ayaa dadka ku khalda:

- **Safafku waa qoraallo xisaabeed, ma aha dukumentiyo.** Hal qaansheeg iib oo shay kayd ah leh waxay wax ku qortaa deymaha kuu maqan, iibka, canshuurta, kaydka iyo kharashka iibka, sidaas darteed shuruud la'aan dhowr jeer ayay soo muuqataa. Ku dar shuruud `Where` ah oo xisaabta ku saabsan si aad u reebto qoraallada aad rabto.
- **Shuruudaha waxaa isku xira “iyo”.** Qoraal waa inuu mid walba ka gudbo. “Ama” ma jirto: si aad u hesho “kan ama kaas”, ka saar wax kasta oo kale.

Si aad warbixin nooc kale uga samayso, ku fur `View`, guji `Clone`, kadibna beddel nuqulka.

## Goorma la isticmaalaa midkee

| Waxaad rabtaa | Isticmaal |
|---|---|
| Tiirar kale oo liis lagu muujiyo | `Edit columns`: eeg [Liisaska iyo qalabka wadareed](/customize/lists-and-bulk-tools/) |
| Liis dukumentiyo ah oo la shaandheeyey ama la isu geeyey | Weydiin horumarsan |
| Wadaraha dhaqdhaqaaqa xisaabaha oo cabbir uun loo kala qaybiyey | Warbixin gaar ah |
| Bayaannada caadiga ah | [Dhammaan warbixinnada](/reports/all-reports/) |

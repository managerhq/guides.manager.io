---
title: "Qiimaynta iibka iyo amarrada iibka"
navTitle: "Qiimaynta iyo amarrada"
description: "Dir qiimayn, u beddel amar, kaddibna qaansheeg. Waxa dukumenti kasta loogu talagalay iyo waxa xaaladdiisu ka dhigan tahay."
sourceHash: "543675053929"
---
Qiimaynta iyo amarradu waxay ka horreeyaan qaansheegta. Midkoodna ma saameeyo xisaabaadkaaga: waxay diiwaangeliyaan ujeeddooyin, ee ma diiwaangeliyaan iib.

| Dukumenti | Wuxuu leeyahay | Ma saameeyaa xisaabaadka | Ma saameeyaa tirada kaydka |
|---|---|---|---|
| Qiimaynta iibka | “Intan ayay ku kacaysaa” | Maya | Maya |
| Amarka iibka | “Macmiilku wuu oggolaaday inuu iibsado” | Maya | Kayd ayuu u xajiyaa |
| Qaansheegta iibka | “Macmiilka wax baan ku leenahay” | Haa | Haa |
| Qoraalka dhiibista | “Alaabta waa la dhiibay” | Maya | Haa |

Isticmaal oo keliya kuwa aad u baahan tahay. Ganacsiyo badan ayaa toos u aada qaansheegta.

## Silsiladda

Dukumenti kasta waxaa loo beddeli karaa kan ku xiga iyadoo la adeegsanayo `Copy to` oo ku yaal shaashaddiisa muuqaalka. Manager wuxuu nuqulayaa macmiilka iyo sadarrada, dukumentiga cusubna wuxuu ku xiraa kii hore.

1. Samee qiimayn. Dir.
2. Macmiilku wuu aqbalayaa: fur qiimaynta, `Copy to` → `New Sales Order`.
3. Waxaad diyaar u tahay inaad biil u dirto: fur amarka, `Copy to` → `New Sales Invoice`.
4. Alaabta waad diraysaa: fur qaansheegta ama amarka, `Copy to` → `New Delivery Note`.

Taariikhaha iyo lambarrada tixraaca lama nuqulo, sidaas darteed dukumenti kastaa wuxuu helaa kuwiisa. Tallaabooyin waad ka boodi kartaa sidoo kale: qiimayn toos ayaa loogu nuquli karaa qaansheeg.

## Qiimaynta iibka

Shid `Sales Quotes`. Guji `New Sales Quote`.

Foomku wuxuu u eg yahay kan qaansheegta, marka laga reebo kala duwanaanshahan:

| Goob | Macnaha |
|---|---|
| `Valid for` … `Days` | Inta uu dalabku taagan yahay. Intaas ka dib qiimayntu waxay u muuqataa mid waqtigeedu dhammaaday |
| `Cancelled` | Calaamadee si aad u muujiso qiimayn uu macmiilku diiday ama aad adigu ka noqotay |
| `Hide total amount` | Qiimaynta taxda qiimaha halkii cutub iyada oo aan lahayn wadar guud |

Adeegsiyo ka baxsan dalab qiimo oo caadi ah:

- **Qiimayn loo sameeyo qof aan weli macmiil ahayn**. `Customer` ka dhaaf iyadoo madhan, magaca iyo cinwaankana ku qor `Billing address`. Meeshii caadiga ahayd ayaa lagu daabacaa. Haddii qiimayntu ganacsi isu beddesho, markaas macmiilka samee. Ilaa aad taas samayso, magaca lama raaciyo marka aad qiimaynta u nuqulayso amar ama qaansheeg.
- **Ikhtiyaarro la kala dooranayo**. Ikhtiyaar kasta ku qor sadar u gaar ah oo calaamadee `Hide total amount`, si aanay qiimayntu isugu geyn beddelaadyo uu macmiilku mid keliya ka dooran doono.
- **Qaansheeg pro forma ah, soo jeedin ama liis qiimo**. Calaamadee `Custom title` oo qor magaca uu dukumentigu qaadanayo.
- **Qiimayaal la cusboonaysiiyay oo amar soo noqnoqda loogu talagalay**. Fur qaansheegtii hore, kaddibna `Copy to` → `New Sales Quote`.

### Xaaladda qiimaynta

Manager ayaa xaaladda xisaabiya. Adigu ma dejisid.

| Xaaladda | Goorta |
|---|---|
| `Active` | Qiimayntu way furan tahay, weli muddadeedii ansaxnimada ayayna ku jirtaa |
| `Accepted` | Amar iib ama qaansheeg iib ayaa laga sameeyay |
| `Expired` | Muddada ansaxnimadu way dhaaftay iyada oo aan amar iyo qaansheeg midna la samayn |
| `Cancelled` | Waxaad calaamadeysay `Cancelled` |

Qiimayntu waxay `Accepted` ku noqotaa oo keliya xiriirka ay la leedahay amar ama qaansheeg. `Copy to` ayaa xiriirkaas abuura. Haddii aad amarka ama qaansheegta adigu qorto, qiimaynta ka dooro goobteeda `Sales Quote`.

Qiimaynta `Active` iyo `Expired` ah waa kuwa go'aan sugaya. Liiska ka dhig mid run sheegaya: marka macmiil maya yiraahdo, calaamadee `Cancelled` halkii aad qiimaynta ka tirtiri lahayd, si aad u hayso diiwaanka waxa aad soo bandhigtay.

## Amarrada iibka

Shid `Sales Orders`. Guji `New Sales Order`, ama ka nuqul qiimayn.

Amar iib wuxuu diiwaangeliyaa in macmiilku ballan qaaday. Wuxuu ugu faa'iido badan yahay marka muddo u dhexayso amarka iyo qaansheegta: alaab la samaynayo ama la soo iibsanayo, ama dhiibis marxalado ah.

### Tiirarka amarrada

| Tiir | Macnaha |
|---|---|
| `Order Amount` | Qiimaha amarka |
| `Invoice Amount` | Wadarta qaansheegyada ku xiran |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ama `Invoiced` |
| `Qty reserved` | Alaabta kaydka ah: waxa aan weli qaansheeg laga samayn lana dhiibin |
| `Status` | `Pending`, `Completed` ama `Cancelled` |

`Status` wuxuu kuu sheegaa in amarku weli u baahan yahay fiiro iyo in kale:

- `Pending` inta uu jiro shay kayd ah oo ku qoran oo aan qaansheeg laga samayn lana dhiibin.
- `Completed` marka shay kasta oo kayd ah oo ku qoran qaansheeg laga sameeyo ama la dhiibo, kii hor dhaca.
- `Cancelled` haddii aad calaamadeysay `Cancelled`.

Mid uun baa ku filan, sababtoo ah laga bilaabo markaas Manager wuxuu alaabta ula socdaa macmiilka, ee ma aha amarka. Alaabta qaansheeg laga sameeyay ee aan weli la dhiibin waxay ka muuqataa `Qty to deliver`. Alaabta la dhiibay ee aan weli qaansheeg laga samayn waxay ka muuqataa `Qty to invoice`. Labaduba waa tiirar ku yaal tabyada `Customers` iyo `Inventory Items`. Sidaas darteed amar ah `Completed` weli waxaa u dhiman kara dhiibis ama qaansheeg soo socota, halkaas ayaana laga eegaa. Sababaha tan ka dambeeya, eeg [Sababta ay sidan ugu shaqeyso](/inventory/quantities/#why-it-works-this-way).

Amar aan lahayn alaab kayd ah wuxuu noqdaa `Completed` marka qaansheegyada ku xiran wadartoodu gaarto `Order Amount`. Haddii amar leeyahay alaab kayd ah iyo sadarro kale labadaba, `Status` wuxuu raacaa alaabta kaydka ah oo keliya, sidaas darteed hubi `Invoice Status` sidoo kale.

Xaaladaha amarku waxba kama sheegaan bixinta: taas waxaa lagala socdaa qaansheegta.

Calaamadee `Cancelled` amarka aan sii socon doonin.

### Amarrada iyo kaydka

Amar iib oo alaab kayd ah lagu qoray wuu u xajiyaa alaabtaas. `Qty reserved` ee shaygu kor ayay u kacdaa, `Qty available` hoos ayay u dhacdaa, si aad u aragto in kaydka khaanadda saaran mar horeba la ballan qaaday. Marka aad amarka qaansheeg ka samayso ama alaabtiisa dhiibto, xajintu way furmaysaa, alaabtuna waxay u wareegtaa `Qty to deliver` ama `Qty to invoice`. Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/).

### Qaansheeg ka samaynta qayb amar ka mid ah

Amarka u nuqul qaansheeg, oo ka saar ama yaree sadarrada aadan weli biil ka dirayn. Amarku wuxuu muujinayaa `Partially Invoiced`. Inta kale hadhow ku celi. Qaansheeg kastaa waa inay haysataa xiriirkeeda amarka: goobta `Sales Order` ee qaansheegta.

`Invoice Status` wuxuu isbarbardhigaa lacagaha, ee ma isbarbardhigo sadarrada. Amarku wuxuu noqdaa `Invoiced` marka qaansheegyada ku xiran wadartoodu ugu yaraan gaarto `Order Amount`. Haddii aad ugu dambayn qaansheeg ka yar intii amarku sheegay samayso, tusaale ahaan ka dib isbeddel qiimo, amarku wuxuu ahaanayaa `Partially Invoiced` ilaa aad amarka tafatirto si uu ula mid noqdo. Qaansheeg eber laga qoray oo aan amarka ku xirnayn haba yaraatee lama tiriyo.

### Dhiibista marxalado ah

Amarka u nuqul qoraal-dhiibis oo ah waxa aad hadda diraysid. Hadhow qoraal-dhiibis kasta u nuqul qaansheeg, ama dhammaadka amarka oo dhan hal mar qaansheeg ka samee. Ilaa markaas, waxa aad dhiibtay waxay ka muuqdaan `Qty to invoice` ee macmiilka.

## Talooyin

- Qiimaynta, amarrada iyo qaansheegyada mid walba sii taxane lambarro oo u gaar ah. Tab kasta ka shid `Automatic reference` gudaha `Form Defaults`.
- Qiimayn aad rabto inaad dib u eegto: guji `Clone`, beddel nuqulka, oo tii asalka ahayd ka calaamadee `Cancelled`.
- Qiimaynta iyo amarradu way soo noqnoqon karaan. Eeg [Dhaqdhaqaaqyada soo noqnoqda](/customize/recurring-transactions/).

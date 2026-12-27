---
title: "Qiimaynta iibsashada, amarrada iyo warqadaha alaab-helidda"
navTitle: "Amarrada iyo alaab-helidda"
description: "Weydii iibiyeyaasha qiimaha, dir amarro, oo diiwaangeli alaabta soo gaaray adigoo ka soocaya qaansheegta."
sourceHash: "5aa6aea78fda"
---
Saddexdan dukumenti waxay ku wareegsan yihiin qaansheegta iibsashada. Midkoodna xisaabahaaga waxba kama beddelo.

| Dukumenti | Wuxuu leeyahay | Xisaabaha ma saameeyaa | Tirada kaydka ma saameeyaa |
|---|---|---|---|
| Qiimaynta iibsashada | “Kani imisa ayuu ku kici lahaa?” ama “Kan ayuu iibiyuhu soo bandhigay” | Maya | Maya |
| Amarka iibsashada | “Kan ayaannu dalbanaynaa” | Maya | `Qty on order` |
| Qaansheegta iibsashada | “Iibiyaha ayaa wax nagu leh” | Haa | Haa |
| Warqadda alaab-helidda | “Alaabtii way soo gaaray” | Maya | Haa |

Isticmaal oo keliya waxa aad u baahan tahay. Ganacsi wax isla goobta ka soo iibsada midkoodna uma baahna.

## Silsiladda

Mid kasta waxaa loogu koobiyeyn karaa kan xiga adigoo isticmaalaya `Copy to`:

1. Qiimaynta iibsashada → `New Purchase Order`
2. Amarka iibsashada → `New Goods Receipt` marka alaabtu timaaddo
3. Amarka iibsashada → `New Purchase Invoice` marka biilku yimaado

Dukumentiga cusubi wuxuu ku xiran yahay kii uu ka yimid.

`Copy to` wuxuu sidoo kale ka gudbaa iibka oo u gudbaa iibsashada. Haddii aad alaab soo iibsato oo keliya ka dib marka macmiil dalbado, fur qiimaynta iibka, amarka iibka ama qaansheegta iibka oo isticmaal `Copy to` → `New Purchase Order`. Sadarradu way soo gudbayaan, adiguna iibiyaha ayaad dooranaysaa. Marka sadarradu ka yimaadaan dhowr iibiye, mid kasta hal mar u koobiyee oo tirtir sadarrada aan khusayn.

## Qiimaynta iibsashada

Ku shid `Purchase Quotes`. U isticmaal diiwaangelinta waxa ay iibiyeyaashu soo bandhigaan, ama dirista codsi.

Calaamadee `Request for quotation` si aad u soo saarto dukumenti taxaya waxa aad rabto oo aan qiimo lahayn, si aad iibiyeyaasha ugu dirto.

Marka iibiyuhu kuu jawaabo, ama sax codsiga, calaamadda ka saar `Request for quotation` oo buuxi qiimayaashiisa, ama codsiga sidiisa u daa oo waxa uu soo bandhigay u geli qiimayn iibsasho oo labaad. Habka labaad labadaba diiwaan ayuu u hayaa.

| Xaalad | Goorta |
|---|---|
| `Active` | Furan |
| `Accepted` | Amar iibsasho ama qaansheeg iibsasho ayaa laga sameeyey |
| `Cancelled` | Waxaad calaamadaysay `Cancelled` |

## Amarrada iibsashada

Ku shid `Purchase Orders`. Guji `New Purchase Order`, geli iibiyaha iyo sadarrada, kaddibna iibiyaha ugu dir `Email`, `PDF` ama `Print`.

| Tiir | Macnaha |
|---|---|
| `Order Amount` | Qiimaha amarka |
| `Invoice Amount` | Wadarta qaansheegyada iibsashada ee ku xiran |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ama `Invoiced` |
| `Qty on order` | Shayada kaydka: waxa aan weli qaansheeg laga soo saarin lana helin |
| `Status` | `Pending`, `Completed` ama `Cancelled` |

Amar iibsasho oo shayo kayd ah wuxuu shayadaas u kordhiyaa `Qty on order`, taas oo kuu sheegaysa in kayd soo socdo ka hor inta aadan si khalad ah mar kale u dalban.

`Status` wuxuu kuu sheegaa in amarku weli u baahan yahay fiiro iyo in kale:

- `Pending` inta uu jiro shay kayd ah oo ku qoran oo aan qaansheeg laga soo saarin lana helin.
- `Completed` marka shay kasta oo kayd ah oo ku qoran qaansheeg laga soo saaro ama la helo, kii hor dhaca.
- `Cancelled` haddii aad calaamadeysay `Cancelled`.

Mid uun baa ku filan, sababtoo ah laga bilaabo markaas Manager wuxuu alaabta ula socdaa iibiyaha, ee ma aha amarka. Alaabta qaansheeg laga soo saaray ee aan weli la helin waxay ka muuqataa `Qty to receive`. Alaabta la helay ee aan weli qaansheeg laga soo saarin waxay ka muuqataa `Qty awaiting invoice`. Labaduba waa tiirar ku yaal tabyada `Suppliers` iyo `Inventory Items`. Sidaas darteed amar ah `Completed` weli waxaa u dhiman kara alaab ama qaansheeg soo socota, halkaas ayaana laga eegaa. Sababaha tan ka dambeeya, eeg [Sababta ay sidan ugu shaqeyso](/inventory/quantities/#why-it-works-this-way).

Amar aan lahayn shayo kayd ah wuxuu noqdaa `Completed` marka qaansheegyada ku xiran wadartoodu gaarto `Order Amount`. Haddii amar leeyahay shayo kayd ah iyo sadarro kale labadaba, `Status` wuxuu raacaa shayada kaydka oo keliya, sidaas darteed hubi `Invoice Status` sidoo kale.

Sadarrada amarka iibsashadu waxay qaadi karaan `Project`. Tabka [Mashaariicda](/accountants/divisions-and-projects/) wuxuu amarrada iibsashada ee aan weli qaansheeg laga soo saarin u tusaa sidii kharashaad la isku xiray.

Calaamadee `Cancelled` amar aan la fulin doonin.

## Warqadaha alaab-helidda

Warqadda alaab-helidda waxay diiwaangelisaa in alaabtu dhab ahaan soo gaaray. Waxay leedahay tirooyin, qiimase ma leh.

### Ma u baahanahay warqadaha alaab-helidda?

| Xaaladdaada | Ma isticmaashaa warqadaha alaab-helidda? |
|---|---|
| Kayd ma haysid | Maya |
| Alaabta iyo qaansheegtu way wada yimaadaan, ama waqti isku dhow | Maya. Calaamadee `Also acts as goods receipt` qaansheegyada iibsashada |
| Alaabtu waxay timaaddaa qaansheegta ka hor ama ka dib, waxaadna u baahan tahay inaad ogaato waxa aan soo gaarin | Haa |
| Waxaad leedahay dhowr goobood, waxaadna u baahan tahay inaad diiwaangeliso halka alaabtu tagtay | Haa |

::: warning Haddii aad iibsato shayo kayd ah, labada mid dooro
Qaansheeg iibsasho oo shayo kayd ah alaabta waxay Manager gudihiisa ka dhigtaa taada, laakiin khaanaddaada ma saarto. Waxay ku sugaysaa `Qty to receive` ilaa warqad alaab-helid la geliyo, ama qaansheegta laga calaamadeeyo `Also acts as goods receipt`.

Haddii aadan rabin warqadaha alaab-helidda, calaamadee `Also acts as goods receipt` gudaha `Form Defaults` ee qaansheegyada iibsashada.
:::

### Samee warqad alaab-helid

Ku shid `Goods Receipts`. Ka koobiyee amarka iibsashada ama qaansheegta, ama guji `New Goods Receipt`.

| Goob | Waxa la geliyo |
|---|---|
| `Date` | Goorta alaabtu soo gaaray |
| `Reference` | Lambarkaaga, ama lambarka warqadda keenista ee iibiyaha |
| `From` | Iibiyaha |
| `To` | Goobta kaydka ee alaabtu gashay |
| Xiriiryada amarka iyo qaansheegta | Amarka iibsashada iyo qaansheegta iibsashada |
| Sadarrada | `Item`, `Qty` |

Waxay kordhisaa `Qty on hand`. Haddii iibiyuhu alaabta horeba qaansheeg uga soo saaray, waxay yaraysaa `Qty to receive`. Haddii kale, waxay kordhisaa `Qty awaiting invoice`, taas oo mar kale yaraata marka aad geliso qaansheegta iibsashada. Eeg [Tirooyinka uu Manager la socdo](/inventory/quantities/).

## Keenis dhiman

Iibiyuhu wuxuu soo diray 80 ka mid ah 100 la dalbaday.

1. Warqad alaab-helid oo ah 80. `Qty on hand` waxay korodhay 80, `Qty awaiting invoice` waxay muujinaysaa 80 ilaa qaansheegta la geliyo.
2. Haddii uu 100-ka oo dhan qaansheeg ka soo saaro, `Qty to receive` waxay muujinaysaa 20 ilaa inta hadhay ka timaaddo.
3. Haddii uu 80 oo keliya qaansheeg ka soo saaro, amarku wuxuu muujinayaa `Partially Invoiced`, `Qty on order`-na waxay muujinaysaa 20.

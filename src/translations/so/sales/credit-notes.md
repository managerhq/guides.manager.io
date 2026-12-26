---
title: "Warqadaha kredit iyo lacag-celinta"
description: "Yaree waxa aad macmiil ku leedahay marka alaab la soo celiyo, khalad dhaco ama qiimo-dhimis la bixiyo, lacagna u celi."
---
Warqad kredit waa lidka qaansheegta. Waxay yaraysaa inta aad macmiilka ku leedahay, dakhligaagana isla inta le'eg ayay ka dhimtaa. Isticmaal marka:

- macmiilku alaab soo celiyo,
- aad lacag ka badan ka qaadday,
- aad qiimo-dhimis ku heshiisaan ka dib qaansheegta, ama
- qaansheeg aan ahayn in la soo saaro la soo saaray, macmiilkuna uu hore u helay.

`Credit Notes` ka shid `Customize`.

## Samee warqad kredit

Habka ugu dhaqsaha badan waa inaad ka bilowdo qaansheegta: fur, `Copy to` → `New Credit Note`. Manager wuxuu nuqulayaa macmiilka iyo xariiqyada, warqadda kreditna wuxuu ku xiraa qaansheegta. Ka saar xariiqyada aan kredit laga bixinayn, oo hagaaji tirooyinka ama qiimayaasha.

Ama guji `New Credit Note` oo ku yaal tabka `Credit Notes`.

| Goob | Waxa la geliyo |
|---|---|
| `Issue date` | Taariikhda kredit-ka |
| `Reference` | Lambarka warqadda kredit |
| `Customer` | Cidda kredit-ka la siinayo |
| `Sales Invoice` | Qaansheegta ay la xiriirto. Ha ku tago `Automatic` si Manager uu kredit-ka ugu dabaqo qaansheegyada ugu da'da weyn ee macmiilka |
| Xariiqyada | Waxa kredit laga bixinayo: isla shayga ama xisaabta, tirada iyo qiimaha ku qornaa qaansheegta |
| `Amounts are tax inclusive` | Sida qaansheegta oo kale |
| `Also acts as delivery note` | Alaabta kaydka ee la soo celiyay: alaabtu waxay kaydka ku soo noqotaa warqaddan kredit |

Tirooyinka iyo lacagaha u geli sidii tirooyin togan. Warqad kredit mar horeba waxay ka dhigan tahay “laga jar”.

::: tip Qiimo-dhimis aan waxba la soo celinayn
Haddii aad lacag ka dhimayso shay kayd ah, macmiilkuna alaabta haysanayo, xariiqdaas ka dhaaf `Qty` iyadoo madhan, oo lacagta dhimista ku qor `Unit price`. Tiro la'aan, warqadda kredit waxay yaraysaa dakhliga, kaydkana waxba kama beddesho.
:::

Haddii aad isticmaasho qoraallo dhiibis oo aadan calaamadeyn `Also acts as delivery note`, alaabta soo noqonaysa ku diiwaangeli [qoraal-dhiibis](/sales/delivery-notes/) leh `Qty` taban.

## Waxa ay samayso

Warqad kredit oo ah 200 lagu daray 10% canshuur:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Iibinta | 200.00 | |
| Canshuur la bixi karo | 20.00 | |
| Deyn Kaa Maqan (macmiilka) | | 220.00 |

- Haddii qaansheegta aan la bixin, haraageeda la bixinayo wuxuu hoos u dhacayaa 220.
- Haddii qaansheegta hore loo bixiyay, macmiilku hadda wuxuu xisaabtiisa ku leeyahay kredit dhan 220. Xaaladdiisu waxay noqonaysaa `Overpaid`.

Alaabta kaydka, alaabta la soo celiyay waxay ku soo noqotaa `Inventory on hand`, kharashka iibkana dib ayaa loo rogaa.

## Lacagta celi

Haddii macmiilku kredit leeyahay oo uu rabo in lacagta loo celiyo halkii uu mar dambe u hayn lahaa, diiwaangeli lacag-bixin:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, oo dooro macmiilka.
3. Xariiqda: `Account` `Accounts receivable`, kaddibna macmiilka. Lacagta: inta la celinayo.
4. `Create`.

Haraaga macmiilku wuxuu ku noqonayaa eber. Lacagta u geli sidii tiro togan. Haddii lacag-celintu hal qaansheeg leedahay, ka dooro `Invoice`; haddii kale ku dhaaf `Automatic`.

::: warning Lacag-bixintu lacag keliya ayay dhaqaajisaa
Lacag-celin loo bixiyay `Accounts receivable` ma yarayso dakhligaaga iyo canshuurtaada, alaabna kaydka kuma celiso. Taas waxaa sameeya warqadda kredit. Haddii macmiilka lacag loo celinayo sababtoo ah alaab uu soo celiyay ama lacag dheeraad ah oo laga qaaday, marka hore soo saar warqadda kredit, kaddibna bixi kredit-ka ay abuurto.
:::

## Lacag-celinta iib kaash ah

Iib lagu diiwaangeliyay rasiid oo aan qaansheeg lahayn weligiis ma marin `Accounts receivable`, sidaas darteed warqad kredit ma hayso wax ay yarayso. Iibka u rog sidii loo diiwaangeliyay: rasiid, adigoo isticmaalaya tirooyin taban.

1. Fur rasiidkii asalka ahaa oo guji `Clone`, ama bilow `New Receipt`.
2. Hal xariiq u hay shay kasta oo lacagtiisa la celinayo, isla `Item` ama `Account` iyo isla `Tax Code` ee iibka.
3. `Qty` ka dhig taban alaabta soo noqonaysa. Haddii aanu jirin tiirka `Qty`, calaamadee `Column` → `Qty`. Lacag la dhimayo iyadoo aan waxba la soo celin, `Qty` ka dhaaf iyadoo madhan, lacagtana u geli sidii tiro taban.
4. `Create`. Rasiidku wuxuu leeyahay wadar taban: lacagtu xisaabta bangiga way ka baxaysaa, dakhliga iyo canshuurtuna hoos ayay u dhacayaan.

::: warning Iibka alaabta lacag-bixin ha ugu celin lacagtiisa
Lacag-bixin dhexdeeda, shay kayd ahi wuxuu ka dhigan yahay inaad iibsanayso. Lacag-celin sidaas loo geliyay waxaa loola dhaqmaa sidii iibsi: ma roggo iibka iyo kharashkiisa midna, wuxuuna beddelaa celceliska kharashka shayga. Rasiid leh tiro taban waxaa loola dhaqmaa sidii iib la rogay. Alaabtu waxay ku noqotaa `Inventory on hand`, kharashka iibkana dib ayaa loo qaataa.
:::

Haddii iibsadaha kaashka ahi sidoo kale macmiil ahaan u diiwaangashan yahay, oo uu ka doorbidayo in kredit xisaabtiisa loogu hayo halkii lacagta loo celin lahaa, waxaad taas beddelkeeda soo saari kartaa warqad kredit.

## Midkee la isticmaalaa

| Xaaladda | Sidan yeel |
|---|---|
| Qaansheegtu khalad bay leedahay, weli lama dirin | Tafatir qaansheegta |
| Qaansheegta waa la diray, qayb ka mid ahna waa in la rogo | Warqad kredit oo qaybtaas ah |
| Qaansheegta waa la diray, dhammaanteedna way khaldan tahay | Warqad kredit oo lacagta oo dhan ah, kaddibna qaansheeg cusub oo sax ah |
| Iib kaash ah oo aan qaansheeg lahayn ayaa lacagtiisa la celinayaa | Rasiid taban. Eeg [Lacag-celinta iib kaash ah](#refunding-a-cash-sale) |
| Macmiilku si kama' ah ayuu lacag ka badan u bixiyay | Warqad kredit looma baahna. Lacagta dheeraadka ahi mar horeba waa kredit. Ku celi lacag-bixin, ama u daa qaansheegta xigta |
| Macmiil aan weligiis bixin doonin | Warqad kredit haddii xeerarkaaga canshuurtu kuu oggol yihiin inaad canshuurta dib u soo ceshato; haddii kale [diiwaangelin joornaal](/accountants/journal-entries/) oo deyn xun ah |

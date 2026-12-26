---
title: "Waqtiga la xisaabin karo iyo kharashaadka la xisaabin karo"
navTitle: "Waqtiga iyo kharashaadka la xisaabin karo"
description: "Saacadaha aad shaqaysay iyo kharashaadka aad macmiil u bixisay diiwaangeli markay dhacaanba, hadhowna hal tallaabo qaansheeg kaga samee."
---
Haddii aad saacad ku xisaabto, ama aad macmiil kharashaad u bixiso oo aad hadhow ka qaaddo, waxaad u baahan tahay meel aad lacagahaas ku ururiso ilaa aad qaansheeg samayso. Manager mid walba meel ayuu u leeyahay.

## Waqtiga la xisaabin karo

### Deji

`Billable Time` ka shid `Customize`. Haddii macmiil leeyahay qiime saacadeed oo caadi ah, ku geli macmiilka, gudaha `Autofill` → `Billable Time` → `Hourly rate`.

### Diiwaangeli waqti

Fur `Billable Time` oo guji `New Billable Time`.

| Goob | Waxa la geliyo |
|---|---|
| `Date` | Maalinta shaqada la qabtay |
| `Customer` | Cidda loo qabtay |
| `Description` | Waxa la qabtay. Tani waxay noqonaysaa qoraalka xariiqda qaansheegta |
| `Hourly rate` | Waxaa laga soo buuxiyaa macmiilka |
| `Hours`, `Minutes` | Waqtiga la qaatay |
| `Status` | Waxay ku bilaabataa `Uninvoiced`. Iska daa: qaansheeg-samaynta ayaa kuu beddesha |

Waqtiga la xisaabin karo waa diiwaan shaqo lacag laga qaadayo. Ma aha saacad shaqo-xaadiris: ma laha waqti bilow iyo waqti dhammaad, waraaqaha mushaharkana waxba kuma shubo.

Si aad u diiwaangeliso cidda shaqada qabatay ama nooca shaqada ay ahayd, waqtiga la xisaabin karo ku dar [goobo gaar ah](/customize/custom-fields/), tusaale ahaan magaca shaqaale ama liis noocyo adeeg ah. Waxay tabka ugu muuqan karaan sidii tiirar, halkaas oo aad ku raadin karto kuna kala sooci karto.

### Qaansheeg ka samee

1. Fur tabka `Customers`. Tiirka `Uninvoiced` wuxuu macmiil kasta ka tusaa qiimaha waqtiga aan weli biil laga dirin.
2. Guji lacagta. Manager wuxuu taxayaa qoraallada.
3. Calaamadee kuwa biil laga dirayo oo guji `New Sales Invoice`.

Manager wuxuu samaynayaa qaansheeg leh xariiq qoraal kasta u gaar ah, qoraalladaasna wuxuu u beddelayaa `Invoiced`. Qoraal kasta hadda wuxuu muujinayaa qaansheegta uu ku baxay.

Qaansheegtu waa qaansheeg caadi ah. Guji `Edit` si aad xariiqyo kale ugu darto, qiime u beddesho ama qiimo-dhimis u bixiso ka hor inta aadan dirin. Ka bilow liiska `Uninvoiced`, xariiqyada kalena ka dib ku dar: qaansheegta ma laha badhan waqtiga lagu soo jiido.

### Lacag ka yar intaad diiwaangelisay oo aad ka qaaddo

| Goorta | Waxa la sameeyo |
|---|---|
| Ka hor qaansheegta, weligaa biil ka diri maysid | Tafatir qoraalka oo `Status` ka dhig `Written-off` |
| Ka hor qaansheegta, qayb ka mid ah ayaad biil ka diri doontaa | Tafatir qoraalka oo yaree waqtiga ama qiimaha saacadda |
| Inta aad qaansheegta samaynayso | Tafatir qaansheegta cusub oo qiimaha hoos u dhig, ama xariiqda ku qor `Discount` |
| Ka dib qaansheegta | [Warqad kredit](/sales/credit-notes/) leh xariiq ku socota `Billable time - invoiced`, iyadoo qaansheegta la doortay. Haddii macmiilku si fudud u bixin kari waayo, taas beddelkeeda deynta tirtir: eeg [Diiwaangelinta joornaalka](/accountants/journal-entries/) |

### Xaaladaha

| Xaaladda | Macnaha |
|---|---|
| `Uninvoiced` | Waa la diiwaangeliyay, wuxuuna sugayaa in biil laga diro |
| `Invoiced` | Wuxuu ku jiraa qaansheeg iib |
| `Written-off` | Biil lagama diri doono. Tafatir qoraalka, deji xaaladda iyo taariikhda aad ka quusatay |

### Waxa uu ku sameeyo xisaabaadkaaga

::: accountant
Waqtiga la xisaabin karo waxaa loo aqoonsadaa dakhli marka shaqada la qabto, ee ma aha marka qaansheeg laga sameeyo.

Marka qoraal dhan 300 la diiwaangeliyo:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Waqtiga la bixin karo (hanti) | 300.00 | |
| Waqti la bixin karo - dhaqan (dakhli) | | 300.00 |

Marka qaansheeg laga sameeyo, diiwaangelintaas waxaa la rogaa taariikhda qaansheegta, xariiqda qaansheegtuna kredit ayay u dhigtaa `Billable time - invoiced`:

| Xisaab | Debit | Kredit |
|---|--:|--:|
| Deyn Kaa Maqan | 300.00 | |
| Waqtiga la xisaabtami karo - la xisaabtay (dakhli) | | 300.00 |
| Waqti la bixin karo - dhaqan (dakhli) | 300.00 | |
| Waqtiga la bixin karo (hanti) | | 300.00 |

Dakhliga saafiga ah ee labada tallaabo waa 300, oo la aqoonsaday markii shaqada la qabtay. `Billable time` ee ku jira bayaanka booska maaliyadeed waa shaqadaada socota ee aan weli biil laga dirin. Tirtiristu waxay roggaa diiwaangelinta koowaad taariikhda tirtirista.

Haddii aad qiimaha ka beddesho qaansheegta, waxaa isbeddela oo keliya xariiqda `Billable time - invoiced`. Rogiddu mar walba waa 300-kii la diiwaangeliyay. Waqtiga qaansheeg kaga samee 250, dakhliguna wuxuu ku dhammaanayaa 250: 300-kii hore loo aqoonsaday, laga jaray 300 la rogay, lagu daray 250 qaansheeg laga sameeyay.
:::

Si fudud haddii loo dhigo: waqtiga aan biil laga dirin wuxuu tabkaaga `Summary` uga muuqdaa hanti, mar horena dakhli ayaa loo tiriyaa.

`Reports` → `Billable Time Summary` wuxuu bixiyaa wadarro macmiil kasta u gaar ah.

## Kharashaadka la xisaabin karo

Kharash la xisaabin karo waa kharash aad macmiil u bixiso oo aad dib uga qaadi doonto: dirid alaab, khidmad diiwaangelin, qalabka shaqadiisa.

### Deji

Tag `Settings` → `Billable Expenses` oo calaamadee `Enabled`. Manager wuxuu ku darayaa xisaabta `Billable expenses`.

### Mid diiwaangeli

Marka aad kharashka u diiwaangelinayso lacag-bixin, qaansheeg iibsasho ama dalab kharashaad, xariiqda ka dooro `Billable expenses` xisaab ahaan, kaddibna dooro `Customer`.

Kharashku hadda ma aha kharash adiga kuu gaar ah. Wuxuu ku jiraa bayaanka booska maaliyadeed isagoo ah wax la soo ceshanayo.

Sidaas oo kale ayaad ku samayn kartaa xariiq diiwaangelin joornaal ah. [Warqad debit](/purchases/debit-notes/) ka timid iibiyaha oo ku saabsan kharash aad ka dhigtay mid la xisaabin karo, iyaduna waxay aadaysaa `Billable expenses` iyo isla macmiilkaas. Waxay u muuqataa lacag taban oo macmiilka loo gudbinayo.

::: note Canshuurta kharashka
- **Canshuur aad dib u soo ceshan karto** (VAT ama GST ee iibsashadaada): xeerka canshuurta ku isticmaal xariiqda iibsashada sida caadiga ah. Canshuurtu waxay aadaysaa xisaabtaada canshuurta, kharashka saafiga ah oo keliya ayaana noqonaya mid la xisaabin karo.
- **Canshuur aadan dib u soo ceshan karin**: ha isticmaalin xeer canshuur, qiimaha oo dhanna geli. Canshuurtu waa qayb ka mid ah kharashka aad macmiilka u gudbinayso.
:::

### Qaansheeg ka samee

Wuxuu ka soo muuqdaa isla tiirka `Uninvoiced` ee tabka `Customers`, isagoo la socda waqtiga la xisaabin karo. Guji lacagta, calaamadee kharashaadka, oo guji `New Sales Invoice`.

::: accountant
Marka qaansheegta la samaynayo, xariiqda qaansheegtu kredit ayay u dhigtaa `Billable expenses - invoiced` (dakhli), kharashkii asalka ahaana wuxuu ka baxaa hantida `Billable expenses` wuxuuna u wareegaa `Billable expenses - cost` (kharash). Bayaanka faa'iidada iyo khasaaruhu wuxuu markaas dib-u-ka-qaadista iyo kharashkeeda ku muujiyaa xariiqyo kala gooni ah.
:::

Haddii liiska ay ku jirto lacag taban oo ka timid warqad debit, la calaamadee kharashka ay la xiriirto. Haddii kale waxaad macmiilka ka qaadaysaa kharashka oo dhan, kredit-ka iibiyahana adiga ayaa haysanaya.

### Kordhinta iyo dhimista qiimaha

Xariiqda qaansheegtu waxay ku bilaabataa kharashka. Qiimaha ka beddel qaansheegta haddii aad faa'iido ku darayso ama aad go'aansato inaad qayb kharashka ka mid ah adigu qaadato. Waxaa isbeddela oo keliya lacagta aadaysa `Billable expenses - invoiced`. Lacagta u wareegaysa `Billable expenses - cost` mar walba waa intii aad bixisay, sidaas darteed farqiga u dhexeeya labada xisaabood waa faa'iidadaada ama khasaarahaaga dib-u-ka-qaadista.

::: example
Waxaad 350 ku bixisay qalab macmiil loo iibiyay, waxaadna qaansheeg kaga samaysay 400. `Billable expenses - invoiced` wuxuu muujinayaa 400, `Billable expenses - cost` wuxuu muujinayaa 350, faa'iidaduna waa 50.
:::

### Kharash aadan soo ceshan doonin

| Goorta | Waxa la sameeyo |
|---|---|
| Ka hor qaansheegta | Tafatir lacag-bixinta ama qaansheegta iibsashada, oo xisaabta xariiqda ka beddel `Billable expenses` una beddel xisaab kharash oo caadi ah. Wuxuu noqonayaa kharashkaaga |
| Inta aad qaansheegta samaynayso | Qiimaha hoos u dhig, ama xariiqda qaansheegta ku qor `Discount`. Qiimo-dhimis 100% ah kharashka oo dhan ayay cafisaa |
| Ka dib qaansheegta | [Warqad kredit](/sales/credit-notes/) leh xariiq ku socota `Billable expenses - invoiced`. Tani waxay yaraysaa waxa aad macmiilka ku leedahay, kharashkana sidiisii ayay u daysaa. Warqad kredit kama dooran kartid `Billable expenses` lafteeda |

### Kharash gacanta lagu geliyo qaansheeg

Liiska `Uninvoiced` ayaa ah jidka ammaanka ah. Haddii aad dib-u-ka-qaadista adigu ku qorto qaansheeg, xariiqda ka dooro `Billable expenses - invoiced` xisaab ahaan. Kaddibna Manager u sheeg kharashka ay leedahay:

- **Kharashka hore ayaa loo diiwaangeliyay**. Tafatir lacag-bixinta ama qaansheegta iibsashada. Xariiqda `Billable expenses`, `Invoice` ka beddel `Uninvoiced` una beddel qaansheegtaas iibka.
- **Kharashku hadhow ayuu imanayaa**. Marka aad diiwaangelinayso, dooro `Billable expenses`, macmiilka, iyo qaansheegtaas iibka gudaha `Invoice`.

::: warning
Haddii aad tan ka booddo, kharashku wuxuu ku sii jirayaa `Billable expenses` sidii in weli biil laga diri doono. Hantidaada iyo faa'iidadaada labaduba waa la buunbuuniyay ilaa aad isku xirto.
:::

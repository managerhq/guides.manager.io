---
title: "Algengar spurningar og vandamál"
navTitle: "Algengar spurningar"
description: "Stutt svör við þeim spurningum sem fólk spyr oftast, hvert með tengli á ítarlegri leiðbeiningar."
sourceHash: "2faf14128f93"
---
## Fyrstu skrefin

**Er skjáborðsútgáfan virkilega ókeypis?** Já. Hún hefur alla eiginleika, án tímamarka og án skráningar. Sjá [Hvað er Manager?](/start/what-is-manager/).

**Hvar eru gögnin mín?** Í einni skrá fyrir hvert fyrirtæki, í möppunni `Manager.io` í skjalamöppunni þinni. Sjá [Að flytja fyrirtæki](/admin/moving-data/).

**Hvar er hnappurinn til að vista?** Hann er ekki til fyrir fyrirtækið í heild. Hvert innsláttarform vistast þegar þú smellir á `Create` eða `Update`.

**Ég sé bara fjóra flipa.** Smelltu á `Customize` fyrir neðan flipana og hakaðu við þá sem þú þarft. Sjá [Veldu flipana þína](/start/tabs/).

**Ég finn ekki reit sem nefndur er í leiðbeiningum.** Reitir birtast þegar hægt er að nota þá. `Tax Code` birtist ekki fyrr en skattkóði (á skjánum „VSK%“) er til, `Currency` ekki fyrr en erlendur gjaldmiðill er til, `Division` ekki fyrr en vídd er til og `Control account` ekki fyrr en sérsniðinn safnlykill er til. Aðrir reitir eru á bak við gátreit á spjaldinu.

**Geta tveir notað skjáborðsútgáfuna samtímis?** Nei. Notaðu netþjónsútgáfuna eða skýjaútgáfuna. Sjá [Notendur og aðgangsheimildir](/admin/users-and-permissions/).

## Flipinn Samantekt

**Það er kominn lykill sem heitir Biðreikningur.** Eitthvað er ófrágengið. Smelltu á stöðuna og lagfærðu hverja færslu. Sjá [Biðreikningurinn](/accountants/suspense/).

**Hagnaðurinn virðist allt of mikill.** Athugaðu í þessari röð: tímabilið á Samantekt nær yfir meira en eitt ár ([Flipinn Samantekt](/reports/summary/)); lán eða fé frá eiganda skráð sem tekjur ([Hvorki tekjur né gjöld](/concepts/not-income-not-expense/)); greiðslur frá viðskiptamönnum skráðar sem sala til viðbótar við reikninginn ([Að fá greitt](/sales/getting-paid/)); birgðavörur án einingakostnaðar ([Kostnaðarverð birgða](/inventory/costing/)).

**Hagnaðurinn virðist allt of lítill.** Tæki eða birgðir skráð sem gjöld; greiðslur til birgja skráðar sem gjöld til viðbótar við innkaupareikninginn; launagreiðslur skráðar sem gjöld til viðbótar við launaseðilinn.

**Bankastaðan er rétt en hagnaðurinn er ekki sá sami og það sem ég á í bankanum.** Þetta er tvennt ólíkt. Sjá [Hagnaður er ekki það sama og handbært fé](/concepts/profit-vs-cash/).

**Hvernig byrja ég nýtt reikningsár?** Breyttu dagsetningunni í `From` á flipanum `Summary`. Annað þarf ekki. Sjá [Áramót](/accountants/year-end/).

**Óráðstafað eigið fé breytist á hverjum degi.** Það inniheldur hagnað til dagsins í dag. Þannig virkar Manager. Sjá [Áramót](/accountants/year-end/).

**Það er staða á lyklinum Færslur milli bankareikninga.** Aðra hlið millifærslu vantar. Sjá [Millifærslur milli reikninga](/banking/transfers/).

## Banki

**Staðan í Manager stemmir ekki við bankann.** Berðu `Cleared balance`, ekki `Actual balance`, saman við bankayfirlitið og stemmdu síðan af. Sjá [Bankaafstemming](/banking/reconciliation/).

**Ég las sama yfirlitið inn tvisvar.** Línum með sömu dagsetningu og fjárhæð og afstemmdar færslur sem fyrir eru er sleppt, þannig að yfirleitt tvöfaldast ekkert. Sjá [Lesa inn bankayfirlit](/banking/import-bank-statements/).

**Hvernig skrái ég kreditkort?** Sem bankareikning á safnlykli meðal skulda. Sjá [Banka- og reiðufjárreikningar](/banking/bank-accounts/).

**Hvernig skrái ég lán?** Féð sem þú færð fer á skuldalykil, ekki á tekjur. Sjá [Sérreikningar](/assets/special-accounts/).

## Sala og innkaup

**Reikningur sést enn sem ógreiddur þótt ég hafi skráð greiðsluna.** Innborgunin var líklega bókuð á tekjulykil. Hún á að fara á `Accounts receivable` → viðskiptamanninn. Sjá [Að fá greitt](/sales/getting-paid/).

**Viðskiptamaður greiddi fyrirfram.** Bókaðu innborgunina á `Accounts receivable` → viðskiptamanninn. Hún gengur upp í næsta reikning hans. Sjá [Að fá greitt](/sales/getting-paid/).

**Hvernig endurgreiði ég viðskiptamanni?** Fyrir sölu á reikningi: kreditreikningur og síðan greiðsla á `Accounts receivable`. Fyrir staðgreiðslusölu sem var skráð sem innborgun: neikvæð innborgun. Sjá [Kreditreikningar og endurgreiðslur](/sales/credit-notes/).

**Hvernig fæ ég sjálfvirk reikningsnúmer?** Hakaðu við `Automatic reference` og stilltu það í `Form Defaults` svo það sé alltaf virkt. Sjá [Sölureikningar](/sales/sales-invoices/).

**Sjálfvirka reikningsnúmerið stökk upp í risastóra tölu.** Eldri reikningur er með tilvísun sem inniheldur bókstafi eða greinarmerki, til dæmis „INV2018-45“. Manager les aðeins tölustafina, þannig að hún telst vera 201845. Breyttu þeirri tilvísun í hreina tölu. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

**Hvernig set ég bankaupplýsingarnar mínar á reikninga?** Með síðufæti. Sjá [Útlitsþemu og síðufætur](/customize/themes-and-footers/).

**Get ég sent aðrar skrár með reikningi í tölvupósti?** Já. Hengdu þær fyrst við reikninginn og hakaðu síðan við þær á tölvupóstskjánum. Sjá [Tölvupóstur](/customize/email/).

**Get ég séð hvort viðskiptamaðurinn opnaði tölvupóstinn frá mér?** Nei. `Emails` sýnir hvað var sent, hverjum og hvenær.

**Get ég sett nafn viðskiptamannsins í sniðmát tölvupósts?** Nei. Eini staðgengillinn er `{{reference}}`, númer skjalsins. Sjá [Tölvupóstur](/customize/email/).

**Hvernig afskrifa ég tapaða kröfu?** Sjá [Dagbókarfærslur](/accountants/journal-entries/).

**Hvernig skrái ég afslátt?** Kveiktu á afsláttardálkinum á reikningnum. Eftir að reikningur hefur verið gefinn út gefur þú út kreditreikning.

## Birgðir

**Magn til staðar breytist aldrei.** Hakaðu við `Also acts as delivery note` á sölureikningum og `Also acts as goods receipt` á innkaupareikningum, eða notaðu afhendingarseðla og móttökuseðla. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

**Kostnaðarverð seldra vara er núll.** Keyrðu `Inventory Cost Correction`. Sjá [Kostnaðarverð birgða](/inventory/costing/).

**Það er staða á lyklinum Negative inventory clearing.** Sjá [Vandamál með birgðir](/inventory/troubleshooting/).

**Hver er munurinn á Magn til staðar og Magn til ráðstöfunar?** Magn til staðar er það sem er hjá þér í raun. Magn til ráðstöfunar er það sem þú átt. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Skattur

**Skattur bætist við þótt verðin mín séu þegar með skatti.** Hakaðu við `Amounts are tax inclusive` á reikningnum. Sjá [Skattur á færslum](/tax/tax-on-transactions/).

**Hvernig skrái ég greiðslu á skattskuldinni minni?** Greiðsla á `Tax payable`, án skattkóða. Sjá [Skattskýrslur](/tax/tax-reports/).

**Skatthlutfallið breyttist.** Stofnaðu nýjan skattkóða. Ekki breyta þeim gamla. Sjá [Skattkóðar](/tax/tax-codes/).

**Hluti af kostnaði er til einkanota.** Skiptu honum í tvær línur: hlut rekstrarins með skattkóðanum og einkahlutann án skattkóða, bókaðan á eigandann. Sjá [Skattur á færslum](/tax/tax-on-transactions/).

**Ég kaupi frá útlöndum og það kemur í minn hlut að standa skil á skattinum.** Notaðu skattkóða þar sem hakað er við `Reverse charged`. Sjá [Skattkóðar](/tax/tax-codes/).

**Viðskiptamaður greiddi minna vegna þess að hann hélt eftir skatti.** Skráðu afdráttinn á sölureikninginn, ekki á innborgunina. Sjá [Afdráttarskattur](/tax/withholding-tax/).

## Laun

**Uppgjörslykill launa hækkar stöðugt.** Launagreiðslur fara líklega á gjaldalykil. Þær eiga að fara á `Employee clearing account` → starfsmanninn. Sjá [Launaseðlar](/payroll/payslips/).

**Reiknar Manager skatta af launum?** Nei. Þú slærð fjárhæðirnar inn. Sjá [Launaseðlar](/payroll/payslips/).

## Gjaldmiðlar

**Staða í erlendum gjaldmiðli sýnir gríðarlegan hagnað eða tap.** Gengi vantar eða því er snúið við. Sjá [Gengishagnaður og gengistap](/currencies/gains-and-losses/).

**Hvernig geri ég reikning í öðrum gjaldmiðli?** Stilltu `Currency` hjá viðskiptamanninum. Sjá [Setja upp gjaldmiðla](/currencies/setup/).

## Gögn

**Hvernig tek ég öryggisafrit?** `Backup`, efst til hægri í fyrirtækinu. Sjá [Öryggisafritun og endurheimt](/admin/backup/).

**Ég eyddi einhverju óvart.** Leitaðu í `History`. Sjá [Breytingasaga og uppfærslur](/admin/history-and-updates/).

**Hvernig sendi ég bókaranum mínum bókhaldið?** Með öryggisafritsskrá, eða bættu honum við sem notanda. Sjá [Að flytja fyrirtæki](/admin/moving-data/).

**Get ég lesið inn gögn úr töflureikni?** Já, með `Batch Create`. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

**Get ég flutt gögn út í töflureikni?** Já: `Copy to clipboard` á hvaða lista eða skýrslu sem er.

**Get ég slegið reikningsdæmi inn í fjárhæðarreit?** Já. Sláðu inn `1200/12` eða `(40+25)*2` og Manager notar útkomuna. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

**Leitin finnur ekkert en ég veit að færslan er til.** Leitin skoðar aðeins dálkana sem eru sýndir. Bættu dálkinum við með `Edit columns`. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).


**Manager segir að nýrri útgáfu sé krafist.** Skráin var vistuð í nýrri útgáfu. Uppfærðu forritið. Sjá [Breytingasaga og uppfærslur](/admin/history-and-updates/).

## Enn í vandræðum?

Leitaðu í þessum leiðbeiningum með leitarreitnum efst á síðunni eða spurðu á [spjallborðinu](https://forum.manager.io).

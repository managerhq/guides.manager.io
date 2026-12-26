---
title: "Að fá greitt"
description: "Skráðu greiðslu viðskiptamanns á móti reikningi. Hlutagreiðslur, ein greiðsla fyrir marga reikninga, fyrirframgreiðslur og hvernig Manager jafnar greiðslum sjálfur á móti reikningum."
sourceHash: "1d26f8855b38"
---
Þegar viðskiptamaður greiðir reikning skráir þú innborgun. Innborgunin fer á `Accounts receivable`, ekki á sölulykil: salan var þegar talin þegar þú gafst út reikninginn. Ef þú skráðir hana aftur sem sölu yrði hún tvítalin.

## Fljótlega leiðin

1. Opnaðu reikninginn með `View`.
2. Smelltu á `Copy to` → `New Receipt`.
3. Manager fyllir út viðskiptamanninn, lykilinn, reikninginn og eftirstöðvarnar. Veldu dagsetningu í `Date`, veldu í `Received in` hvert greiðslan barst og breyttu fjárhæðinni ef um hlutagreiðslu er að ræða.
4. Smelltu á `Create`.

## Lengri leiðin

Á nýrri innborgun:

1. `Paid by`: `Customer`, og veldu viðskiptamanninn.
2. Á línunni, `Account`: `Accounts receivable`.
3. Tveir reitir bætast við. `Customer`: veldu viðskiptamanninn. `Invoice`: veldu reikninginn eða láttu reitinn standa á `Automatic`.
4. Skráðu fjárhæðina.

## Áhrifin á bókhaldið

| Lykill | Debet | Kredit |
|---|--:|--:|
| Banki (bankareikningurinn) | 1,100.00 | |
| Viðskiptakröfur (viðskiptamaðurinn) | | 1,100.00 |

Hagnaður breytist ekki.

## Hlutagreiðslur

Skráðu fjárhæðina sem barst í raun. Reikningurinn er áfram `Coming due` eða `Overdue` með lægri fjárhæð í `Balance due`. Skráðu næstu greiðslu á sama hátt.

## Ein greiðsla fyrir marga reikninga

Annaðhvort:

- bætirðu við línu fyrir hvern reikning, hverri með `Accounts receivable`, viðskiptamanninum, reikningnum og fjárhæðinni fyrir þann reikning; eða
- notar eina línu, lætur `Invoice` standa á `Automatic` og lætur Manager dreifa peningunum.

Úr skýrslunni `Customer Statements (Unpaid Invoices)` stofnar `Copy to` → `New Receipt` innborgun með einni línu fyrir hvern ógreiddan reikning.

## Sjálfvirk jöfnun

Þegar fjárhæð er færð viðskiptamanni til góða án þess að reikningur sé tilgreindur ráðstafar Manager henni fyrir þig:

1. Hann tekur ógreidda reikninga viðskiptamannsins í röð eftir **gjalddaga**, þann elsta fyrst. Reikningar með sama gjalddaga raðast eftir tilvísun.
2. Hann greiðir upp þann fyrsta og flytur það sem eftir er yfir á þann næsta.
3. Það sem eftir stendur þegar allir reikningar eru greiddir verður inneign viðskiptamannsins og gengur upp í næsta reikning hans.

Ef reikningur er tilgreindur á línunni gildir það framar þessari reglu fyrir þá fjárhæð.

Prófaðu. Viðskiptamaðurinn hér að neðan er með þrjá ógreidda reikninga. Sláðu inn móttekna fjárhæð og sjáðu hvert hún fer. Notaðu síðan hnappinn „+ Bæta við“ efst til að tilgreina reikning á innborgunarlínunni.

<div data-widget="allocation"></div>

Sama jöfnun gildir um kreditreikninga þar sem enginn reikningur er valinn og, innkaupamegin, um greiðslur þínar til birgja.

::: tip Hvenær á að tilgreina reikninginn
Láttu jöfnunina vera sjálfvirka þegar viðskiptamaðurinn greiðir einfaldlega það sem hann skuldar, elsta reikninginn fyrst. Tilgreindu reikninginn þegar viðskiptamaðurinn segir þér hvaða reikning hann er að greiða, sérstaklega ef hann gerir ágreining um eldri reikning.
:::

## Fyrirframgreiðslur og greiðslur inn á pöntun

Viðskiptamaður greiðir áður en þú hefur gefið út reikning.

1. Skráðu innborgunina á `Accounts receivable` → viðskiptamanninn. Það er enginn reikningur til að velja.
2. `Status` viðskiptamannsins verður `Overpaid` og staða hans er neikvæð: þú skuldar honum vörur eða peningana til baka.
3. Þegar þú gefur út reikninginn gengur fyrirframgreiðslan sjálfkrafa upp í hann.

Fram að því eru peningarnir ekki tekjur. Þeir eru á bankareikningnum þínum en þú skuldar viðskiptamanninum þá.

Það sem þarf að gæta að:

- **Ekki velja neitt í `Item`** á fyrirframgreiðslulínunni, jafnvel þótt greitt sé inn á vörur. Vara myndi skrá sölu. Salan er skráð síðar, með reikningnum.
- **Skattur.** Fyrirframgreiðsla ber yfirleitt engan `Tax Code` því ekkert hefur enn verið afhent. Sum skattyfirvöld skattleggja þó fyrirframgreiðslur við móttöku. Kannaðu hvaða regla gildir hjá þér.
- **Einhver annar greiðir fyrirframgreiðsluna.** Settu `Paid by` á `Other` og sláðu inn nafn greiðandans. Á línunni með `Accounts receivable` geturðu þá valið hvaða viðskiptamann sem er.
- **Fyrirframgreiðslan gengur aðeins upp í reikning.** Ef þú skráir söluna síðar sem einfalda innborgun á tekjulykil stendur fyrirframgreiðslan óhreyfð hjá viðskiptamanninum. Gefðu út reikning fyrir sölunni og skráðu innborgun á móti honum fyrir þeim hluta sem fyrirframgreiðslan náði ekki yfir.
- **Viðskiptamaðurinn á eldri ógreidda reikninga.** Fyrirframgreiðsla sem er skráð á þennan hátt gengur fyrst upp í þá, elsta gjalddaga fyrst, og það er ekki endilega það sem þið sömduð um. Til að koma í veg fyrir það heldurðu fyrirframgreiðslunni utan við `Accounts receivable` eins og lýst er hér á eftir.

### Að halda fyrirframgreiðslu aðskilinni

Ef fyrirframgreiðsla má ekki hverfa upp í aðra reikninga, eða þú vilt að fyrirframgreiðslur birtist sem sérstök tala í efnahagsreikningi, geymirðu hana á [sérreikningi](/assets/special-accounts/).

1. Stofnaðu sérreikning fyrir fyrirframgreiðslu viðskiptamannsins, í safnlykli undir skuldum, til dæmis „Fyrirframgreiðslur viðskiptamanna“.
2. Skráðu innborgunina á þann sérreikning í stað `Accounts receivable`. Reikningar viðskiptamannsins standa áfram ógreiddir og sérreikningurinn sýnir hvað þú geymir.
3. Þegar þú reikningsfærir verkið bætirðu línu við reikninginn á sama sérreikning með fyrirframgreiðsluna sem neikvæða fjárhæð. Heildarfjárhæð reikningsins er það sem viðskiptamaðurinn á enn eftir að greiða og sérreikningurinn fer aftur í núll.

::: example
Viðskiptamaður með tvo ógreidda reikninga greiðir 5,000 fyrirfram inn á nýja pöntun. Ef fjárhæðin væri skráð á `Accounts receivable` myndu þessar 5,000 greiða upp gömlu reikningana tvo. Ef hún er skráð á sérreikninginn standa gömlu reikningarnir áfram ógreiddir. Pöntunin er síðar reikningsfærð á 12,000 með annarri línu upp á −5,000 á sérreikninginn, svo reikningurinn hljóðar upp á 7,000.
:::

Þetta er valfrjálst. Hjá flestum fyrirtækjum dugar einfalda leiðin hér að ofan.

## Ofgreiðslur

Ef viðskiptamaður greiðir meira en hann skuldar skráirðu það sem þú fékkst. Umframfjárhæðin stendur sem inneign hjá honum. Láttu hana annaðhvort bíða næsta reiknings eða [endurgreiddu hana](/sales/credit-notes/).

## Þegar jöfnunin kemur þér á óvart

### Nýr reikningur er þegar greiddur að hluta

Þú stofnar reikning og `Balance due` er strax lægri en heildarfjárhæð hans. Viðskiptamaðurinn átti inneign og Manager notaði hana. Yfirleitt er það rétt: þú ættir ekki að rukka viðskiptamann um peninga sem þú ert þegar með.

Ef þú áttir ekki von á inneign skaltu finna hvaðan hún kom:

1. Smelltu á `Balance due` reikningsins. Listinn sýnir hvaða innborgun eða kreditreikningur var jafnaður á móti honum.
2. Til að sjá heildarmyndina smellirðu á töluna í `Accounts receivable` hjá viðskiptamanninum á flipanum `Customers`, eða býrð til skýrsluna `Customer Statements (Transactions)` fyrir hann.

Algengustu ástæðurnar:

| Ástæða | Lausn |
|---|---|
| Viðskiptamaðurinn ofgreiddi í raun eða greiddi fyrirfram | Ekkert. Þetta er rétt |
| Innborgun var skráð á rangan viðskiptamann | Breyttu innborguninni og veldu réttan viðskiptamann |
| Innborgun eða kreditreikningur sem átti við einn tiltekinn reikning var látinn standa á `Automatic` og sá reikningur var ekki sá elsti | Breyttu skjalinu og veldu reikninginn |

### Reikningur sýnir `Overpaid`

Meira hefur verið jafnað á móti reikningnum en nemur heildarfjárhæð hans, svo `Balance due` er neikvæð. Smelltu á `Balance due` til að sjá allt sem hefur verið jafnað á móti honum og breyttu síðan færslunni sem er röng.

| Ástæða | Lausn |
|---|---|
| Viðskiptamaðurinn greiddi meira en reikningurinn hljóðaði upp á | Breyttu innborguninni og skiptu henni í tvær línur: reikningsfjárhæðina með reikninginn valinn og afganginn með `Invoice` á `Automatic`. Afgangurinn gengur upp í aðra ógreidda reikninga hans eða stendur sem inneign |
| Innborgun tilgreinir rangan reikning | Breyttu innborguninni og veldu þann rétta |
| Kreditreikningur tilgreinir reikning sem var þegar greiddur | Ekkert er að stöðu viðskiptamannsins. Til að inneignin geti færst á aðra reikninga breytirðu kreditreikningnum og hreinsar reitinn `Sales Invoice` |
| Þú tilgreindir reikning á einni innborgun en viðskiptamaðurinn átti við annan | Sjá dæmið |

::: example Rangur reikningur tilgreindur
Viðskiptamaður er með tvo ógreidda reikninga: eldri reikning upp á 5,000 og nýrri upp á 150.

1. Hann greiðir 150 án þess að segja fyrir hvað. Þú skráir greiðsluna á móti eldri reikningnum, sem sýnir nú 4,850 ógreiddar.
2. Hann greiðir 5,000 og segir að það sé fyrir eldri reikninginn. Þú skráir það þannig.

Eldri reikningurinn er nú `Overpaid` um 150 og sá nýrri sýnir enn 150 ógreiddar, þótt viðskiptamaðurinn skuldi ekkert. Fyrri innborgunin var mistökin. Breyttu henni og hreinsaðu reitinn `Invoice`. Manager færir þessar 150 á reikninginn sem enn vantar þær og báðir sýna `Paid in full`.
:::

Reikningur með stöðuna `Overpaid` þýðir ekki að heildarstaða viðskiptamannsins sé röng. `Accounts receivable` viðskiptamannsins er sú sama í báðum tilvikum. Hann þýðir að peningarnir standa á móti röngu skjali. Lagaðu þetta áður en þú sendir reikningsyfirlit.

## Greitt með öðru en peningum

| Aðstæður | Hvernig á að skrá |
|---|---|
| Viðskiptamaðurinn skilaði vörum eða þið sömduð um lækkun | [Kreditreikningur](/sales/credit-notes/) |
| Viðskiptamaðurinn hélt eftir skatti af greiðslunni | [Afdráttarskattur](/tax/withholding-tax/) |
| Þú skuldar sama aðila peninga sem birgi og þið semjið um að jafna saman | Dagbókarfærsla: debet á `Accounts payable` → birgir, kredit á `Accounts receivable` → viðskiptamaður |
| Skuldin verður aldrei greidd | Afskrifaðu hana: sjá [Dagbókarfærslur](/accountants/journal-entries/) |
| Bankinn tók þóknun af greiðslunni | Tvær línur á innborguninni: `Accounts receivable` fyrir allri reikningsfjárhæðinni og neikvæð lína á gjaldalykil fyrir bankakostnað fyrir þóknuninni |

## Greiðslur sem berast með bankainnlestri

Þegar þú lest inn bankayfirlit kemur greiðsla viðskiptamanns inn sem óflokkuð innborgun. Bókaðu hana á `Accounts receivable` → viðskiptamanninn. [Bókunarregla banka](/banking/bank-rules/) getur séð um þetta fyrir viðskiptamenn sem greiða reglulega.

## Að athuga hverjir hafa greitt

- Flipinn `Sales Invoices`: raðaðu eftir `Status` eða `Days overdue`.
- Flipinn `Customers`: dálkurinn `Accounts receivable`.
- `Reports` → `Aged Receivables`.

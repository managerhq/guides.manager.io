---
title: "Útseldur tími og endurrukkaður kostnaður"
navTitle: "Útseldur tími og kostnaður"
description: "Skráðu jafnóðum unnar stundir og kostnað sem þú greiðir fyrir viðskiptamann og reikningsfærðu hvort tveggja síðar í einu skrefi."
sourceHash: "ae06c467bf8b"
---
Ef þú selur vinnu á tímagjaldi, eða leggur út fyrir kostnaði fyrir viðskiptamann og rukkar hann áfram, þarftu stað til að safna þessum fjárhæðum saman þar til þú gerir reikning. Manager er með einn slíkan fyrir hvort um sig.

## Útseldur tími

### Uppsetning

Kveiktu á `Billable Time` með `Customize`. Ef viðskiptamaður er með fast tímagjald skaltu skrá það á viðskiptamanninn undir `Autofill` → `Billable Time` → `Hourly rate`.

### Að skrá tíma

Opnaðu `Billable Time` og smelltu á `New Billable Time`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Dagurinn sem verkið var unnið |
| `Customer` | Fyrir hvern það var unnið |
| `Description` | Hvað var gert. Þetta verður textinn á reikningslínunni |
| `Hourly rate` | Fyllist út samkvæmt viðskiptamanninum |
| `Hours`, `Minutes` | Tíminn sem fór í verkið |
| `Status` | Byrjar sem `Uninvoiced`. Láttu reitinn eiga sig: staðan breytist sjálfkrafa þegar þú reikningsfærir |

Útseldur tími er skrá yfir vinnu sem á að rukka fyrir. Hann er ekki stimpilklukka: þar eru hvorki upphafs- né lokatímar og skráningin skilar sér ekki á launaseðla.

Til að skrá hver vann verkið eða hvers konar vinna þetta var geturðu bætt [sérreitum](/customize/custom-fields/) við útseldan tíma, til dæmis nafni starfsmanns eða lista yfir tegundir þjónustu. Þá má sýna sem dálka á flipanum, þar sem hægt er að leita og raða eftir þeim.

### Að reikningsfæra tímann

1. Opnaðu flipann `Customers`. Dálkurinn `Uninvoiced` sýnir verðmæti þess tíma sem enn hefur ekki verið rukkaður hjá hverjum viðskiptamanni.
2. Smelltu á fjárhæðina. Manager sýnir lista yfir færslurnar.
3. Hakaðu við þær sem á að rukka og smelltu á `New Sales Invoice`.

Manager stofnar reikning með einni línu fyrir hverja færslu og breytir stöðu færslnanna í `Invoiced`. Hver færsla sýnir nú á hvaða reikning hún fór.

Reikningurinn er venjulegur sölureikningur. Notaðu `Edit` til að bæta við öðrum línum, breyta verði eða gefa afslátt áður en þú sendir hann. Byrjaðu á listanum `Uninvoiced` og bættu hinum línunum við á eftir: á reikningi er enginn hnappur til að sækja tíma inn á hann.

### Að rukka minna en þú skráðir

| Hvenær | Hvað á að gera |
|---|---|
| Fyrir reikningsfærslu, þú munt aldrei rukka fyrir tímann | Breyttu færslunni og settu `Status` á `Written-off` |
| Fyrir reikningsfærslu, þú munt rukka fyrir hluta tímans | Breyttu færslunni og lækkaðu tímann eða tímagjaldið |
| Við reikningsfærslu | Breyttu nýja reikningnum og lækkaðu verðið eða skráðu `Discount` á línuna |
| Eftir reikningsfærslu | [Kreditreikningur](/sales/credit-notes/) með línu á `Billable time - invoiced` þar sem reikningurinn er valinn. Ef viðskiptamaðurinn getur einfaldlega ekki greitt skaltu afskrifa kröfuna í staðinn: sjá [Dagbókarfærslur](/accountants/journal-entries/) |

### Stöður

| Staða | Merking |
|---|---|
| `Uninvoiced` | Skráð og bíður þess að verða rukkað |
| `Invoiced` | Komið á sölureikning |
| `Written-off` | Verður ekki rukkað. Breyttu færslunni, veldu stöðuna og dagsetninguna þegar þú gafst kröfuna upp á bátinn |

### Áhrifin á bókhaldið

::: accountant
Útseldur tími er tekjufærður þegar verkið er unnið, ekki þegar það er reikningsfært.

Þegar færsla upp á 300 er skráð:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Útseldur tími (eign) | 300.00 | |
| Útseldar tími, hreyfingar (tekjur) | | 300.00 |

Þegar tíminn er reikningsfærður bakfærist sú bókun á dagsetningu reikningsins og reikningslínan færist í kredit á `Billable time - invoiced`:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur | 300.00 | |
| Útseldur tími, reikningsfært (tekjur) | | 300.00 |
| Útseldar tími, hreyfingar (tekjur) | 300.00 | |
| Útseldur tími (eign) | | 300.00 |

Tekjurnar af skrefunum tveimur samanlagt eru 300 og þær voru færðar þegar verkið var unnið. `Billable time` í efnahagsreikningi er óreikningsfærð verk í vinnslu. Niðurfelling bakfærir fyrri bókunina á niðurfellingardegi.

Ef þú breytir verðinu á reikningnum breytist aðeins línan á `Billable time - invoiced`. Bakfærslan er alltaf upp á þær 300 sem voru skráðar. Ef þú reikningsfærir tímann á 250 enda tekjurnar í 250: þær 300 sem voru færðar áður, að frádregnum 300 sem bakfærðust, að viðbættum 250 sem voru reikningsfærðar.
:::

Á mannamáli: óreikningsfærður tími birtist sem eign á flipanum `Summary` og telst þegar til tekna.

`Reports` → `Billable Time Summary` sýnir samtölur eftir viðskiptamönnum.

## Endurrukkaður kostnaður

Endurrukkaður kostnaður er kostnaður sem þú greiðir fyrir viðskiptamann og rukkar hann um síðar: sendibíll, skráningargjald, efni í verkið hans.

### Uppsetning

Farðu í `Settings` → `Billable Expenses` og hakaðu við `Enabled`. Manager bætir við lyklinum `Billable expenses`.

### Að skrá kostnað

Þegar þú skráir greiðsluna, innkaupareikninginn eða útgjaldakröfuna fyrir kostnaðinum velurðu `Billable expenses` sem lykil á línunni og síðan viðskiptamanninn í `Customer`.

Á þessu stigi er kostnaðurinn ekki þinn gjaldaliður. Hann stendur í efnahagsreikningi sem fjárhæð sem þú átt eftir að fá endurgreidda.

Þú getur gert það sama á línu í dagbókarfærslu. [Debetreikningur](/purchases/debit-notes/) frá birgi vegna kostnaðar sem þú hafðir skráð sem endurrukkaðan fer líka á `Billable expenses` og á sama viðskiptamann. Hann birtist sem neikvæð fjárhæð sem á að skila áfram til viðskiptamannsins.

::: note Skattur af kostnaðinum
- **Skattur sem þú getur fengið endurgreiddan** (VSK af innkaupum þínum): notaðu skattkóðann (á skjánum „VSK%“) á innkaupalínunni eins og venjulega. Skatturinn fer á skattlykilinn þinn og aðeins nettókostnaðurinn verður endurrukkaður.
- **Skattur sem þú getur ekki fengið endurgreiddan**: notaðu engan skattkóða og skráðu fullt verð. Skatturinn er hluti af kostnaðinum sem þú rukkar áfram.
:::

### Að reikningsfæra kostnaðinn

Hann birtist í sama dálki, `Uninvoiced`, á flipanum `Customers`, ásamt útseldum tíma. Smelltu á fjárhæðina, hakaðu við kostnaðarliðina og smelltu á `New Sales Invoice`.

::: accountant
Við reikningsfærslu færist reikningslínan í kredit á `Billable expenses - invoiced` (tekjur) og upphaflegi kostnaðurinn er færður af eignalyklinum `Billable expenses` yfir á `Billable expenses - cost` (gjöld). Rekstrarreikningurinn sýnir þá endurrukkunina og kostnaðinn við hana hvort í sinni línu.
:::

Ef neikvæð fjárhæð vegna debetreiknings er á listanum skaltu haka við hana ásamt kostnaðinum sem hún tengist. Annars rukkar þú viðskiptamanninn um allan kostnaðinn og heldur sjálfur inneigninni frá birginum.

### Álagning og lækkun

Reikningslínan byrjar á kostnaðarverðinu. Breyttu verðinu á reikningnum ef þú leggur á kostnaðinn eða ákveður að bera hluta hans sjálfur. Aðeins fjárhæðin sem fer á `Billable expenses - invoiced` breytist. Fjárhæðin sem færist á `Billable expenses - cost` er alltaf það sem þú greiddir, svo mismunurinn á lyklunum tveimur er hagnaður þinn eða tap af endurrukkun.

::: example
Þú greiddir 350 fyrir efni fyrir viðskiptamann og reikningsfærir það á 400. `Billable expenses - invoiced` sýnir 400, `Billable expenses - cost` (gjaldalykillinn, sem ber sama heiti á skjánum og eignalykillinn) sýnir 350 og hagnaðurinn er 50.
:::

### Kostnaður sem þú færð ekki endurgreiddan

| Hvenær | Hvað á að gera |
|---|---|
| Fyrir reikningsfærslu | Breyttu greiðslunni eða innkaupareikningnum og skiptu um lykil á línunni, úr `Billable expenses` í venjulegan gjaldalykil. Kostnaðurinn verður þá þinn eigin |
| Við reikningsfærslu | Lækkaðu verðið eða skráðu `Discount` á reikningslínuna. Með 100% afslætti gefurðu kostnaðinn eftir |
| Eftir reikningsfærslu | [Kreditreikningur](/sales/credit-notes/) með línu á `Billable expenses - invoiced`. Hann lækkar skuld viðskiptamannsins og lætur kostnaðinn standa óbreyttan. Ekki er hægt að velja sjálfan lykilinn `Billable expenses` á kreditreikningi |

### Að setja kostnað á reikning handvirkt

Listinn `Uninvoiced` er örugga leiðin. Ef þú slærð endurrukkunina sjálfur inn á reikning skaltu velja `Billable expenses - invoiced` sem lykil á línunni. Segðu Manager síðan hvaða kostnaði hún tilheyrir:

- **Kostnaðurinn var þegar skráður.** Breyttu greiðslunni eða innkaupareikningnum. Á línunni með `Billable expenses` breytirðu `Invoice` úr `Uninvoiced` í þennan sölureikning.
- **Kostnaðurinn kemur síðar.** Þegar þú skráir hann velurðu `Billable expenses`, viðskiptamanninn og þennan sölureikning í `Invoice`.

::: warning
Ef þú sleppir þessu stendur kostnaðurinn áfram á `Billable expenses` eins og enn eigi eftir að rukka hann. Bæði eignir þínar og hagnaður eru þá oftalin þar til þú tengir þetta saman.
:::

---
title: "Sölureikningar"
description: "Stofnaðu reikning, kynntu þér alla valkosti á spjaldinu og lærðu að lesa stöður reikninga."
sourceHash: "dc61139d94e2"
---
Sölureikningur segir viðskiptamanni hvað hann skuldar þér og hvenær á að greiða. Í bókhaldinu þínu gerir hann tvennt á útgáfudegi sínum: hann skráir tekjurnar og hann skráir að viðskiptamaðurinn skuldi þér.

::: note Greitt á staðnum? Þú þarft ekki reikning
Reikningur er fyrir viðskiptamann sem greiðir síðar. Ef viðskiptamaðurinn greiðir um leið og salan fer fram skaltu skrá innborgun í staðinn og velja sölulykilinn þinn eða vöruna í línu hennar: sjá [Staðgreiðslusala](/banking/receipts-and-payments/#a-cash-sale). Undantekningin er sala með afdráttarskatti, sem verður að vera reikningur jafnvel þótt hún sé greidd strax.
:::

Kveiktu á `Customers` og `Sales Invoices` með `Customize`.

## Að stofna reikning

Opnaðu `Sales Invoices` og smelltu á `New Sales Invoice`.

### Efsti hluti formsins

| Reitur | Hvað á að skrá |
|---|---|
| `Issue date` | Dagsetning reikningsins. Tekjurnar teljast frá þessum degi |
| `Due date` | `Immediate`, `Net` tiltekinn fjölda daga frá útgáfudegi, eða `By` föst dagsetning |
| `Reference` | Reikningsnúmerið. Hakaðu við `Automatic reference` og Manager notar næsta númer á eftir því hæsta sem þegar hefur verið notað. Aðeins tölustafirnir í fyrri tilvísunum eru lesnir, svo forðastu forskeyti eins og INV- með sjálfvirkri númeringu: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Hverjum þú sendir reikninginn. Greiðsluskilmálar hans og heimilisfang reiknings fyllast út |
| `Sales Quote`, `Sales Order` | Valfrjálsar tengingar við tilboðið eða pöntunina sem reikningurinn er sprottinn af. Birtast eftir að þú velur viðskiptamann |
| `Billing address` | Frá viðskiptamanninum. Þú getur breytt því fyrir þennan reikning |
| `Exchange rate` | Aðeins fyrir viðskiptamenn í erlendum gjaldmiðli |
| `Description` | Valfrjáls fyrirsögn fyrir allan reikninginn |

### Línurnar

| Dálkur | Hvað á að skrá |
|---|---|
| `Item` | Birgðavara, utanbirgðavara eða birgðasett. Þegar þú velur vöru fyllast lýsing, verð, lykill og skattkóði (á skjánum „VSK%“) út |
| `Account` | Tekjulykill línunnar. Fyllist út ef þú valdir vöru |
| `Description` | Það sem þú rukkar fyrir |
| `Qty` | Magn |
| `Unit price` | Verð á einingu |
| `Discount` | Birtist ef þú kveikir á afsláttardálkinum. Prósenta eða fjárhæð |
| `Tax Code` | Birtist þegar þú ert kominn með skattkóða |
| `Project`, `Division` | Birtast ef þú notar þau |

Línusamtala = `Qty` × `Unit price` − `Discount`. Smelltu á `Add line` til að fá fleiri línur.

Afsláttur sem er skráður í dálkinn `Discount` er ekki bókaður á sérstakan lykil. Hann minnkar línuna svo minni tekjur eru skráðar, nákvæmlega eins og þú hefðir slegið inn lægra verð. Ef þú vilt sjá veitta afslætti sem tölu í bókhaldinu bætirðu frekar við sérstakri línu: veldu lykil á borð við „Veittir afslættir“, lýstu afslættinum og skráðu hann sem neikvætt `Unit price`.

Þú þarft ekki vörur. Í einföldum rekstri slærðu inn lýsingu, velur sölulykilinn þinn og skráir verð. Vörur spara innslátt þegar þú selur það sama aftur og aftur: sjá [Utanbirgðavörur](#non-inventory-items) hér að neðan.

### Valkostirnir

Fyrir neðan línurnar er listi af gátreitum. Hver þeirra kveikir á eiginleika fyrir þennan reikning.

| Valkostur | Hvað hann gerir |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Sýnir þessa dálka |
| `Amounts are tax inclusive` | Verðin sem þú slóst inn eru þegar með skatti. Ef ekki er hakað við leggst skatturinn ofan á |
| `Rounding` | Námundar heildarfjárhæð reikningsins. Mismunurinn fer á `Rounding expense` |
| `Withholding tax` | Fyrir viðskiptamenn sem verða að halda eftir skatti þegar þeir greiða þér. Sjá [Afdráttarskattur](/tax/withholding-tax/) |
| `Early payment discount` | Býður afslátt ef greitt er innan tiltekins fjölda daga |
| `Late payment fees` | Rukkar mánaðarlega prósentu ef greitt er seint. Sjá [Dráttarvextir og staðgreiðsluafsláttur](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Fyrir reikninga í erlendum gjaldmiðli: prentar heildarfjárhæðina líka í þínum eigin gjaldmiðli |
| `Custom title` | Setur annað heiti í stað orðsins „Reikningur“ efst, til dæmis „VSK-reikningur“ |
| `Custom theme` | Notar annað útlit. Sjá [Útlitsþemu og síðufætur](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Sleppir þessu á prentaða reikningnum |
| `Show item images`, `Show tax amount column` | Bætir þessu við prentaða reikninginn |
| `Also acts as delivery note` | Fyrir reikninga með birgðavörum: vörurnar fara af lagernum þínum með þessum reikningi. Sjá [Magntölurnar sem Manager heldur utan um](/inventory/quantities/) |
| `Footers` | Texti neðst, til dæmis bankaupplýsingar |
| `Closed invoice` | Á reikningum sem þegar eru til. Felur reikninginn í listum þar sem þú velur reikning |

Smelltu á `Create`. Þú sérð fullbúna reikninginn.

::: tip Stilltu þetta einu sinni
Ef þú hakar við sömu valkosti á hverjum reikningi skaltu gera þá sjálfgefna. Á listanum `Sales Invoices` smellirðu á `Form Defaults`, fyllir spjaldið út eins og nýr reikningur á að byrja og smellir á `Update`. Sjálfvirk númering, greiðsluskilmálar og síðufætur eru algengust. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).
:::

## Að byrja á skjali sem þegar er til

Þú þarft sjaldan að slá reikning inn frá grunni.

| Upphafspunktur | Hvernig |
|---|---|
| Fyrri reikningur fyrir því sama | Opnaðu hann og smelltu á `Clone` |
| Tilboð, pöntun eða afhendingarseðill | Opnaðu skjalið, `Copy to` → `New Sales Invoice`. Sjá [Tilboð og pantanir](/sales/quotes-and-orders/) |
| Innkaupareikningur fyrir vörum sem þú selur áfram | Opnaðu hann, `Copy to` → `New Sales Invoice`. Línurnar flytjast yfir á söluverðum þínum. Veldu viðskiptamanninn |
| Útseldur tími og kostnaður | Úr dálkinum `Uninvoiced` á flipanum `Customers`. Sjá [Útseldur tími og kostnaður](/sales/billable-time/) |

::: tip Að uppfæra gamalt verð
Klónaður eða afritaður reikningur ber verðin úr skjalinu sem hann er gerður eftir. Ef þú hefur breytt verði vöru síðan þá skaltu hreinsa reitinn `Item` á línunni og velja sömu vöru aftur. Manager fyllir út núverandi verð vörunnar ásamt venjulegri lýsingu hennar, magni og skattkóða, svo þú skalt yfirfara það á eftir. Þetta virkar á öllum spjöldum sem eru með vörur.
:::

## Að senda reikninginn

Á skoðunarskjá reikningsins:

- `Print` prentar hann.
- `PDF` hleður honum niður.
- `Email` sendir hann sem PDF-viðhengi, þegar [tölvupóstur](/customize/email/) hefur verið settur upp.

## Áhrif reikningsins á bókhaldið

Reikningur upp á 1,000 að viðbættum 10% VSK:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur (viðskiptamaðurinn) | 1,100.00 | |
| Sala | | 1,000.00 |
| VSK til greiðslu | | 100.00 |

Ef birgðavörur eru á línunum færist kostnaðarverð þeirra af `Inventory on hand` yfir á `Inventory - cost` á sömu dagsetningu. Sjá [Kostnaðarverð birgða](/inventory/costing/).

## Stöður

Dálkurinn `Status` segir þér hvar hver reikningur stendur.

| Staða | Merking |
|---|---|
| `Coming due` | Ógreiddur og gjalddagi er ekki liðinn |
| `Overdue` | Ógreiddur og gjalddagi er liðinn |
| `Paid in full` | Ekkert eftir ógreitt |
| `Overpaid` | Meira hefur borist á móti reikningnum en nemur heildarfjárhæð hans |

`Balance due` sýnir það sem enn er ógreitt. Smelltu á töluna til að sjá greiðslurnar og inneignirnar sem hafa verið jafnaðar á móti reikningnum. `Days to Due Date` og `Days overdue` hjálpa þér að raða eftir því hvað liggur mest á.

Um skráningu greiðslna er fjallað í [Að fá greitt](/sales/getting-paid/).

## Að breyta reikningi eða hætta við hann

- **Villa, áður en viðskiptamaðurinn hefur brugðist við reikningnum:** veldu `Edit` á reikningnum og leiðréttu hann.
- **Viðskiptamaðurinn er þegar kominn með hann:** láttu reikninginn standa og gefðu út [kreditreikning](/sales/credit-notes/), svo að bókhald þitt og hans sýni sömu skjöl.
- **Stofnaður fyrir mistök:** `Edit`, síðan `Delete`. Reikningi sem greiðsla hefur verið skráð á móti er ekki hægt að eyða fyrr en greiðslunni hefur verið breytt.

Ef reikningurinn er dagsettur á læstu tímabili, sjá [Læsingardagur](/accountants/lock-date/).

## Utanbirgðavörur

Ef þú rukkar ítrekað fyrir sömu þjónustu skaltu stofna hana einu sinni undir `Settings` → `Non-inventory Items`. Hver vara er með heiti, sjálfgefna lýsingu, söluverð, tekjulykil og skattkóða. Þegar þú velur vöruna á línu fyllist þetta allt út.

Utanbirgðavara hefur hvorki birgðamagn né kostnaðarverð. Fyrir vörur sem þú átt á lager notarðu [birgðavörur](/inventory/basics/).

## Reikningar sem endurtaka sig

Fyrir viðskiptamann sem þú rukkar um sömu fjárhæð í hverjum mánuði seturðu upp endurtekinn sölureikning undir `Settings` → `Recurring Transactions`, eða opnar reikning sem þegar er til og notar `Copy to` → `New Recurring Sales Invoice`. Sjá [Endurteknar færslur](/customize/recurring-transactions/).

## Gagnlegar skýrslur

| Skýrsla | Sýnir |
|---|---|
| `Aged Receivables` | Ógreidda reikninga eftir aldri |
| `Sales Invoice Totals by Customer` | Hverjum þú seldir mest á tímabili |
| `Sales Invoice Totals by Item` | Hvað þú seldir mest af |
| `Sales Invoice Totals by Custom Field` | Sölu flokkaða eftir þínum eigin reit, til dæmis sölumanni |

Samtöluskýrslurnar þrjár telja aðeins sölureikninga. Sala sem er skráð sem innborgun án reiknings er ekki í þeim, svo samtölur þeirra geta verið lægri en sölulyklarnir þínir sýna.

`Sales Invoice Totals by Custom Field` getur flokkað eftir sérreit á reikningnum, á reikningslínunni, á viðskiptamanninum, á birgðavörunni eða á utanbirgðavörunni. Það svarar flestum spurningum: sala eftir sölumanni (reitur á reikningnum), eftir landi (reitur á viðskiptamanninum), eftir vörumerki (reitur á vörunni). Sölu þar sem reiturinn er auður er sleppt í skýrslunni. Sjá [Sérreitir](/customize/custom-fields/).

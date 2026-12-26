---
title: "Safnlyklar"
description: "Línurnar á efnahagsreikningi sem leggja saman viðskiptamenn, birgja, bankareikninga og aðrar undirbækur, og hvernig þú skiptir þeim upp."
sourceHash: "9ddcd3f29660"
---
Safnlykill er ein lína á efnahagsreikningi sem stendur fyrir margar einstakar stöður.

::: owner
`Accounts receivable` á efnahagsreikningnum þínum segir að viðskiptamenn skuldi þér samtals 12,400. Línan segir ekki hverjir. Það gerir flipinn `Customers`: hver viðskiptamaður er með sína eigin stöðu og stöðurnar leggjast saman í 12,400. Línan á efnahagsreikningnum er safnlykillinn. Listinn yfir viðskiptamenn á bak við hana kallast undirbók.
:::

## Safnlyklarnir sem Manager stofnar

| Undirbók (flipi) | Sjálfgefinn safnlykill | Hvar hann er |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Eignir |
| `Customers` | `Accounts receivable` | Eignir |
| `Suppliers` | `Accounts payable` | Skuldir |
| `Inventory Items` | `Inventory on hand` | Eignir |
| `Fixed Assets` | `Fixed assets, at cost` og `Fixed assets, accumulated depreciation` | Eignir |
| `Intangible Assets` | `Intangible assets, at cost` og `Intangible assets, accumulated amortization` | Eignir |
| `Investments` | `Investments` | Eignir |
| `Employees` | `Employee clearing account` | Skuldir |
| `Capital Accounts` | `Capital Accounts` | Eigið fé |
| `Special Accounts` | `Special Accounts` | Eignir |

Hver þeirra birtist þegar þú bætir við fyrstu skráningunni á flipanum.

## Að nota safnlykil í færslu

Þegar þú velur safnlykil á línu spyr Manager hvaða undirlykil þú átt við:

- `Accounts receivable` biður um reitinn `Customer` og, ef þú vilt, `Invoice`.
- `Accounts payable` biður um reitinn `Supplier` og, ef þú vilt, `Invoice`.
- `Fixed assets, at cost` biður um reitinn `Fixed asset`.
- `Capital Accounts` biður um eigendareikninginn.
- `Employee clearing account` biður um reitinn `Employee`.

Ef þú skilur undirlykilinn eftir auðan veit Manager ekki hvers stöðu á að breyta og bókar fjárhæðina á `Suspense`.

## Hvers vegna þú gætir viljað fleiri en einn

Sjálfgefið færðu eina línu fyrir hverja undirbók. Stundum er það ekki nóg:

| Aðstæður | Eigin safnlyklar sem þú stofnar |
|---|---|
| Kreditkort er skuld, ekki eign | Safnlykill „Kreditkort“ undir skuldum, fyrir bankareikninga |
| Þú vilt sýna hvern banka í sérstakri línu | Einn safnlykill fyrir hvern banka |
| Lán til og frá tengdum aðilum, haldin sem sérreikningar | „Veitt lán“ undir eignum og „Tekin lán“ undir skuldum |
| Ökutæki og vélar sýnd hvort í sínu lagi | „Ökutæki, á kostnaðarverði“, „Vélar, á kostnaðarverði“ og samsvarandi lyklar fyrir uppsafnaðar afskriftir |
| Hráefni og fullunnar vörur sýnd hvort í sínu lagi | Tveir safnlyklar fyrir birgðir |
| Viðskiptakröfur og aðrar kröfur | Tveir safnlyklar fyrir viðskiptamenn |
| Ógreidd laun og lán til starfsmanna | Tveir safnlyklar fyrir starfsmenn |

## Stofna eigin safnlykil

1. Farðu í `Settings` → `Control Accounts`.
2. Veldu tegund undirbókar sem hann er fyrir.
3. Smelltu á `New Control Account`.
4. Færðu inn `Name`, `Code` ef þú vilt, og veldu í `Group` flokkinn á efnahagsreikningnum þar sem hann á heima. Smelltu á `Create`.

## Tengja skráningar við hann

Þegar að minnsta kosti einn eigin safnlykill er til fyrir undirbók er reiturinn `Control account` á spjaldi hverrar skráningar í þeirri undirbók.

1. Opnaðu skráninguna með `Edit`: bankareikninginn, viðskiptamanninn, rekstrarfjármuninn og svo framvegis.
2. Veldu safnlykilinn í `Control account`.
3. Smelltu á `Update`.

Ef reiturinn er skilinn eftir auður er skráningin áfram á sjálfgefna safnlyklinum. Rekstrarfjármunir eru með tvo reiti, annan fyrir kostnaðarverð og hinn fyrir uppsafnaðar afskriftir.

Allar færslur skráningarinnar, liðnar og ókomnar, flytjast samstundis á nýja safnlykilinn. Ef engin skráning notar sjálfgefna safnlykilinn lengur hverfur hann úr lyklarammanum. Hann er samt áfram sá sjálfgefni: ný skráning með auðan reit `Control account` kallar hann fram aftur.

::: example Rekstrarfjármunir eftir flokkum
Fyrirtæki vill hafa lóðir og fasteignir, bifreiðar og innréttingar í aðskildum línum, hverja með sínar uppsöfnuðu afskriftir.

1. Stofnaðu undir `Settings` → `Control Accounts` þrjá safnlykla fyrir rekstrarfjármuni á kostnaðarverði: „Lóðir og fasteignir“, „Bifreiðar“ og „Innréttingar“.
2. Stofnaðu þrjá til viðbótar fyrir uppsafnaðar afskriftir: „Lóðir og fasteignir, uppsafnaðar afskriftir“ og eins fyrir hina tvo.
3. Settu alla sex í sama flokk á efnahagsreikningi svo að hver kostnaðarverðslína standi með afskriftalínunni sinni.
4. Breyttu hverri eign á flipanum `Fixed Assets` og veldu safnlyklana tvo fyrir hana.
:::

::: example Kreditkort
1. `Settings` → `Control Accounts`, tegund bankareikningar, `New Control Account`, heiti „Kreditkort“, flokkur `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, heiti „Fyrirtækja-Visa“, `Control account` „Kreditkort“.
3. Skráðu kaup með kortinu sem greiðslur af „Fyrirtækja-Visa“. Skráðu uppgreiðslu kortsins sem færslu milli bankareikninga, af bankareikningnum þínum á „Fyrirtækja-Visa“.

Staða kortsins birtist nú undir skuldum.
:::

## Þegar þú þarft hann ekki lengur

Opnaðu safnlykilinn með `Edit` og hakaðu við `Inactive`. Hann er þá falinn í vallistum og heldur sögu sinni. Aðeins er hægt að gera safnlykla sem þú stofnaðir óvirka, ekki þá innbyggðu.

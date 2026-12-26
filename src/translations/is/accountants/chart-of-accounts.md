---
title: "Lyklarammi"
description: "Hvernig þú byggir upp listann yfir bókhaldslyklana þína. Flokkar, millisamtölur, lyklarnir sem Manager bætir við sjálft og hvernig uppsetningin stýrir skýrslunum þínum."
sourceHash: "ec0c81c82ef0"
---
Lyklaramminn er listinn yfir bókhaldslyklana sem færslurnar þínar eru flokkaðar á. Í Manager er hann líka uppsetningin á flipanum `Summary`, efnahagsreikningnum og rekstrarreikningnum: röðin sem þú ákveður hér er röðin sem þeir birtast í.

Opnaðu hann undir `Settings` → `Chart of Accounts`.

## Tvær hliðar

Skjárinn skiptist í tvo hluta.

| Hluti | Inniheldur | Hnappar |
|---|---|---|
| `Balance Sheet` | Þrjár fastar fyrirsagnir: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Tekju- og gjaldaflokkana þína og lyklana í þeim | `New Group`, `New Account`, `New Total` |

Í hverri línu er hnappurinn `Edit` og örvar til að færa hana upp eða niður.

Það er engin „tegund lykils“ til að velja. Lykill er eignalykill vegna þess að þú settir hann undir `Assets`. Hann er gjaldalykill vegna þess að þú settir hann í gjaldaflokk.

Ekki er hægt að endurnefna `Assets` og `Liabilities`. Það er hægt með `Equity`: smelltu á `Edit` við hliðina á því og kallaðu það til dæmis „Sjóðir félagsmanna“ hjá félagi eða „Uppsafnaðir sjóðir“ hjá góðgerðarfélagi.

## Skipuleggðu áður en þú byggir

Lyklaramminn ræður því hvað skýrslurnar geta sagt þér, svo verðu nokkrum mínútum í hann áður en þú færir inn færslur.

- **Byrjaðu á eyðublöðunum sem þú þarft að skila.** Ef skattframtalið biður um bifreiðakostnað og ferðakostnað hvort í sínu lagi skaltu hafa þá á aðskildum lyklum. Það er miklu auðveldara að bóka á lykla sem passa við eyðublaðið en að skipta einum lykli upp þegar skilafresturinn nálgast.
- **Hugsaðu um hvað þú vilt bera saman.** Búðu til einn lykil fyrir hverja tölu sem þú vilt sjá mánuð á móti mánuði eða ár á móti ári. Ekki safna sundurliðun sem þú notar aldrei.
- **Búðu til lykla sem endast.** Lykli sem færslur eru á er ekki hægt að eyða. „Viðburðir“ er góður lykill. „Góðgerðarkvöldverður 2026“ er það ekki: hann verður enn í reikningunum þínum mörgum árum síðar. Notaðu [verkefni](/accountants/divisions-and-projects/) fyrir stök verk og búðu aldrei til lykil fyrir hvern viðskiptamann.
- **Skrifaðu niður hvað fer hvert.** Ein lína um hvern lykil, sem segir hvaða færslur eiga heima á honum, hjálpar þeim sem færir bókhaldið á eftir þér.

::: tip Prófaðu í prufufyrirtæki
Stofnaðu annað fyrirtæki, byggðu lyklarammann þar og færðu inn nokkrar dæmigerðar færslur. Skoðaðu `Summary` og skýrslurnar. Það er auðveldara að henda prufufyrirtæki en að endurskipuleggja raunverulegt bókhald.
:::

## Bæta við tekju- eða gjaldalykli

1. Smelltu á `New Account` á hliðinni `Profit and Loss Statement`.
2. Fylltu út spjaldið og smelltu á `Create`.

| Reitur | Hvað hann gerir |
|---|---|
| `Name` | Það sem lykillinn heitir á skjánum og í skýrslum |
| `Code` | Valfrjálst. Ef þú notar lykilnúmer birtist lykillinn sem „Kenni - Heiti“ í listum |
| `Group` | Í hvaða flokki hann er. Lykill án flokks birtist undir `Uncategorized` |
| `Cash Flow Statement` | Hvort hreyfingar teljast til rekstrarhreyfinga, fjárfestingarhreyfinga eða fjármögnunarhreyfinga |
| `Autofill` → `Line description` | Texti sem er settur á línu þegar þessi lykill er valinn |
| `Autofill` → `Tax Code` | Skattkóði (á skjánum „VSK%“) sem er settur á línu þegar þessi lykill er valinn. Birtist þegar þú ert kominn með skattkóða |
| `Inactive` | Felur lykilinn í listum án þess að hreyfa við sögu hans |

::: tip Byrjaðu með fáa lykla
Stofnaðu lykil þegar þú myndir vilja sjá samtölu hans í skýrslu. „Bifreiðakostnaður“ er gagnlegur lykill. Sérstakur lykill fyrir hvert ökutæki er það sjaldan: notaðu [verkefni eða víddir](/accountants/divisions-and-projects/) eða sérreit í það.
:::

## Flokkar og samtölur rekstrarmegin

Flokkar safna lyklum undir fyrirsögn með millisamtölu. Þegar þú stofnar flokk segir þú hvort hann er `Income group`, `Expense group` eða `Subgroup of` annars flokks.

`New Total` bætir við línu með hlaupandi samtölu á milli flokka. Þannig færðu þrepaskiptan rekstrarreikning:

| Lína | Tegund |
|---|---|
| Sala | Tekjuflokkur |
| Kostnaðarverð seldra vara | Gjaldaflokkur |
| **Framlegð** | Samtala |
| Rekstrarkostnaður | Gjaldaflokkur |
| **Rekstrarhagnaður** | Samtala |
| Aðrar tekjur | Tekjuflokkur |
| Fjármagnsgjöld | Gjaldaflokkur |
| **Hagnaður (tap)** | Lokasamtalan, alltaf til staðar. Þú getur endurnefnt hana |

## Bæta við efnahagslykli

Smelltu á `New Account` á hliðinni `Balance Sheet`. Reitirnir eru þeir sömu. Notaðu eigin efnahagslykla fyrir það sem Manager hefur enga sérstaka virkni fyrir, svo sem lán, fyrirframgreiddan kostnað, áfallinn kostnað eða greidda tryggingu.

Notaðu `New Group` til að búa til fyrirsagnir eins og „Veltufjármunir“ og „Fastafjármunir“. Flokkar geta verið inni í flokkum.

Áður en þú stofnar efnahagslykil skaltu ganga úr skugga um að Manager sé ekki þegar með virkni fyrir þetta:

| Fyrir | Notaðu þetta í stað venjulegs lykils |
|---|---|
| Bankareikninga, reiðufé, kreditkort | Flipann `Bank and Cash Accounts` |
| Fé sem viðskiptamenn skulda | `Customers` og `Sales Invoices` |
| Fé sem þú skuldar birgjum | `Suppliers` og `Purchase Invoices` (innkaupareikningar) |
| Tæki og ökutæki | `Fixed Assets` |
| Vörubirgðir | `Inventory Items` |
| Framlög og úttektir eigenda | `Capital Accounts` |
| Mörg lán eða tryggingar af sama tagi | `Special Accounts` |
| Laun sem þú skuldar starfsfólki | `Employees` og `Payslips` |

Hvert þeirra heldur stöðu fyrir hvern bankareikning, viðskiptamann, eign eða einstakling, sem venjulegur lykill getur ekki.

::: warning Ekki búa til þínar eigin „Viðskiptakröfur“
Ef þú stofnar venjulegan lykil með því heiti getur Manager ekki tengt sölureikninga við viðskiptamenn, aldursgreint það sem er útistandandi eða látið fyrirframgreiðslu eða ofgreiðslu ganga upp í reikning. Sama gildir um heimatilbúnar „Viðskiptaskuldir“. Bættu við viðskiptamanni eða birgi og þá birtist rétti lykillinn.
:::

## Lyklar sem Manager bætir við fyrir þig

Þegar þú byrjar að nota einhverja virkni birtast lyklarnir sem hún þarf í lyklarammanum. Þú getur endurnefnt þá, gefið þeim númer og fært þá í annan flokk. Þú getur ekki eytt þeim á meðan virknin er í notkun. Innbyggður lykill sem hefur verið endurnefndur sýnir áfram upprunalega heitið sitt, yfirstrikað, við hliðina á nýja heitinu á þessum skjá, svo þú sérð alltaf hvaða lykill þetta er. Dæmi:

| Lykill | Birtist þegar |
|---|---|
| `Retained earnings` | Alltaf |
| `Cash & cash equivalents` | Þú bætir við banka- eða reiðufjárreikningi |
| `Accounts receivable` | Þú bætir við viðskiptamanni |
| `Accounts payable` | Þú bætir við birgi |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Þú bætir við birgðavöru |
| `Tax payable` | Þú bætir við skattkóða með hlutfalli |
| `Employee clearing account` | Þú bætir við starfsmanni |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Þú bætir við rekstrarfjármun |
| `Capital Accounts` | Þú bætir við eigendareikningi |
| `Foreign exchange gains (losses)` | Þú bætir við erlendum gjaldmiðli |

Listinn í heild er í [Innbyggðir lyklar](/reference/built-in-accounts/).

::: tip Raðaðu innbyggðum lyklum fyrirfram
Innbyggður lykill birtist ekki fyrr en skráning er til í virkninni sem hann tilheyrir. Til að staðsetja hann, endurnefna og gefa honum númer áður en þú byrjar skaltu bæta við einni skráningu núna: bankareikningi, viðskiptamanni, rekstrarfjármun. Lykillinn birtist og þú getur komið honum fyrir.
:::

## Komdu röð á hlutina

Notaðu örvarnar í hverri línu til að færa lykla og flokka. Röðin hér er röðin á `Summary` og í reikningsskilunum. Algengt er að raða eignum frá þeim auðseljanlegustu til þeirra torseljanlegustu (banki, viðskiptakröfur, birgðir, rekstrarfjármunir) og skuldum frá þeim sem falla fyrst í gjalddaga til þeirra sem falla síðast.

## Að breyta lyklarammanum síðar

- **Að endurnefna eða færa** lykil er óhætt hvenær sem er. Skýrslur fyrir fyrri tímabil nota nýja heitið og nýja staðinn, því aðalbókin er reiknuð upp á nýtt í hvert sinn.
- **Að sameina** tvo lykla: það er enginn sameiningarhnappur. Notaðu `Batch Recode` á flipunum sem geyma færslur, eða leit og endurbókun, til að flytja færslur af öðrum lyklinum á hinn og eyddu síðan þeim tóma. Sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).
- **Að eyða** lykli gengur aðeins þegar ekkert notar hann. Annars skaltu merkja hann `Inactive`.

## Tilbúnir lyklarammar

Ef þú vilt síður byrja frá grunni skaltu líta undir `Extensions` á efstu stikunni. Þar er tól til að smíða lyklaramma og sumir landspakkar innihalda lyklaramma. Sjá [Viðbætur](/customize/extensions/).

---
title: "Dráttarvextir og staðgreiðsluafsláttur"
description: "Rukkaðu viðskiptamenn sem greiða seint og umbunaðu þeim sem greiða snemma."
sourceHash: "6f0ed76f5a3a"
---
## Dráttarvextir

Dráttarvextir eru aukagjald á reikning sem er kominn fram yfir gjalddaga. Í Manager er hver dráttarvaxtafærsla lítið, sjálfstætt skjal sem hækkar það sem viðskiptamaðurinn skuldar af þeim reikningi.

### Uppsetning

1. Kveiktu á flipanum `Late Payment Fees` með `Customize`.
2. Á hverjum reikningi sem á að bera dráttarvexti hakarðu við `Late payment fees` og skráir mánaðarlega prósentu. Til að hafa þetta á hverjum nýjum reikningi stillirðu það í `Form Defaults` fyrir sölureikninga.

### Að rukka dráttarvextina

Manager bætir ekki dráttarvöxtum við þegjandi og hljóðalaust. Hann reiknar út hverjir eru fallnir til og spyr þig.

1. Opnaðu flipann `Late Payment Fees`. Ef dráttarvextir eru fallnir til sýnir Manager tilkynningu með fjölda þeirra sem bíða.
2. Opnaðu listann yfir þá sem bíða. Hver lína er reikningur kominn fram yfir gjalddaga ásamt dráttarvöxtunum sem Manager hefur reiknað.
3. Hakaðu við þá sem þú vilt rukka og smelltu á `New Late Payment Fee`.

Þannig eru dráttarvextirnir reiknaðir:

- Fyrsta færslan fellur til daginn eftir gjalddaga reikningsins.
- Hver síðari færsla fellur til einum mánuði á eftir þeirri næstu á undan.
- Fjárhæðin er eftirstöðvar reikningsins á þeim tíma margfaldaðar með mánaðarlegu prósentunni.

::: example Vextir leggjast ofan á vexti
Reikningur upp á 100.00 ber 1.5% á mánuði. Daginn eftir gjalddaga leggur Manager til dráttarvexti upp á 1.50 og eftirstöðvarnar verða 101.50. Mánuði síðar er hann enn ógreiddur, svo næsta færsla er 1.5% af 101.50, sem gerir 1.52. Hver færsla er reiknuð af því sem er skuldað að meðtöldum fyrri dráttarvöxtum.
:::

Atriði sem gott er að þekkja:

- **Ein færsla á hvern reikning í einu.** Ef reikningur er kominn nokkra mánuði fram yfir sýnir listinn yfir það sem bíður aðeins næstu færslu hans. Stofnaðu hana og þá sýnir listinn þá næstu þar á eftir. Endurtaktu þar til ekkert bíður. Þetta er nauðsynlegt því hver færsla ræðst af þeirri á undan.
- **Stuttir mánuðir.** „Einum mánuði síðar“ fylgir almanakinu. Á eftir færslu dagsettri 31. október kemur 30. nóvember og síðan 30. desember.
- **Klukkan gengur frá nýjustu færslunni á reikningnum**, líka færslu sem þú slóst inn handvirkt. Handvirk færsla dagsett í dag ýtir næstu sjálfvirku færslu mánuð fram í tímann frá deginum í dag.
- **Greiddur reikningur ber ekkert meira.** Dráttarvextir stöðvast þegar eftirstöðvarnar ná núlli.
- Reikningur sem er merktur `Closed invoice` myndar ekki lengur dráttarvexti.

::: tip Að semja um lægri fjárhæð
Ef þú semur um lægri dráttarvexti til að fá gamlan reikning greiddan skaltu eyða þeim dráttarvöxtum sem þegar hafa verið rukkaðir á flipanum `Late Payment Fees`, skrá umsömdu fjárhæðina handvirkt sem eina færslu og taka hakið af `Late payment fees` á reikningnum svo að ekki verði gerðar tillögur um fleiri.
:::

Þú getur líka skráð dráttarvexti handvirkt: `New Late Payment Fee`, síðan `Date`, `Customer`, `Sales Invoice` og `Amount`.

### Hvað færslan gerir

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur (viðskiptamaðurinn, á þeim reikningi) | 15.00 | |
| Dráttarvextir (tekjur) | | 15.00 |

Eftirstöðvar reikningsins hækka um dráttarvextina. Manager bætir tekjulyklinum `Late payment fees` við lyklarammann þinn. Þú getur endurnefnt hann eða fært hann í annan flokk undir `Settings` → `Chart of Accounts`.

## Staðgreiðsluafsláttur

Staðgreiðsluafsláttur er tilboð: greiddu innan tiltekins fjölda daga og þú greiðir minna.

### Að bjóða afsláttinn

Hakaðu við `Early payment discount` á reikningnum. Skráðu afsláttinn sem prósentu eða fjárhæð og dagafjöldann í `If paid within`.

Tilboðið er prentað á reikninginn. Ekkert breytist enn í bókhaldinu því þú veist ekki hvort viðskiptamaðurinn nýtir sér það.

Dagarnir teljast frá útgáfudegi reikningsins. Prósenta reiknast af heildarfjárhæð reikningsins, að skatti meðtöldum.

Þetta er ekki það sama og dálkurinn `Discount` á línunum. Línuafsláttur lækkar verðið fyrir alla, strax. Staðgreiðsluafsláttur er skilyrtur og nær til alls reikningsins.

### Þegar viðskiptamaðurinn nýtir afsláttinn

Viðskiptamaðurinn greiðir lækkuðu fjárhæðina í tæka tíð. Skráðu innborgunina fyrir því sem þú fékkst í raun.

Nú standa litlar eftirstöðvar á reikningnum: afslátturinn. Manager tekur eftir að reikningurinn var greiddur innan afsláttartímans og sýnir hann sem afslátt sem bíður á flipanum `Credit Notes`. Opnaðu listann yfir það sem bíður, hakaðu við reikninginn og smelltu á `New Credit Note`. Kreditreikningurinn jafnar út eftirstöðvarnar og lækkar tekjur þínar um afsláttinn.

Til að eiga rétt á afslættinum þarf viðskiptamaðurinn að hafa greitt allt nema afsláttinn fyrir frestinn. Lægri hlutagreiðsla veitir ekki rétt á honum.

::: example
Reikningur upp á 300.00 að viðbættum 10% VSK er samtals 330.00 og býður 5% ef greitt er innan 10 daga. Afslátturinn er 16.50.

Viðskiptamaðurinn greiðir 313.50 á 8. degi. Þú skráir innborgun upp á 313.50 á móti reikningnum og þá standa 16.50 eftir ógreiddar. Manager sýnir reikninginn sem afslátt sem bíður. `New Credit Note` stofnar þetta:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Sala | 15.00 | |
| VSK til greiðslu | 1.50 | |
| Viðskiptakröfur (viðskiptamaðurinn, á þeim reikningi) | | 16.50 |

Reikningurinn er nú `Paid in full`.
:::

Kreditreikningurinn er dagsettur daginn sem þú stofnar hann. Hann notar sömu lykla og skattkóða (á skjánum „VSK%“) og reikningslínurnar og dreifir afslættinum hlutfallslega á þær, svo bæði tekjur og skattur lækka.

::: warning Skattur af afslættinum
Víðast hvar lækkar staðgreiðsluafsláttur skattskylda verðið og það er einmitt það sem kreditreikningurinn gerir. Sums staðar ber þó áfram að greiða skatt af fullu verði. Ef það á við hjá þér skaltu breyta kreditreikningnum og fjarlægja skattkóðann af línum hans, svo allur afslátturinn dragist frá tekjum. Spurðu bókarann þinn hvor reglan gildir.
:::

### Þegar viðskiptamaðurinn greiðir seint

Hann skuldar alla fjárhæðina. Ef hann greiddi lækkuðu fjárhæðina samt sem áður stendur reikningurinn áfram ógreiddur að hluta. Gakktu á eftir mismuninum eða gefðu handvirkt út kreditreikning fyrir honum.

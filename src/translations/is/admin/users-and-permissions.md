---
title: "Notendur og aðgangsheimildir"
description: "Í netþjónsútgáfunni og skýjaútgáfunni gefur þú hverjum og einum sína eigin innskráningu og ákveður hvað hann getur séð og gert."
sourceHash: "51271923cc98"
---
Í skjáborðsútgáfunni er einn notandi sem getur gert allt, og engin innskráning. Flipinn `Users` segir þér þar aðeins að aðgangur fyrir marga notendur krefjist netþjónsútgáfunnar eða skýjaútgáfunnar.

Í **netþjónsútgáfunni og skýjaútgáfunni** hefur hver og einn sitt eigið notendanafn og lykilorð, og þú ákveður hvað hver má sjá.

## Tvö hlutverk

| Hlutverk | Getur |
|---|---|
| `Administrator` | Séð öll fyrirtæki. Bætt við fyrirtækjum og fjarlægt þau. Bætt við notendum, breytt þeim og eytt |
| `Restricted user` | Séð aðeins fyrirtækin sem þú úthlutar honum, og í hverju þeirra aðeins það sem þú leyfir |

Hafðu kerfisstjórana fáa.

Notandinn með notendanafnið „administrator“ er innbyggður. Hann er alltaf til og er alltaf kerfisstjóri. Aðrir kerfisstjórar, sem þú bætir við sjálfur, hafa sömu réttindi.

::: warning Kerfisstjórar sjá öll fyrirtæki
Ef þú færir bókhald margra ótengdra viðskiptavina á einum netþjóni eða einum skýjaaðgangi skaltu ekki gera starfsfólk viðskiptavinar að kerfisstjórum: það myndi sjá hina viðskiptavinina þína. Gefðu þeim sem ber ábyrgð á fyrirtæki hlutverkið `Restricted user`, úthlutaðu honum aðeins því fyrirtæki og veittu honum `Full access` að því.
:::

## Að bæta við notanda

1. Smelltu á `Users` á efstu stikunni.
2. Smelltu á `New User`.

| Reitur | Hvað á að skrá |
|---|---|
| `Name` | Nafn viðkomandi |
| `Email address` | Nauðsynlegt til að endurstilla lykilorð með tölvupósti |
| `Username` | Það sem notandinn slær inn til að skrá sig inn. Það er geymt með lágstöfum |
| `Password` | Fyrsta lykilorð notandans. Hann getur breytt því |
| `Role` | `Administrator` eða `Restricted user` |
| `Businesses` | Fyrir takmarkaðan notanda: hvaða fyrirtæki hann getur opnað |
| `Enforce multi-factor authentication` | Krefst kóða úr auðkenningarforriti við innskráningu |

3. Smelltu á `Create`.

Takmarkaður notandi sem hefur fengið fyrirtæki úthlutað getur opnað það, en sér ekkert í því fyrr en þú stillir aðgangsheimildir hans.

Notandi þarf ekki að vera einn einstaklingur. Hópur sem deilir verkefnum getur deilt innskráningu, en þá getur `History` ekki sagt þér hver úr hópnum gerði breytingu.

## Að stilla aðgangsheimildir

Á skjánum `Users` smellir þú á fyrirtæki undir nafni notandans. Eða þú ferð, inni í fyrirtækinu, í `Settings` → `User Permissions`.

Veldu `Access type`:

| Gerð aðgangs | Veitir |
|---|---|
| `Full access` | Allt í því fyrirtæki, þar á meðal `Backup`, `History`, `Rename` og `Customize` |
| `Custom access` | Aðeins það sem þú hakar við |

Með `Custom access` hakar þú við einstaka **flipa**, einstakar **skýrslur** og einstakar **stillingar**. Fyrir hvern flipa velur þú stig:

| Stig | Notandinn getur |
|---|---|
| `View` | Skoðað |
| `View, Create` | Skoðað og bætt við |
| `View, Create, Update` | Skoðað, bætt við og breytt |
| `View, Create, Update, Delete` | Allt á þeim flipa |

Ef þú veitir aðgang að `Bank and Cash Accounts` getur þú einnig takmarkað notandann við tiltekna reikninga.

### Hver getur stillt aðgangsheimildir

Kerfisstjórar og allir takmarkaðir notendur sem hafa `Full access` að fyrirtækinu. Slíkur notandi stýrir fyrirtækinu að öllu leyti, þar á meðal aðgangsheimildum annarra notenda þess, undir `Settings` → `User Permissions`: hann smellir á `New User Permissions` og slær inn nákvæmlega það sem stendur í reitnum `Username` hjá viðkomandi. Það sem hann getur ekki gert er að stofna notendur eða úthluta þeim fyrirtækjum. Það getur aðeins kerfisstjóri.

Aðgangsheimildir eru geymdar inni í fyrirtækinu, við notendanafnið. Þú getur undirbúið þær áður en notandinn hefur fengið fyrirtækið. Þær taka gildi þegar kerfisstjóri úthlutar því.

Notandi með `Custom access` getur ekki opnað `User Permissions`. Ef notandi með fullan aðgang breytir sínum eigin aðgangi í `Custom access` getur hann ekki breytt því til baka. Kerfisstjóri þarf að gera það.

### Dæmi

| Einstaklingur | Aðgangsheimildir |
|---|---|
| Sölufulltrúi sem gefur út reikninga | `Customers`: Skoða, Stofna, Uppfæra. `Sales Invoices` og `Sales Quotes`: Skoða, Stofna, Uppfæra. Ekkert annað |
| Lagerstarfsmaður | `Inventory Items`: Skoða. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Skoða, Stofna |
| Framleiðslustjóri | `Inventory Items`: Skoða. `Production Orders`: Skoða, Stofna |
| Innheimtufulltrúi sem rekur á eftir greiðslum | `Customers` og `Sales Invoices`: Skoða. `Receipts`: Skoða, Stofna. `Credit Notes` og `Late Payment Fees`: Skoða, Stofna, Uppfæra. Skýrslan um aldursgreindar viðskiptakröfur. Ekki `Summary` |
| Sá sem sér um starfsmannaskrár | Aðeins `Employees` |
| Starfsmaður sem færir bókhaldið | Flestir flipar með Skoða, Stofna, Uppfæra, Eyða. Skýrslur. Ekki `Settings` → `Lock Date` |
| Bókarinn þinn | `Full access` |
| Eigandi sem vill aðeins skoða | `Summary` og skýrslur: Skoða |

`View, Create` án `Update` hentar færslum sem ekki á að breyta eftir að þær eru skráðar, til dæmis innborgunum: viðkomandi getur bætt færslu við en verður að biðja einhvern annan að leiðrétta hana. Viðkvæma flipa, til dæmis `Capital Accounts` og `Payslips`, má láta eigendunum eftir.

Sá sem hefur ekki aðgang að flipa sér ekki flipann. Sá sem hefur ekki aðgang að `Summary` og skýrslunum getur ekki séð hagnaðinn þinn.

## Að athuga hvað notandi sér

Á skjánum `Users` skráir `Impersonate` þig inn sem þann notanda, svo að þú sjáir nákvæmlega það sem hann sér. Skráðu þig út til að fara aftur í þinn eigin aðgang.

## Innskráning

Notendur fara á slóð netþjónsins þíns eða skýjaaðgangsins, slá inn notendanafnið sitt, smella á `Next`, slá síðan inn lykilorðið og smella á `Login`.

### Fjölþátta auðkenning

Þegar hakað er við `Enforce multi-factor authentication` sér notandinn QR-kóða við næstu innskráningu. Hann skannar kóðann með auðkenningarforriti í símanum sínum. Upp frá því þarf einnig sex stafa kóðann úr forritinu til að skrá sig inn.

Kveiktu á henni að minnsta kosti fyrir kerfisstjóra.

### Lykilorð

- Notendur breyta sínu eigin lykilorði með því að smella á nafnið sitt á efstu stikunni.
- Kerfisstjóri getur sett nýtt lykilorð fyrir hvern sem er á skjánum `Users`.
- Í netþjónsútgáfunni birtist tengillinn `Forgot password?` á innskráningarskjánum ef netþjónninn hefur verið settur upp til að senda tölvupóst. Sjá [Netþjónsútgáfan](/admin/server-edition/).

## Þegar einhver hættir

Eyddu notanda viðkomandi á skjánum `Users`, eða breyttu lykilorði hans. Það sem hann skráði stendur eftir og `History` sýnir áfram nafn hans við það.

## Hver gerði hvað

`History`, efst til hægri í hverju fyrirtæki, skráir hverja stofnun, breytingu og eyðingu ásamt nafni notandans og tímanum. Sjá [Breytingasaga, uppfærslur og viðhald](/admin/history-and-updates/).

## Merkið þitt á innskráningarskjánum

Á skjánum `Users` er myndahnappur við hliðina á `New User` sem gerir þér kleift að hlaða upp merki sem birtist á innskráningarsíðunni. Skráin verður að vera PNG-skrá, minni en 1 MB.

Eitt innskráningarmerki gildir fyrir alla uppsetninguna. Allir notendur allra fyrirtækja sjá það, svo að bókhaldsstofa sem hýsir viðskiptavini sína getur sýnt sitt eigið merki þar. Það tengist ekki á nokkurn hátt merkinu sem prentast á skjöl fyrirtækis, en það er stillt undir `Settings` → `Business Details`.

## Viðskiptamenn sem skoða sína eigin reikninga

Það er annar eiginleiki: viðskiptamannagátt. Sjá [Viðskiptamenn](/sales/customers/).

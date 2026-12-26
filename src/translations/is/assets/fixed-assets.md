---
title: "Rekstrarfjármunir og afskriftir"
description: "Skráðu tæki, ökutæki og byggingar, dreifðu kostnaðarverði þeirra á árin sem þú notar þau og gakktu frá sölu þeirra eða förgun."
sourceHash: "60f9b8881bfa"
---
Rekstrarfjármunur er eitthvað sem reksturinn kaupir til að nota í nokkur ár: ökutæki, vél, tölva, húsgögn, bygging. Kostnaðarverð hans er ekki gjaldfært á árinu sem þú kaupir hann. Því er dreift á nýtingartímann. Sá hluti sem gjaldfærður er á hverju ári kallast **afskrift**.

::: owner
Þú kaupir sendibíl á 20,000 og reiknar með að nota hann í fimm ár. Ef öll 20,000 lentu á hagnaði þessa árs liti þetta ár hræðilega út og næstu fjögur of vel, þótt bíllinn hafi unnið jafn mikið öll árin. Með afskriftum fær hvert ár sinn hlut.
:::

## Lyklarnir þrír

| Lykill | Tegund | Geymir |
|---|---|---|
| `Fixed assets, at cost` | Eign | Það sem þú greiddir fyrir eignirnar |
| `Fixed assets, accumulated depreciation` | Eign (neikvæð) | Allar afskriftir sem færðar hafa verið til þessa |
| `Fixed assets - depreciation` | Kostnaður | Afskriftir sem færðar eru á tímabilinu |

**Bókfært verð** = kostnaðarverð − uppsafnaðar afskriftir. Það er fjárhæðin sem eignin er færð á í efnahagsreikningnum.

## 1. Stofna eignina

Kveiktu á flipanum `Fixed Assets` með `Customize`. Smelltu á `New Fixed Asset`.

| Reitur | Hvað á að skrá |
|---|---|
| `Item code` | Valfrjálst: eignanúmer |
| `Item name` | Til dæmis „Sendibíll, ABC-123“ |
| `Description` | Valfrjálst: raðnúmer, staðsetning |
| `Depreciation rate` | Prósent á ári. Notað í útreikningsskýrslu afskrifta |
| `Division` | Ef þú notar víddir |
| Safnlyklar | Ef þú hefur stofnað sérsniðna safnlykla, fyrir kostnaðarverð og fyrir uppsafnaðar afskriftir |
| `Custom depreciation expense account` | Til að færa afskriftir þessarar eignar á annan gjaldalykil |

Það er enginn reitur fyrir kostnaðarverð. Kostnaðarverðið kemur úr færslunni sem þú keyptir eignina með.

## 2. Skrá kaupin

Á greiðslunni eða innkaupareikningnum fyrir eignina:

1. Veldu lykilinn `Fixed assets, at cost` á línunni.
2. Veldu eignina í reitnum `Fixed asset` sem birtist.
3. Sláðu inn fjárhæðina.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Rekstrarfjármunir, á kostnaðarverði (Sendibíll) | 20,000.00 | |
| Banki | | 20,000.00 |

Nú sést `Acquisition cost` eignarinnar á flipanum `Fixed Assets`.

Það að stofna eignina skráir ekkert í bókhaldið. Þar til þú skráir kaupin stendur hún á flipanum `Fixed Assets` án kostnaðarverðs. Hvaða skjal þú notar fer eftir því hvernig þú greiddir:

| Hvernig þú keyptir | Skráðu |
|---|---|
| Greitt strax af bankareikningi eða úr sjóði | Greiðslu |
| Í reikning hjá birgi | [Innkaupareikning](/purchases/purchase-invoices/) |
| Einhver greiddi úr eigin vasa | [Útgjaldakröfu](/purchases/expense-claims/) |
| Með láni sem var greitt beint til seljandans | [Dagbókarfærslu](/accountants/journal-entries/): debet á `Fixed assets, at cost` → eignin, kredit á lánalykilinn |

::: note Afborganir láns eru ekki hluti af eigninni
Þegar lán greiðir fyrir eign stofnar þú fyrst skuldalykil fyrir lánið. Afborganir fara á þann lánalykil og vextirnir á gjaldalykil. Þær breyta hvorki kostnaðarverði eignarinnar, afskriftum né bókfærðu verði.
:::

Síðari kostnaður sem bætir eignina, svo sem ný vél í bíl, er færður á sama hátt. Viðgerðir og þjónustuskoðanir eru venjulegur kostnaður.

Ef þú áttir eignina þegar áður en þú byrjaðir að nota Manager skráir þú kostnaðarverð hennar og afskriftir til þessa undir `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Skrá afskriftir

Manager afskrifar ekki sjálfkrafa. Þú skráir afskriftirnar, yfirleitt einu sinni á ári eða einu sinni í mánuði.

Kveiktu á flipanum `Depreciation Entries`. Smelltu á `New Depreciation Entry`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Síðasti dagur tímabilsins |
| `Reference`, `Description` | Valfrjálst |
| Línur | `Fixed asset` og `Amount` fyrir hverja eign |

| Lykill | Debet | Kredit |
|---|--:|--:|
| Rekstrarfjármunir - Afskriftir | 4,000.00 | |
| Rekstrarfjármunir, uppsöfnuð afskrift (Sendibíll) | | 4,000.00 |

Manager leggur saman það sem þú skráir. Á flipanum `Fixed Assets` getur þú smellt á töluna í dálkinum `Depreciation` hjá eign til að sjá allar færslur sem gerðar hafa verið á hana.

::: example Línuleg afskrift, mánaðarlega
Pökkunarvél kostar 10,500 og á að endast í 10 ár, sem eru 120 mánuðir. Í hverjum mánuði skráir þú 10,500 ÷ 120 = 87.50.
:::

### Láttu Manager reikna þær

`Reports` → `Depreciation Calculation Worksheet` reiknar fjárhæðirnar fyrir þig.

1. Smelltu á `New Report` og sláðu inn tímabilið.
2. Fyrir hverja eign sýnir skýrslan afskriftina sem hún reiknar, afskriftina sem þú hefur þegar skráð fyrir tímabilið og mismuninn.
3. Smelltu á `New Depreciation Entry` í skýrslunni. Manager fyllir út afskriftafærslu með mismuninum, dagsetta síðasta dag tímabilsins. Farðu yfir tölurnar, breyttu þeim sem þarf og smelltu á `Create`.

Skýrslan notar **stiglækkandi afskrift**: á hverju tímabili reiknar hún `Depreciation rate` eignarinnar af bókfærðu verði í upphafi þess, í hlutfalli við fjölda daga. Eignir sem keyptar eru á tímabilinu eru afskrifaðar frá kaupdegi.

Tvennt er gott að vita:

- **Vinndu í tímaröð.** Skýrslan gengur út frá bókfærðu verði hverrar eignar á fyrsta degi tímabilsins. Ef afskrift fyrra tímabils hefur ekki enn verið skráð er það bókfærða verð of hátt og niðurstaðan líka. Skráðu fyrri tímabil fyrst.
- **Hlutfallið miðast við 365 daga.** Afskrift eins dags er árshlutfallið ÷ 365, svo hlaupár kemur örlítið hærra út en venjulegt ár.

### Tvær aðferðir bornar saman

| Aðferð | Afskrift hvers árs | Mynstur |
|---|---|---|
| Línuleg afskrift | Kostnaðarverð × hlutfall | Sú sama á hverju ári, niður í núll |
| Stiglækkandi afskrift | Bókfært verð × hlutfall | Hærri í fyrstu, lægri síðar, aldrei alveg núll |

<div data-widget="depreciation"></div>

Ef þú notar línulega afskrift, eða hverja þá aðferð sem skattareglur þínar mæla fyrir um, reiknar þú fjárhæðirnar sjálfur og slærð þær inn í afskriftafærsluna. Skýrslan er til þæginda, ekki skylda.

## Lesa úr flipanum Rekstrarfjármunir

| Dálkur | Merking |
|---|---|
| `Acquisition cost` | Samtala þess sem þú greiddir |
| `Depreciation` | Uppsafnaðar afskriftir |
| `Book value` | Kostnaðarverð að frádregnum afskriftum |
| `Status` | `Active` eða `Disposed` |

`Reports` → `Fixed Asset Summary` sýnir kostnaðarverð, afskriftir og bókfært verð á tímabili: eignaskrá rekstrarfjármuna.

## 4. Selja eign eða farga henni

Þegar eign er seld, henni fargað, hún týnist eða er gefin tekur þú hana út af efnahagsreikningnum. Annars halda kostnaðarverð og uppsafnaðar afskriftir áfram að vaxa með eignum sem þú átt ekki lengur.

Gerðu það í þessari röð:

1. **Færðu afskriftir** fram að útfærsludegi, ef það er regla hjá þér.
2. **Ef þú seldir eignina skaltu skrá söluna fyrst.** Skráðu innborgun (eða sölureikning, ef kaupandinn greiðir síðar) dagsetta á útfærsludegi eða fyrr. Veldu lykilinn `Fixed assets, at cost` á línunni og síðan eignina, og sláðu inn söluverðið. Þetta lækkar þá fjárhæð sem eignin stendur í í bókunum þínum.
3. **Merktu hana sem farna.** Breyttu eigninni, hakaðu við `Disposed fixed asset`, skráðu dagsetninguna í `Date of disposal` og smelltu á `Update`.

Á útfærsludegi tekur Manager út það sem eftir stendur vegna eignarinnar á `Fixed assets, at cost` og á `Fixed assets, accumulated depreciation` og færir mismuninn á gjaldalykilinn `Fixed assets - loss on disposal`. Til að nota annan lykil velur þú hann í reitnum `Account` sem birtist við hliðina á dagsetningunni.

Þar sem söluverðið var þegar dregið frá eigninni er fjárhæðin sem lendir á `Fixed assets - loss on disposal` bókfærða verðið að frádregnu söluverðinu: tap þitt af sölunni. Ef þú seldir á hærra verði en bókfærðu verði er hún neikvæður kostnaður, sem er söluhagnaður. Ef þú fargaðir eigninni og fékkst ekkert fyrir hana er hún allt bókfærða verðið.

::: example
Sendibíllinn kostaði 20,000 og uppsafnaðar afskriftir hans eru 12,000, svo bókfært verð hans er 8,000. Þú selur hann á 9,500.

Innborgunin:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Banki | 9,500.00 | |
| Rekstrarfjármunir, á kostnaðarverði (Sendibíll) | | 9,500.00 |

Útfærslan, sem Manager gerir:

| Lykill | Debet | Kredit |
|---|--:|--:|
| Rekstrarfjármunir, uppsöfnuð afskrift (Sendibíll) | 12,000.00 | |
| Rekstrarfjármunir, á kostnaðarverði (Sendibíll) | | 10,500.00 |
| Tap af rekstrarfjármunum sem færðir út | | 1,500.00 |

Kreditfærsla upp á 1,500 á gjaldalykli: söluhagnaður upp á 1,500.
:::

::: warning Skráðu söluna áður en þú hakar í reitinn
Eign sem hefur verið færð út er ekki lengur hægt að velja á nýjum færslum og aðeins fjárhæðir dagsettar á útfærsludegi eða fyrr eru teknar með í útfærslunni. Ef þú hefur þegar fært eignina út getur þú annaðhvort tekið hakið af, skráð söluna og hakað aftur við, eða skráð innborgunina beint á `Fixed assets - loss on disposal`. Hagnaðartalan verður sú sama á hvorn veginn sem er.
:::

`Reports` → `Fixed Asset Summary` sýnir alla söguna á tímabili. Fyrir hverja eign birtast kaup undir `Acquisition cost`, sala sem skráð er eins og að ofan undir `Consideration received` og fjárhæðirnar sem teknar eru út við útfærslu undir `Profit (loss)`. Sala sem skráð er beint á `Fixed assets - loss on disposal` birtist ekki í þessari skýrslu, því hún var ekki bókuð á eignina.

Eign sem hefur verið færð út er áfram á flipanum `Fixed Assets` með stöðuna `Disposed` og saga hennar geymist.

## Að gjaldfæra allt kostnaðarverðið á fyrsta ári

Sumar skattareglur leyfa þér að draga allt kostnaðarverð eignar frá á árinu sem þú kaupir hana. Stofnaðu eignina samt og skráðu kaupin eins og að ofan. Skráðu síðan afskriftafærslu upp á allt kostnaðarverðið. Eignin er áfram í eignaskránni þinni með bókfært verð núll, og þannig á það að vera: þú átt hana enn, og ef þú selur hana síðar er söluverðið söluhagnaður.

Ef slíkar reglur krefjast þess að eignin sé í notkun í tiltekinn fjölda ára getur þú haldið utan um það með [sérreitum](/customize/custom-fields/) á rekstrarfjármunum, til dæmis fyrir daginn sem hún var tekin í notkun, aðferðina sem var notuð og daginn sem tímabilinu lýkur. Þegar þeir eru sýndir sem dálkar breyta þeir flipanum `Fixed Assets` í skrá sem þú getur flett upp í áður en þú færir nokkuð út.

## Verðlitlar eignir

Flest fyrirtæki setja sér fjárhæðarmörk og kaup undir þeim eru einfaldlega gjaldfærð, jafnvel þótt hluturinn endist árum saman: heftari, stóll. Skattareglur þínar kunna að ákveða þessi mörk fyrir þig.

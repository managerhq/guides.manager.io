---
title: "Gengishagnaður og gengistap"
description: "Hvaðan talan á lyklinum Gengishagnaður (-tap) kemur, munurinn á innleystu og óinnleystu, og hvernig á að sannreyna hana."
sourceHash: "4ab156596423"
---
Ef þú átt stöður í erlendum gjaldmiðli er á rekstrarreikningnum þínum lína sem heitir `Foreign exchange gains (losses)`. Þú bókar aldrei á hana. Þessi síða skýrir hvernig Manager kemst að tölunni.

## Útreikningurinn

Í hvert sinn sem skýrsla er tekin út fyrir tiltekinn dag gerir Manager þetta fyrir hvern bankareikning, viðskiptamann, birgi, starfsmann og sérreikning í erlendum gjaldmiðli:

1. Leggur saman stöðuna í **erlenda gjaldmiðlinum** fram að skýrsludegi.
2. Leggur saman það sem sú staða er bókuð á í **grunngjaldmiðli**, á því gengi sem hver færsla var skráð á.
3. Umreiknar erlendu stöðuna á **lokagengi**: nýjasta genginu á skýrsludegi eða fyrr.
4. Mismunurinn á 3 og 2 er hagnaðurinn eða tapið.

Efnahagsreikningurinn sýnir stöðuna á virði miðað við lokagengi. Hagnaðurinn eða tapið fer á `Foreign exchange gains (losses)`.

Fyrir tímabil sýnir rekstrarreikningurinn **breytinguna** á þeirri tölu frá deginum áður en tímabilið hefst til dagsins þegar því lýkur.

::: example
Á evrureikningi í banka eru 5,000 EUR. Evrurnar bárust þegar gengið var 1.08, svo þær standa í bókhaldinu á 5,400 USD.

| Skýrsludagur | Lokagengi | Virði á efnahagsreikningi | Hagnaður (tap) til þessa |
|---|--:|--:|--:|
| 31. mars | 1.10 | 5,500 | 100 |
| 30. apríl | 1.07 | 5,350 | (50) |

Rekstrarreikningurinn fyrir apríl sýnir tap upp á 150: hreyfinguna frá +100 í −50.
:::

## Innleyst og óinnleyst

| | Merking |
|---|---|
| **Óinnleyst** | Staðan er enn opin. Hagnaðurinn er aðeins til á pappírnum og breytist með næsta gengi |
| **Innleyst** | Staðan hefur verið gerð upp eða henni skipt í annan gjaldmiðil. Hagnaðurinn er endanlegur |

Rekstrarreikningurinn greinir **ekki** þarna á milli. `Foreign exchange gains (losses)` er heildartalan.

Til að sjá innleysta hlutann notarðu `Reports` → `Realized Currency Gains and Losses`. Skýrslan sýnir lista yfir uppgjör með `Acquisition cost`, `Settlement amount` og `Realized Gain` fyrir hvert þeirra. Óinnleysti hlutinn er talan á rekstrarreikningi að frádreginni samtölu þessarar skýrslu.

::: accountant
Skýrslan um innleystan hagnað safnar öllum stöðum saman í einn pott **fyrir hvern gjaldmiðil**, ekki fyrir hvern reikning, og metur hverja lækkun á pottinum á meðalgengi hans. Millifærsla milli tveggja reikninga í sama erlenda gjaldmiðli telst því ekki innlausn. Ef skattareglur þínar krefjast annarrar aðferðar, til dæmis fyrst inn, fyrst út eftir reikningum, skaltu reikna það utan Manager.
:::

## Gengið sem skiptir mestu máli: lokagengið

Virði hverrar erlendrar stöðu á efnahagsreikningi ræðst af nýjasta genginu á skýrsludegi eða fyrr. Ef síðasta evrugengið þitt er frá janúar og þú tekur út efnahagsreikning fyrir júní eru evrur metnar á janúargenginu.

Áður en þú tekur út skýrslur í lok tímabils skaltu skrá gengið fyrir lokadag tímabilsins. Sjá [Setja upp gjaldmiðla](/currencies/setup/).

Ef ekkert gengi er til notar Manager upphafsgengið, og ef það er ekki heldur til notar hann 1.

## Hvers vegna talan breytist þótt ég breyti engu

Vegna þess að hún er endurreiknuð í hvert sinn. Þegar nýju gengi er bætt við breytist lokagengið fyrir hverja skýrslu sem er dagsett á þeim degi eða síðar. Það er með ráðum gert: þannig eru stöður alltaf sýndar á gildandi virði.

Skýrslur fyrir liðið tímabil breytast ekki nema þú bætir við eða breytir gengi sem er dagsett innan þess tímabils eða fyrir það, eða breytir færslum á því. Notaðu [læsingardaginn](/accountants/lock-date/) til að koma í veg fyrir það.

## Að sannreyna stöðu

1. Á `Summary` smellirðu á safnlykilinn, til dæmis `Accounts receivable`.
2. Smelltu á stöðu erlenda viðskiptamannsins.
3. Færslulistinn sýnir hverja fjárhæð í gjaldmiðli viðskiptamannsins og í grunngjaldmiðli, og endurmatið sem sérstaka línu.

Erlend staða sem er núll með stöðu í grunngjaldmiðli sem er ekki núll er eðlileg: sú fjárhæð í grunngjaldmiðli er innleystur hagnaður eða tap af uppgerðu færslunum.

## Algeng vandamál

| Einkenni | Líkleg orsök |
|---|---|
| Gríðarlegur hagnaður eða gríðarlegt tap | Ekkert gengi fyrir gjaldmiðilinn (svo 1 var notað), gengi skráð á hvolfi eða skjal vistað með röngu gengi |
| Reikningur sem er greiddur að fullu sýnir enn litla stöðu | Engin fjárhæð í gjaldmiðli var á innborguninni, svo gengið úr töflunni var notað. Breyttu innborguninni og skráðu erlendu fjárhæðina |
| Staða erlends bankareiknings í Manager er önnur en hjá bankanum | Berðu saman í **erlenda** gjaldmiðlinum. Virðið í grunngjaldmiðli stemmir aldrei við neitt sem bankinn sýnir |
| Hagnaður kemur fram á reikningi sem þú telur vera í grunngjaldmiðli | Reiturinn `Currency` er útfylltur á honum. Athugaðu skráninguna |

## Bóka ég nokkurn tíma dagbókarfærslu vegna endurmats?

Nei. Og bókaðu ekki slíka færslu „til öryggis“: Manager myndi samt beita sínu eigin endurmati og hagnaðurinn yrði tvítalinn.

---
title: "Víddir og verkefni"
description: "Tvær leiðir til að sjá afkomu hluta af rekstrinum. Víddir fyrir varanlega hluta eins og útibú, verkefni fyrir verk sem eiga sér upphaf og endi."
sourceHash: "bb71ad9292a0"
---
Eitt og sama bókhaldið getur samt svarað „hvernig gengur útibúinu í Sydney?“ eða „græddum við á endurbótunum hjá Smith?“. Manager er með tvö tól til þess.

| | Víddir | Verkefni |
|---|---|---|
| Fyrir | Varanlega hluta rekstrarins: útibú, deildir, sjóði, vörulínur | Verk með upphaf og endi: byggingarsamning, viðburð, verk fyrir viðskiptamann |
| Heldur utan um | Tekjur, gjöld og einnig eignir og skuldir | Aðeins tekjur og gjöld |
| Sett upp í | `Settings` → `Divisions` | Flipanum `Projects` |
| Gefur þér | Rekstrarreikning og efnahagsreikning fyrir hverja vídd, hlið við hlið | Hagnaðartölu fyrir hvert verkefni |

Þú getur notað hvort tveggja samtímis.

## Víddir

### Stofna þær

`Settings` → `Divisions` → `New Division`. Færðu inn `Name` og `Code` ef þú vilt.

Þegar vídd er lögð niður skaltu breyta henni og haka við `Inactive`. Hún er þá ekki lengur í boði í nýjum færslum en er áfram í skýrslum fyrir fyrri tímabil.

### Merkja færslur

Þegar vídd er til birtist reiturinn `Division` á tvenns konar stöðum.

**Á línum í færslum**, þegar lykillinn á línunni er tekju- eða gjaldalykill, efnahagslykill sem þú stofnaðir eða `Retained earnings`. Þú velur víddina fyrir þá línu.

**Á skráningum**, fyrir það sem tilheyrir einni vídd í heild sinni. Þú stillir víddina einu sinni á skráningunni og allar færslur hennar fylgja:

- bankareikningar og reiðufjárreikningar
- viðskiptamenn og birgjar
- starfsmenn
- rekstrarfjármunir og óefnislegar eignir
- birgðavörur
- eigendareikningar og sérreikningar
- greiðendur útgjaldakrafna

Skráning án víddar tilheyrir fyrirtækinu í heild. Staða hennar birtist í yfirlitum fyrir allt fyrirtækið en ekki í dálki neinnar víddar.

Til að skipta einum kostnaði á milli vídda skaltu færa hann inn á nokkrar línur, eina fyrir hverja vídd, hverja með sinn hluta fjárhæðarinnar.

::: tip Að bæta víddum við fyrirtæki sem er þegar í gangi
Þú þarft ekki að byrja upp á nýtt. Stofnaðu víddirnar, breyttu síðan hverjum bankareikningi, viðskiptamanni, birgi, eign og annarri skráningu og veldu vídd hennar. Fyrri færslur þeirra fylgja með.
:::

### Þegar víddir eiga viðskipti sín á milli

Ef bankareikningur einnar víddar greiðir kostnað annarrar hefur sú fyrri lánað hinni fé. Manager heldur hverri vídd í jafnvægi með því að bóka mismuninn á lykil sem heitir `Interdivisional loan`. Hann birtist á efnahagsreikningi víddar og jafnast út í núll yfir fyrirtækið í heild.

### Skýrslur eftir víddum

Í skýrslunum `Profit and Loss Statement`, `Balance Sheet` og `Trial Balance` er hægt að stilla hvern dálk á vídd. Bættu við dálki fyrir hverja vídd til að bera þær saman hlið við hlið og skildu `Division` eftir autt í einum dálki til viðbótar til að sýna allt fyrirtækið. Sjá [Reikningsskil](/reports/financial-statements/).

Dálkur víddar inniheldur aðeins það sem er merkt þeirri vídd. Ómerktar tekjur og gjöld birtast eingöngu í dálkinum fyrir allt fyrirtækið, svo víddardálkarnir þurfa ekki að leggjast saman í hann.

`Reports` → `Division Exception Report` finnur það sem þú gleymdir að merkja. Skýrslan sýnir, fyrir tiltekið tímabil, þá tekju- og gjaldalykla sem eru með fjárhæðir án víddar. Smelltu á fjárhæð til að sjá færslurnar og opnaðu hverja þeirra með `Edit` til að bæta víddinni við. Skýrslan getur aðeins sagt þér að vídd vanti, ekki að sú sem var valin sé rétt.

## Verkefni

### Stofna þau

Kveiktu á flipanum `Projects` með `Customize`. Smelltu á `New Project` og færðu inn `Name`.

### Merkja færslur

Reiturinn `Project` birtist á línum í innborgunum, greiðslum, sölu- og innkaupareikningum, kredit- og debetreikningum, dagbókarfærslum, útgjaldakröfum, launaseðlum, birgðarýrnun og innkaupapöntunum. Hann er í boði þegar línan er tekjur eða gjöld. Línur sem færa aðeins fé á milli efnahagslykla, eins og greiðsla á reikningi, eru ekki merktar. Tekjurnar eða gjöldin voru þegar merkt á reikningnum, og ef greiðslan væri merkt líka yrðu þau tvítalin.

Ekki bæta lyklum í lyklarammann þinn fyrir verkefni. Verkefnum lýkur en lyklar standa í reikningunum þínum til frambúðar.

### Lesa úr flipanum Verkefni

| Dálkur | Merking |
|---|---|
| `Income` | Tekjur sem eru merktar verkefninu |
| `Expenses` | Gjöld sem eru merkt verkefninu |
| `Profit` | Tekjur að frádregnum gjöldum. Smelltu á töluna til að fá rekstraryfirlit fyrir verkefnið |
| `Purchase Orders` | Innkaupapantanir fyrir verkefnið sem enn hefur ekki borist reikningur fyrir: kostnaður sem þú hefur skuldbundið þig til |
| `Revised profit` | Hagnaður að frádregnum þeim skuldbindingum |

Þegar verkefni er lokið skaltu haka við `Inactive` á því. Það hverfur úr listum og heldur sögu sinni.

## Hvort á ég að nota?

- Ef þú gætir einhvern tíma viljað **efnahagsreikning** fyrir það, eða ef það verður til jafn lengi og fyrirtækið: vídd.
- Ef því lýkur og þú vilt aðeins vita hvort það skilaði hagnaði: verkefni.
- Ef þú vilt aðeins merkja hluti, til dæmis hvaða sölumaður gerði sölu, skaltu nota [sérreit](/customize/custom-fields/) í staðinn.

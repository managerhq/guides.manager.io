---
title: "Skattkóðar"
description: "Settu upp söluskatt, virðisaukaskatt (VSK) eða GST. Skatthlutföll, samsettir skattar, öfug skattskylda og lykillinn sem skatturinn safnast á."
sourceHash: "c373a0837853"
---
Ef þú innheimtir söluskatt, virðisaukaskatt (VSK) eða GST, eða getur fengið skattinn af því sem þú kaupir endurgreiddan, lætur þú Manager vita af því með skattkóðum (á skjánum í Manager heita þeir „VSK%“). Skattkóði er skatthlutfall með heiti sem þú setur á línu í færslu. Manager reiknar þá skattinn og heldur utan um hvað þú skuldar skattyfirvöldum hverju sinni.

Ef þú ert ekki á skrá vegna neins slíks skatts skaltu sleppa þessum kafla. Þegar engir skattkóðar eru til birtast skattreitirnir ekki.

::: tip Athugaðu fyrst hvort til sé tilbúin uppsetning
Opnaðu `Extensions` á efstu stikunni. Fyrir mörg lönd er til pakki sem stofnar réttu skattkóðana fyrir þig, og stundum líka skattskýrslur. Sjá [Viðbætur](/customize/extensions/).
:::

## Hvernig skattur virkar í bókhaldinu þínu

Skattur sem þú innheimtir af viðskiptamönnum er ekki þínar tekjur. Þú innheimtir hann fyrir ríkið. Skattur sem þú greiðir birgjum er ekki þinn kostnaður, ef þú getur fengið hann endurgreiddan. Hvort tveggja fer á einn lykil í efnahagsreikningi, `Tax payable`:

- Skattur af sölu hækkar það sem þú skuldar.
- Skattur af innkaupum lækkar það.
- Staðan er það sem þú þarft að greiða skattyfirvöldum, eða það sem þau eiga að endurgreiða þér.

## Stofna skattkóða

Farðu í `Settings` → `Tax Codes` og smelltu á `New Tax Code`.

| Reitur | Hvað á að slá inn |
|---|---|
| `Name` | Það sem þú sérð þegar þú velur kóðann, til dæmis „GST 10%“ eða „VSK 20% almennt þrep“ |
| `Label` | Valfrjálst. Það sem prentast á skjöl í stað heitisins |
| Skatthlutfall | `Zero (0%)`, `Pass-through (100%)` eða `Custom %` |
| `Rate` | Fyrir `Custom %`: prósentan |
| `Account` | Hvert skatturinn fer. Láttu `Tax payable` standa nema þú þurfir aðskilda lykla |
| `Reverse charged` | Sjá hér að neðan |
| `Custom sales invoice title`, `Custom credit note title` | Ef reikningar með þessum kóða þurfa til dæmis að bera fyrirsögnina „Skattreikningur“ |
| `Inactive` | Felur kóða sem þú notar ekki lengur |

### Hvaða kóða þarf ég?

Stofnaðu einn fyrir hverja skattmeðferð sem skattskýrslan þín biður um að sé gefin upp sérstaklega. Dæmigert safn:

| Kóði | Hlutfall | Fyrir |
|---|---|---|
| Almennt þrep | Hlutfallið í þínu landi | Flesta sölu og flest innkaup |
| Lægra þrep | Lægra hlutfall | Vörur og þjónustu sem bera lægri skatt |
| Núllþrep | `Zero (0%)` | Skattskylt með 0%, til dæmis útflutningur. Er samt gefið upp |
| Undanþegið | `Zero (0%)` | Undanþegna sölu, ef skýrslan þín biður um samtölu hennar |

Kóði með núllhlutfalli reiknar engan skatt, en færslan birtist í skattskýrslum. Lína sem hefur engan skattkóða kemur alls ekki fram í skattskýrslum. Það er munurinn á „skattskylt með 0%“ og „kemur skatti ekkert við“.

## Mörg hlutföll í einum kóða

Sums staðar eru tveir skattar lagðir á sömu söluna, til dæmis alríkisskattur og fylkisskattur. Veldu `Custom %`, síðan `Multiple rates`, og bættu við línu fyrir hvern þátt með reitunum `Name`, `Rate` og `Account`. Hlutföllin leggjast saman og skýrslur sýna hvern þátt fyrir sig.

Hver þáttur er reiknaður af línufjárhæðinni einn og sér. Ef einn skattur er lagður ofan á annan slærð þú inn virka hlutfallið fyrir þann þátt.

Ef þættirnir eru greiddir mismunandi yfirvöldum, eða á mismunandi dögum, skaltu gefa hverjum þætti sinn eigin skuldalykil. `Summary` sýnir þá hvað þú skuldar hverju yfirvaldi, og þú greiðir hverju þeirra með greiðslu á þess eigin lykil.

::: example Fylkis-, sýslu- og samgönguskattur
Sala ber 4% skatt til fylkisins, 1.5% til sýslunnar og 0.75% til samgönguumdæmis. Einn kóði, „Söluskattur 6.25%“, hefur þrjá þætti sem bókast á „Söluskattur fylkis til greiðslu“, „Söluskattur sýslu til greiðslu“ og „Samgönguskattur til greiðslu“.

Sala sem er afhent utan sýslunnar ber ekki sýsluskattinn. Fyrir hana stofnar þú annan kóða, „Söluskattur 4.75%“, með fylkis- og samgönguþættinum eingöngu, sem bókast á sömu tvo lykla.
:::

Stofnaðu einn kóða fyrir hverja samsetningu þátta sem getur átt við. Þegar hlutfall eins þáttar breytist stofnar þú nýja kóða með nýja hlutfallinu og heldur sömu lyklum.

## Fer í gegn (100%)

Með `Pass-through (100%)` er öll línufjárhæðin skattur. Notaðu þetta þegar þú greiðir skatt einan og sér, án nettófjárhæðar, til dæmis virðisaukaskatt af innflutningi sem greiddur er tollinum eða flutningsmiðlara.

## Öfug skattskylda

Við öfuga skattskyldu kaupir þú eitthvað án þess að skattur sé lagður á og þarft að gera grein fyrir skattinum upp á eigin spýtur, eins og þú værir bæði seljandi og kaupandi. Þetta er algengt um þjónustu sem keypt er erlendis frá.

Hakaðu við `Reverse charged` á kóða af gerðinni `Custom %`. Manager reiknar þá skattinn og bókar hann tvisvar, einu sinni sem skatt til greiðslu og einu sinni sem skatt til endurgreiðslu. Færslurnar tvær jafnast út á lyklinum `Tax payable`, fjárhæðin sem þú greiðir birginum er óbreytt og báðar tölurnar koma fram í skattskýrslunum þínum.

::: example Hugbúnaður keyptur erlendis frá fyrir 1,000, með 5% öfugri skattskyldu
| Lykill | Debet | Kredit |
|---|--:|--:|
| Tölvukostnaður | 1,000.00 | |
| VSK til greiðslu | 50.00 | |
| VSK til greiðslu | | 50.00 |
| Viðskiptaskuldir | | 1,000.00 |

Þú greiðir birginum 1,000. Fjárhæðin 50 er gefin upp bæði sem skattur af sölu og sem skattur af innkaupum fyrir þennan kóða.
:::

Kóði með núllhlutfalli myndi skilja eftir sömu stöðu, en skattskýrslur biðja yfirleitt um báðar tölurnar. Til þess er kóði með öfugri skattskyldu.

## Fasthlutfallskerfi

Í fasthlutfallskerfi rukkar þú viðskiptamenn um almenna hlutfallið en greiðir skattyfirvöldum lægri prósentu, og þú færð skatt af innkaupum ekki endurgreiddan. Mismuninum heldur þú sem tekjum.

Settu þetta upp sem kóða með `Multiple rates` og tveimur þáttum:

| Þáttur | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Skatturinn sem viðskiptamaðurinn sér | Til dæmis „GST“ | 10 | Skattlykillinn þinn |
| Hlutinn sem þú heldur | Hafðu autt | -3 | Sami skattlykill |

Viðskiptamaðurinn er rukkaður um 10%. Aðeins 7% verða eftir á skattlyklinum. Hin 3% bætast við tekjulykilinn á línunni.

::: example Sala upp á 100 með þessum kóða
| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur | 110.00 | |
| Sala | | 103.00 |
| VSK til greiðslu | | 7.00 |
:::

Báðir þættirnir eru reiknaðir af fjárhæðinni án skatts. Ef kerfið þitt gefur prósentuna upp sem hlutfall af heildarfjárhæð með skatti skaltu umreikna hana fyrst. Í slíku kerfi notar þú ekki skattkóða á innkaup: skráðu þau með skattinum inniföldum í kostnaðinum.

## Aðskildir skattlyklar

Sjálfgefið bókast allir kóðar á `Tax payable`. Ef þú þarft aðskildar stöður, til dæmis fyrir tvo ólíka skatta sem greiddir eru tveimur yfirvöldum, stofnar þú skuldalykla í [lyklarammanum](/accountants/chart-of-accounts/) og velur þá í reitnum `Account` á skattkóðanum.

## Láttu skattkóða fyllast út sjálfkrafa

Þú vilt sjaldnast velja skattkóða handvirkt á hverja línu.

| Settu sjálfgefið gildi á | Hvar | Áhrif |
|---|---|---|
| Lykil | `Settings` → `Chart of Accounts` → lykillinn → `Autofill` → `Tax Code` | Þegar lykillinn er valinn á línu fyllist kóðinn út |
| Birgðavöru eða utanbirgðavöru | Varan → `Autofill` → `Tax Code` | Þegar varan er valin fyllist kóðinn út |

## Að breyta hlutfalli

Þegar stjórnvöld breyta hlutfalli skaltu **stofna nýjan skattkóða** fyrir nýja hlutfallið og merkja þann gamla með `Inactive`. Ekki breyta hlutfallinu á kóðanum sem fyrir er: þá yrði skatturinn endurreiknaður á öllum eldri færslum sem notuðu hann.

Óvirkur kóði er ekki lengur í boði þegar þú velur skattkóða á línu. Eldri færslur halda honum, og þú getur tekið hakið af `Inactive` ef kóðinn er tekinn aftur í notkun. Kóða sem hefur verið notaður er ekki hægt að eyða. Ef þú endurnefnir gamla kóðann, til dæmis í „GST 10% (til 2025)“, verða eldri skýrslur auðlesnari.

## Næst

- [Skattur á færslum](/tax/tax-on-transactions/): fjárhæðir með og án skatts.
- [Skattskýrslur](/tax/tax-reports/): tölurnar fyrir skattskýrsluna þína og greiðsla skattsins.

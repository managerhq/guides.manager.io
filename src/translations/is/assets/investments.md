---
title: "Fjárfestingar"
description: "Skráðu hlutabréf og önnur verðbréf sem reksturinn á og sýndu þau á markaðsvirði."
sourceHash: "7a347889c95d"
---
Flipinn `Investments` er fyrir verðbréf sem reksturinn á: hlutabréf, hlutdeildarskírteini í sjóðum, skuldabréf. Manager heldur utan um magn hvers og eins og sýnir þau á efnahagsreikningnum á markaðsvirði.

Hann er ekki fyrir bundin innlán eða sparireikninga, sem eru [bankareikningar](/banking/bank-accounts/), né fyrir eigin tæki rekstrarins, sem eru [rekstrarfjármunir](/assets/fixed-assets/).

## Uppsetning

1. Kveiktu á flipanum `Investments` með `Customize`.
2. Smelltu á `New Investment`. Fylltu út reitinn `Name` og, ef þú vilt, reitinn `Code`, til dæmis með auðkenni bréfsins í kauphöll.

Tveir lyklar verða til: `Investments` (eign) og `Investment gains (losses)` (tekjur).

## Kaup

Skráðu greiðslu.

1. Kveiktu á magndálkinum: hakaðu við `Column` → `Qty`.
2. Veldu lykilinn `Investments` á línunni og síðan fjárfestinguna.
3. Skráðu keypta magnið í `Qty` og verðið.

## Sala

Skráðu innborgun á sama hátt: lykillinn `Investments`, fjárfestingin, selda magnið í `Qty` og verðið. Skráðu magnið sem jákvæða tölu. Greiðsla bætir einingum við eign þína og innborgun tekur þær út.

## Miðlaraþóknun og önnur gjöld

Gjald við sölu lækkar fjárhæðina sem þú færð. Bættu því við innborgunina sem annarri línu, á gjaldalykil á borð við „Miðlaraþóknun“, með **neikvæðri** fjárhæð.

::: example
Þú selur 10 hluti á 75.00 og miðlarinn heldur eftir 15.00. Á innborguninni er lína með 10 hlutum á 75.00 á `Investments` og lína upp á −15.00 á „Miðlaraþóknun“. Samtalan, 735.00, er það sem berst inn á bankareikninginn þinn.
:::

Gjald við kaup er önnur, jákvæð lína á greiðslunni. Hvort það fer á gjaldalykil eða bætist við kostnaðarverð fjárfestingarinnar, með því að bóka það á `Investments` → fjárfestingin, fer eftir skatta- og reikningsskilareglum þínum. Spurðu bókarann þinn.

## Markaðsverð

Farðu í `Settings` → `Investment Market Prices` og smelltu á `New Investment Market Price`. Fylltu út `Date` og `Investment` og skráðu verð á einingu. Ef verðið er gefið upp í erlendum gjaldmiðli velur þú gjaldmiðilinn.

Bættu við verði hvenær sem þú vilt uppfæra matið: til dæmis í lok hvers mánaðar eða árs.

## Hvernig fjárfestingar eru metnar

Efnahagsreikningurinn sýnir hverja fjárfestingu á **magn × nýjasta markaðsverð** á skýrsludegi eða fyrr.

Mismunurinn á því virði og því sem þú greiddir fer á `Investment gains (losses)` í rekstrarreikningnum. Líkt og með erlenda gjaldmiðla reiknar Manager þetta í hvert sinn sem skýrsla er keyrð. Þú bókar aldrei endurmat.

Flipinn `Investments` sýnir `Qty`, `Market price` og `Market value` fyrir hverja fjárfestingu.

::: example
Þú kaupir 100 hluti á 20.00: kostnaðarverð 2,000. Í árslok er markaðsverðið 23.00.

- Efnahagsreikningur: `Investments` 2,300.
- Rekstrarreikningur: `Investment gains (losses)` 300.

Árið eftir selur þú alla 100 hlutina á 22.00 og færð 2,200. Það ár sýnir tap upp á 100. Yfir árin tvö er hagnaðurinn 200, sem er það sem þú græddir í raun.
:::

`Reports` → `Realized investment gains (losses)` sýnir þann hluta hagnaðarins sem varð til við raunverulegar sölur.

Þar til markaðsverð dagsett á skýrsludegi eða fyrr er til fyrir fjárfestingu er hún færð á því sem þú greiddir fyrir hana.

## Arður og vextir

Skráðu innborgun á tekjulykil á borð við „Arðstekjur“. Hún breytir hvorki magni né virði fjárfestingarinnar.

---
title: "Læsingardagur"
description: "Komdu í veg fyrir að færslum á loknu tímabili sé bætt við, breytt eða eytt."
sourceHash: "39a4e0c0ca23"
---
Þar sem Manager reiknar skýrslurnar sínar út frá skjölunum þínum breytir breyting á gömlu skjali gömlum skýrslum. Það er gagnlegt á meðan tímabil er opið en hættulegt þegar búið er að skila tölum fyrir það. Læsingardagurinn ver lokin tímabil.

## Stilla hann

1. Farðu í `Settings` → `Lock Date`.
2. Hakaðu við `Lock accounting periods`.
3. Færðu síðasta dag tímabilsins sem þú vilt verja inn í `Until`.
4. Smelltu á `Update`.

Hengilás birtist efst í fyrirtækinu á meðan læsingardagur er stilltur. Haltu bendlinum yfir honum til að sjá dagsetninguna. Smelltu á hann til að fara beint á spjaldið `Lock Date`.

## Hvað hann stöðvar

Færslur sem eru dagsettar **á læsingardeginum eða fyrir hann** er ekki hægt að:

- stofna,
- eyða, eða
- breyta á þann hátt að bókhaldið breytist.

Þú getur áfram lagað það sem hefur ekki áhrif á tölurnar, til dæmis lýsingu, í læstri færslu.

Hann stöðvar líka:

- gengi og einingakostnað birgða sem eru dagsett á læsta tímabilinu,
- `Batch Delete` á læstum færslum,
- innlesnar línur af bankayfirliti sem eru dagsettar á læsingardeginum eða fyrir hann; þeim er sleppt.

`Inventory Cost Correction` endurreiknar aðeins dagsetningar eftir læsingardaginn.

## Hvenær á að færa hann

| Hvenær | Stilltu læsingardaginn á |
|---|---|
| Þú hefur skilað skattskýrslu fyrir tímabil | Síðasta dag þess tímabils |
| Bókarinn þinn hefur lokið ársuppgjörinu | Lokadag reikningsársins |
| Þú hefur lokið við mánuð og yfirfarið hann | Síðasta dag þess mánaðar, ef þú vilt stjórna þessu mánuð fyrir mánuð |

## Að breyta læstu tímabili

Ef þú verður að leiðrétta eitthvað á læstu tímabili:

1. Farðu í `Settings` → `Lock Date` og færðu dagsetninguna aftur, eða taktu hakið úr reitnum.
2. Gerðu breytinguna.
3. Stilltu læsingardaginn aftur.

Á meðan slökkt er á læsingunni er hengilásinn sýndur opinn, til að minna þig á að kveikja á henni aftur.

Læsingardagurinn er vörn gegn óhöppum, ekki öryggishindrun: hver sem getur opnað stillinguna `Lock Date` getur breytt honum. Í netþjóns- og skýjaútgáfunum skaltu aðeins veita þeim þá heimild sem eiga að hafa hana. Sjá [Notendur og aðgangsheimildir](/admin/users-and-permissions/).

::: warning Hugsaðu þig um áður en þú aflæsir
Ef tölur fyrir tímabilið hafa þegar farið til skattyfirvalda, banka eða hluthafa þýðir breyting að bókhaldið stemmir ekki lengur við það sem var skilað. Oft er betra að gera leiðréttinguna á yfirstandandi tímabili og skrá hvers vegna.
:::

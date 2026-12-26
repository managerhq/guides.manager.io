---
title: "Breytingasaga, uppfærslur og viðhald"
navTitle: "Breytingasaga og uppfærslur"
description: "Sjáðu hver breytti hverju og hvenær, haltu Manager uppfærðum og lærðu að lesa útgáfunúmer."
sourceHash: "0a3f02673854"
---
## Breytingasaga

Manager skráir hverja breytingu sem gerð er í fyrirtæki: hverja færslu sem er stofnuð, breytt eða eytt.

Opnaðu fyrirtækið og smelltu á `History` efst til hægri. Þú þarft fullan aðgang að fyrirtækinu.

| Dálkur | Sýnir |
|---|---|
| `Timestamp` | Hvenær |
| `User` | Hver. Í skjáborðsútgáfunni er einn notandi |
| `Description` | Hvaða færsla |
| `Action` | Stofnuð, uppfærð eða eytt |

Síaðu eftir notanda, eftir tegund færslu eða eftir aðgerð. Smelltu á `View` í línu til að sjá gildi færslunnar fyrir og eftir, með gömlu gildin yfirstrikuð.

Til að sjá sögu einnar færslu eingöngu opnar þú færsluna með `View` og smellir á litla hnappinn `History` neðst á skjánum. Hann svarar spurningunni „hvenær var þessi reikningur stofnaður og hver hefur breytt honum síðan?“ án þess að þú þurfir að leita.

Að senda tölvupóst er ekki breyting á bókhaldinu þínu og því kemur það ekki fram undir `History`. Sendur tölvupóstur á sinn eigin lista: sjá hér að neðan.

Not:

- **Eitthvað breyttist og þú veist ekki hvers vegna.** Finndu færsluna undir `History` og sjáðu hver breytti henni og hvernig hún var áður.
- **Einhverju var eytt.** `History` sýnir hvað það innihélt, svo að þú getir skráð það aftur.
- **Það þarf að bakfæra breytingu.** Hnappurinn `Undo` neðst á sögusíðu færir breytingarnar sem þar eru sýndar aftur í fyrri gildi. Ef ein aðgerð breytti mörgum færslum eru þær færðar til baka saman. Afturköllun er ekki hægt að afturkalla, svo að þú skalt fyrst lesa það sem síðan telur upp.
- **Yfirferð.** Eigandi eða bókari getur rennt yfir það sem hefur verið skráð frá því að hann leit síðast á bókhaldið.

::: warning Áður en þú afturkallar
- `Undo` er ekki bundið við nýjustu breytinguna. Þú getur afturkallað hvaða línu sem er á listanum, í hvaða röð sem er.
- Það virkar aðeins ef færslan er enn eins og sú breyting skildi við hana. Ef færslunni hefur verið breytt aftur síðan gerist ekkert: afturkallaðu fyrst seinni breytinguna eða breyttu færslunni handvirkt.
- Lína sem þú afturkallar hverfur úr `History`.
- Færslur vísa hver í aðra. Ef þú afturkallar til dæmis stofnun rekstrarfjármunar hefur það áhrif á innkaupareikninginn sem hann var keyptur með. Þegar aðrar færslur eru háðar þeirri sem þú ert að færa til baka skaltu fyrst taka [öryggisafrit](/admin/backup/).
:::

Breytingasagan er hluti af skrá fyrirtækisins og fylgir því öryggisafritum.

## Tölvupóstur og viðhengi

Við hliðina á `History`:

- `Emails` sýnir hvern tölvupóst sem sendur hefur verið úr fyrirtækinu, ásamt stöðu hans.
- `Attachments` sýnir hverja skrá sem hengd hefur verið við einhverja færslu, um leið og að minnsta kosti ein er til.

## Að uppfæra Manager

Manager er bættur jafnt og þétt og nýjar útgáfur koma oft út. Þú þarft ekki hverja einustu. Uppfærðu þegar útgáfa inniheldur eitthvað sem þú vilt, eða á eins til tveggja mánaða fresti til að dragast ekki aftur úr.

### Útgáfunúmer

Útgáfunúmer er dagsetning og smíðanúmer: `26.5.15.3605` er útgáfan sem kom út 15. maí 2026. Listi yfir útgáfur, með því sem breyttist í hverri, er á [www.manager.io/releases](https://www.manager.io/releases/).

Útgáfan sem þú keyrir er sýnd með gráu letri neðst á hverjum skjá. Í skjáborðsútgáfunni er hún einnig undir `Help` → `About`. Tilgreindu hana þegar þú biður um aðstoð.

### Skjáborðsútgáfan

1. Taktu [öryggisafrit](/admin/backup/) af hverju fyrirtæki.
2. Sæktu nýjustu útgáfuna á [www.manager.io/download](https://www.manager.io/download/).
3. Settu hana upp yfir þá gömlu. Ekki fjarlægja neitt fyrst. Á macOS dregur þú nýja Manager yfir í Applications og lætur hann koma í stað gamla eintaksins.

Uppsetningin hreyfir ekki við gögnunum þínum. Hvert fyrirtæki er uppfært sjálfkrafa í fyrsta skipti sem þú opnar það.

### Netþjónsútgáfan

Sjá [Netþjónsútgáfan](/admin/server-edition/).

### Skýjaútgáfan

Keyrir alltaf nýjustu útgáfuna. Þú þarft ekkert að gera.

::: warning Þú getur ekki farið til baka
Þegar nýrri útgáfa hefur opnað fyrirtæki opnar eldri útgáfa það ekki. Þetta skiptir máli þegar tvær tölvur koma við sögu: ef bókarinn þinn uppfærir og sendir fyrirtækið þitt til baka verður þú líka að uppfæra áður en þú getur flutt það inn. Skýjaútgáfan er alltaf á nýjustu útgáfu, svo að þú skalt uppfæra skjáborðsútgáfuna þína áður en þú flytur inn öryggisafrit sem tekið var úr skýinu.

Ef þú þarft einhvern tíma að fara aftur í eldri útgáfu er eina leiðin að endurheimta öryggisafrit sem tekið var fyrir uppfærsluna.
:::

## Tungumál og útlit

- Tungumálarofinn á efstu stikunni breytir tungumálinu á skjámyndum Manager fyrir þig. Hann breytir ekki gögnunum þínum né því sem prentast með þínum eigin orðum. Manager er til á um sjötíu tungumálum.
- Rofinn fyrir dökkt útlit er við hliðina á honum.

### Hvað tungumálaskipti þýða og hvað ekki

Manager þýðir sín eigin orð: heiti flipa, heiti reita, hnappa, titla skýrslna og heiti innbyggðra reikninga. Hann þýðir ekkert sem þú slóst inn: reikningana og flokkana sem þú stofnaðir, vöruheiti, lýsingar, heiti sérreita, síðufætur.

Innbyggðu heitin á prentuðum skjölum fylgja tungumálinu sem þú vinnur í þá stundina. Til að búa til reikning á frönsku fyrir einn viðskiptamann skiptir þú yfir í frönsku, opnar reikninginn og prentar hann eða sendir í tölvupósti, og skiptir síðan til baka.

Ef þú vinnur á tveimur tungumálum:

- Gefðu þínum eigin reikningum heiti á báðum, til dæmis „Donaciones | Donations“. Innbyggðir reikningar eru þýddir fyrir þig.
- Skrifaðu lýsingar, greiðsluskilmála og síðufætur á tungumáli þess sem á að lesa skjalið.
- Skiptu fram og til baka og skoðaðu skjölin þín á hvoru tungumáli áður en þú sendir nokkurt þeirra.

Með arabísku, dívehí, hebresku, kúrdísku, pastú, persnesku eða úrdú liggur allur skjárinn, og skjölin þín, frá hægri til vinstri.

## Að endurheimta diskpláss

Á skjánum `Businesses` sést stærð skrárinnar hjá hverju fyrirtæki. Smelltu á stærðina til að komast í `Vacuum`, sem endurbyggir skrána og losar pláss sem eyddar færslur skildu eftir. Þess er sjaldan þörf.

## Læsingardagur

Til að koma í veg fyrir að loknum tímabilum sé breytt, sjá [Læsingardagur](/accountants/lock-date/).

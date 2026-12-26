---
title: "Sérreikningar"
description: "Sveigjanlegur staður fyrir lán, tryggingar, geymslufé og allt annað sem þú þarft margar aðskildar stöður fyrir."
sourceHash: "d98f10bb54f2"
---
Stundum þarftu marga reikninga sömu tegundar, hvern með sína stöðu, sem eru hvorki viðskiptamenn, birgjar, starfsmenn né bankareikningar. Ef þú stofnaðir sérstakan lykil í lyklarammanum fyrir hvern þeirra yrði efnahagsreikningurinn ofhlaðinn. Sérreikningar leysa þetta.

Sérreikningur virkar eins og viðskiptamaður eða birgir: hann hefur sína eigin stöðu og allir sérreikningar sömu tegundar leggjast saman í eina línu á efnahagsreikningnum.

## Til hvers þeir nýtast

| Notkun | Hver sérreikningur er | Safnlykill undir |
|---|---|---|
| Lán sem þú hefur tekið | Eitt lán | Skuldum |
| Lán sem þú hefur veitt | Einn lántaki | Eignum |
| Tryggingarfé sem þú geymir frá viðskiptamönnum eða leigjendum | Einn viðskiptamaður eða leigjandi | Skuldum |
| Tryggingar sem þú hefur greitt | Einn leigusali eða birgir | Eignum |
| Geymslufé vegna verksamninga | Einn samningur | Eignum eða skuldum |
| Vörslufé sem þú geymir fyrir umbjóðendur | Einn umbjóðandi | Skuldum |
| Lánareikningar stjórnenda eða hluthafa | Ein manneskja | Skuldum eða eignum |
| Gjafakort og inneignir í verslun | Eitt kort eða einn viðskiptamaður | Skuldum |

Sérreikningar eru eingöngu efnahagslyklar. Þá er ekki hægt að nota fyrir tekjur eða kostnað.

## Uppsetning

1. Kveiktu á flipanum `Special Accounts` með `Customize`.
2. Ákveddu hvar þeir eiga heima á efnahagsreikningnum. Sjálfgefið leggjast allir sérreikningar saman í eina línu sem heitir `Special Accounts` undir eignum. Fyrir skuldir, eða til að aðgreina ólíkar tegundir, stofnar þú sérsniðna safnlykla: `Settings` → `Control Accounts`, fyrir sérreikninga, `New Control Account`, með heiti á borð við „Lánaskuldir“ og réttan flokk á efnahagsreikningnum. Sjá [Safnlyklar](/accountants/control-accounts/).
3. Smelltu á `New Special Account` (á hnappnum kallar Manager stakan sérreikning „undirlykil“).

| Reitur | Hvað á að skrá |
|---|---|
| `Name` | Til dæmis „Tækjalán, First Bank“ |
| `Code` | Valfrjálst |
| `Currency` | Ef staðan er í erlendum gjaldmiðli |
| `Tax Code` | Sjálfgefinn skattkóði (á skjánum „VSK%“) fyrir færslur á reikninginn, ef við á |
| `Division` | Ef þú notar víddir |
| `Control account` | Safnlykillinn sem hann leggst saman í |

## Notkun

Á hvaða línu sem er í innborgun, greiðslu, reikningi eða dagbókarfærslu velur þú safnlykilinn (til dæmis „Lánaskuldir“) og síðan sérreikninginn.

::: example Lán
1. Safnlykillinn „Lánaskuldir“ undir skuldum. Í honum er sérreikningurinn „Tækjalán, First Bank“.
2. Lánið berst: innborgun upp á 30,000 á „Lánaskuldir“ → „Tækjalán, First Bank“.
3. Í hverjum mánuði greiðir þú 900 af láninu, þar af 200 í vexti: greiðsla með tveimur línum, 700 á sérreikninginn og 200 á lykilinn „Vaxtagjöld“.

Flipinn `Special Accounts` sýnir stöðuna sem enn er ógreidd.
:::

::: example Tryggingarfé viðskiptamanns
1. Safnlykillinn „Tryggingarfé viðskiptamanna“ undir skuldum. Einn sérreikningur fyrir hvern viðskiptamann.
2. Tryggingarfé móttekið: innborgun á sérreikninginn.
3. Tryggingarfé endurgreitt: greiðsla á sérreikninginn.
:::

::: example Vörslufé
Umsjónaraðili fasteigna innheimtir leigu fyrir eigendur húsanna sem hún sér um. Hún stofnar safnlykilinn „Vörslufé til greiðslu“ undir skuldum og einn sérreikning fyrir hverja fasteign. Móttekin leiga fer á sérreikning fasteignarinnar. Peningar sem greiddir eru áfram til eigandans, eða varið er í fasteignina, fara út af honum. Efnahagsreikningurinn sýnir eina línu sama hve mörgum fasteignum hún sér um og flipinn `Special Accounts` sýnir hvað geymt er fyrir hverja þeirra.
:::

::: example Inneign í verslun
1. Safnlykillinn „Inneignir viðskiptamanna“ undir skuldum. Einn sérreikningur fyrir hvert gjafakort eða hvern viðskiptamann.
2. Gjafakort er selt á 400: innborgun á sérreikninginn.
3. Viðskiptamaðurinn kaupir eitthvað fyrir 500 og notar kortið: innborgun með tveimur línum, 500 á sölulykilinn þinn og −400 á sérreikninginn. Viðskiptamaðurinn greiðir þau 100 sem eftir standa.

Sérreikningurinn er aftur kominn í núll, svo ekki er hægt að nota sömu inneignina tvisvar. Þú getur flett upp stöðu viðskiptamanns á flipanum `Special Accounts` jafnvel þótt hann gleymi kortinu.
:::

Þegar sérreikningur er ekki lengur í notkun, til dæmis lán sem hefur verið greitt upp, breytir þú honum og hakar við `Inactive`. Ekki er hægt að eyða honum á meðan færslur vísa í hann.

## Sérreikningur eða eitthvað annað?

| Þú þarft | Notaðu |
|---|---|
| Eitt eða tvö lán | Venjulegur skuldalykill í lyklarammanum nægir |
| Margar stöður sömu tegundar | Sérreikninga |
| Stöðu fyrir hvern eiganda | [Eigendareikninga](/assets/capital-accounts/) |
| Stöðu fyrir hvern viðskiptamann vegna vöru og þjónustu | [Viðskiptamenn](/sales/customers/) |
| Fyrirframgreiðslu frá viðskiptamanni upp í reikning | Eigin reikning viðskiptamannsins: sjá [Að fá greitt](/sales/getting-paid/) |

---
title: "Öryggisafritun og endurheimt"
description: "Taktu afrit af fyrirtæki sem þú getur endurheimt eftir mistök, tölvubilun eða þjófnað. Hversu oft, hvar á að geyma það og hvernig þú nærð gögnunum aftur."
sourceHash: "2274e2bbb696"
---
Öryggisafrit er afrit af einu fyrirtæki í einni skrá. Með því getur þú náð bókhaldinu þínu aftur eftir diskbilun, stolna fartölvu eða mistök sem ekki er hægt að afturkalla. Án þess gætir þú tapað öllu.

Í skjáborðsútgáfunni og netþjónsútgáfunni eru **öryggisafrit á þína ábyrgð**. Ekkert tekur þau fyrir þig.

## Að taka öryggisafrit

1. Opnaðu fyrirtækið.
2. Smelltu á `Backup` efst til hægri.
3. Veldu valkostina:

| Valkostur | Hvað hann gerir |
|---|---|
| `Timestamp` | Bætir dagsetningu dagsins við skráarheitið, til dæmis `Northwind (2026-03-31).manager`. Hakaðu við hann svo að öryggisafrit skrifi ekki hvert yfir annað |
| `Attachments` | Tekur með skrárnar sem þú hefur hengt við færslur. Öryggisafritið verður þá `.tar`-skrá sem inniheldur fyrirtækið og viðhengi þess |

4. Vistaðu skrána.

Öryggisafrit geymir eitt fyrirtæki. Ef þú heldur utan um mörg fyrirtæki skaltu taka afrit af hverju þeirra.

::: warning Viðhengi eru geymd sér
`.manager`-skráin geymir öll bókhaldsgögnin þín: færslur, stillingar, breytingasögu og skrá yfir sendan tölvupóst. Hún geymir **ekki** viðhengdar skrár, til dæmis skannaða reikninga. Ef þú notar viðhengi skaltu haka við `Attachments`, annars eru þau ekki í öryggisafritinu.
:::

## Hvar á að geyma öryggisafrit

Öryggisafrit á sama diski og frumritið ver þig gegn mistökum en ekki gegn því að missa tölvuna. Geymdu afrit annars staðar:

- á utanáliggjandi drifi sem þú tekur úr sambandi á eftir,
- í skýjageymslu,
- á annarri tölvu.

Geymdu fleiri en eitt. Ef eitthvað fór úrskeiðis fyrir þremur vikum og þú tókst fyrst eftir því í dag er sama villan í öryggisafritinu frá því í gær.

## Hversu oft

Prófið er einfalt: taktu öryggisafrit nógu oft til að þú værir fús og fær um að skrá aftur allt sem hefur verið skráð frá síðasta afriti.

| Notkun | Taktu öryggisafrit |
|---|---|
| Dagleg notkun | Hvern dag sem þú skráir gögn, eða að minnsta kosti vikulega |
| Fyrir fjöldaaðgerð eða innflutning bankayfirlits | Í hvert skipti |
| Áður en Manager er uppfærður | Í hvert skipti |
| Eftir að mánuði eða ári er lokað | Geymdu það öryggisafrit til frambúðar |

Einföld regla: hakaðu við `Timestamp` og taktu öryggisafrit í lok hvers vinnudags í möppu sem skýjageymslan þín samstillir.

## Að endurheimta öryggisafrit

Að endurheimta þýðir að flytja öryggisafritið inn sem fyrirtæki.

1. Farðu á skjáinn `Businesses`.
2. Smelltu á `Add Business` → `Import Business`.
3. Veldu öryggisafritsskrána: `.manager`-skrá, eða `.tar`-skrá ef viðhengi fylgja með.
4. Smelltu á `Import Business`.

Innflutningurinn **skrifar aldrei yfir** fyrirtæki sem er til fyrir. Ef til er fyrirtæki með sama heiti bætist innflutta fyrirtækið við með tölu á eftir heitinu, til dæmis „Northwind(1)“. Gakktu úr skugga um að þetta sé fyrirtækið sem þú vilt, fjarlægðu síðan það gamla og endurnefndu það nýja.

Innflutta fyrirtækið fær heiti skrárinnar. Öryggisafrit sem tekið er með `Timestamp` kemur því inn með dagsetningunni í heitinu, til dæmis „Northwind (2026-03-31)“, og þannig sérðu hvaða afrit þú ert með fyrir framan þig. Til að losna við dagsetninguna endurnefnir þú skrána áður en þú flytur hana inn, eða notar `Rename` á eftir. Þetta hefur engin áhrif á nafnið sem prentast á skjölin þín: það er `Business Name` undir `Settings` → `Business Details`.

Opnaðu innflutta fyrirtækið og skoðaðu `Summary` áður en þú treystir á það. Gættu þess síðan að aðeins eitt eintak sé í notkun. Tvö fyrirtæki með næstum sama heiti bjóða þeirri hættu heim að skráð sé í rangt fyrirtæki.

Æfðu endurheimt einu sinni áður en þú þarft á henni að halda.

Eldri útgáfa af Manager getur ekki opnað öryggisafrit sem tekið var í nýrri útgáfu. Uppfærðu Manager fyrst.

## Að afturkalla án öryggisafrits

Vegna einna stakra mistaka þarftu ef til vill ekkert öryggisafrit:

- **Breyttu** röngu færslunni **eða eyddu** henni. Skýrslur leiðrétta sig sjálfar.
- **Breytingasagan**, efst til hægri í fyrirtækinu, sýnir hverja breytingu, hver gerði hana og hvenær, og hvernig færsla leit út áður. Sjá [Breytingasaga, uppfærslur og viðhald](/admin/history-and-updates/).
- **Fyrirtæki sem er fjarlægt** er ekki eytt. Það fer í ruslafötu og þaðan getur þú endurheimt það.

## Að fjarlægja fyrirtæki

Á skjánum `Businesses` smellir þú á `Remove Business`, velur fyrirtækið og staðfestir. Það færist í ruslafötuna.

Smelltu á ruslafötutáknið til að sjá fyrirtæki sem hafa verið fjarlægð. Þar getur þú valið `Restore Business`. Varanleg eyðing er aðeins möguleg þegar fyrirtæki hefur verið í ruslafötunni lengur en 30 daga.

## Skýjaútgáfan

Í skýjaútgáfunni geymir þjónustan öryggisafrit fyrir þig. Þú getur samt sótt þitt eigið með `Backup` og það er skynsamlegt að gera það við hver áramót reikningsárs.

## Skjáborðsútgáfan: sjálfvirkt afrit utan tölvunnar

Skjáborðsútgáfan geymir öll fyrirtæki í einni gagnamöppu. Ef þú færir þá möppu inn í möppu sem skýjageymsla samstillir afritast hver breyting sjálfkrafa út af tölvunni þinni: sjá [Að flytja fyrirtæki](/admin/moving-data/). Þetta er gagnleg viðbót en kemur ekki í stað dagsettra öryggisafrita, því að mistök samstillast líka.

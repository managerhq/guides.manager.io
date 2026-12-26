---
title: "Að flytja fyrirtæki og hvar gögnin þín eru geymd"
navTitle: "Að flytja fyrirtæki"
description: "Hvar Manager geymir gögnin þín, hvernig þú flytur fyrirtæki á aðra tölvu eða í aðra útgáfu og hvernig þú deilir því með bókaranum þínum."
sourceHash: "5a6219c20207"
---
## Hvar gögnin þín eru

Hvert fyrirtæki er ein skrá með endingunni `.manager` sem heitir eftir fyrirtækinu. Allar útgáfur nota sama snið.

Í skjáborðsútgáfunni og netþjónsútgáfunni eru skrárnar í **gagnamöppu**. Sjálfgefið er það mappa sem heitir `Manager.io` inni í Documents-möppunni þinni.

| Í gagnamöppunni | Geymir |
|---|---|
| ``Businesses`` | Eina `.manager`-skrá fyrir hvert fyrirtæki |
| ``Blobs``, ``Packs`` | Innihald viðhengja |
| ``Trash`` | Fyrirtæki sem þú hefur fjarlægt |
| ``Users`` | Notendaaðganga (netþjónsútgáfan) |

Skjárinn `Businesses` sýnir þær `.manager`-skrár sem hann finnur í möppunni ``Businesses`` í hvert sinn sem hann opnast. Ekkert úr bókhaldinu þínu er geymt í forritinu sjálfu.

Uppsetningar úr eldri útgáfum geta í staðinn geymt gögnin sín í forritsgagnamöppu stýrikerfisins. Manager heldur áfram að nota þá möppu ef hann finnur fyrirtækin þín þar.

### Að skipta um gagnamöppu (skjáborðsútgáfan)

Notaðu valmyndina: `File` → `Change Data Folder...`. Veldu möppuna og endurræstu Manager. `File` → `Reset Data Folder` skiptir aftur yfir í sjálfgefnu möppuna.

Þótt þú skiptir um möppu flytjast skrárnar þínar ekki. Afritaðu innihald gömlu möppunnar sjálfur yfir í þá nýju, með Manager lokaðan.

Ástæður til að skipta: til að hafa gögnin á öðru drifi, eða inni í möppu sem skýjageymsla samstillir.

::: warning Ein tölva í einu
Með því að samstilla gagnamöppuna færðu afrit annars staðar. Það gerir Manager ekki að fjölnotendakerfi. Opnaðu aldrei sama fyrirtækið á tveimur tölvum samtímis: þá verða til afrit sem stangast á. Ef margir eiga að vinna á sama tíma skaltu nota netþjónsútgáfuna eða skýjaútgáfuna.
:::

## Að flytja fyrirtæki á aðra tölvu

1. Á gömlu tölvunni: opnaðu fyrirtækið, smelltu á `Backup`, hakaðu við `Attachments` ef þú notar viðhengi og vistaðu skrána.
2. Komdu skránni yfir á nýju tölvuna.
3. Á nýju tölvunni: settu Manager upp, veldu síðan `Add Business` → `Import Business` og veldu skrána.

Þetta virkar á milli Windows, macOS og Linux.

Manager á nýju tölvunni verður að vera sama útgáfa eða nýrri. Ef þú ert í vafa skaltu fyrst setja upp nýjustu útgáfuna þar.

## Að flytja á milli útgáfa

Sömu tvö skrefin flytja fyrirtæki á milli skjáborðsútgáfunnar, netþjónsútgáfunnar og skýjaútgáfunnar, í hvaða átt sem er:

1. `Backup` þar sem fyrirtækið er núna.
2. `Add Business` → `Import Business` þar sem það á að vera.

| Frá → til | Athugasemdir |
|---|---|
| Skjáborð → ský eða netþjónn | Bættu síðan við notendum fyrir samstarfsfólkið þitt. Hættu að nota skjáborðseintakið, eða fjarlægðu það, svo að enginn skrái gögn á röngum stað |
| Ský eða netþjónn → skjáborð | Notendaaðgangar eru ekki hluti af skrá fyrirtækis og í skjáborðsútgáfunni er engin innskráning |
| Netþjónn → ský, eða einn netþjónn → annar | Notendaaðgangar flytjast ekki: stofnaðu þá aftur. Aðgangsheimildirnar sem settar eru fyrir hvert notendanafn eru geymdar í fyrirtækinu, svo að þær gilda aftur um leið og notandi með sama notendanafn fær fyrirtækið |

## Að vinna með bókaranum þínum

| Fyrirkomulag | Hvernig |
|---|---|
| Þið notið bæði skjáborðsútgáfuna | Sendu öryggisafrit. Bókarinn flytur það inn, vinnur í því og sendir öryggisafrit til baka, sem þú flytur inn. **Aðeins annað ykkar má skrá gögn á meðan**, því að ekki er hægt að sameina eintökin tvö |
| Þú notar skýið eða netþjón | Bættu bókaranum við sem notanda. Þið vinnið bæði í sama fyrirtækinu, samtímis ef þið viljið |
| Bókarinn þarf aðeins að skoða | Sendu öryggisafrit. Hann flytur það inn til að fara yfir það og sendir þér lista yfir breytingar sem þarf að gera |

Til að finna bókara sem þekkir Manager, sjá skrána á [www.manager.io](https://www.manager.io/accountants/).

## Að afrita fyrirtæki

Til að prófa eitthvað áhættusamt, eða til að stofna nýtt fyrirtæki með sömu uppsetningu og fyrirtæki sem er til fyrir:

1. Taktu öryggisafrit.
2. Flyttu það inn. Það kemur inn sem annað fyrirtæki með tölu á eftir heitinu.
3. Endurnefndu það: opnaðu það og smelltu á `Rename` við hliðina á heitinu efst.

Undir `Extensions` er einnig tól til að afrita uppsetningu, án færslna, úr einu fyrirtæki í annað.

## Að endurnefna fyrirtæki

Opnaðu það og smelltu á `Rename` við hliðina á heiti þess. Skráin á diskinum er endurnefnd um leið.

Þetta breytir aðeins heitinu á listanum `Businesses`. Nafnið sem prentast á reikninga og skýrslur er `Business Name` undir `Settings` → `Business Details`, og þar breytir þú því. Hvorug breytingin hreyfir við bókhaldsgögnunum þínum eða öryggisafritum sem þú tókst áður.

## Skrá sem opnast ekki

| Skilaboð | Merking | Hvað á að gera |
|---|---|---|
| Nýrri útgáfu er krafist | Skráin var síðast vistuð í nýrri útgáfu af Manager en þeirri sem þú keyrir | Uppfærðu Manager |
| Gagnagrunnurinn er skemmdur | Skráin er skemmd, yfirleitt vegna diskvandamáls eða samstillingar sem var rofin | Endurheimtu nýjasta öryggisafritið þitt. Í skilaboðunum er einnig lýst endurheimtaraðferð fyrir tæknifólk |

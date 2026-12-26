---
title: "Að rata um Manager"
description: "Hlutar skjásins og hnapparnir sem virka eins á öllum flipum."
sourceHash: "026399421cb0"
---
Manager lítur eins út á öllum skjám. Þegar þú veist hvernig einn flipi virkar kanntu á þá alla.

## Skjárinn Fyrirtæki

Þetta er fyrsti skjárinn. Hann sýnir lista yfir fyrirtækin þín. Smelltu á nafn til að opna fyrirtæki.

Efst á skjánum:

| Atriði | Til hvers það er |
|---|---|
| `Businesses` | Aftur í listann yfir fyrirtæki |
| `Users` | Fólk sem getur skráð sig inn (netþjóns- og skýjaútgáfa) |
| `Extensions` | Viðbætur, þar á meðal skattauppsetningar fyrir einstök lönd |
| `Support` | Hvar þú færð aðstoð |

Á efstu stikunni er líka tungumálaval og rofi fyrir dökkt útlit. Í netþjóns- og skýjaútgáfunni sýnir hún nafnið þitt og `Logout`.

## Inni í fyrirtæki

| Hluti skjásins | Hvað þar er |
|---|---|
| Efst til vinstri | Nafn fyrirtækisins, ásamt `Rename` |
| Efst til hægri | `Backup`, `History`, `Emails` og `Attachments` þegar þú ert með einhver viðhengi |
| Vinstra megin | Fliparnir. Tala við hlið flipa segir hve margar færslur hann geymir |
| Undir flipunum | `Customize`, sem kveikir og slekkur á flipum |
| Hægra megin | Flipinn sem þú ert að vinna í |
| Neðst á hverjum skjá | Útgáfan af Manager sem þú ert að keyra, með gráu letri |

Tvö lítil tákn eru í línunni fyrir ofan flipann sem þú ert að vinna í:

| Tákn | Hvað það gerir |
|---|---|
| Þrjú strik | Minnkar flipana vinstra megin niður í tákn svo meira pláss verði á litlum skjá. Bentu á tákn til að sjá heiti flipans. Smelltu aftur á strikin til að fá heitin til baka |
| Gríma | Gerir tölurnar á `Summary` og í listum óskýrar, fyrir þau tilvik þegar einhver sér á skjáinn þinn: viðskiptamaður við afgreiðsluborðið, gestur við skrifborðið þitt. Borði birtist með textanum `Obscure mode is on. Financial figures are concealed.` Bentu á tölu til að lesa hana eina. Spjöld, skjalasýn og skýrslur eru ekki gerð óskýr |

Vafrinn þinn man báðar stillingarnar. Þær eru ekki geymdar í fyrirtækinu.

## Flipi er listi

Smelltu á flipa eins og `Customers` og þú færð lista. Allir listar virka eins.

| Stjórntæki | Hvar | Hvað það gerir |
|---|---|---|
| `New Customer`, `New Receipt`, … | Efst til hægri, blátt | Opnar tómt spjald til að bæta við færslu |
| `Search` | Efst til hægri | Felur línur sem innihalda ekki það sem þú slærð inn |
| `Edit` | Fremst í hverri línu | Opnar spjaldið til að breyta færslunni |
| `View` | Fremst í hverri línu | Sýnir fullbúið skjalið, tilbúið til prentunar eða sendingar í tölvupósti |
| Dálkafyrirsagnir | Efst í listanum | Smelltu til að raða |
| Bláar tölur | Inni í listanum | Smelltu til að sjá úr hverju þær eru samsettar |
| `Edit columns` | Neðst til hægri | Veldu hvaða dálka listinn sýnir og í hvaða röð |
| `Form Defaults` | Neðst til hægri | Stilltu gildi sem nýjar færslur eiga að byrja með |
| `Batch Operations` | Neðst til hægri | Stofnaðu, breyttu eða eyddu mörgum færslum í einu |
| `Copy to clipboard` | Neðst til hægri | Afritaðu listann svo þú getir límt hann inn í töflureikni |

Fjallað er um þau fjögur síðustu í [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

## Spjald stofnar eða breytir færslu

Spjöld eru með reiti frá toppi til botns og hnappa neðst.

| Hnappur | Hvað hann gerir |
|---|---|
| `Create` | Vistar nýja færslu |
| `Create & add another` | Vistar hana og opnar tómt spjald fyrir þá næstu |
| `Update` | Vistar breytingar á færslu sem er þegar til |
| `Delete` | Fjarlægir færsluna. Manager spyr fyrst `Are you sure?` |

Gott að vita um spjöld:

- **Gátreitir kalla fram fleiri reiti.** Margir valkvæðir eiginleikar eru gátreitur. Hakaðu við hann og þá birtast reitirnir fyrir þann eiginleika. Ef þú finnur ekki reit sem lýst er í leiðbeiningum skaltu leita að gátreit með því heiti.
- **Reitir birtast aðeins þegar hægt er að nota þá.** `Tax Code` sést ekki fyrr en þú hefur stofnað skattkóða (á skjánum „VSK%“). `Currency` sést ekki fyrr en þú hefur bætt við erlendum gjaldmiðli. `Division` sést ekki fyrr en þú hefur stofnað vídd (deild).
- **Línur.** Skjöl eins og reikningar eru með línur. Smelltu á `Add line` til að fá eina í viðbót.
- **Þú getur ekki eytt því sem er í notkun.** Ef þú reynir að eyða viðskiptamanni sem á reikninga neitar Manager og telur upp reikningana.

## Skjalasýn sýnir fullbúið skjalið

Smelltu á `View` í línu til að sjá skjalið eins og viðskiptamaðurinn sæi það. Hnapparnir efst:

| Hnappur | Hvað hann gerir |
|---|---|
| `Edit` | Aftur á spjaldið |
| `Clone` | Byrjar nýtt skjal sömu tegundar með sama innihaldi |
| `Copy to` | Byrjar skjal annarrar tegundar út frá þessu. Til dæmis verður tilboð að sölupöntun og síðan að sölureikningi |
| `Print` | Prentar það |
| `PDF` | Sækir það sem PDF-skrá |
| `Email` | Sendir það í tölvupósti sem PDF. Sést eftir að þú setur upp [tölvupóst](/customize/email/) |

Manager hefur skjalið jafn einfalt og það sem þú skráðir. Dálki sem engin lína notar er sleppt: reikningur þar sem engin lína er með `Qty` er prentaður án dálka fyrir magn og einingarverð.

Þú getur hengt skrár, til dæmis skannaðan reikning frá birgi, við hvaða færslu sem er úr skjalasýn hennar. Litli hnappurinn `History` neðst í skjalasýn telur upp allar breytingar sem gerðar hafa verið á færslunni. Sjá [Breytingasaga og uppfærslur](/admin/history-and-updates/).

## Bláar tölur eru tenglar

Hægt er að smella á nánast allar samtölur í Manager. Á flipanum `Summary` smellirðu á stöðu til að sjá færslurnar í henni. Á flipanum `Customers` smellirðu á töluna í dálkinum `Accounts receivable` hjá viðskiptamanni til að sjá reikninga hans og greiðslur. Þetta kallast að bora sig niður og er fljótlegasta leiðin til að svara spurningunni „hvaðan kemur þessi tala?“.

## Stillingar

Flipinn `Settings` er safn flísa í stafrófsröð. Þær sem þú notar nú þegar eru efst. Þær sem þú hefur ekki notað enn eru daufari, fyrir neðan línu. Sumar flísar birtast ekki fyrr en þú kveikir á flipanum sem þær tilheyra: `Inventory Kits` þarf til dæmis flipann `Inventory Items`. Allur listinn er í [Allar stillingar](/reference/settings/).

## Að fá aðstoð

- Leitaðu í þessum leiðbeiningum með leitarreitnum efst á þessari síðu.
- Spyrðu á [spjallborðinu](https://forum.manager.io).

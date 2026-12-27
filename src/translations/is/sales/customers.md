---
title: "Viðskiptamenn"
description: "Skráðu einstaklinga og fyrirtæki sem þú selur í reikning, sjáðu hvað hver og einn skuldar og sendu reikningsyfirlit."
sourceHash: "810b109ce1fd"
---
Viðskiptamaður í Manager er sá sem þú sendir reikninga og greiðir síðar. Þú þarft ekki að stofna viðskiptamann fyrir þann sem staðgreiðir: skráðu [innborgun](/banking/receipts-and-payments/) og sláðu inn nafnið.

Kveiktu á flipanum `Customers` með `Customize`.

## Að bæta við viðskiptamanni

Opnaðu `Customers`, smelltu á `New Customer`, fylltu út spjaldið og smelltu á `Create`.

| Reitur | Hvað hann gerir |
|---|---|
| `Name` | Nafn viðskiptamannsins, prentað á skjöl |
| `Code` | Valfrjálst. Þú getur slegið inn kennið í stað nafnsins þegar þú velur viðskiptamanninn |
| `Credit limit` | Það mesta sem þú sættir þig við að hann skuldi þér. Manager sýnir hve mikið er eftir af heimildinni. Hann kemur ekki í veg fyrir að þú reikningsfærir umfram hana |
| `Currency` | Birtist ef þú ert með erlenda gjaldmiðla. Öll tilboð, pantanir, reikningar og kreditreikningar þessa viðskiptamanns eru þá í þeim gjaldmiðli |
| `Billing address` | Fyllist sjálfkrafa út á tilboðum, pöntunum, reikningum og kreditreikningum |
| `Delivery address` | Fyllist út á afhendingarseðlum. Birtist ef þú notar flipann `Delivery Notes` |
| `Email` | Notað þegar þú sendir viðskiptamanninum skjal í tölvupósti |
| `Division` | Birtist ef þú notar víddir |
| `Control account` | Birtist ef þú hefur stofnað sérsniðna safnlykla fyrir viðskiptamenn |
| `Autofill` → `Sales Invoice` → `Due date` | Greiðsluskilmálar þínir fyrir þennan viðskiptamann, til dæmis `Net` 30 `Days`. Nýir reikningar á viðskiptamanninn byrja með þessum skilmálum |
| `Autofill` → `Billable Time` → `Hourly rate` | Birtist ef þú notar útseldan tíma |
| `Inactive` | Felur viðskiptamanninn í listum. Sagan varðveitist |

::: tip Til hvers kenni eru gagnleg
Með `Code` má greina á milli tveggja viðskiptamanna með sama nafni. Það gerir þér líka kleift að setja hverja deild eða hvert útibú stórs viðskiptamanns upp sem sérstakan viðskiptamann, hvern með sína reikninga og sína stöðu.
:::

Fyrir allt annað sem þú vilt halda utan um varðandi viðskiptamann, svo sem útkeyrsluleið eða sölusvæði, bætirðu við [sérreit](/customize/custom-fields/).

Nýr viðskiptamaður skuldar ekkert. Ef viðskiptamaður skuldaði þér þegar peninga þegar þú byrjaðir að nota Manager skaltu skrá ógreidda reikninga hans: sjá [Upphafsstöður](/accountants/starting-balances/).

## Að fjarlægja viðskiptamann

Þú getur aðeins eytt viðskiptamanni á meðan ekkert vísar í hann: `Edit`, síðan `Delete`. Þegar viðskiptamaður er kominn með reikninga eða aðrar færslur neitar Manager og sýnir hvað vísar í hann. Hakaðu þá við `Inactive` í staðinn. Taktu hakið af ef viðskiptamaðurinn snýr aftur.

## Að lesa listann

Notaðu `Edit columns` til að velja dálka. Þeir gagnlegustu:

| Dálkur | Merking |
|---|---|
| `Accounts receivable` | Það sem viðskiptamaðurinn skuldar þér núna, í hans gjaldmiðli. Smelltu til að sjá færslurnar á bak við töluna |
| `Status` | `Paid` þegar staðan er núll, `Unpaid` þegar hann skuldar þér, `Overpaid` þegar þú skuldar honum |
| `Available credit` | `Credit limit` að frádregnu `Accounts receivable`. Autt ef engin heimild er skráð |
| `Uninvoiced` | Útseldur tími og endurrukkaður kostnaður vegna viðskiptamannsins sem þú hefur ekki reikningsfært enn. Smelltu til að reikningsfæra |
| `Qty to deliver` | Vörur sem þú hefur reikningsfært á viðskiptamanninn en ekki afhent enn |
| `Qty to invoice` | Vörur sem þú hefur afhent viðskiptamanninum en ekki reikningsfært enn |
| `Withholding tax receivable` | Skattur sem viðskiptamaðurinn hélt eftir af greiðslum og þú bíður eftir staðfestingu á |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Hve mörg skjöl af hverri gerð viðskiptamaðurinn á. Smelltu á tölu til að sjá þau |

Samtala dálksins `Accounts receivable` er línan `Accounts receivable` í efnahagsreikningnum þínum.

## Viðskiptamaður með inneign

`Overpaid` og neikvæð tala í `Accounts receivable` þýða að þú skuldar viðskiptamanninum. Það gerist þegar:

- hann greiddi fyrirfram áður en þú gafst út reikning,
- hann greiddi tvisvar eða greiddi of mikið, eða
- þú gafst út kreditreikning eftir að hann hafði greitt.

Inneignin gengur sjálfkrafa upp í næsta reikning hans. Ef þú vilt frekar greiða peningana til baka, sjá [Kreditreikningar og endurgreiðslur](/sales/credit-notes/).

## Reikningsyfirlit

Reikningsyfirlit er samantekt sem þú sendir viðskiptamanni til að minna hann á hvað hann skuldar. Til eru tvær gerðir og báðar eru undir `Reports`:

| Skýrsla | Sýnir | Notaðu hana |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Hvern ógreiddan reikning með gjalddaga og eftirstöðvum | Til að ganga á eftir greiðslu |
| `Customer Statements (Transactions)` | Alla reikninga, kreditreikninga og greiðslur á tímabili, með hlaupandi stöðu | Þegar viðskiptamaður vill bera bókhald sitt saman við þitt |

Smelltu á skýrsluna, síðan á `New Report`, veldu viðskiptamanninn og dagsetningar og smelltu á `Create`. Úr yfirlitinu geturðu valið `Print`, búið til `PDF` eða sent það með `Email`.

Yfirlit hefur engin áhrif á bókhaldið þitt. Á viðskiptayfirliti eru reikningar í debet (viðskiptamaðurinn skuldar meira) og greiðslur í kredit (viðskiptamaðurinn skuldar minna).

::: note Staðgreiðslusala er ekki á yfirlitum
Yfirlit sýnir það sem fór í gegnum stöðu viðskiptamannsins á `Accounts receivable`. Sala sem var aðeins skráð sem innborgun á tekjulykil kom aldrei við þá stöðu og birtist því ekki, jafnvel þótt þú hafir valið viðskiptamanninn í `Paid by`.
:::

## Hver skuldar þér og hve lengi

`Reports` → `Aged Receivables` sýnir ógreidda reikninga eftir því hve langt þeir eru komnir fram yfir gjalddaga. Skoðaðu skýrsluna vikulega. Sjá [Allar skýrslur](/reports/all-reports/).

## Viðskiptavinagátt

Í netþjóns- og skýjaútgáfunni geturðu leyft viðskiptamanni að skoða sín eigin skjöl á netinu.

### Að setja gátt upp

Farðu í `Settings` → `Customer Portals`, smelltu á `New Customer Portal`, veldu viðskiptamanninn og hakaðu við það sem hann má sjá: tilboð, sölupantanir, sölureikninga, kreditreikninga, afhendingarseðla.

### Að veita viðskiptamanninum aðgang

Það er hvorki notandanafn né lykilorð. Gáttin er vefslóð sem inniheldur langt, tilviljunarkennt auðkenni og hver sem hefur slóðina getur opnað hana.

1. Í `Settings` → `Customer Portals` smellirðu á `View` við gáttina.
2. Reiturinn `Customer Portal` sýnir tengil, `Go to Customer Portal`. Afritaðu slóð tengilsins.
3. Sendu viðskiptamanninum slóðina.

### Það sem viðskiptamaðurinn sér

- Síðuna `Summary` með nafni hans, heimilisfangi reiknings, afhendingarstað og netfangi eins og þú hefur skráð þau.
- Lista fyrir hverja gerð skjala sem þú hakaðir við. Reikningalistinn sýnir heildarfjárhæð hvers reiknings, eftirstöðvar og hvort hann er greiddur.
- Hvert skjal má opna og prenta.

Gáttin er eingöngu til skoðunar. Viðskiptamaðurinn getur engu breytt og sér hvorki innborganir, yfirlit né skýrslur. Hún les raungögnin þín, svo nýr eða breyttur reikningur birtist næst þegar hann lítur inn.

### Gott að vita

- Vafri viðskiptamannsins þarf að ná sambandi við Manager hjá þér. Í skýjaútgáfunni er það alltaf svo. Í netþjónsútgáfunni þarf netþjónninn þinn að vera aðgengilegur af internetinu. Í borðtölvuútgáfunni opnast tengillinn aðeins á þinni eigin tölvu.
- Til að breyta því sem viðskiptamaðurinn sér breytirðu gáttinni og hakar við skjalagerðir eða tekur hakið af þeim.
- Til að loka gáttinni breytirðu henni og smellir á `Delete`. Slóðin hættir að virka samstundis.

::: warning Farðu með tengilinn eins og lykil
Hver sem kemst yfir slóðina sér sömu skjöl, með verðunum þínum. Ekki er hægt að giska á hana en það er hægt að áframsenda hana. Hakaðu aðeins við þær skjalagerðir sem viðskiptamaðurinn þarf og eyddu gáttinni ef slóðin lendir í röngum höndum.
:::

## Birgir sem er líka viðskiptamaður

Stofnaðu hann einu sinni á hvorum flipa. Á skjánum `View` hjá viðskiptamanni afritar `Copy to` → `New Supplier` upplýsingarnar yfir. Stöðunum tveimur er haldið aðskildum. Til að jafna annarri á móti hinni, sjá [Greiðslur til birgja](/purchases/paying-suppliers/).

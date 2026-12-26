---
title: "Setja upp gjaldmiðla"
description: "Stilltu grunngjaldmiðilinn, bættu við erlendum gjaldmiðlum og skráðu gengi."
sourceHash: "679d68fe80f9"
---
Stillingar gjaldmiðla eru undir `Settings` → `Currencies`. Þær skiptast í þrjá hluta: `Base Currency`, `Foreign Currencies` og `Exchange Rates`.

## Grunngjaldmiðill

Gjaldmiðillinn sem bókhaldið þitt og skýrslurnar eru í. Yfirleitt gjaldmiðill landsins þar sem þú starfar og greiðir skatta.

Opnaðu `Base Currency` og fylltu út:

| Reitur | Dæmi |
|---|---|
| `Code` | USD |
| `Name` | Bandaríkjadalur |
| Tákn á undan fjárhæðinni | $ |
| Tákn á eftir fjárhæðinni | (autt) |
| Fjöldi aukastafa | 2 |

::: warning Stilltu hann einu sinni
Veldu grunngjaldmiðilinn áður en þú skráir færslur og breyttu honum ekki eftir það. Þótt þú breytir kenninu eða fjölda aukastafa síðar eru engar fjárhæðir umreiknaðar.
:::

## Erlendir gjaldmiðlar

Opnaðu `Foreign Currencies` og smelltu á `New Foreign Currency` fyrir hvern gjaldmiðil sem þú átt viðskipti í. Reitirnir eru þeir sömu og fyrir grunngjaldmiðilinn.

Merktu gjaldmiðil sem `Inactive` þegar þú hættir að nota hann.

Þegar þú bætir við fyrsta erlenda gjaldmiðlinum verður til lykillinn `Foreign exchange gains (losses)` og gjaldmiðilsreitir birtast á bankareikningum, viðskiptamönnum, birgjum, starfsmönnum og sérreikningum.

## Gengi

Opnaðu `Exchange Rates` og smelltu á `New Exchange Rate`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Dagurinn sem gengið gildir frá |
| `Currency` | Erlendi gjaldmiðillinn |
| `Exchange rate` | Hve margar einingar af grunngjaldmiðli ein eining af erlenda gjaldmiðlinum er virði |

Á spjaldinu stendur til dæmis `1 EUR = [ ] USD`. Ef þú ert með gengið á hinn veginn skaltu nota hnappinn við hliðina á reitnum til að snúa því við, svo að þar standi `1 USD = [ ] EUR`.

### Hvernig gengi er notað

- Gengi gildir **frá dagsetningu sinni og fram að næsta gengi** sem þú skráir fyrir þann gjaldmiðil. Þú þarft ekki gengi fyrir hvern dag.
- Þegar skjal þarf gengi tekur Manager það nýjasta sem er skráð á dagsetningu skjalsins eða fyrr.
- Þegar skýrsla metur erlenda stöðu tekur hún það nýjasta sem er skráð á skýrsludegi eða fyrr.

### Hversu oft á að skrá gengi

| Aðstæður þínar | Skráðu gengi |
|---|---|
| Fáeinar erlendar færslur á ári | Á dagsetningu hverrar færslu og við árslok |
| Regluleg erlend viðskipti | Að minnsta kosti mánaðarlega, við mánaðarlok |
| Erlendar bankainnstæður sem skipta máli fyrir afkomuna | Í hvert sinn sem þú tekur út skýrslur |

Skráðu alltaf gengi fyrir **lokadag reikningsársins**, svo efnahagsreikningurinn meti erlendar stöður á lokagengi.

::: warning Ef gengi vantar er notað 1
Ef Manager finnur ekkert gengi fyrir gjaldmiðil notar hann 1: ein evra er talin jafngilda einum dollara. Ekkert varar þig við. Ef erlend staða lítur út fyrir að vera kolröng skaltu athuga hvort gengi sé skráð fyrir gjaldmiðilinn.
:::

### Að sækja gengi

Farðu í `Settings` → `Web Services` og virkjaðu gengisþjónustuna. Þá birtist uppfærsluhnappur við hliðina á gengisreitum sem sækir gengið fyrir þá dagsetningu.

### Að yfirfara gengi á skjölum

Hvert skjal geymir gengið sem það var vistað með. Í listanum `Exchange Rates` er dálkurinn `Transactions` sem sýnir hve margar færslur falla innan gildistíma hvers gengis. Smelltu á hann til að bera gengi hverrar færslu saman við gengið í töflunni og til að uppfæra þær allar í einu ef þú skráðir gengi seint.

## Merktu hverjir og hvað er í erlendum gjaldmiðli

Veldu gjaldmiðilinn í reitnum `Currency` á hverju af þessu:

- [Banka- og reiðufjárreikningar](/banking/bank-accounts/)
- [Viðskiptamenn](/sales/customers/)
- [Birgjar](/purchases/suppliers/)
- [Starfsmenn](/payroll/employees/)
- [Sérreikningar](/assets/special-accounts/)

Hafðu reitinn auðan fyrir grunngjaldmiðil.

::: warning Veldu gjaldmiðilinn fyrir fyrstu færsluna
Stilltu gjaldmiðil viðskiptamanns, birgis eða bankareiknings þegar þú stofnar hann. Ef þú breytir honum síðar eru allar fjárhæðir sem þegar eru skráðar á hann túlkaðar upp á nýtt sem fjárhæðir í nýja gjaldmiðlinum.
:::

Viðskiptamaður sem fær reikninga í tveimur gjaldmiðlum þarf tvær viðskiptamannaskrár, eina fyrir hvorn gjaldmiðil.

## Upphafsstaða

Ef þú byrjar með erlendar stöður skaltu skrá gengið fyrir hvern gjaldmiðil undir `Settings` → `Starting Balances` → `Exchange Rates`. Það umreiknar erlendar upphafsstöður og er gengið sem notað er þar til þú skráir gengi með dagsetningu. Sjá [Upphafsstöður](/accountants/starting-balances/).

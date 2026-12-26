---
title: "Settu upp þjónustufyrirtæki einyrkja"
navTitle: "Þjónustufyrirtæki einyrkja"
description: "Uppsetning fyrir verktaka, ráðgjafa, iðnaðarmenn og aðra sjálfstætt starfandi sem selja tíma sinn. Á hvaða flipum á að kveikja, hvaða lykla á að stofna og hverju má sleppa."
sourceHash: "dbb04d141310"
---
Þessi uppsetning hentar þér ef þú vinnur sjálfstætt og selur þjónustu: bókari, lögmaður, ráðgjafi, pípulagningamaður, smiður, viðgerðarmaður, hönnuður, forritari. Þú ert ekki með vörubirgðir og enga starfsmenn, greiðir yfirleitt fyrir hluti um leið og þú kaupir þá og átt enga meðeigendur.

Þú vilt gera tilboð, gefa út reikninga, skrá tíma og kostnað á hvert verk, innheimta skatt ef þér ber að gera það og sjá hvað þú hafðir upp úr rekstrinum. Allt hér að neðan tekur um hálftíma.

## 1. Stofnaðu fyrirtækið

Stofnaðu það og skráðu upplýsingar þínar og merki: sjá [Uppsetning og stofnun fyrirtækis](/start/install/).

## 2. Kveiktu á flipunum

Smelltu á `Customize` og hakaðu við þessa.

| Flipi | Hvers vegna |
|---|---|
| `Bank and Cash Accounts` | Hvert fyrirtæki þarf að minnsta kosti einn stað þar sem peningarnir eru, þótt það sé þinn eigin vasi |
| `Receipts`, `Payments` | Peningar inn og peningar út |
| `Customers`, `Sales Invoices` | Til að gera reikninga á viðskiptamenn og sjá hverjir skulda þér enn |
| `Capital Accounts` | Til að skrá fé sem þú leggur í reksturinn og tekur út úr honum |

Bættu þessum aðeins við ef þeir eiga við.

| Flipi eða stilling | Bættu við ef |
|---|---|
| `Sales Quotes` | Viðskiptamenn ætlast til að fá tilboð, kostnaðaráætlun eða tillögu áður en þú byrjar |
| `Billable Time` | Þú rukkar tímagjald. Sjá [Útseldur tími og endurrukkaður kostnaður](/sales/billable-time/) |
| `Settings` → `Billable Expenses` | Þú greiðir fyrir efni eða annan kostnað fyrir hönd viðskiptamanns og rukkar hann áfram |
| `Expense Claims` | Þú greiðir oft kostnað rekstrarins með eigin peningum. Sjá [Útgjaldakröfur](/purchases/expense-claims/) |
| `Inter Account Transfers` | Þú ert með fleiri en einn banka- eða reiðufjárreikning og flytur peninga á milli þeirra |
| `Fixed Assets` | Þú átt búnað, verkfæri eða ökutæki sem þú afskrifar. Sjá [Rekstrarfjármunir](/assets/fixed-assets/) |
| `Suppliers`, `Purchase Invoices` | Þú kaupir í reikning og greiðir reikninga birgja síðar |

Ef þú ert ekki viss um einhvern flipa skaltu hafa slökkt á honum. Þú getur bætt honum við daginn sem þú þarft á honum að halda.

## 3. Bættu við bankareikningnum þínum

Bættu við hverjum reikningi sem reksturinn notar: sjá [Banka- og reiðufjárreikningar](/banking/bank-accounts/). Kreditkorti rekstrarins og smásjóði í peningakassa er bætt við á sama hátt.

## 4. Stofnaðu lyklana þína

Farðu í `Settings` → `Chart of Accounts` og stofnaðu þá tekju- og gjaldalykla sem þú þarft. Hafðu listann stuttan.

| Tegund | Dæmi |
|---|---|
| Tekjur | „Þóknanir“, eða „Tímavinna“ og „Verk á föstu verði“ ef þú vilt sjá þetta sitt í hvoru lagi. „Aðrar tekjur“ fyrir tilfallandi liði |
| Gjöld | „Leiga“, „Sími og internet“, „Ferðakostnaður“, „Verkfæri og búnaður“, „Tryggingar“, „Aðkeypt sérfræðiþjónusta“, „Bankakostnaður“ |

::: tip Fylgdu skattframtalinu
Skoðaðu gjaldaflokkana á skattframtalinu sem þú skilar sem sjálfstætt starfandi einstaklingur og nefndu gjaldalyklana þína eftir þeim. Í árslok ganga tölurnar þá beint inn.
:::

Lyklunum sem fliparnir þurfa bætir Manager við þegar þú notar flipann í fyrsta sinn: `Accounts receivable` með fyrsta reikningnum þínum, `Billable time` með fyrstu tímaskráningunni. Þú getur endurnefnt þá en ekki eytt þeim á meðan þeir eru í notkun. Hjá einum eiganda merkir `Retained earnings` einfaldlega hagnaðinn sem þú hefur skilið eftir í rekstrinum. Þú mátt endurnefna lykilinn, til dæmis í „Eigið fé eiganda“. Sjá [Lyklarammi](/accountants/chart-of-accounts/).

## 5. Skráðu þig sem eiganda

Opnaðu `Capital Accounts` og bættu við einum eigendareikningi á þínu eigin nafni. Fé sem þú leggur inn er innborgun á þann reikning. Fé sem þú tekur út til eigin nota er greiðsla á hann. Hvorugt er tekjur eða gjöld. Sjá [Eigendareikningar](/assets/capital-accounts/).

## 6. Skattur, ef þú innheimtir hann

Ef þér ber að leggja söluskatt, virðisaukaskatt (VSK) eða GST á þjónustu þína skaltu stofna skattkóðana (á skjánum „VSK%“) undir `Settings` → `Tax Codes` áður en þú gerir fyrsta reikninginn: sjá [Skattkóðar](/tax/tax-codes/). Athugaðu fyrst `Extensions` á efstu stikunni, ef ske kynni að til sé uppsetning fyrir landið þitt. Ef þjónusta þín er ekki skattskyld skaltu sleppa þessu og þá þvælast skattreitir ekki fyrir þér.

## 7. Láttu reikningana líta rétt út

- Stilltu sjálfvirk reikningsnúmer og venjulega greiðsluskilmála þína með `Form Defaults` á flipanum `Sales Invoices`.
- Settu bankaupplýsingar þínar og greiðslufyrirmæli í síðufót: sjá [Útlitsþemu og síðufætur](/customize/themes-and-footers/).
- Settu upp [tölvupóst](/customize/email/) svo þú getir sent reikninga beint úr Manager.

## Frá degi til dags

| Hvað gerist | Hvað þú skráir |
|---|---|
| Viðskiptamaður biður um verð | Tilboð. Þegar hann samþykkir notarðu `Copy to` til að búa til reikninginn |
| Þú vinnur í tímavinnu | Útseldan tíma, jafnóðum. Settu hann á reikning þegar þú rukkar viðskiptamanninn |
| Þú lýkur verki | Sölureikning |
| Viðskiptamaðurinn greiðir | Innborgun á móti reikningnum. Sjá [Að fá greitt](/sales/getting-paid/) |
| Þú kaupir eitthvað fyrir reksturinn af reikningi rekstrarins | Greiðslu, á gjaldalykilinn |
| Þú kaupir eitthvað fyrir reksturinn fyrir eigin peninga | Útgjaldakröfu þar sem þú ert í reitnum `Paid by` |
| Þú kaupir efni í verk fyrir einn viðskiptamann | Greiðslu á `Billable expenses`, með viðskiptamanninn valinn |
| Þú tekur út peninga til eigin nota | Greiðslu á eigendareikninginn þinn |

## Haltu þessu einföldu

- Ef allir viðskiptamenn staðgreiða og enginn þarf reikning geturðu sleppt `Customers` og `Sales Invoices` og skráð hverja sölu sem innborgun.
- Ef þú byrjar á miðju ári eða ert að flytja þig úr öðru kerfi skaltu skrá upphafsstöðuna: sjá [Uppsetning fyrir alvöru](/start/setup-checklist/).
- Ertu ekki viss um hvernig eitthvað mun virka? Prófaðu það fyrst í [prufufyrirtæki](/start/practice-business/).

---
title: "Áramót og óráðstafað eigið fé"
navTitle: "Áramót"
description: "Manager er ekki með neina lokunarfærslu. Hvernig óráðstafað eigið fé virkar, hvað á að gera í lok reikningsárs og gátlisti."
sourceHash: "44fa56712d7b"
---
Í mörgum bókhaldskerfum „lokar þú árinu“: keyrsla flytur hagnað ársins yfir á óráðstafað eigið fé og núllstillir tekju- og gjaldalykla. Manager er ekki með neina slíka keyrslu, því það þarf hana ekki.

## Hvernig þetta virkar

Hver fjárhæð sem er bókuð á tekju- eða gjaldalykil er á sama augnabliki einnig talin með í `Retained earnings` á efnahagsreikningi.

Þess vegna:

- **Efnahagsreikningurinn inniheldur alltaf hagnaðinn til þessa.** Á hvaða degi sem er er `Retained earnings` allur hagnaður og allt tap sem skráð hefur verið fram að þeim degi, auk alls sem hefur verið bókað beint á `Retained earnings`.
- **Rekstrarreikningurinn leggur bara saman tímabil á milli dagsetninga.** Fyrir 1. janúar til 31. desember sýnir hann það ár. Nýtt ár byrjar á núlli vegna þess að þú biður um aðrar dagsetningar.

::: owner
Hugsaðu þér bíl. Kílómetramælirinn sýnir hvern kílómetra sem ekinn hefur verið frá upphafi: það er óráðstafað eigið fé. Ferðamælirinn sýnir kílómetrana síðan þú ákvaðst síðast að byrja að telja: það er rekstrarreikningurinn. Að byrja nýtt ár er að ýta á hnappinn á ferðamælinum. Ekkert gerist með kílómetramælinn.
:::

Á flipanum `Summary` er `Net profit (loss)` hægra megin þegar inni í `Retained earnings` vinstra megin.

## Hvað það þýðir að „færa sig yfir á nýtt ár“ í Manager

Aðeins eitt: að breyta dagsetningunum sem þú skoðar.

1. Smelltu á `Edit` á flipanum `Summary`.
2. Hakaðu við `Show balances for specified period`.
3. Stilltu `From` á fyrsta dag nýja reikningsársins.
4. Smelltu á `Update`.

Fyrir skýrslur skaltu búa til nýja skýrslu, eða klóna skýrslu síðasta árs og breyta dagsetningunum.

## Að sjá hagnað ársins aðgreindan frá fyrri árum

Efnahagsreikningurinn sýnir eina tölu fyrir `Retained earnings`. Til að sjá hvernig hún er samsett skaltu nota `Reports` → `Statement of Changes in Equity`. Fyrir óráðstafað eigið fé sýnir skýrslan stöðuna í upphafi tímabils, hagnað eða tap tímabilsins, aðrar hreyfingar og stöðuna í lok þess.

## Að færa hagnað til eigenda

Hvað verður um hagnaðinn fer eftir rekstrarforminu. Ekkert af þessu gerist sjálfkrafa.

| Rekstur | Það sem gerist yfirleitt | Hvernig |
|---|---|---|
| Einstaklingsrekstur | Hagnaðurinn tilheyrir eigandanum. Margir láta hann standa í `Retained earnings`; sumir flytja hann á eigendareikning eigandans | Dagbókarfærsla: debet `Retained earnings`, kredit `Capital Accounts` → eigandi |
| Sameignarfélag | Hagnaðinum er skipt á milli félagsmanna samkvæmt félagssamningi | Dagbókarfærsla: debet `Retained earnings`, kredit eigendareikningur hvers félagsmanns |
| Hlutafélag | Hagnaðurinn stendur í `Retained earnings` þar til arðgreiðsla er ákveðin | Dagbókarfærsla: debet `Retained earnings`, kredit lykillinn „Ógreiddur arður“ |

Útfærð dæmi eru í [Dagbókarfærslur](/accountants/journal-entries/).

## Einfaldari uppsetning fyrir einstaklingsrekstur

Ef þú ert eini eigandinn er allur hagnaðurinn þinn og sömuleiðis allt sem er í `Retained earnings`. Þá geturðu alveg sleppt eigendareikningum og millifærslum um áramót.

1. Farðu í `Settings` → `Chart of Accounts`, smelltu á `Edit` við hliðina á `Retained earnings` og endurnefndu lykilinn, til dæmis í „Eigið fé eiganda“.
2. Þegar þú leggur fé inn í reksturinn skaltu skrá innborgunina á þann lykil. Þegar þú tekur fé út skaltu skrá greiðsluna á hann.
3. Gefðu þessum línum alltaf sömu lýsingu, til dæmis „Úttektir eiganda“ og „Framlag eiganda“.

Þá er aðeins ein eiginfjárlína á efnahagsreikningnum. Til að sjá hve mikið þú hefur tekið út á árinu skaltu búa til skýrsluna `Statement of Changes in Equity` fyrir árið: hreyfingar á lyklinum eru lagðar saman eftir lýsingu, svo allar línur með lýsinguna „Úttektir eiganda“ birtast sem ein tala við hliðina á hagnaði ársins.

Þetta hentar aðeins rekstri með einn eiganda. Þegar um félagsmenn eða hluthafa er að ræða þarftu að vita hlut hvers og eins, og til þess eru [eigendareikningar](/assets/capital-accounts/).

## Gátlisti fyrir áramót

| Skref | Leiðbeiningar |
|---|---|
| Stemmdu hvern bankareikning af við yfirlit hans á lokadegi reikningsársins | [Bankaafstemming](/banking/reconciliation/) |
| Tæmdu `Suspense` og gakktu frá óflokkuðum bankafærslum | [Biðreikningurinn](/accountants/suspense/) |
| Farðu yfir `Aged Receivables`. Afskrifaðu kröfur sem fást ekki greiddar | [Viðskiptamenn](/sales/customers/) |
| Farðu yfir `Aged Payables`. Athugaðu hvort reikningar frá birgjum séu enn ófærðir | [Birgjar](/purchases/suppliers/) |
| Teldu birgðirnar. Afskrifaðu rýrnun. Keyrðu `Inventory Cost Correction` | [Kostnaðarverð birgða](/inventory/costing/) |
| Færðu afskriftir ársins | [Rekstrarfjármunir og afskriftir](/assets/fixed-assets/) |
| Færðu áfallinn kostnað og fyrirframgreiðslur | [Dagbókarfærslur](/accountants/journal-entries/) |
| Færðu inn gengi á lokadegi reikningsársins ef þú ert með erlenda gjaldmiðla | [Setja upp gjaldmiðla](/currencies/setup/) |
| Berðu `Tax payable` saman við skattskýrslurnar sem þú hefur skilað | [Skattskýrslur](/tax/tax-reports/) |
| Útbúðu rekstrarreikning, efnahagsreikning og prófjöfnuð | [Reikningsskil](/reports/financial-statements/) |
| Taktu öryggisafrit og geymdu það | [Öryggisafritun og endurheimt](/admin/backup/) |
| Stilltu læsingardaginn á lokadag reikningsársins | [Læsingardagur](/accountants/lock-date/) |
| Færðu tímabilið á `Summary` yfir á nýja árið | Hér að ofan |

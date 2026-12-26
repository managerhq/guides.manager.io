---
title: "Afdráttarskattur"
description: "Þegar viðskiptamenn þurfa að halda eftir hluta af því sem þeir skulda þér og greiða hann ríkinu, eða þú þarft að gera það sama gagnvart birgjum."
sourceHash: "342a3184fd9f"
---
Í sumum löndum þarf greiðandi reiknings að halda eftir tiltekinni prósentu og greiða hana skattyfirvöldum fyrir hönd birgisins. Birgirinn fær minna greitt í peningum og fær vottorð til að geta nýtt skattinn sem inneign.

Þetta er annað en söluskattur, virðisaukaskattur (VSK) eða GST, sem haldið er utan um með [skattkóðum](/tax/tax-codes/) (á skjánum „VSK%“). Ef afdráttarskattur er ekki til þar sem þú ert skaltu sleppa þessari síðu.

Þetta er líka annað en skattur sem dreginn er af launum starfsmanna, en hann er frádráttur á [launaseðlinum](/payroll/payslips/).

Manager ræður við báðar áttir.

| Átt | Hver heldur eftir | Stilling |
|---|---|---|
| Krafa | Viðskiptamenn þínir halda eftir af því sem þeir greiða þér | `Withholding tax receivable` |
| Skuld | Þú heldur eftir af því sem þú greiðir birgjum | `Withholding tax payable` |

## Kveiktu á honum

Farðu í `Settings` → `Withholding tax` og hakaðu við annað eða hvort tveggja. Hvort um sig bætir við sínum lykli í efnahagsreikningi og gátreitnum `Withholding tax` á reikningum.

Afdráttarskattur er aðeins skráður á reikninga. Innborgun eða greiðsla hefur engan slíkan gátreit, svo sölu með afdráttarskatti þarf að skrá sem sölureikning, jafnvel þótt hún sé staðgreidd.

## Þegar viðskiptamenn halda eftir af greiðslum til þín

### Á reikningnum

Hakaðu við `Withholding tax` á sölureikningi og sláðu inn prósentu í reitinn `Rate`, eða fjárhæð í reitinn `Amount`.

Hlutfallið í `Rate` er reiknað af heildarfjárhæð reikningsins, að meðtöldum söluskatti, virðisaukaskatti eða GST sem á honum er. Ef reglan hjá þér er önnur, til dæmis prósenta af fjárhæðinni án skatts eða mismunandi hlutföll á mismunandi línum, reiknar þú töluna út fyrir fram og slærð hana inn í reitinn `Amount`.

Heildarfjárhæð reikningsins er óbreytt. Hlutinn sem haldið er eftir er tekinn af því sem viðskiptamaðurinn skuldar þér og færður á sérstaka stöðu, sem einnig er haldið utan um fyrir hvern viðskiptamann: `Withholding tax receivable`.

::: example
Reikningur upp á 1,000. Viðskiptamaðurinn þarf að halda eftir 10%.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Viðskiptakröfur (viðskiptamaður) | 900.00 | |
| Krafa v. staðgreiðsluskattar (viðskiptamaður) | 100.00 | |
| Sala | | 1,000.00 |

Viðskiptamaðurinn greiðir þér 900 og reikningurinn er að fullu greiddur.
:::

Á flipanum `Customers` er dálkurinn `Withholding tax receivable`, sem sýnir hvað hver viðskiptamaður hefur haldið eftir og ekki enn framvísað vottorði fyrir.

[Kreditreikningur](/sales/credit-notes/) hefur sama gátreitinn, `Withholding tax`. Notaðu hann þegar þú kreditfærir reikning sem skatti var haldið eftir af, svo að fjárhæðin sem haldið var eftir lækki líka.

### Þegar vottorðið berst

Viðskiptamaðurinn afhendir þér vottorð sem sannar að hann hafi greitt skattyfirvöldum þessi 100.

Fljótlegast er að fara af flipanum `Customers`: smelltu á tölu viðskiptamannsins í dálkinum `Withholding tax receivable` og síðan á `New Receipt`. Viðskiptamaðurinn er þegar fylltur út. Fylltu út reitina `Date`, `Amount` og `Description`, til dæmis með númeri vottorðsins.

Eða kveiktu á flipanum `Withholding Tax Receipts` með `Customize` og smelltu á `New Withholding Tax Receipt`. Flipinn sýnir öll vottorð sem þú hefur skráð.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Afdráttarskattur | 100.00 | |
| Krafa v. staðgreiðsluskattar (viðskiptamaður) | | 100.00 |

`Withholding tax` er eign: skattur sem þegar hefur verið greiddur fyrir þína hönd og þú getur dregið frá þinni eigin skattskuld. Lykillinn birtist þegar þú hefur skráð fyrstu kvittunina fyrir afdráttarskatti.

### Þegar þú nýtir inneignina á skattframtalinu

Inneignin er nýtt á skattframtalinu, ekki í Manager. Eftir það hreinsar þú út fjárhæðina sem þú nýttir með [dagbókarfærslu](/accountants/journal-entries/) sem færir `Withholding tax` í kredit. Hvað fært er í debet fer eftir því hvers skatt hún greiddi:

| Skatturinn er | Debet |
|---|---|
| Skattur fyrirtækisins, til dæmis tekjuskattur félagsins | Gjaldalykill eða skuldalykill skattsins sem hún lækkar |
| Tekjuskattur eigandans sjálfs, eins og hjá einstaklingi í rekstri eða sameignarfélagi | Eigendareikningur eigandans, sem úttekt |

| Lykill | Debet | Kredit |
|---|--:|--:|
| Gjaldfærður tekjuskattur | 100.00 | |
| Afdráttarskattur | | 100.00 |

Bókarinn þinn segir þér hvort á við.

## Þegar þú heldur eftir af greiðslum til birgja

### Á innkaupareikningnum

Skráðu innkaupareikninginn með fullum kostnaði, með venjulegum lyklum og skattkóðum. Hakaðu síðan við `Withholding tax` og sláðu inn hlutfallið eða fjárhæðina. Það sem þú heldur eftir er ekki kostnaður hjá þér: kostnaðurinn er áfram öll fjárhæðin og aðeins það sem þú skuldar birginum lækkar.

::: example
Reikningur frá birgi upp á 2,000. Þú þarft að halda eftir 5%.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Ráðgjafarkostnaður | 2,000.00 | |
| Viðskiptaskuldir (birgir) | | 1,900.00 |
| Staðgreiðsluskattur til greiðslu (birgir) | | 100.00 |

Þú greiðir birginum 1,900.
:::

Á flipanum `Suppliers` er dálkurinn `Withholding tax payable`.

### Að greiða hann skattyfirvöldum

Á flipanum `Suppliers` smellir þú á tölu birgisins í dálkinum `Withholding tax payable` og síðan á `New Payment`. Greiðslan opnast með línu þar sem `Withholding tax payable`, birgirinn og ógreidda fjárhæðin eru þegar fyllt út. Veldu bankareikninginn og vistaðu.

Þú getur líka byrjað á flipanum `Payments`: á línunni velur þú lykilinn `Withholding tax payable` og síðan birginn.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Staðgreiðsluskattur til greiðslu (birgir) | 100.00 | |
| Banki | | 100.00 |

Þetta breytir ekki því sem þú skuldar birginum. Greiddu honum eftirstöðvarnar, 1,900, eins og venjulega.

Ef þú þarft að afhenda birgjum vottorð, eða telja þá upp á skattskýrslu, sýnir skjárinn á bak við hverja tölu í dálkinum `Withholding tax payable` allar fjárhæðir sem haldið hefur verið eftir og greiddar fyrir þann birgi.

## Atriði sem þarf að kanna í þínu landi

Hlutföll, hvaða greiðslur falla undir, hvort prósentan er reiknuð fyrir eða eftir söluskatt og hvernig vottorð líta út fer allt eftir landinu þínu. Spurðu bókarann þinn eða skattyfirvöld, og sláðu inn fjárhæð í `Amount` í stað hlutfalls í `Rate` þegar útreikningurinn er ekki einföld prósenta af reikningnum.

---
title: "Forritaskilin (API) og aðgangslyklar"
navTitle: "Forritaskilin (API)"
description: "Leyfðu öðrum hugbúnaði að lesa og skrifa gögnin þín í Manager. Hvað forritaskilin geta gert, hvernig þú færð aðgangslykil og hvar tilvísunarskjölin eru."
sourceHash: "c3dd9efe36f1"
---
Manager er með forritaskil, API, sem gera öðrum hugbúnaði kleift að vinna með gögnin þín: vefverslun sem býr til reikninga, skrifta sem flytur inn færslur, skýrslutól sem les stöður.

Þú þarft forritaskilin aðeins ef þú, eða forritari sem vinnur fyrir þig, ætlar að tengja Manager við eitthvað annað. Þau nýtast best í netþjónsútgáfunni og skýjaútgáfunni, því að þangað nær annar hugbúnaður yfir netið.

## Hvað þau geta gert

Næstum allt sem hægt er að gera í spjöldunum:

- **Lesa** lista og stakar færslur: viðskiptamenn, reikninga, innborganir, birgðavörur, stillingar.
- **Stofna þær, uppfæra og eyða þeim.**
- **Lesa skýrslur** og yfirlit.
- **Hlaða upp viðhengjum.**

Forritaskilin fylgja sömu reglum og skjámyndirnar. Þau virða læsingardaginn og aðgangsheimildir notenda, og færslu sem væri hafnað á skjánum er líka hafnað í gegnum forritaskilin.

## Aðgangslyklar

Forrit auðkennir sig með aðgangslykli: leyniorði sem kemur í stað notendanafns og lykilorðs.

1. Opnaðu fyrirtækið og farðu í `Settings` → `Access Tokens`.
2. Smelltu á `New Access Token` og gefðu lyklinum heiti sem segir til hvers hann er, til dæmis „Vefverslun“.
3. Opnaðu lykilinn. Á skjánum sérðu slóðina sem beiðnir eru sendar á og leyniorðið. Leyniorðið er aðeins sýnt einu sinni: afritaðu það strax og geymdu það á öruggum stað.

Láttu hvert forrit fá sinn eigin lykil, svo að þú getir afturkallað einn án þess að það hafi áhrif á hina. Til að afturkalla aðgang eyðir þú lyklinum.

::: warning Farðu með aðgangslykil eins og lykilorð
Hver sem hefur leyniorðið getur lesið bókhaldið þitt og breytt því. Ekki senda það í tölvupósti, ekki setja það á vefsíðu og ekki vista það í kóðasafni.
:::

## Tilvísunarskjölin

Á skjánum `Access Tokens` opnar hnappurinn `API` tilvísunarskjölin fyrir þína eigin uppsetningu. Þar eru taldar upp allar aðgerðir, ásamt reitunum í hverri færslu, á OpenAPI-sniði sem flest forritunartól geta lesið.

Lýsingarnar eru einnig birtar á [www.manager.io](https://www.manager.io/extend/).

## Hvernig beiðnir líta út

Beiðnir eru venjulegar HTTPS-beiðnir sem senda og taka við JSON. Leyniorð aðgangslykilsins er sent með hverri beiðni í hausnum `X-API-KEY`. Færslur eru auðkenndar með lykli, og reitir sem vísa í aðrar færslur, til dæmis viðskiptamaðurinn á reikningi, geyma lykil þeirrar færslu.

Í grófum dráttum:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Notaðu tilvísunarskjölin til að finna nákvæmar slóðir og reitaheiti í þinni útgáfu: þau eru búin til úr hugbúnaðinum sjálfum og eru því alltaf rétt.

Ef þú sendir beiðnir hraðar en netþjónninn tekur við svarar hann með stöðukóðanum 429 og biður þig að reyna aftur eftir eina sekúndu.

## Ráð fyrir forritara

- **Þróaðu á móti afriti.** Flyttu inn öryggisafrit sem annað fyrirtæki og láttu forritið þitt vinna með það á meðan þú þróar.
- **Skoðaðu fyrst raunverulega færslu.** Stofnaðu eina á skjánum, lestu hana í gegnum forritaskilin og notaðu niðurstöðuna sem fyrirmynd að því sem þú sendir.
- **Heiti og kenni.** Gefðu viðskiptamönnum, vörum og reikningum gildi í reitnum `Code` ef þú þarft þitt eigið stöðuga auðkenni til að fletta þeim upp.
- **Ekki bóka færslur beint í aðalbók.** Stofnaðu skjöl: sölureikning, innborgun. Manager leiðir bókunina af þeim, alveg eins og af skjölum sem eru skráð handvirkt. Sjá [Hvað hver færsla bókar](/reference/postings/).
- **Fjöldainnflutningur án kóða.** Ef verkið er innflutningur í eitt skipti getur verið að `Batch Create` úr töflureikni dugi þér: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

## Viðbætur nota sömu forritaskil

[Viðbót](/customize/extensions/) er vefsíða sem birtist inni í Manager og kallar á þessi forritaskil sem innskráði notandinn. Ef þú vilt búa til tól fyrir fólk sem notar Manager, en ekki tengingu við annað kerfi, skaltu skrifa viðbót.

## Þessar leiðbeiningar eru aðgengilegar gervigreindarfulltrúum

Allar leiðbeiningar á þessum vef eru einnig birtar sem hreint Markdown, með efnisyfirliti á [/llms.txt](/llms.txt) og öllu efninu í einni skrá á [/llms-full.txt](/llms-full.txt). Gervigreindaraðstoð sem hjálpar þér með Manager, eða skrifar samþættingu, getur lesið þær.

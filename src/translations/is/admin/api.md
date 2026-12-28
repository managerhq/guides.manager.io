---
title: "Forritaskilin (API) og aðgangslyklar"
navTitle: "Forritaskilin (API)"
description: "Leyfðu öðrum hugbúnaði að lesa og skrifa gögnin þín í Manager. Hvað forritaskilin geta gert, hvernig forrit skráir sig inn og hvar tilvísunarskjölin eru."
sourceHash: "71ce3c43e84a"
---
Manager er með forritaskil, API, sem gera öðrum hugbúnaði kleift að vinna með gögnin þín: vefverslun sem býr til reikninga, skrifta sem flytur inn færslur, skýrslutól sem les stöður.

Þú þarft forritaskilin aðeins ef þú, eða forritari sem vinnur fyrir þig, ætlar að tengja Manager við eitthvað annað. Þau nýtast best í netþjónsútgáfunni og skýjaútgáfunni, því að þangað nær annar hugbúnaður yfir netið.

## Hvað þau geta gert

Næstum allt sem hægt er að gera í spjöldunum:

- **Lesa** lista og stakar færslur: viðskiptamenn, reikninga, innborganir, birgðavörur, stillingar.
- **Stofna þær, uppfæra og eyða þeim.**
- **Lesa skýrslur** og yfirlit.
- **Hlaða upp viðhengjum.**

Forrit sem er skráð inn sem notandi getur gert það sem sá notandi hefur leyfi til: notandi sem getur ekki eytt innborgunum á skjánum getur ekki heldur eytt þeim í gegnum forritaskilin.

Öðru máli gegnir um læsingardaginn. Eyðublöðin á skjánum athuga hann, ekki forritaskilin, svo að forrit getur eftir sem áður skrifað á læst tímabil. Byggðu þá athugun inn í forritið þitt ef það skiptir þig máli.

## Hvernig beiðnir líta út

Beiðnir eru venjulegar HTTPS-beiðnir sem senda og taka við JSON. Færslur eru auðkenndar með lykli, og reitir sem vísa í aðrar færslur, til dæmis viðskiptamaðurinn á reikningi, geyma lykil þeirrar færslu.

Í grófum dráttum:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Innskráning.** Í netþjónsútgáfunni og skýjaútgáfunni sendirðu notandanafn og lykilorð Manager-notanda með hverri beiðni, með HTTP Basic-auðkenningu. Stofnaðu notanda fyrir forritið og veittu honum aðeins þann aðgang sem það þarf. Í skjáborðsútgáfunni eru engir notendur og engrar innskráningar er þörf.
- **Val á fyrirtæki.** Gefðu upp nafn fyrirtækisins í fyrirspurnarfæribreytunni ``business`` eða í hausnum ``Manager-Business``. ``GET /api4/businesses`` telur upp fyrirtækin og þarf ekki nafn á fyrirtæki.

Ef þú sendir beiðnir hraðar en netþjónninn tekur við svarar hann með stöðukóðanum 429 og biður þig að reyna aftur eftir eina sekúndu.

## Tilvísunarskjölin

Hver aðgerð hefur sína eigin lýsingu, þar sem taldir eru upp reitirnir í hverri færslu, á OpenAPI-sniði sem flest forritunartól geta lesið. Lýsingarnar eru birtar á [www.manager.io](https://www.manager.io/extend/).

Þín eigin uppsetning birtir sömu lýsingar fyrir útgáfuna sem þú notar, á ``/openapi/<operation>.json``. Notaðu þær til að finna nákvæmar slóðir og reitaheiti: þær eru búnar til úr hugbúnaðinum sjálfum og eru því alltaf réttar.

## Aðgangslyklar

Aðgangslykill er eldri leið fyrir forrit til að skrá sig inn: leyniorð sem tilheyrir einu fyrirtæki og kemur í stað notandanafns og lykilorðs. Núverandi forritaskil, á ``/api4``, taka ekki við aðgangslyklum. Notaðu notandanafn og lykilorð í nýjum verkefnum.

Ef þú ert með forrit sem notar nú þegar lykil:

1. Opnaðu fyrirtækið og farðu í `Settings` → `Access Tokens`.
2. Smelltu á `New Access Token` og gefðu lyklinum heiti sem segir til hvers hann er, til dæmis „Vefverslun“.
3. Opnaðu lykilinn. Á skjánum sérðu slóðina sem beiðnir eru sendar á og leyniorðið. Leyniorðið er aðeins sýnt einu sinni: afritaðu það strax og geymdu það á öruggum stað.

Láttu hvert forrit fá sinn eigin lykil, svo að þú getir afturkallað einn án þess að það hafi áhrif á hina. Til að afturkalla aðgang eyðir þú lyklinum.

::: warning Farðu með aðgangslykil eins og lykilorð
Hver sem hefur leyniorðið getur lesið bókhaldið þitt og breytt því. Ekki senda það í tölvupósti, ekki setja það á vefsíðu og ekki vista það í kóðasafni. Hið sama gildir um lykilorð notanda sem þú stofnaðir fyrir forrit.
:::

## Ráð fyrir forritara

- **Þróaðu á móti afriti.** Flyttu inn öryggisafrit sem annað fyrirtæki og láttu forritið þitt vinna með það á meðan þú þróar.
- **Skoðaðu fyrst raunverulega færslu.** Stofnaðu eina á skjánum, lestu hana í gegnum forritaskilin og notaðu niðurstöðuna sem fyrirmynd að því sem þú sendir.
- **Heiti og kenni.** Gefðu viðskiptamönnum, vörum og reikningum gildi í reitnum `Code` ef þú þarft þitt eigið stöðuga auðkenni til að fletta þeim upp.
- **Ekki bóka færslur beint í aðalbók.** Stofnaðu skjöl: sölureikning, innborgun. Manager leiðir bókunina af þeim, alveg eins og af skjölum sem eru skráð handvirkt. Sjá [Hvað hver færsla bókar](/reference/postings/).
- **Fjöldainnflutningur án kóða.** Ef verkið er innflutningur í eitt skipti getur verið að `Batch Create` úr töflureikni dugi þér: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/).

## Viðbætur nota sömu forritaskil

[Viðbót](/customize/extensions/) er vefsíða sem birtist inni í Manager og kallar á forritaskilin ``/api4`` sem innskráði notandinn. Ef þú vilt búa til tól fyrir fólk sem notar Manager, en ekki tengingu við annað kerfi, skaltu skrifa viðbót.

## Þessar leiðbeiningar eru aðgengilegar gervigreindarfulltrúum

Allar leiðbeiningar á þessum vef eru einnig birtar sem hreint Markdown, með efnisyfirliti á [/llms.txt](/llms.txt) og öllu efninu í einni skrá á [/llms-full.txt](/llms-full.txt). Gervigreindaraðstoð sem hjálpar þér með Manager, eða skrifar samþættingu, getur lesið þær.

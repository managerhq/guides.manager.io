---
title: "Útlitsþemu og síðufætur"
description: "Breyttu útliti reikninga og annarra skjala og bættu texta á borð við bankaupplýsingar og skilmála neðst á þau."
sourceHash: "6bffc3093548"
---
Þrennt ræður því hvernig prentað skjal lítur út:

| Hvað | Ræður | Fyrirhöfn |
|---|---|---|
| Upplýsingar um fyrirtækið | Nafni þínu, heimilisfangi og merki efst | Ein mínúta |
| Síðufætur | Texta neðst: greiðsluupplýsingum, skilmálum, athugasemdum | Fáeinar mínútur |
| Útlitsþemu | Allri uppsetningunni | Meiri. Krefst HTML-kunnáttu, eða aðstoðar |

Flest fyrirtæki þurfa aðeins fyrstu tvö atriðin.

## Upplýsingar um fyrirtækið

`Settings` → `Business Details`. Sláðu inn nafn og heimilisfang og bættu merkinu þínu við í reitnum `Image`. Þetta birtist á öllum skjölum.

## Síðufætur

Síðufótur er textablokk sem prentast neðst á skjal. Dæmigerðir síðufætur:

- Bankaupplýsingar vegna greiðslu
- Greiðsluskilmálar og reglur um dráttarvexti
- Þakkarorð
- Lögboðinn texti sem landið þitt krefst á reikningum

### Stofna síðufót

1. Farðu í `Settings` → `Footers`.
2. Veldu tegund skjals: sölureikninga, tilboð, innkaupapantanir, launaseðla og svo framvegis. Hver tegund hefur sinn eigin lista.
3. Smelltu á `New Footer`.
4. Sláðu inn heiti í reitinn `Name`, til eigin nota, og textann í reitinn `Content`.

Reiturinn `Content` getur innihaldið venjulegan texta eða HTML. Á spjaldinu er listi yfir samrunamerki sem þú getur sett inn: staðgengla sem skipt er út fyrir gildi úr skjalinu þegar það er prentað.

Venjulegur texti heldur línuskilum sínum. Með HTML ræður þú útlitinu:

| Þú vilt | Innihald |
|---|---|
| Skilmála með litlu gráu letri | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Auðan reit fyrir undirskrift | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Notaðu síðufót fyrir texta sem er eins á öllum skjölum, til dæmis bankaupplýsingar og skilmála. Notaðu [sérreit](/customize/custom-fields/) fyrir það sem breytist frá einu skjali til annars. Settu sniðinn texta í síðufót, ekki í lýsingu eða textasérreit: þar er textinn prentaður eins og hann er sleginn inn, svo HTML birtist þar sem kóði.

### Nota síðufót

Á skjali velur þú hann í reitnum `Footers`. Þú getur valið fleiri en einn: þeir prentast hver á eftir öðrum.


Til að fá síðufót á öll ný skjöl af þeirri tegund stillir þú hann í `Form Defaults` á flipanum: opnaðu `Sales Invoices`, smelltu á `Form Defaults`, veldu síðufótinn og smelltu á `Update`.

### Myndir í síðufótum

Til að hafa mynd með, til dæmis undirskrift eða QR-kóða fyrir greiðslu, þarf að fella hana inn í HTML síðufótarins sem Base64 `<img>` merki.

## Titlar

Hver tegund skjals hefur gátreitinn `Custom title`. Hakaðu við hann til að skipta sjálfgefnu fyrirsögninni út: „Skattreikningur“ í stað „Reikningur“, „Pro forma“ fyrir tilboð.

## Útlitsþemu

Útlitsþema kemur með þína eigin hönnun í stað staðlaðrar uppsetningar skjala.

### Fá tilbúið útlitsþema

Opnaðu `Extensions` á efstu stikunni og leitaðu að þemaviðbótinni. Hún býður upp á hönnun sem þú getur sett upp án þess að skrifa neitt. Sjá [Viðbætur](/customize/extensions/).

### Búa til þitt eigið

1. Farðu í `Settings` → `Themes` og smelltu á `New Theme`.
2. Gefðu því heiti í reitnum `Name`.
3. Reiturinn `Template` geymir hönnunina. Nýtt útlitsþema byrjar með nothæfri grind.

Útlitsþema er heil HTML-síða með eigin stílum og skriftu. Þegar skjal er birt hleður síðan inn gögnum skjalsins og raðar þeim upp. Í athugasemdum grindarinnar er gögnunum lýst og þar er stungið upp á að láta gervigreindaraðstoð fá grindina ásamt lýsingu á hönnuninni sem þú vilt, sem er hagnýt leið til að fá útlitsþema án þess að læra HTML.

Útlitsþemu úr eldri útgáfum, skrifuð í sniðmátamálinu Liquid (þekkjast á merkjum eins og `{{ business.name }}`), virka enn, en ný útlitsþemu ættu að nota núverandi snið.

### Nota útlitsþema

- Á einu skjali: hakaðu við `Custom theme` og veldu það.
- Á öllum nýjum skjölum af tiltekinni tegund: stilltu það í `Form Defaults` á þeim flipa.

Útlitsþema hefur enga eigin forskoðun. Hafðu skjal sem notar útlitsþemað opið í öðrum vafraflipa og endurhladdu því eftir hverja breytingu.

## Hvað birtist á skjalinu

Margt á prentuðu skjali ræðst af gátreitum á skjalinu sjálfu, ekki af útlitsþemanu:

| Gátreitur | Áhrif |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Sýnir þá dálka |
| `Show tax amount column` | Sýnir skatt á hverri línu |
| `Show item images` | Sýnir mynd af vörunni á hverri línu |
| `Hide` → `Due date`, `Balance due` | Sleppir þeim |
| `Total amount in base currency` | Bætir við samtölu í grunngjaldmiðlinum þínum á reikningum í erlendum gjaldmiðli |
| `Hide item name on printed documents` (á vörunni) | Prentar aðeins vörunúmerið |

Stilltu þá sem þú vilt alltaf hafa í `Form Defaults`.

Snið dagsetninga og talna kemur úr `Settings` → `Date & Number Format`.

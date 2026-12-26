---
title: "Sérsniðnar skýrslur og ítarlegar fyrirspurnir"
navTitle: "Sérsniðnar skýrslur"
description: "Búðu til þína eigin skýrslu úr aðalbókinni, eða þína eigin sýn á hvaða lista sem er, með því að velja dálka, síur, röðun og flokkun."
sourceHash: "1ab2f21e90d6"
---
Þegar engin innbyggð skýrsla svarar spurningunni þinni býður Manager upp á tvö verkfæri til að hanna þína eigin. Þau byggja á sömu fjórum einingunum:

| Eining | Ræður |
|---|---|
| `Select` | Hvaða dálkar eru sýndir |
| `Where` | Hvaða línur eru teknar með |
| `Order by` | Hvernig er raðað |
| `Group by` | Eftir hverju samtölur eru teknar |

`Select` er alltaf til staðar. Hinar þrjár eru gátreitir: hakaðu við einn þeirra til að bæta línum hans við.

| | Sérsniðnar skýrslur | Ítarlegar fyrirspurnir |
|---|---|---|
| Vinna með | Færslur aðalbókar: allar bókanir í fyrirtækinu | Línurnar á einum flipa, til dæmis sölureikninga eða viðskiptamenn |
| Eru á | `Reports` → `Custom Reports` | Fellilistanum við hliðina á `Search` á hvaða lista sem er |
| Henta fyrir | „Gjöld eftir birgjum“, „sala eftir verkefnum og mánuðum“ | „Ógreiddir reikningar yfir 1,000“, „viðskiptamenn í einni borg“ |

## Ítarlegar fyrirspurnir

Ítarleg fyrirspurn er vistuð sýn á lista.

### Að stofna fyrirspurn

1. Opnaðu flipann, til dæmis `Sales Invoices`.
2. Opnaðu fellilistann við hliðina á reitnum `Search` og smelltu á `New Advanced Query`.
3. Gefðu henni heiti í `Name`.
4. Veldu dálkana í `Select`.
5. Bættu við skilyrðum, röðun og flokkun ef þú vilt.
6. Smelltu á `Create`.

Fyrirspurnin er vistuð fyrir þann flipa. Veldu hana úr sama fellilista hvenær sem þú þarft á henni að halda.

### Skilyrði

Hvert skilyrði ber dálk saman við gildi: er jafnt og, inniheldur, er stærra en, er tómt og svo framvegis. Öll skilyrðin þurfa að vera uppfyllt til að lína sé sýnd.

### Flokkun

Flokkaðu eftir dálki til að fá eina línu fyrir hvert gildi. Töludálkar eru lagðir saman.

### Dæmi

| Flipi | Fyrirspurn | Uppsetning |
|---|---|---|
| `Sales Invoices` | Gjaldfallið eftir viðskiptamönnum | Skilyrði: `Status` er `Overdue`. Flokkað eftir `Customer`. Valdir dálkar: `Customer`, `Balance due` |
| `Sales Invoices` | Reikningar þessa mánaðar | Skilyrði: `Issue date` er innan mánaðarins. Raðað eftir `Issue date` |
| `Payments` | Greiðslur til eins viðtakanda | Skilyrði: `Payee` inniheldur nafnið |
| `Inventory Items` | Vörur sem þarf að panta | Skilyrði: `Qty to order` er stærra en 0. Valdir dálkar: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Viðskiptamenn yfir lánsheimild | Skilyrði: `Available credit` er minna en 0 |

Sérreiti má nota sem dálka, skilyrði og flokka. Það er helsta ástæðan fyrir því að bæta þeim við: sjá [Sérreitir](/customize/custom-fields/).

Notaðu `Copy to clipboard` til að taka niðurstöðuna yfir í töflureikni.

## Sérsniðnar skýrslur

Sérsniðin skýrsla sækir gögn í aðalbókina: allar debet- og kreditfærslur sem Manager leiðir af skjölunum þínum.

### Að stofna skýrslu

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Sláðu inn heiti í `Name` og tímabilið í `From` og `To`.
3. Veldu `Accounting method`.
4. Settu fyrirspurnina saman með `Select` og, ef þú vilt, skilyrðum, röðun og flokkun.
5. Smelltu á `Create`.

Hver lína í `Select` verður að dálki. Sláðu inn styttri fyrirsögn fyrir hann í `Alias` ef heiti reitsins er langt. Þegar hakað er við `Group by` getur þú einnig hakað við `Groups to collapse`, sem sýnir hvern flokk sem eina samtölulínu.

### Hvað þú getur spurt um

Hver bókun í aðalbók þekkir dagsetningu sína, lykil, fjárhæð, skjalið sem hún kom úr og, þar sem við á, viðskiptamanninn, birginn, birgðavöruna, verkefnið, víddina og skattkóðann (á skjánum „VSK%“). Þú getur því spurt um hluti eins og:

| Spurning | Flokkað eftir | Skilyrði |
|---|---|---|
| Gjöld eftir birgjum | Birgir | Lykillinn er í gjaldaflokkunum þínum |
| Sala eftir verkefnum | Verkefni | Lykillinn er sölulykillinn þinn |
| Gjöld eftir víddum og lyklum | Vídd, lykill | – |

Byrjaðu á litlu vali og stuttu tímabili, skoðaðu niðurstöðuna og fínstilltu síðan.

Tvennt kemur fólki oft í opna skjöldu:

- **Línur eru bókanir, ekki skjöl.** Einn sölureikningur fyrir birgðavöru bókast á viðskiptakröfur, sölu, skatt, birgðir og kostnaðarverð seldra vara, þannig að án skilyrðis birtist hann nokkrum sinnum. Bættu við skilyrði á lykilinn í `Where` til að halda eftir þeim bókunum sem þú vilt.
- **Skilyrði eru tengd saman með „og“.** Bókun þarf að standast þau öll. Ekkert „eða“ er til: til að fá „þetta eða hitt“ skaltu í staðinn útiloka allt annað.

Til að gera afbrigði af skýrslu opnar þú hana með `View`, smellir á `Clone` og breytir afritinu.

## Hvenær á að nota hvað

| Þú vilt | Notaðu |
|---|---|
| Aðra samsetningu dálka á lista | `Edit columns`: sjá [Listar og lotuaðgerðir](/customize/lists-and-bulk-tools/) |
| Síaðan eða samandreginn lista yfir skjöl | Ítarlega fyrirspurn |
| Samtölur hreyfinga á lyklum eftir einhverri breytu | Sérsniðna skýrslu |
| Hefðbundin yfirlit | [Innbyggðu skýrslurnar](/reports/all-reports/) |

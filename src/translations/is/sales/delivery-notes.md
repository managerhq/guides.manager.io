---
title: "Afhendingarseðlar"
description: "Skráðu vörur sem fara út úr húsi hjá þér aðskilið frá reikningsfærslu þeirra."
sourceHash: "e7ca13e9f2eb"
---
Afhendingarseðill telur upp vörur sem eru afhentar viðskiptamanni. Á honum er magn en ekkert verð. Hann fylgir vörunum og viðskiptamaðurinn kvittar á hann.

Í Manager breytir afhendingarseðill aðeins birgðamagni. Hann hefur aldrei áhrif á bókhaldslyklana þína.

## Þarf ég afhendingarseðla?

| Aðstæður þínar | Nota afhendingarseðla? |
|---|---|
| Þú selur þjónustu | Nei |
| Vörurnar fara út þegar þú reikningsfærir, eða því sem næst | Nei. Hakaðu frekar við `Also acts as delivery note` á reikningunum þínum |
| Þú sendir vörur fyrir eða eftir reikningsfærslu og þarft að vita hvað er enn óafhent | Já |
| Þú ert með nokkur vöruhús og þarft að skrá úr hverju þeirra vörurnar fóru | Já |

::: warning Ef þú selur birgðavörur skaltu velja aðra hvora leiðina
Reikningur fyrir birgðavörum tekur ekki einn og sér vörur úr hillunni hjá þér í Manager. Hann skráir að þú skuldir viðskiptamanninum vörur (`Qty to deliver`). Vörurnar fara út af `Qty on hand` þegar þú skráir afhendingarseðil, eða þegar hakað er við `Also acts as delivery note` á reikningnum.

Ef þú gerir hvorugt lækkar `Qty on hand` aldrei. Ef þú vilt ekki nota afhendingarseðla skaltu haka við `Also acts as delivery note` í `Form Defaults` fyrir sölureikninga svo að það sé virkt á hverjum nýjum reikningi.
:::

## Að stofna afhendingarseðil

Kveiktu á `Delivery Notes`. Venjulega leiðin er að byrja á reikningnum eða sölupöntuninni: opnaðu skjalið og veldu `Copy to` → `New Delivery Note`.

| Reitur | Hvað á að skrá |
|---|---|
| `Delivery date` | Hvenær vörurnar fóru |
| `Reference` | Númer afhendingarseðilsins |
| `From` | Staðsetning birgða sem vörurnar fóru frá |
| `To` | Viðskiptamaðurinn |
| `Order number`, `Invoice number` | Tengingar við sölupöntunina og sölureikninginn |
| `Delivery address` | Úr skráningu viðskiptamannsins |
| Línur | `Item`, `Description`, `Qty` |

Gott að vita um spjaldið:

- `Delivery address` fyllist aðeins út ef viðskiptamaðurinn er með `Delivery address` í skráningu sinni. Manager grípur ekki til heimilisfangs reiknings í staðinn, svo þú skalt slá heimilisfangið inn ef reiturinn er auður.
- Afhendingarseðill tekur vörur af einni staðsetningu birgða. Ef vörur fara frá tveimur staðsetningum þarf tvo afhendingarseðla.
- Tengingin við sölupöntunina er það sem gerir Manager kleift að losa `Qty reserved` pöntunarinnar og reikna út `Status` hennar. `Copy to` fyllir tengingarnar út fyrir þig. Ef þú slærð afhendingarseðil inn frá grunni velurðu pöntunina og reikninginn sjálfur.
- `Custom title` gefur skjalinu annað heiti, til dæmis „Pökkunarlisti“.
- Vörur sem koma til baka frá viðskiptamanninum: skráðu afhendingarseðil með neikvæðu `Qty` sem fylgir [kreditreikningnum](/sales/credit-notes/), nema hakað sé við `Also acts as delivery note` á kreditreikningnum.

## Hvað hann gerir

Fyrir hverja birgðavöru á seðlinum:

- `Qty on hand` lækkar.
- `Qty to deliver` lækkar, ef viðskiptamaðurinn hefur þegar fengið reikning fyrir vörunum.
- `Qty to invoice` hækkar, ef hann hefur ekki fengið hann. Það lækkar aftur þegar þú reikningsfærir vörurnar.

`Qty owned` breytist ekki: eignarhaldið færist til viðskiptamannsins með reikningnum, ekki með afhendingunni. Þetta er útskýrt með dæmi sem þú getur prófað þig áfram með í [Magntölurnar sem Manager heldur utan um](/inventory/quantities/).

## Að sjá hvað er enn óafhent

- Flipinn `Customers`, dálkurinn `Qty to deliver`: smelltu á tölu til að sjá vörurnar.
- Flipinn `Inventory Items`, dálkurinn `Qty to deliver`: smelltu á tölu til að sjá viðskiptamennina.
- Flipinn `Sales Orders`, dálkurinn `Qty reserved`: vörur á pöntunum sem hafa hvorki verið reikningsfærðar né afhentar.

## Að sjá hvað er enn óreikningsfært

Vörur sem þú afhentir áður en þú gerðir reikning gleymast auðveldlega. Manager heldur þeim sýnilegum:

- Flipinn `Customers`, dálkurinn `Qty to invoice`: smelltu á tölu til að sjá vörurnar.
- Flipinn `Inventory Items`, dálkurinn `Qty to invoice`: smelltu á tölu til að sjá viðskiptamennina.

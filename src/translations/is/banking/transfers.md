---
title: "Millifærslur milli reikninga"
description: "Færðu peninga á milli þinna eigin banka- og reiðufjárreikninga án þess að það líti út eins og tekjur eða gjöld."
sourceHash: "5e8de1d3eefe"
---
Þegar peningar eru færðir af einum reikningi þínum á annan verður fyrirtækið hvorki ríkara né fátækara. Það má ekki koma fram sem tekjur á öðrum reikningnum og gjöld á hinum. Manager er með sérstakt skjal fyrir þetta: færslu milli bankareikninga.

Dæmigerðar millifærslur:

- Reiðufé úr kassanum lagt inn í banka
- Fyllt á smásjóðinn
- Peningar færðir á sparnaðarreikning
- Kreditkort greitt upp
- Fé fært á milli reiknings í erlendum gjaldmiðli og aðalreikningsins þíns

## Skrá millifærslu

Kveiktu á `Inter Account Transfers` með `Customize`. Opnaðu flipann og smelltu á `New Inter Account Transfer`.

| Reitur | Hvað á að skrá |
|---|---|
| `Date` | Dagurinn þegar peningarnir voru færðir |
| `Reference` | Valfrjálst |
| `Description` | Valfrjálst |
| `Paid from` | Reikningurinn sem peningarnir fóru út af |
| `Amount` | Hve mikið |
| `Received in` | Reikningurinn sem peningarnir fóru inn á |

Ef annar hvor reikningurinn getur átt færslur í bið hefur hvor hlið sinn eigin reit, `Cleared`, því peningarnir geta farið úr öðrum bankanum á mánudegi og borist í hinn á miðvikudegi.

Smelltu á `Create`. Annar reikningurinn lækkar og hinn hækkar um sömu fjárhæð.

Millifærsla birtist ekki á flipunum `Receipts` eða `Payments`. Þú sérð hana á flipanum `Inter Account Transfers` og í færslum hvors reiknings um sig.

Þótt þú skráir millifærslu færast engir peningar. Þú þarft samt að framkvæma millifærsluna í bankanum eða fara með reiðuféð.

## Millifærslur milli gjaldmiðla

Ef reikningarnir tveir eru hvor í sínum gjaldmiðli birtist annar reitur, `Amount`, við hliðina á `Received in`. Skráðu það sem fór út af fyrri reikningnum og það sem barst inn á þann seinni. Gengið sem bankinn gaf þér felst í fjárhæðunum tveimur.

Ef báðir reikningarnir eru í erlendum gjaldmiðlum, hvor í sínum, birtist einnig reiturinn `Exchange rate` svo Manager geti metið millifærsluna í grunngjaldmiðlinum þínum. Sjá [Færslur í erlendum gjaldmiðli](/currencies/transactions/).

## Millifærslur og innlesin bankayfirlit

Þegar þú lest inn yfirlit fyrir báða reikningana kemur millifærsla fram tvisvar: sem greiðsla á yfirliti annars reikningsins og sem innborgun á yfirliti hins. Ef þú flokkaðir aðra sem gjöld og hina sem tekjur væri hvort tveggja rangt.

Flokkaðu báðar á lykilinn `Inter Account Transfers` og veldu hinn bankareikninginn á hvorri um sig:

| Innlesin lína | Lykill | Veldu síðan |
|---|---|---|
| Greiðsla upp á 2,000 út af aðalreikningnum | `Inter Account Transfers` | Sparnaðarreikningur |
| Innborgun upp á 2,000 inn á sparnaðarreikninginn | `Inter Account Transfers` | Aðalreikningur |

Þær jafna hvor aðra út. `Inter Account Transfers` er millilykill: peningar fara í gegnum hann og hann á að enda í núlli.

Ef þú lest aðeins inn yfirlit fyrir annan reikninginn af tveimur skaltu frekar skrá millifærsluna í höndunum sem færslu milli bankareikninga og sleppa innlesnu línunni, annars fær hinn reikningurinn aldrei sína hlið.

::: warning Staða á Færslum milli bankareikninga
Ef `Inter Account Transfers` sýnir stöðu á flipanum `Summary` vantar aðra hlið millifærslu: greiðsla var flokkuð þangað en samsvarandi innborgun ekki, eða fjárhæðirnar eru ekki þær sömu. Smelltu á stöðuna til að sjá færslurnar og finna þá sem á sér enga samsvörun.
:::

[Bókunarregla banka](/banking/bank-rules/) getur gert þetta fyrir þig. Til dæmis: lýsing inniheldur `TRANSFER TO SAVINGS`, lykill `Inter Account Transfers`.

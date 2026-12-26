---
title: "Eigendareikningar"
description: "Fylgstu með því hvað hver eigandi hefur lagt inn í reksturinn, tekið út og unnið sér inn."
sourceHash: "7187821dab87"
---
Eigendareikningur skráir hlut eins eiganda í rekstrinum. Notaðu hann fyrir einstaklinga í eigin rekstri, sameigendur og aðila að sambærilegum rekstri sem eigendurnir reka sjálfir.

::: owner
Reksturinn og eigandi hans eru aðskildir í bókhaldinu, jafnvel þótt lögin líti á þá sem eitt. Þegar þú færir eigin peninga inn á bankareikning rekstrarins hefur reksturinn ekki aflað þeirra: hann skuldar þér þá. Þegar þú tekur peninga út fyrir sjálfan þig hefur reksturinn ekki eytt þeim: hann hefur skilað þér hluta af eign þinni í honum. Eigendareikningur er staðurinn þar sem hvort tveggja er skráð.
:::

## Uppsetning

1. Kveiktu á flipanum `Capital Accounts` með `Customize`.
2. Smelltu á `New Capital Account` og sláðu inn nafn eigandans. Bættu við einum fyrir hvern eiganda.

Allir eigendareikningar leggjast saman í línuna `Capital Accounts` undir eigin fé á efnahagsreikningnum. Staða hvers og eins er á flipanum `Capital Accounts`.

Hversu marga þú þarft fer eftir rekstrinum: einn fyrir einstakling í eigin rekstri, einn fyrir hvern sameiganda í sameignarfélagi, einn fyrir hvern rétthafa í fjárvörslusjóði, einn fyrir hvern aðila að sjóði.

Þú getur endurnefnt línuna á efnahagsreikningnum, til dæmis í „Eigið fé eiganda“ hjá einstaklingi í eigin rekstri. Breyttu lyklinum undir `Settings` → `Chart of Accounts`.

Þegar eigandi hættir er ekki hægt að eyða eigendareikningi hans, því færslur vísa í hann. Breyttu honum og hakaðu við `Inactive`.

## Skrá færslur eiganda

| Hvað gerðist | Skráðu | Lína |
|---|---|---|
| Eigandinn leggur peninga inn í reksturinn | Innborgun | `Capital Accounts` → eigandinn |
| Eigandinn tekur peninga út | Greiðslu | `Capital Accounts` → eigandinn |
| Reksturinn greiðir einkareikning fyrir eigandann | Greiðslu | `Capital Accounts` → eigandinn |
| Eigandinn greiðir kostnað rekstrarins úr eigin vasa | [Útgjaldakröfu](/purchases/expense-claims/) með eigandann í reitnum `Paid by` | Gjaldalykillinn |
| Eigandinn tekur vörur af lager til eigin nota | [Birgðarýrnun](/inventory/locations-and-write-offs/) | Lykill: `Capital Accounts` → eigandinn |
| Greiðsla er að hluta til einkamál, svo sem símreikningur | Greiðslu með tveimur línum | Gjaldalykillinn fyrir hlut rekstrarins, `Capital Accounts` → eigandinn fyrir afganginn |

Ekkert af þessu er tekjur eða kostnaður, svo ekkert af því breytir hagnaði.

## Undirreikningar: að sjá úr hverju staðan er samsett

Staða eigendareiknings er ein tala. Til að sjá hvernig hún er samsett notar þú undirreikninga. Farðu í `Settings` → `Capital subaccounts` og stofnaðu til dæmis:

- Fjárframlag
- Úttektir eiganda
- Hlutdeild í hagnaði

Sömu undirreikningar gilda fyrir alla eigendareikninga. Þegar þú bókar á `Capital Accounts` velur þú þá eigandann og undirreikninginn.

`Reports` → `Capital Accounts Summary` sýnir upphafsstöðu hvers eiganda, hreyfingar eftir undirreikningum og lokastöðu.

## Hagnaður

Hagnaður bætist ekki sjálfkrafa við eigendareikninga. Hann safnast upp á lyklinum `Retained earnings`.

- **Einstaklingur í eigin rekstri:** þú getur látið hann standa þar. Eigið fé er `Capital Accounts` að viðbættu `Retained earnings` og þú átt hvort tveggja.
- **Sameignarfélag:** í árslok skiptir þú hagnaðinum á milli sameigendanna með dagbókarfærslu. Þá hleðst hagnaðurinn ekki upp á `Retained earnings` ár eftir ár og það sést hve mikið af honum tilheyrir nú hverjum sameiganda.

| Lykill | Debet | Kredit |
|---|--:|--:|
| Óráðstafað eigið fé | 60,000.00 | |
| Eigendareikningar → Sameigandi A → Hlutdeild í hagnaði | | 36,000.00 |
| Eigendareikningar → Sameigandi B → Hlutdeild í hagnaði | | 24,000.00 |

Sjá [Áramót](/accountants/year-end/).

## Laun eiganda

Í mörgum löndum getur einstaklingur í eigin rekstri eða sameigandi ekki verið starfsmaður í eigin rekstri og peningar sem hann tekur út eru úttektir, ekki laun. Skráðu þær á eigendareikning hans. Stjórnandi félags sem er á launaskrá er [starfsmaður](/payroll/employees/). Spurðu bókarann þinn hvort á við.

## Félög

Eigið fé félags er yfirleitt hlutafé og óráðstafað eigið fé, ekki eigendareikningar. Stofnaðu lykilinn „Hlutafé“ undir `Equity` í lyklarammanum. Fyrir lánareikning stjórnanda eða hluthafa notar þú [sérreikning](/assets/special-accounts/) eða skuldalykil.
